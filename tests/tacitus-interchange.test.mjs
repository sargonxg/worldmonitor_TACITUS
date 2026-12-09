// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyCase, nextId, importNews } from '../public/tacitus/interchange.mjs';
const item={title:'Headline',source:'Feed',publisher:'Outlet',link:'https://example.org/a?utm_source=x',pubDate:'2026-12-09T12:00:00Z'};
test('news import retains publisher, date and headline-only limitation without changing input',()=>{
 const c=emptyCase();const r=importNews(c,[item]);assert.equal(c.evidence.length,0);assert.equal(r.added,1);assert.equal(r.case.evidence[0].publisher,'Outlet');assert.match(r.case.evidence[0].excerpt,/Headline only/);assert.equal(r.case.evidence[0].origin,'unverified-import-origin');assert.equal(r.case.evidence[0].url,'https://example.org/a');
});
test('duplicates and synthesized dates are handled explicitly',()=>{
 const r=importNews(emptyCase(),[item,{...item,link:'https://example.org/a#x'},{...item,link:'https://example.org/b',pubDateMissing:true},{...item,link:'javascript:alert(1)'}]);assert.equal(r.added,1);assert.equal(r.duplicates,1);assert.equal(r.rejected.length,2);
});
test('reimport does not duplicate existing case evidence',()=>{const c=importNews(emptyCase(),[item]).case;assert.equal(importNews(c,[item]).duplicates,1);});
test('invalid input and collision-free IDs',()=>{assert.throws(()=>importNews(emptyCase(),{}));assert.equal(nextId([{id:'E1'},{id:'E3'}],'E'),'E2');});
