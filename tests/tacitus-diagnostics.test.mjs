// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE } from '../public/tacitus/core.mjs';
import { sensitivity, supplierExposure, frameMatrix, evidenceCoverage } from '../public/tacitus/diagnostics.mjs';
test('scenario sensitivity includes baseline and boundaries without treating duration as a coefficient',()=>{
 const s=SAMPLE.scenarios[0],r=sensitivity(s);
 assert.deepEqual(r[0],{adaptation:0,residual:30});
 assert.deepEqual(r.find(x=>x.adaptation===40),{adaptation:40,residual:18});
 assert.deepEqual(r.at(-1),{adaptation:100,residual:0});
 assert.deepEqual(sensitivity({...s,months:12}),r);
});
test('supplier loss arithmetic does not mutate the original',()=>{
 const d=structuredClone(SAMPLE.dependencies[0]);d.suppliers.reverse();
 assert.deepEqual(supplierExposure(d)[0],{name:'Supplier B',share:60,remaining:40});
 assert.equal(d.suppliers[0].name,'Supplier D');
});
test('frame counts are keyed by actor identity, not label',()=>{
 const c=structuredClone(SAMPLE);c.actors[1].name=c.actors[0].name;
 const matrix=frameMatrix(c);
 assert.deepEqual(matrix.rows.map(x=>x.counts),[[0,1],[1,0]]);
});
test('coverage reports unlinked and unknown-origin evidence',()=>{
 const c=structuredClone(SAMPLE);c.evidence.push({...c.evidence[0],id:'E4',origin:'unknown'});
 assert.deepEqual(evidenceCoverage(c),{total:4,used:3,unlinked:['E4'],unknownOrigins:1});
});
