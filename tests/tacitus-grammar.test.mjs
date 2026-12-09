// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE } from '../public/tacitus/core.mjs';
import { exportConflictGrammar } from '../public/tacitus/grammar.mjs';
test('all grammar edges resolve; actor interests and constraints inherit citations',()=>{
 const g=exportConflictGrammar(SAMPLE),ids=new Set(g.nodes.map(n=>n.id));
 assert.equal(ids.size,g.nodes.length);
 assert.ok(g.edges.every(e=>ids.has(e.from)&&ids.has(e.to)));
 assert.ok(g.edges.some(e=>e.from==='interest:A1'&&e.to==='evidence:E1'));
 assert.ok(g.nodes.some(n=>n.id==='constraint:A1'&&n.record.basis==='declared'));
 assert.deepEqual(g.unmodelled,['leverage','commitment','event']);
});
test('frame labels group claims without merging same-name actors or altering the case',()=>{
 const c=structuredClone(SAMPLE);c.actors[1].name=c.actors[0].name;c.claims[1].frame=c.claims[0].frame;
 const before=JSON.stringify(c),g=exportConflictGrammar(c);
 assert.equal(g.nodes.filter(n=>n.type==='actor').length,2);
 assert.equal(g.nodes.filter(n=>n.type==='narrative').length,1);
 assert.equal(g.edges.filter(e=>e.type==='coded_as').length,2);
 assert.equal(JSON.stringify(c),before);
});
