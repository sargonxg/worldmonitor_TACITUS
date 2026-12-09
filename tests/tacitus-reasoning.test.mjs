// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE, validate, analyze } from '../public/tacitus/core.mjs';
import { evidenceCoverage } from '../public/tacitus/diagnostics.mjs';
function fixture(){
 const c=structuredClone(SAMPLE);
 c.relationships=[{id:'R1',from:'A1',to:'A2',kind:'negotiation',status:'declared',description:'Fictional negotiation',evidence:['E3']}];
 c.hypotheses=[{id:'H1',statement:'Parties reach compromise',indicator:'Agreement signed',status:'open',support:['E1'],counter:['E2'],uncertain:['E3']}];
 return c;
}
test('explicit relations and counterevidence appear in analysis and brief',()=>{
 const r=analyze(fixture());assert.equal(r.relationships[0].fromName,'Importer A');assert.equal(r.relationships[0].toName,'Supplier B');assert.deepEqual(r.hypotheses[0].counter,['E2']);assert.match(r.brief,/Competing hypotheses/);
});
test('invalid actors, self edges, unsupported evidence and invalid statuses are rejected',()=>{
 for(const change of [c=>c.relationships[0].to='missing',c=>c.relationships[0].to='A1',c=>c.hypotheses[0].counter=['missing'],c=>c.hypotheses[0].status='certain']){
  const c=fixture();change(c);assert.throws(()=>validate(c));
 }
});
test('old version 1 files remain valid; reasoning-only references count as used',()=>{
 assert.deepEqual(analyze(SAMPLE).relationships,[]);
 const c=fixture();c.evidence.push({...c.evidence[0],id:'E4'});c.hypotheses[0].counter.push('E4');
 assert.equal(evidenceCoverage(c).used,4);
});
