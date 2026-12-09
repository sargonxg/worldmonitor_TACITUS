// SPDX-License-Identifier: AGPL-3.0-only
import { createSession } from './protocol.mjs';
const handle=createSession();
const MAX=1_100_000;
let chunks=[],size=0,discard=false;
function emit(result){if(result!==null)process.stdout.write(JSON.stringify(result)+'\n');}
function append(bytes){
 if(discard)return;
 size+=bytes.length;
 if(size>MAX){chunks=[];discard=true;return;}
 chunks.push(bytes);
}
function finish(){
 if(discard)emit({jsonrpc:'2.0',id:null,error:{code:-32600,message:'Request exceeds byte limit'}});
 else if(size){
  try{emit(handle(JSON.parse(Buffer.concat(chunks,size).toString('utf8'))));}
  catch{emit({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}});}
 }
 chunks=[];size=0;discard=false;
}
process.stdin.on('data',chunk=>{
 let start=0;
 for(let i=0;i<chunk.length;i++)if(chunk[i]===10){append(chunk.subarray(start,i));finish();start=i+1;}
 append(chunk.subarray(start));
});
process.stdin.on('end',()=>{if(size||discard)finish();});
