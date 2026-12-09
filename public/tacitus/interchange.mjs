// SPDX-License-Identifier: AGPL-3.0-only
import { validate } from './core.mjs';

export function emptyCase(title = 'New case') {
  return {version:1,title,evidence:[],actors:[],claims:[],dependencies:[],scenarios:[]};
}
export function nextId(items,prefix) {
  const used = new Set(items.map(x=>x.id));
  let i=1;
  while(used.has(prefix+i)) i++;
  return prefix+i;
}
function canonical(value) {
  if(typeof value !== 'string') throw Error('Missing article URL');
  const u = new URL(value);
  if(!['http:','https:'].includes(u.protocol) || u.username || u.password) throw Error('Unsafe article URL');
  u.hash='';
  for(const key of [...u.searchParams.keys()]) {
    if(/^utm_/i.test(key) || ['fbclid','gclid'].includes(key.toLowerCase())) u.searchParams.delete(key);
  }
  u.searchParams.sort();
  return u.href;
}
// The upstream NewsItem shape is serialized by rss.ts. No fetches are made.
export function importNews(c,items) {
  validate(c);
  if(!Array.isArray(items) || items.length>250) throw Error('Expected an array of at most 250 news records.');
  const result=JSON.parse(JSON.stringify(c));
  const rejected=[];let added=0,duplicates=0;
  const known=new Set();
  for(const e of c.evidence) if(e.url) { try {known.add(canonical(e.url));} catch {} }
  for(let i=0;i<items.length;i++) {
    try {
      const n=items[i];
      if(!n || typeof n.title!=='string' || !n.title.trim() || typeof n.source!=='string' || !n.source.trim()) throw Error('Missing title/source');
      if(n.pubDateMissing===true || typeof n.pubDate!=='string' || !Number.isFinite(Date.parse(n.pubDate))) throw Error('Publication date missing or synthesized');
      const url=canonical(n.link);
      if(known.has(url)){duplicates++;continue;}
      if(result.evidence.length>=1000) throw Error('Evidence capacity reached');
      const publisher=typeof n.publisher==='string' && n.publisher.trim()?n.publisher.trim():n.source.trim();
      result.evidence.push({id:nextId(result.evidence,'E'),source:n.title.trim(),publisher,origin:'unverified-import-origin',date:new Date(n.pubDate).toISOString(),excerpt:'Headline only (not independently verified): '+n.title.trim(),url});
      known.add(url);added++;
    } catch(e){rejected.push({index:i,reason:e.message});}
  }
  validate(result);
  return {case:result,added,duplicates,rejected};
}
