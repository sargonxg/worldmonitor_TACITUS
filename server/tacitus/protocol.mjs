// SPDX-License-Identifier: AGPL-3.0-only
// Local-only, deterministic MCP server; does not proxy upstream hosted tools.
import { validate, analyze } from '../../public/tacitus/core.mjs';
import { frameMatrix, sensitivity, supplierExposure } from '../../public/tacitus/diagnostics.mjs';
import { exportConflictGrammar } from '../../public/tacitus/grammar.mjs';
const VERSION='0.7.0';
const protocols=['2025-03-26','2025-06-18','2025-11-25'];
const tools=[
 ['validate_case','Validate the supplied Observatory v1 case; does not verify source truth.'],
 ['analyze_case','Produce evidence-linked actor, frame, dependency, scenario and draft briefing results.'],
 ['compare_frames','Count recorded claims by actor and narrative frame; not prevalence.'],
 ['scenario_sensitivity','Calculate conditional exposure for each scenario across adaptation levels; not a forecast.'],
 ['dependency_stress','Calculate isolated supplier loss before substitution.'],
 ['export_conflict_grammar','Export grounding, context and reasoning graph; explicitly identify unmodelled primitives.']
].map(([name,description])=>({name:'tacitus_'+name,description,inputSchema:{type:'object',properties:{case:{type:'object',description:'Observatory version 1 case JSON'}},required:['case'],additionalProperties:false},annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}}));
const error=(id,code,message)=>({jsonrpc:'2.0',id,error:{code,message}});
const ok=(id,result)=>({jsonrpc:'2.0',id,result});
export function createSession(){
 let initialized=false;
 return function handle(req){
  if(!req||typeof req!=='object'||Array.isArray(req)||req.jsonrpc!=='2.0'||typeof req.method!=='string')return error(null,-32600,'Invalid Request');
  const hasId=Object.prototype.hasOwnProperty.call(req,'id');
  if(!hasId)return null; // notifications never produce a response
  const id=req.id;
  if(typeof id!=='string'&&typeof id!=='number')return error(null,-32600,'Invalid request ID');
  if(req.method==='initialize'){
   const requested=req.params?.protocolVersion;
   if(typeof requested!=='string')return error(id,-32602,'protocolVersion required');
   initialized=true;
   return ok(id,{protocolVersion:protocols.includes(requested)?requested:protocols.at(-1),capabilities:{tools:{listChanged:false}},serverInfo:{name:'tacitus-observatory',version:VERSION},instructions:'Local deterministic case tools. Do not treat claims as verified facts or conditional arithmetic as forecasts.'});
  }
  if(req.method==='ping')return ok(id,{});
  if(!initialized)return error(id,-32002,'Initialize first');
  if(req.method==='tools/list')return ok(id,{tools});
  if(req.method!=='tools/call')return error(id,-32601,'Method not found');
  const name=req.params?.name,args=req.params?.arguments;
  if(!tools.some(t=>t.name===name))return error(id,-32602,'Unknown tool');
  try{
   if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>k!=='case'))throw Error('Supply only the case argument');
   const c=args.case;
   if(Buffer.byteLength(JSON.stringify(c)??'')>1_000_000)throw Error('Case exceeds 1 MB');
   validate(c);
   let value;
   switch(name){
    case 'tacitus_validate_case':value={valid:true,evidenceCount:c.evidence.length,notice:'Structural validation only; evidence is not independently verified.'};break;
    case 'tacitus_analyze_case':value=analyze(c);break;
    case 'tacitus_compare_frames':value=frameMatrix(c);break;
    case 'tacitus_scenario_sensitivity':value={notice:'Conditional calculations, not forecasts',scenarios:c.scenarios.map(s=>({id:s.id,name:s.name,assumption:s.assumption,evidence:s.evidence,rows:sensitivity(s)}))};break;
    case 'tacitus_export_conflict_grammar':value=exportConflictGrammar(c);break;
    case 'tacitus_dependency_stress':value={notice:'Isolated supplier loss before substitution',dependencies:c.dependencies.map(d=>({id:d.id,consumer:d.consumer,resource:d.resource,evidence:d.evidence,rows:supplierExposure(d)}))};break;
   }
   const content=JSON.stringify(value);
   if(Buffer.byteLength(content)>2_000_000)throw Error('Result exceeds 2 MB; reduce the case.');
   return ok(id,{content:[{type:'text',text:content}]});
  }catch(e){return ok(id,{isError:true,content:[{type:'text',text:String(e.message)}]});}
 };
}
