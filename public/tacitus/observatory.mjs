// SPDX-License-Identifier: AGPL-3.0-only
import { analyze, SAMPLE } from './core.mjs';
import { emptyCase, nextId, importNews } from './interchange.mjs';
import { evidenceTimeline, actorEvidenceLinks } from './views.mjs';
import { sensitivity, supplierExposure, frameMatrix, evidenceCoverage } from './diagnostics.mjs';
import { exportGraph, makeCapsule, openCapsule, actorNetwork } from './graph.mjs';
import { exportConflictGrammar } from './grammar.mjs';
const $=id=>document.getElementById(id);
const editor=$('case'),status=$('status'),result=$('result'),evidence=$('evidence');
let current=null,report=null,active='actors',selectedActor='',draftText='',draftReviewed=false;
const el=(tag,text,parent)=>{const node=document.createElement(tag);node.textContent=text;parent.append(node);return node;};
const titles={actors:['DIALECTICA / Actor positions','Declared and inferred interests are analyst-entered, not automatically discovered.'],frames:['DOXA / Competing frames','Distinct origin labels are not independently verified corroboration.'],scenarios:['WINDTUNNEL / Conditional exposure','Residual exposure = disruption × (1 − adaptation/100). Duration is context, not a forecast input.'],dependencies:['ATLAS / Dependency concentration','HHI is the sum of squared percentage shares (0–10,000), not a political risk score.'],brief:['PRAXIS / Evidence-linked brief','A deterministic draft for editorial review; not an intelligence judgment.']};
function render(){result.replaceChildren();evidence.replaceChildren();$('case-counts').replaceChildren();if(current){for(const k of ['evidence','actors','claims','dependencies','scenarios','relationships','hypotheses'])el('span',(current[k]??[]).length+' '+k,$('case-counts'));}el('h2',titles[active][0],result);el('p',titles[active][1],result);if(report)renderDiagnostics();if(report&&active==='actors'){renderNetwork();renderReasoning();}if(report&&active==='actors'){const links=actorEvidenceLinks(current);if(links.length){const group=el('section','',result);group.className='relationship-list';el('h3','Shared-evidence connections (not political relationships)',group);for(const link of links.slice(0,50))el('p',link.leftName+' ↔ '+link.rightName+' · '+link.evidence.join(', '),group);if(links.length>50)el('p','Showing first 50 of '+links.length+' connections.',group);}}if(!report){el('p','Analyze a valid case to begin.',result);return;}if(active==='brief'){renderBrief();}else{const data=report[active];if(!data.length)el('p','No records supplied for this tool.',result);for(const item of data){const a=el('article','',result);el('h3',item.name||item.frame||item.consumer+' / '+item.resource,a);if(active==='actors'){el('p',item.id+' · '+item.status+' · Interest: '+item.interest,a);el('p','Constraint: '+item.constraint+' | origins: '+item.distinctOrigins,a);}if(active==='frames'){el('p','Distinct origin labels: '+item.distinctOrigins,a);for(const c of item.claims)el('p',c.kind+' / '+c.actor+': '+c.text+' ['+c.evidence.join(', ')+']',a);}if(active==='dependencies')el('p','HHI '+item.hhi+' / 10000 · largest: '+item.largest.name+' ('+item.largest.share+'%)',a);if(active==='scenarios'){el('p',item.residualExposurePct+'% residual exposure · '+item.durationMonths+' months',a);el('p','Assumption: '+item.assumption+' | watch: '+item.indicator,a);}if(item.evidence)el('p','Evidence: '+item.evidence.join(', '),a);}}for(const e of evidenceTimeline(current,$('evidence-filter').value,$('evidence-order').value)){const a=el('article','',evidence);el('h3',e.id+' · '+e.source,a);el('p',e.publisher+' · '+e.date+' · origin: '+e.origin,a);el('p',e.excerpt,a);if(e.url){const link=el('a','Open source',a);link.href=e.url;link.target='_blank';link.rel='noopener noreferrer';}}}
function run(){try{if(new TextEncoder().encode(editor.value).length>1000000)throw Error('Case exceeds 1 MB');const next=JSON.parse(editor.value);const computed=analyze(next);current=next;report=computed;selectedActor='';draftText=computed.brief;draftReviewed=false;$('case-title').value=next.title;status.textContent='Validated: '+report.evidenceCount+' evidence records.';}catch(e){current=null;report=null;status.textContent='Case rejected: '+e.message;}render();}
function download(name,content,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);try{a.click();}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}}
$('sample').addEventListener('click',()=>{editor.value=JSON.stringify(SAMPLE,null,2);run();});$('blank').addEventListener('click',()=>{editor.value=JSON.stringify({version:1,title:'New case',evidence:[],actors:[],claims:[],dependencies:[],scenarios:[]},null,2);run();});$('run').addEventListener('click',run);editor.addEventListener('input',()=>{current=null;report=null;status.textContent='Edited; analyze again.';render();});$('export').addEventListener('click',()=>{run();if(current)download('tacitus-case.json',JSON.stringify(current,null,2),'application/json');});for(const b of $('tabs').querySelectorAll('button'))b.addEventListener('click',()=>{active=b.dataset.tool;for(const x of $('tabs').querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));render();});render();

const schema={
 evidence:[['source','Document / headline'],['publisher','Publisher'],['origin','Original source / syndication group'],['date','Publication date (ISO 8601)'],['excerpt','Quotation or analyst-supplied excerpt','area'],['url','Source URL (optional)','optional']],
 actors:[['name','Actor'],['interest','Interest','area'],['constraint','Constraint','area'],['status','Basis',['declared','inferred']],['evidence','Evidence IDs (comma separated)']],
 claims:[['actor','Actor ID'],['text','Claim','area'],['frame','Narrative frame'],['kind','Classification',['observation','allegation','assessment']],['evidence','Evidence IDs (comma separated)']],
 dependencies:[['consumer','Consumer'],['resource','Resource'],['suppliers','Suppliers, one per line: name | share percent','area'],['evidence','Evidence IDs (comma separated)']],
 scenarios:[['name','Scenario name'],['assumption','Assumption','area'],['indicator','Indicator to watch'],['disruption','Disruption (%)','number'],['adaptation','Offset / adaptation (%)','number'],['months','Duration (months)','number'],['evidence','Evidence IDs (comma separated)']],
 relationships:[['from','From actor'],['to','To actor'],['kind','Relation',['cooperation','competition','dependency','negotiation','opposition','other']],['status','Basis',['declared','inferred']],['description','Analyst description','area'],['evidence','Evidence IDs (comma separated)']],
 hypotheses:[['statement','Hypothesis','area'],['status','Analyst judgment',['open','favored','challenged','rejected']],['indicator','Discriminating indicator'],['support','Supporting evidence IDs','refs'],['counter','Counterevidence IDs','refs'],['uncertain','Ambiguous evidence IDs','refs']]
};
const prefixes={evidence:'E',actors:'A',claims:'C',dependencies:'D',scenarios:'S',relationships:'R',hypotheses:'H'};
function fields(){
 const parent=$('record-fields');parent.replaceChildren();
 const kind=$('record-kind').value;
 for(const [key,label,type] of schema[kind]){
  const l=el('label',label,parent);l.htmlFor='field-'+key;
  const isActor=['actor','from','to'].includes(key);
  const input=document.createElement(Array.isArray(type)||isActor?'select':type==='area'?'textarea':'input');
  input.id='field-'+key;input.name=key;input.required=type!=='optional'&&type!=='refs';
  if(isActor){const placeholder=el('option','Choose an actor',input);placeholder.value='';for(const actor of current?.actors??[]){const opt=el('option',actor.id+' — '+actor.name,input);opt.value=actor.id;}}
  else if(Array.isArray(type))for(const choice of type){const option=el('option',choice,input);option.value=choice;}
  else if(type==='area')input.rows=3;
  else if(type==='number'){input.type='number';input.step='any';input.min='0';}
  else input.type=type==='optional'?'url':'text';
  parent.append(input);
  if(key==='origin')el('small','Use the same origin for syndicated copies; use unknown when unsure.',parent);
  if(key==='evidence'||type==='refs')el('small','Use IDs shown in the evidence register.',parent);
 }
}
function parsedCase(){
 if(new TextEncoder().encode(editor.value).length>1000000)throw Error('Case exceeds 1 MB');
 const c=JSON.parse(editor.value);analyze(c);return c;
}
function setCase(c){
 const raw=JSON.stringify(c,null,2);if(new TextEncoder().encode(raw).length>1000000)throw Error('Case exceeds 1 MB');
 analyze(c);editor.value=raw;run();fields();
}
function fail(e){status.textContent='Change rejected: '+e.message;}
$('record-kind').addEventListener('change',fields);
$('rename').addEventListener('click',()=>{try{const c=parsedCase();c.title=$('case-title').value.trim();setCase(c);}catch(e){fail(e);}});
$('record-form').addEventListener('submit',event=>{
 event.preventDefault();
 try{
  const c=parsedCase(),kind=$('record-kind').value;c[kind]??=[];const record={id:nextId(c[kind],prefixes[kind])};
  for(const [key,,type] of schema[kind]){
   const value=$('field-'+key).value.trim();
   if(key==='evidence'||type==='refs')record[key]=[...new Set(value.split(',').map(s=>s.trim()).filter(Boolean))];
   else if(key==='suppliers')record[key]=value.split(/\r?\n/).filter(s=>s.trim()).map(line=>{const parts=line.split('|');if(parts.length!==2||!parts[1].trim())throw Error('Use supplier | percentage per line');return {name:parts[0].trim(),share:Number(parts[1])};});
   else if(type==='number')record[key]=Number(value);
   else if(value||type!=='optional')record[key]=value;
  }
  c[kind].push(record);setCase(c);fields();status.textContent='Added '+kind+' record '+record.id+'.';
 }catch(e){fail(e);}
});
$('case-file').addEventListener('change',async event=>{
 const file=event.target.files?.[0];if(!file)return;
 const before=editor.value;try{if(file.size>1000000)throw Error('Case exceeds 1 MB');const raw=await file.text();if(editor.value!==before)throw Error('Case changed while reading file; retry import');const payload=JSON.parse(raw);setCase(payload?.schema==='tacitus.context-capsule'?openCapsule(payload):payload);status.textContent='Case imported and validated.';}catch(e){fail(e);}finally{event.target.value='';}
});
$('import-news').addEventListener('click',()=>{
 try{const raw=$('news-json').value;if(new TextEncoder().encode(raw).length>1000000)throw Error('Import exceeds 1 MB');const r=importNews(parsedCase(),JSON.parse(raw));setCase(r.case);status.textContent='Imported '+r.added+' headlines; '+r.duplicates+' duplicates; '+r.rejected.length+' rejected.'+(r.rejected.length?' First rejection: record '+(r.rejected[0].index+1)+' — '+r.rejected[0].reason:'');}catch(e){fail(e);}
});
$('sample').addEventListener('click',fields);$('blank').addEventListener('click',fields);$('run').addEventListener('click',fields);$('export').addEventListener('click',fields);
$('news-file').addEventListener('change',async event=>{
 const file=event.target.files?.[0];if(!file)return;
 const before=editor.value;
 try{
  if(file.size>1000000)throw Error('Import exceeds 1 MB');
  const raw=await file.text();
  if(editor.value!==before)throw Error('Case changed while reading file; retry import');
  const r=importNews(parsedCase(),JSON.parse(raw));
  setCase(r.case);
  status.textContent='Imported '+r.added+' headlines; '+r.duplicates+' duplicates; '+r.rejected.length+' rejected.'+(r.rejected.length?' First rejection: '+r.rejected[0].reason:'');
 }catch(e){fail(e);}finally{event.target.value='';}
});
$('evidence-filter').addEventListener('input',render);
$('evidence-order').addEventListener('change',render);
function renderNetwork(){
 if(!current.actors.length)return;
 const panel=el('section','',result);panel.className='network-panel';
 el('h3','Actor network',panel);el('p','Only explicit analyst-entered political relationships are drawn. Select an actor to inspect its connections.',panel);
 const label=el('label','Focus actor',panel);label.htmlFor='network-actor';
 const select=el('select','',panel);select.id='network-actor';
 const all=el('option','All connected actors',select);all.value='';
 for(const a of current.actors){const option=el('option',a.name+' ('+a.id+')',select);option.value=a.id;}
 select.value=selectedActor;select.addEventListener('change',()=>{selectedActor=select.value;render();document.getElementById('network-actor')?.focus();});
 const model=actorNetwork(current,selectedActor,16);
 if(!model.nodes.length){el('p','Add an explicit actor relationship to display the network.',panel);return;}
 const ns='http://www.w3.org/2000/svg';
 const draw=(tag,attrs,parent)=>{const n=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))n.setAttribute(key,String(val));parent.append(n);return n;};
 const svg=draw('svg',{viewBox:'0 0 720 440',role:'img','aria-label':'Actor network. Relationship details follow below.'},panel);
 svg.classList.add('actor-network');
 const points=new Map(model.nodes.map((a,i)=>{const t=(2*Math.PI*i/model.nodes.length)-Math.PI/2;return [a.id,{x:360+260*Math.cos(t),y:220+158*Math.sin(t)}];}));
 for(const r of model.edges){const a=points.get(r.from),b=points.get(r.to);const line=draw('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:r.status==='inferred'?'edge inferred':'edge declared'},svg);const title=draw('title',{},line);title.textContent=r.kind+' ('+r.status+')';}
 for(const a of model.nodes){const p=points.get(a.id);const group=draw('g',{},svg);draw('circle',{cx:p.x,cy:p.y,r:12,class:a.id===selectedActor?'node selected':'node'},group);const text=draw('text',{x:p.x,y:p.y+29,'text-anchor':'middle',class:'node-label'},group);text.textContent=a.id;const title=draw('title',{},group);title.textContent=a.name;}
 el('p',model.shown+' of '+model.total+' relationships shown. Labels use actor IDs; full actor names appear below.',panel);
 for(const a of model.nodes)el('p',a.id+' — '+a.name,panel);
 for(const r of model.edges)el('p',r.from+' → '+r.to+' · '+r.kind+' · '+r.status+' · '+r.evidence.join(', '),panel);
}
function renderBrief(){
 const label=el('label','Editable analytical draft',result);label.htmlFor='brief-editor';
 const textarea=el('textarea','',result);textarea.id='brief-editor';textarea.rows=22;textarea.value=draftText;
 const row=el('label','',result);row.className='review-check';
 const check=document.createElement('input');check.type='checkbox';check.checked=draftReviewed;row.append(check,document.createTextNode(' Mark as personally reviewed (not independent verification)'));
 textarea.addEventListener('input',()=>{draftText=textarea.value;draftReviewed=false;check.checked=false;});
 check.addEventListener('change',()=>{draftReviewed=check.checked;});
 const button=el('button','Download Markdown',result);button.addEventListener('click',()=>{
  if(new TextEncoder().encode(draftText).length>1000000){fail(Error('Draft exceeds 1 MB'));return;}
  const stamp=draftReviewed?'Analyst marked draft as personally reviewed; not independently verified.':'Unreviewed analytical draft.';
  download('tacitus-brief.md',stamp+'\\n\\n'+draftText,'text/markdown');
 });
 el('p','Draft edits are local and reset when the case is analyzed again. Export before changing the case.',result);
}
function renderReasoning(){
 if(!report.relationships.length&&!report.hypotheses.length)return;
 const panel=el('section','',result);panel.className='relationship-list';
 el('h3','Explicit political relationships (analyst-entered)',panel);
 for(const r of report.relationships.slice(0,50)){
  const a=el('article','',panel);el('h3',r.fromName+' → '+r.toName,a);
  el('p',r.kind+' · '+r.status+' · '+r.description,a);el('p','Evidence: '+r.evidence.join(', '),a);
 }
 el('h3','Competing hypotheses and disconfirming evidence',panel);
 for(const h of report.hypotheses.slice(0,50)){
  const a=el('article','',panel);el('h3',h.id+' · '+h.statement,a);el('p','Analyst judgment: '+h.status,a);
  el('p','Support: '+(h.support.join(', ')||'none')+' | Counter: '+(h.counter.join(', ')||'none')+' | Uncertain: '+(h.uncertain.join(', ')||'none'),a);
  el('p','Indicator: '+h.indicator,a);
 }
 if(report.relationships.length>50||report.hypotheses.length>50)el('p','Display limited to 50 records per category; full data in case export.',panel);
}
function renderDiagnostics(){
 const panel=el('section','',result);panel.className='relationship-list diagnostics';
 const coverage=evidenceCoverage(current);
 el('h3','Evidence coverage',panel);
 el('p',coverage.used+' of '+coverage.total+' evidence records linked to analytical records; '+coverage.unknownOrigins+' unknown-origin records.',panel);
 if(coverage.unlinked.length)el('p','Unlinked: '+coverage.unlinked.slice(0,25).join(', ')+(coverage.unlinked.length>25?' …':''),panel);
 if(active==='frames'){
  const m=frameMatrix(current);
  if(m.rows.length&&m.actors.length){
   el('h3','Actor × frame (claim counts, not prevalence)',panel);
   const wrap=el('div','',panel);wrap.className='table-scroll';
   const table=el('table','',wrap),head=el('tr','',el('thead','',table));el('th','Frame',head);
   for(const a of m.actors.slice(0,12)){const h=el('th',a.name+' ('+a.id+')',head);h.scope='col';}
   const body=el('tbody','',table);
   for(const row of m.rows.slice(0,30)){const tr=el('tr','',body);el('th',row.frame,tr).scope='row';for(const n of row.counts.slice(0,12))el('td',String(n),tr);}
   if(m.actors.length>12||m.rows.length>30)el('p','Matrix limited to first 12 actors and 30 frames; full case remains available in export.',panel);
  }
 }
 if(active==='scenarios')for(const s of current.scenarios.slice(0,30)){
  el('h3',s.name+' — sensitivity to adaptation',panel);
  for(const row of sensitivity(s)){const label=el('p',row.adaptation+'% offset → '+row.residual+'% residual exposure',panel);const meter=el('meter','',label);meter.min=0;meter.max=100;meter.value=row.residual;meter.setAttribute('aria-label',row.residual+' percent residual exposure');}
 }
 if(active==='dependencies')for(const d of current.dependencies.slice(0,30)){
  el('h3',d.consumer+' / '+d.resource+' — isolated supplier loss',panel);
  for(const row of supplierExposure(d).slice(0,30)){const label=el('p',row.name+' · '+row.share+'% share; '+row.remaining+'% baseline supply remains before substitution',panel);const meter=el('meter','',label);meter.min=0;meter.max=100;meter.value=row.share;meter.setAttribute('aria-label',row.share+' percent supplier share');}
 }
}
$('export-capsule').addEventListener('click',()=>{try{download('tacitus-capsule.json',JSON.stringify(makeCapsule(parsedCase()),null,2),'application/json');}catch(e){fail(e);}});
$('export-graph').addEventListener('click',()=>{try{const raw=JSON.stringify(exportGraph(parsedCase()),null,2);if(new TextEncoder().encode(raw).length>5000000)throw Error('Graph exceeds 5 MB');download('tacitus-evidence-graph.json',raw,'application/json');}catch(e){fail(e);}});
fields();setCase(emptyCase());

$('export-grammar').addEventListener('click',()=>{try{const raw=JSON.stringify(exportConflictGrammar(parsedCase()),null,2);if(new TextEncoder().encode(raw).length>5000000)throw Error('Grammar exceeds 5 MB');download('tacitus-conflict-grammar.json',raw,'application/json');}catch(e){fail(e);}});
