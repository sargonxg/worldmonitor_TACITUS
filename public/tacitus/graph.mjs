// SPDX-License-Identifier: AGPL-3.0-only
import { validate } from './core.mjs';
const ref=(type,id)=>type+':'+id;

// Namespaced graph identifiers avoid collisions across record types.
// Edges describe the recorded evidence and analyst assertions, never inferred truth.
export function exportGraph(c) {
  validate(c);
  const nodes=[], edges=[];
  const add=(type,record,label)=>{
    const id=ref(type,record.id);
    nodes.push({id,type,label,record});
    return id;
  };
  const edge=(from,to,type)=>edges.push({from,to,type});
  const sources=(id,ids,type='cites')=>{
    for(const e of new Set(ids))edge(id,ref('evidence',e),type);
  };
  for(const e of c.evidence)add('evidence',e,e.source);
  for(const a of c.actors)sources(add('actor',a,a.name),a.evidence);
  for(const claim of c.claims){
    const id=add('claim',claim,claim.text);
    edge(id,ref('actor',claim.actor),'attributed_to');
    sources(id,claim.evidence);
  }
  for(const d of c.dependencies)sources(add('dependency',d,d.resource),d.evidence);
  for(const s of c.scenarios)sources(add('scenario',s,s.name),s.evidence);
  for(const r of c.relationships??[]){
    const id=add('relationship',r,r.kind);
    edge(id,ref('actor',r.from),'from_actor');
    edge(id,ref('actor',r.to),'to_actor');
    sources(id,r.evidence);
  }
  for(const h of c.hypotheses??[]){
    const id=add('hypothesis',h,h.statement);
    sources(id,h.support,'analyst_support');
    sources(id,h.counter,'analyst_counterevidence');
    sources(id,h.uncertain,'analyst_ambiguous');
  }
  return JSON.parse(JSON.stringify({schema:'tacitus.evidence-graph',version:1,title:c.title,nodes,edges}));
}

// A portable capsule contains only the original validated case, not stale derived analysis.
export function makeCapsule(c){
  validate(c);
  const payload=JSON.parse(JSON.stringify({schema:'tacitus.context-capsule',version:1,case:c}));
  if(new TextEncoder().encode(JSON.stringify(payload,null,2)).length>1_000_000)throw Error('Capsule exceeds 1 MB');
  return payload;
}
export function openCapsule(payload){
  if(!payload||payload.schema!=='tacitus.context-capsule'||payload.version!==1)throw Error('Unsupported context capsule');
  return makeCapsule(payload.case).case;
}

// Bounded interactive view. Selection is based only on explicit relationship records.
export function actorNetwork(c,selected='',limit=30){
  validate(c);
  const max=Math.max(1,Math.min(50,Math.floor(limit)||30));
  const all=c.relationships??[];
  const matched=selected?all.filter(r=>r.from===selected||r.to===selected):all;
  const edges=matched.slice(0,max);
  const wanted=new Set(edges.flatMap(r=>[r.from,r.to]));
  if(selected)wanted.add(selected);
  const nodes=c.actors.filter(a=>wanted.has(a.id));
  return {nodes,edges,shown:edges.length,total:matched.length};
}
