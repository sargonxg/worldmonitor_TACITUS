// SPDX-License-Identifier: AGPL-3.0-only
// TACITUS modifications, 2026-12-09. Deterministic, dependency-free analytical primitives.
function validate(c){
 if(!c||typeof c!=="object"||Array.isArray(c)||c.version!==1||typeof c.title!=="string"||!c.title.trim())throw Error("Expected a version 1 case with a title.");
 for(const k of ["evidence","actors","claims","dependencies","scenarios"])if(!Array.isArray(c[k])||c[k].length>1000)throw Error("Invalid or oversized "+k);
 const ids=(a,k)=>{const s=new Set();for(const x of a){if(!x||typeof x.id!=="string"||!x.id.trim()||s.has(x.id))throw Error("Invalid/duplicate "+k+" ID");s.add(x.id);}return s;};
 const ev=ids(c.evidence,"evidence"),ac=ids(c.actors,"actor");ids(c.claims,"claim");ids(c.dependencies,"dependency");ids(c.scenarios,"scenario");
 const str=(v)=>typeof v==="string"&&v.trim().length>0;
 for(const key of ["relationships","hypotheses"]){if(c[key]!==undefined){if(!Array.isArray(c[key])||c[key].length>1000)throw Error("Invalid or oversized "+key);ids(c[key],key);}}
 const refs=(v)=>Array.isArray(v)&&v.length>0&&v.every(x=>ev.has(x));
 const pct=(v)=>Number.isFinite(v)&&v>=0&&v<=100;
 const optionalRefs=(v)=>Array.isArray(v)&&v.every(x=>ev.has(x));
 for(const x of c.relationships??[]){if(!ac.has(x.from)||!ac.has(x.to)||x.from===x.to||!["cooperation","competition","dependency","negotiation","opposition","other"].includes(x.kind)||!["declared","inferred"].includes(x.status)||!str(x.description)||!refs(x.evidence))throw Error("Invalid actor relationship "+x.id);}
 for(const x of c.hypotheses??[]){if(!str(x.statement)||!str(x.indicator)||!optionalRefs(x.support)||!optionalRefs(x.counter)||!optionalRefs(x.uncertain)||!["open","favored","challenged","rejected"].includes(x.status))throw Error("Invalid hypothesis "+x.id);}
 for(const x of c.evidence){if(!str(x.source)||!str(x.publisher)||!str(x.origin)||!str(x.excerpt)||!str(x.date)||!Number.isFinite(Date.parse(x.date)))throw Error("Incomplete evidence "+x.id);if(x.url!==undefined&&x.url!==""){if(typeof x.url!=="string")throw Error("Invalid source URL");let u;try{u=new URL(x.url);}catch{throw Error("Invalid source URL");}if(!["https:","http:"].includes(u.protocol)||u.username||u.password)throw Error("Unsafe source URL");}}
 for(const x of c.actors)if(!str(x.name)||!str(x.interest)||!str(x.constraint)||!refs(x.evidence)||!["declared","inferred"].includes(x.status))throw Error("Invalid actor "+x.id);
 for(const x of c.claims)if(!ac.has(x.actor)||!str(x.text)||!str(x.frame)||!refs(x.evidence)||!["observation","allegation","assessment"].includes(x.kind))throw Error("Invalid claim "+x.id);
 for(const x of c.dependencies)if(!str(x.consumer)||!str(x.resource)||!Array.isArray(x.suppliers)||!x.suppliers.length||x.suppliers.some(y=>!str(y.name)||!pct(y.share))||new Set(x.suppliers.map(y=>y.name)).size!==x.suppliers.length||Math.abs(x.suppliers.reduce((a,y)=>a+y.share,0)-100)>0.01||!refs(x.evidence))throw Error("Invalid supplier shares/evidence "+x.id);
 for(const x of c.scenarios)if(!str(x.name)||!str(x.assumption)||!str(x.indicator)||!pct(x.disruption)||!pct(x.adaptation)||!Number.isFinite(x.months)||x.months<=0||x.months>120||!refs(x.evidence))throw Error("Invalid scenario "+x.id);
 return c;
}
function analyze(c){
 validate(c);const byId=new Map(c.evidence.map(e=>[e.id,e]));
 const origins=(refs)=>new Set(refs.map(id=>byId.get(id).origin.trim().toLowerCase())).size;
 const actors=c.actors.map(a=>({id:a.id,name:a.name,status:a.status,interest:a.interest,constraint:a.constraint,evidence:a.evidence,distinctOrigins:origins(a.evidence)}));
 const frames=[...new Set(c.claims.map(x=>x.frame))].sort().map(frame=>{const claims=c.claims.filter(x=>x.frame===frame);return {frame,claims:claims.map(x=>({actor:c.actors.find(a=>a.id===x.actor).name,text:x.text,kind:x.kind,evidence:x.evidence})),distinctOrigins:origins(claims.flatMap(x=>x.evidence))};});
 const dependencies=c.dependencies.map(d=>({consumer:d.consumer,resource:d.resource,hhi:Math.round(d.suppliers.reduce((s,x)=>s+x.share*x.share,0)),largest:[...d.suppliers].sort((a,b)=>b.share-a.share)[0],evidence:d.evidence}));
 const scenarios=c.scenarios.map(s=>({name:s.name,assumption:s.assumption,indicator:s.indicator,residualExposurePct:Number((s.disruption*(1-s.adaptation/100)).toFixed(2)),durationMonths:s.months,evidence:s.evidence}));
 const actorNames=new Map(c.actors.map(a=>[a.id,a.name]));
 const relationships=(c.relationships??[]).map(x=>({...x,fromName:actorNames.get(x.from),toName:actorNames.get(x.to)}));
 const hypotheses=(c.hypotheses??[]).map(x=>({...x,support:[...new Set(x.support)],counter:[...new Set(x.counter)],uncertain:[...new Set(x.uncertain)]}));
 const lines=[`# ${c.title}`,`Draft analytical worksheet; human review required.`, `## Actor positions`,...actors.map(a=>`- ${a.name} (${a.status}): ${a.interest}; constraint: ${a.constraint} [${a.evidence.join(", ")}]`),`## Actor relationships (analyst entered)`,...relationships.map(x=>`- ${x.fromName} → ${x.toName}: ${x.kind} (${x.status}); ${x.description} [${x.evidence.join(", ")}]`),`## Competing hypotheses (analyst judgments)`,...hypotheses.map(x=>`- ${x.statement} (${x.status}); support: ${x.support.join(", ")||"none"}; counterevidence: ${x.counter.join(", ")||"none"}; uncertain: ${x.uncertain.join(", ")||"none"}; watch: ${x.indicator}`),`## Claims and frames`,...frames.flatMap(f=>f.claims.map(x=>`- ${f.frame} / ${x.kind} / ${x.actor}: ${x.text} [${x.evidence.join(", ")}]`)),`## Dependencies`,...dependencies.map(d=>`- ${d.consumer}: ${d.resource}, HHI ${d.hhi}/10000; largest supplier ${d.largest.name} (${d.largest.share}%) [${d.evidence.join(", ")}]`),`## Conditional scenarios (not forecasts)`,...scenarios.map(s=>`- ${s.name}: ${s.residualExposurePct}% residual exposure, ${s.durationMonths} months; assumption: ${s.assumption}; watch: ${s.indicator} [${s.evidence.join(", ")}]`),`## Evidence`,...c.evidence.map(e=>`- [${e.id}] ${e.source} | ${e.publisher} | ${e.date} | ${e.url||"No URL supplied"} | ${e.excerpt}`),`## Limitations`,`Source origins are analyst-entered; origin counts are not verified corroboration. HHI measures concentration, not geopolitical risk. Scenario arithmetic is conditional and uncalibrated.`];
 return {actors,frames,dependencies,scenarios,relationships,hypotheses,brief:lines.join("\n"),evidenceCount:c.evidence.length};
}
export { validate, analyze };
export const SAMPLE = {
  "version": 1,
  "title": "Illustrative — fictional regional energy negotiation",
  "evidence": [
    {
      "id": "E1",
      "source": "Fictional communiqué",
      "publisher": "Example Ministry",
      "origin": "example-communique",
      "date": "2026-01-01",
      "excerpt": "The fictional ministry seeks a diversified import portfolio."
    },
    {
      "id": "E2",
      "source": "Fictional trade table",
      "publisher": "Example Statistical Office",
      "origin": "example-statistics",
      "date": "2026-01-02",
      "excerpt": "Illustrative supplier shares: 60%, 25%, 15%."
    },
    {
      "id": "E3",
      "source": "Fictional negotiating note",
      "publisher": "Example Secretariat",
      "origin": "example-note",
      "date": "2026-01-03",
      "excerpt": "The parties express interest in predictable pricing."
    }
  ],
  "actors": [
    {
      "id": "A1",
      "name": "Importer A",
      "interest": "Diversified energy supply",
      "constraint": "Existing contracts",
      "status": "declared",
      "evidence": [
        "E1"
      ]
    },
    {
      "id": "A2",
      "name": "Supplier B",
      "interest": "Predictable revenue",
      "constraint": "Limited alternative markets (assumed)",
      "status": "inferred",
      "evidence": [
        "E3"
      ]
    }
  ],
  "claims": [
    {
      "id": "C1",
      "actor": "A1",
      "text": "Diversification is an energy-security priority.",
      "frame": "Resilience",
      "kind": "observation",
      "evidence": [
        "E1"
      ]
    },
    {
      "id": "C2",
      "actor": "A2",
      "text": "Stable contracts can support investment.",
      "frame": "Commercial stability",
      "kind": "assessment",
      "evidence": [
        "E3"
      ]
    }
  ],
  "dependencies": [
    {
      "id": "D1",
      "consumer": "Importer A",
      "resource": "Illustrative fuel",
      "suppliers": [
        {
          "name": "Supplier B",
          "share": 60
        },
        {
          "name": "Supplier C",
          "share": 25
        },
        {
          "name": "Supplier D",
          "share": 15
        }
      ],
      "evidence": [
        "E2"
      ]
    }
  ],
  "scenarios": [
    {
      "id": "S1",
      "name": "Partial interruption",
      "assumption": "30% of baseline supply interrupted; 40% of interruption offset",
      "indicator": "Replacement contracts signed",
      "disruption": 30,
      "adaptation": 40,
      "months": 6,
      "evidence": [
        "E1",
        "E2"
      ]
    }
  ]
};
