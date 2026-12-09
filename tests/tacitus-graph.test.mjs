// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import {SAMPLE} from '../public/tacitus/core.mjs';
import {exportGraph,makeCapsule,openCapsule,actorNetwork} from '../public/tacitus/graph.mjs';
const fixture=()=>{
 const c=structuredClone(SAMPLE);
 c.relationships=[{id:'R1',from:'A1',to:'A2',kind:'negotiation',status:'declared',description:'Fictional relationship',evidence:['E3']}];
 c.hypotheses=[{id:'H1',statement:'Compromise',status:'open',indicator:'Agreement signed',support:['E1'],counter:['E2'],uncertain:['E3']}];
 return c;
};
test('graph has no dangling edges and preserves counterevidence',()=>{
 const g=exportGraph(fixture());const ids=new Set(g.nodes.map(n=>n.id));
 assert.equal(ids.size,g.nodes.length);assert.ok(g.edges.every(e=>ids.has(e.from)&&ids.has(e.to)));
 assert.ok(g.edges.some(e=>e.from==='hypothesis:H1'&&e.to==='evidence:E2'&&e.type==='analyst_counterevidence'));
});
test('capsule round trip preserves data and rejects wrong version',()=>{
 const c=fixture(),p=makeCapsule(c);assert.deepEqual(openCapsule(p),c);
 assert.throws(()=>openCapsule({...p,version:2}));p.case.title='Changed';assert.notEqual(c.title,p.case.title);
});
test('network only uses explicit relationships, supports selected actor',()=>{
 assert.deepEqual(actorNetwork(SAMPLE).edges,[]);
 const c=fixture(),n=actorNetwork(c,'A1');assert.equal(n.nodes.length,2);assert.equal(n.edges.length,1);
 assert.equal(actorNetwork(c,'missing').edges.length,0);
});
test('cross-category identifiers are namespaced',()=>{
 const c=fixture();c.claims[0].id='A1';const g=exportGraph(c);
 assert.ok(g.nodes.some(n=>n.id==='actor:A1'));assert.ok(g.nodes.some(n=>n.id==='claim:A1'));
});
