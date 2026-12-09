// SPDX-License-Identifier: AGPL-3.0-only
// Inventory upstream references, never modify files or print credentials.
import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';

const extensions=new Set(['.ts','.tsx','.js','.mjs','.cjs','.mts','.html','.css','.svg','.json','.jsonc','.md','.mdx','.yaml','.yml','.toml','.xml','.txt','.webmanifest','.rs']);
const roots=/^(?:src\/|api\/|server\/|public\/|docs\/|scripts\/|shared\/|src-tauri\/|\.github\/workflows\/|packages\/|cli\/|sdk\/|index\.html$|package\.json$|vercel\.json$|README\.md$)/;
const upstream=/(?:https?:\/\/)?(?:[a-z0-9-]+\.)*worldmonitor\.app\b|https?:\/\/github\.com\/koala73\/worldmonitor\b|(?:ui|worldmonitor):\/\/worldmonitor\b|worldmonitor:\/\/[a-z0-9_/-]+|@worldmonitorai\b/gi;

export function classify(line,match){
 const low=line.toLowerCase();
 if(match.toLowerCase().includes('github.com/koala73/worldmonitor'))return 'upstream-source-review';
 if(/(?:original|upstream|attribution|credit|based on|not affiliated)/i.test(line))return 'attribution-review';
 if(/(?:oauth|auth|clerk|token|billing|checkout|stripe|dodo|session|cookie|secret|credential|signing)/i.test(low))return 'auth-billing-security';
 if(/(?:api|proxy|relay|worker|telemetry|analytics|sentry|convex|abacus|bootstrap|websocket)/i.test(low))return 'infrastructure-review';
 if(/(?:mcp|ui:\/\/|worldmonitor:\/\/)/i.test(low))return 'protocol-discovery-review';
 return 'public-link-review';
}
export function scanText(path,source){
 const out=[];
 for(const [i,line] of source.split(/\r?\n/).entries()){
  for(const m of line.matchAll(upstream)){
   // Emit only file path, line, category and normalized matched origin; never line text or queries.
   out.push({path,line:i+1,category:classify(line,m[0]),reference:m[0].toLowerCase()});
  }
 }
 return out;
}
export function audit(root=process.cwd()){
 const paths=execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8',maxBuffer:64*1024*1024}).split('\0').filter(Boolean);
 const findings=[],skipped=[];
 for(const path of paths){
  if(!roots.test(path)||!extensions.has(extname(path))||/\/(?:node_modules|dist|vendor)\//.test(path)||/\.env(?:\.|$)/.test(path)||/lock\.json$/.test(path))continue;
  try{
   const full=root+'/'+path;if(statSync(full).size>2_000_000){skipped.push(path);continue;}
   findings.push(...scanText(path,readFileSync(full,'utf8')));
  }catch{skipped.push(path);}
 }
 const counts={};for(const x of findings)counts[x.category]=(counts[x.category]??0)+1;
 return {total:findings.length,counts,skipped,findings};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)process.stdout.write(JSON.stringify(audit(),null,2)+'\n');
