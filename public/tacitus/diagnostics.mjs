// SPDX-License-Identifier: AGPL-3.0-only
// Deterministic diagnostics for already validated cases; not political forecasts.
export function sensitivity(s) {
  const offsets = [...new Set([0,25,50,75,100,s.adaptation])].sort((a,b)=>a-b);
  return offsets.map(adaptation=>({adaptation,residual:Number((s.disruption*(1-adaptation/100)).toFixed(2))}));
}
export function supplierExposure(d) {
  return [...d.suppliers].sort((a,b)=>b.share-a.share||a.name.localeCompare(b.name)).map(s=>({name:s.name,share:s.share,remaining:Number((100-s.share).toFixed(2))}));
}
export function frameMatrix(c) {
  const actors=c.actors.map(a=>({id:a.id,name:a.name}));
  const frames=[...new Set(c.claims.map(x=>x.frame))].sort();
  const counts=new Map();
  for(const claim of c.claims){
    if(!counts.has(claim.frame)) counts.set(claim.frame,new Map());
    const row=counts.get(claim.frame);
    row.set(claim.actor,(row.get(claim.actor)||0)+1);
  }
  return {actors,rows:frames.map(frame=>({frame,counts:actors.map(a=>counts.get(frame)?.get(a.id)||0)}))};
}
export function evidenceCoverage(c) {
  const used=new Set([...c.actors,...c.claims,...c.dependencies,...c.scenarios,...(c.relationships??[])].flatMap(x=>x.evidence));
  for(const h of c.hypotheses??[])for(const id of [...h.support,...h.counter,...h.uncertain])used.add(id);
  const unknown=c.evidence.filter(e=>['unknown','unverified-import-origin'].includes(e.origin.trim().toLowerCase())).length;
  return {total:c.evidence.length,used:c.evidence.filter(e=>used.has(e.id)).length,unlinked:c.evidence.filter(e=>!used.has(e.id)).map(e=>e.id),unknownOrigins:unknown};
}
