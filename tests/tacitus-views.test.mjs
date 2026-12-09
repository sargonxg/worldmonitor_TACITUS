// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import {evidenceTimeline,actorEvidenceLinks} from '../public/tacitus/views.mjs';
import {SAMPLE} from '../public/tacitus/core.mjs';
test('timeline sorts and searches without mutating the case',()=>{
 assert.deepEqual(evidenceTimeline(SAMPLE).map(e=>e.id),['E3','E2','E1']);
 assert.deepEqual(evidenceTimeline(SAMPLE,'','oldest').map(e=>e.id),['E1','E2','E3']);
 assert.deepEqual(evidenceTimeline(SAMPLE,'statistical').map(e=>e.id),['E2']);
 assert.equal(SAMPLE.evidence[0].id,'E1');
});
test('shared evidence is explicit and not an inferred political edge',()=>{
 const c=structuredClone(SAMPLE);assert.deepEqual(actorEvidenceLinks(c),[]);
 c.actors[1].evidence.push('E1','E1');
 assert.deepEqual(actorEvidenceLinks(c),[{left:'A1',leftName:'Importer A',right:'A2',rightName:'Supplier B',evidence:['E1']}]);
});
