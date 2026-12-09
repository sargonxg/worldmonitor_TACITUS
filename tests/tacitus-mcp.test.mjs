// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createSession } from '../server/tacitus/protocol.mjs';
import { SAMPLE } from '../public/tacitus/core.mjs';
const call=(h,id,method,params)=>h({jsonrpc:'2.0',id,method,params});
const init=h=>call(h,1,'initialize',{protocolVersion:'2025-03-26'});
test('initialization and independent tool namespace',()=>{
 const h=createSession();assert.equal(call(h,0,'tools/list').error.code,-32002);
 assert.equal(init(h).result.serverInfo.name,'tacitus-observatory');
 assert.equal(h({jsonrpc:'2.0',method:'notifications/initialized'}),null);
 assert.equal(call(h,2,'tools/list').result.tools.length,5);
});
test('all five case tools return structured JSON text',()=>{
 const h=createSession();init(h);
 for(const t of call(h,2,'tools/list').result.tools){
  const r=call(h,3,'tools/call',{name:t.name,arguments:{case:SAMPLE}});
  assert.equal(r.result.isError,undefined);assert.doesNotThrow(()=>JSON.parse(r.result.content[0].text));
 }
});
test('invalid and unknown tools are rejected',()=>{
 const h=createSession();init(h);
 assert.equal(call(h,2,'tools/call',{name:'missing'}).error.code,-32602);
 assert.equal(call(h,3,'tools/call',{name:'tacitus_validate_case',arguments:{case:{}}}).result.isError,true);
 assert.equal(call(h,4,'tools/call',{name:'tacitus_analyze_case',arguments:{case:SAMPLE,extra:true}}).result.isError,true);
});
test('actual stdio framing, notifications, parse error recovery',()=>{
 const msgs=[JSON.stringify({jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-03-26'}}),JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'}),'{bad',JSON.stringify({jsonrpc:'2.0',id:2,method:'tools/list'})];
 const child=spawnSync(process.execPath,['server/tacitus/stdio.mjs'],{input:msgs.join('\n')+'\n',encoding:'utf8',timeout:5000});
 assert.equal(child.status,0,child.stderr);
 const lines=child.stdout.trim().split('\n').map(x=>JSON.parse(x));
 assert.equal(lines.length,3);assert.equal(lines[1].error.code,-32700);assert.equal(lines[2].result.tools.length,5);
});
