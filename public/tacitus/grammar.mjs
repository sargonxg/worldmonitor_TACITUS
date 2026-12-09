// SPDX-License-Identifier: AGPL-3.0-only
import { exportGraph } from './graph.mjs';

// Preserve case-local identities and citation edges, without guessing events,
// commitments or leverage from a source headline or an economic dependency.
export function exportConflictGrammar(c) {
  const graph = exportGraph(c);
  const nodes = graph.nodes.map(n=>({...n,layer:n.type==='evidence'?'grounding':n.type==='hypothesis'?'reasoning':'context'}));
  const edges = graph.edges.slice();
  const add = (id,type,label,record)=>nodes.push({id,type,label,record,layer:'context'});
  const edge = (from,to,type)=>edges.push({from,to,type});
  for (const a of c.actors) {
    for (const type of ['interest','constraint']) {
      const id=type+':'+a.id;
      add(id,type,a[type],{actor:a.id,basis:a.status,text:a[type]});
      edge('actor:'+a.id,id,'has_'+type);
      for(const e of new Set(a.evidence))edge(id,'evidence:'+e,'cites');
    }
  }
  const frames=new Map();
  for(const claim of c.claims) {
    if(!frames.has(claim.frame)) {
      const id='narrative:'+String(frames.size+1);
      frames.set(claim.frame,id);
      add(id,'narrative',claim.frame,{basis:'analyst-coded frame'});
    }
    edge('claim:'+claim.id,frames.get(claim.frame),'coded_as');
  }
  return {schema:'tacitus.conflict-grammar',version:1,title:c.title,
    nodes,edges,unmodelled:['leverage','commitment','event'],
    limitations:['Case-local identity only','Narrative labels are analyst coded','Publication date is not event date','No independent verification of source assertions']};
}
