// SPDX-License-Identifier: AGPL-3.0-only
// Derived analytical views; no network calls or inference of political relationships.
export function evidenceTimeline(c,query='',order='newest') {
 const q=query.trim().toLowerCase();
 const direction=order==='oldest'?1:-1;
 return c.evidence.filter(e=>!q||[e.id,e.source,e.publisher,e.origin,e.excerpt].some(s=>s.toLowerCase().includes(q)))
   .slice().sort((a,b)=>direction*(Date.parse(a.date)-Date.parse(b.date))||a.id.localeCompare(b.id));
}
export function actorEvidenceLinks(c) {
 const links=[];
 const actors=c.actors;
 for(let i=0;i<actors.length;i++){
  const a=actors[i], refs=new Set(a.evidence);
  for(let j=i+1;j<actors.length;j++){
   const b=actors[j], evidence=[...new Set(b.evidence.filter(id=>refs.has(id)))].sort();
   if(evidence.length) links.push({left:a.id,leftName:a.name,right:b.id,rightName:b.name,evidence});
   // Keep the browser view bounded on dense cases.
   if(links.length>=500) return links;
  }
 }
 return links;
}
