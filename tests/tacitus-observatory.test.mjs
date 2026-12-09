// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';import assert from 'node:assert/strict';import {analyze,validate,SAMPLE} from '../public/tacitus/core.mjs';
const copy=()=>structuredClone(SAMPLE);
test('five deterministic analytical outputs',()=>{const r=analyze(copy());assert.equal(r.actors.length,2);assert.equal(r.frames.length,2);assert.equal(r.dependencies[0].hhi,4450);assert.equal(r.scenarios[0].residualExposurePct,18);assert.match(r.brief,/\[E1\]/);assert.deepEqual(r,analyze(copy()));});
test('reject missing references, unsafe URL, invalid percentage, and duplicate ID',()=>{for(const mutate of [c=>c.claims[0].evidence=['missing'],c=>c.evidence[0].url='javascript:alert(1)',c=>c.dependencies[0].suppliers[0].share=90,c=>c.scenarios[0].adaptation=101,c=>c.actors.push(c.actors[0])]){const c=copy();mutate(c);assert.throws(()=>validate(c));}});
test('syndication origin counted once',()=>{const c=copy();c.evidence.push({...c.evidence[0],id:'E4',publisher:'Other outlet'});c.actors[0].evidence.push('E4');assert.equal(analyze(c).actors[0].distinctOrigins,1);});
test('empty case is explicitly empty',()=>{const r=analyze({version:1,title:'Empty',actors:[],claims:[],dependencies:[],scenarios:[],evidence:[]});assert.equal(r.evidenceCount,0);assert.deepEqual(r.actors,[]);});
