import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { isExplicitPublisherArticleUrl as isPublisherArticleUrl, cleanDiscoveryText } from '../js/discovery-kind.mjs';
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
export const SEARCH_PACKS = [
  ['오해원 NMIXX','해원 엔믹스','NMIXX Haewon news','Haewon NMIXX news','오해원 근황','Haewon latest news'],
  ['Haewon NMIXX interview','오해원 인터뷰','NMIXX Haewon magazine','Haewon NMIXX editorial','해원 화보 인터뷰','Haewon brand campaign'],
  ['오해원 방송','해원 엔믹스 기사','NMIXX Haewon appearance','Haewon NMIXX event','오해원 예능 출연','Haewon broadcast appearance'],
  ['오해원 사진','NMIXX Haewon photos','해원 팬사이트 프리뷰','Haewon fansite preview','site:newsis.com 오해원','site:newsis.com 엔믹스 해원'],
  ['오해원 팬미팅 기사','NMIXX Haewon festival','Haewon stage appearance news','해원 공연 행사','NMIXX Haewon showcase','Haewon public schedule'],
  ['NMIXX Haewon Japan news','오해원 해외 활동','Haewon international interview','엔믹스 해원 활동 소식','Haewon radio appearance','NMIXX Haewon television'],
  ['site:youtube.com/watch NMIXX HAEWON fancam','site:youtube.com/watch 엔믹스 해원 직캠','site:youtube.com/watch 오해원 직캠','NMIXX HAEWON concert fancam','엔믹스 해원 콘서트 직캠','Haewon NMIXX focus cam fancam']
];
export const PHOTO_SEARCH_PACK_INDEX = 3;
export const VIDEO_SEARCH_PACK_INDEX = 6;
export const SEARCHES = SEARCH_PACKS.flat();
export function getDailySearches(day = new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Seoul'}), runSlot = Number(new Date().toLocaleString('en-US',{timeZone:'Asia/Seoul',hour:'2-digit',hourCycle:'h23'})), eventName = '', scheduleExpression = '', searchPackInput = '') {
  const dayNumber = Math.floor(Date.parse(day+'T00:00:00Z') / 86400000);
  const requestedSlot = Number(runSlot);
  // Keep the existing two-slot test/API contract (0=morning, 1=evening),
  // while allowing production to pass the actual KST hour.
  const hour = requestedSlot === 0 ? 8 : requestedSlot === 1 ? 13 : requestedSlot;
  // Dedicated dispatchers select photo and video packs explicitly. Hourly
  // schedule runs always remain on the rotating editorial packs.
  if (eventName === 'workflow_dispatch' && searchPackInput === 'photo') return SEARCH_PACKS[PHOTO_SEARCH_PACK_INDEX];
  if (eventName === 'workflow_dispatch' && searchPackInput === 'video') return SEARCH_PACKS[VIDEO_SEARCH_PACK_INDEX];
  const slot = hour >= 12 ? 1 : 0;
  const editorialPacks = SEARCH_PACKS.filter((_, index) => index !== 3 && index !== VIDEO_SEARCH_PACK_INDEX);
  const index = ((dayNumber * 2 + slot) % editorialPacks.length + editorialPacks.length) % editorialPacks.length;
  return editorialPacks[index];
}
function decode(value=''){
 return value.replace(/<!\[CDATA\[(.*?)\]\]>/gs,'$1').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
}
function tag(raw,tagName){
 const m=raw.match(new RegExp('<'+tagName+'>([\\s\\S]*?)</'+tagName+'>','i'));
 return m?decode(m[1]):'';
}
function attr(tag,name){
 for(const match of String(tag).matchAll(/([^\s=]+)\s*=\s*(["'])(.*?)\2/gs)){
  if(match[1].toLowerCase()===String(name).toLowerCase())return decode(match[3]);
 }
 return '';
}
function resolveImageUrl(value,baseUrl=''){
 try{const url=baseUrl?new URL(decode(String(value||'')),baseUrl):new URL(decode(String(value||'')));if(url.protocol!=='https:'||url.username||url.password||/(?:logo|avatar|icon|favicon)/i.test(url.pathname))return '';url.hash='';return url.href;}catch{return '';}
}
function dedupeImageCandidates(candidates,limit=12){
 const seen=new Set(),out=[];
 for(const candidate of candidates){const url=resolveImageUrl(candidate.url,candidate.baseUrl);if(!url||seen.has(url))continue;seen.add(url);out.push({url,source:candidate.source,priority:Number(candidate.priority||99)});}
 return out.sort((a,b)=>a.priority-b.priority).slice(0,limit);
}
export function extractRssThumbnailCandidates(raw='',description='',baseUrl=''){
 const candidates=[];
 for(const match of String(raw).matchAll(/<(?:media:thumbnail|media:content|enclosure)\b[^>]*>/gi)){
  const tagText=match[0],name=tagText.match(/^<\s*([^\s>]+)/)?.[1]?.toLowerCase()||'rss-media';
  const url=attr(tagText,'url')||attr(tagText,'href'),type=attr(tagText,'type'),medium=attr(tagText,'medium');
  const imageTag=name==='media:thumbnail'||(/^image\//i.test(type))||medium.toLowerCase()==='image';
  if(url&&imageTag)candidates.push({url,source:name,priority:name==='media:thumbnail'?1:name==='media:content'?2:3});
 }
 const html=decode(description||'');
 for(const match of html.matchAll(/<(?:img|source)\b[^>]*>/gi)){
  const tagText=match[0],src=attr(tagText,'src')||attr(tagText,'data-src')||attr(tagText,'data-original')||attr(tagText,'data-lazy-src');
  const srcset=attr(tagText,'srcset');
  const selected=src||srcset.split(',')[0]?.trim().split(/\s+/)[0]||'';
  if(selected)candidates.push({url:selected,source:'rss-description-html',priority:4});
 }
 return dedupeImageCandidates(candidates.map(c=>({...c,baseUrl})),8);
}
export function extractRssThumbnail(raw='',description=''){return extractRssThumbnailCandidates(raw,description)[0]?.url||'';}
export function relevanceScore(title='',description=''){
 const text=(title+' '+description).toLowerCase();
 let score=0;
 if(/오해원|haewon/i.test(text))score+=4;
 if(/해원/i.test(text))score+=2;
 if(/nmixx|엔믹스/i.test(text))score+=2;
 if(/fancam|직캠|인터뷰|interview|stage|무대|shorts|쇼츠/i.test(text))score+=1;
 return score;
}
function isGoogleNewsWrapperUrl(value=''){
 try{const host=new URL(String(value)).hostname.toLowerCase();return host==='news.google.com'||host.endsWith('.news.google.com')||host==='google.com'||host.endsWith('.google.com')||host.endsWith('.googleusercontent.com')||host.endsWith('.gstatic.com');}catch{return true;}
}
export function parseRss(xml,query,now=new Date().toISOString()){
 if(typeof xml!=='string'||!/<rss\b/i.test(xml))throw new Error('RSS 응답이 아닙니다');
 const items=[...xml.matchAll(/<item\b[^>]*>(.*?)<\/item>/gis)].map(([,raw])=>{
  const title=tag(raw,'title'),url=tag(raw,'link'),pub=tag(raw,'pubDate'),description=tag(raw,'description'),sourceTag=raw.match(/<source\b[^>]*>/i)?.[0]||'',source=tag(raw,'source')||'Google News',sourceUrlCandidate=attr(sourceTag,'url');
  const sourceUrl=/^https:\/\//i.test(sourceUrlCandidate)?sourceUrlCandidate:'';
  const guid=tag(raw,'guid'),publisherArticleUrl=isPublisherArticleUrl(url)?url:isPublisherArticleUrl(guid)?guid:'';
  if(!title||!url||!/^https:\/\/\S+/i.test(url))return null;
  const date=pub?new Date(pub):null,publishedAt=date&&!Number.isNaN(date.getTime())?date.toISOString():'';
  const id=createHash('sha256').update(url).digest('hex').slice(0,20);
  const rssImageCandidates=extractRssThumbnailCandidates(raw,description+' '+tag(raw,'content:encoded'),url),thumbnail=rssImageCandidates[0];
  return {id,title,url,publisherArticleUrl,sourceUrl,publishedAt,description:description.slice(0,1200),thumbnailUrl:thumbnail?.url||'',thumbnailSource:thumbnail?.source||'',thumbnailCandidates:rssImageCandidates,sourceName:source,discoverySource:'google-news-rss',query,discoveredAt:now,status:'candidate',relevanceScore:relevanceScore(title,description)};
 }).filter(Boolean);
 return items;
}
export function bingNewsFeedUrl(query){
 return 'https://www.bing.com/news/search?q='+encodeURIComponent(query)+'&format=rss&setmkt=ko-KR';
}
export function extractBingNewsArticleUrl(value=''){
 try{
  const wrapper=new URL(String(value||''));
  const host=wrapper.hostname.toLowerCase();
  if(!['bing.com','www.bing.com'].includes(host)||wrapper.pathname.toLowerCase()!=='/news/apiclick.aspx')return '';
  const destination=wrapper.searchParams.get('url')||'';
  const article=new URL(destination);
  if(article.protocol!=='https:'||article.username||article.password||!article.hostname||article.pathname==='/')return '';
  const articleHost=article.hostname.toLowerCase();
  if(articleHost==='bing.com'||articleHost.endsWith('.bing.com')||articleHost==='google.com'||articleHost.endsWith('.google.com')||articleHost==='googleusercontent.com'||articleHost.endsWith('.googleusercontent.com'))return '';
  article.hash='';
  return article.href;
 }catch{return '';}
}
export function getFeedResponseHost(value=''){
 try{return new URL(String(value||'')).hostname.toLowerCase();}catch{return '';}
}
export function getFeedResponsePath(value=''){
 try{return new URL(String(value||'')).pathname.slice(0,256);}catch{return '';}
}
export function summarizeHtmlResponse(body=''){
 const text=String(body||''),lower=text.toLowerCase();
 const markers=[
  ['captcha',/\bcaptcha\b|recaptcha/i],
  ['robot-check',/\b(?:robot|automated request|are you a robot)\b/i],
  ['access-denied',/access denied|request blocked|forbidden/i],
  ['unusual-traffic',/unusual traffic|automated queries/i],
  ['consent',/cookie consent|consent required|privacy choices/i],
  ['sign-in',/sign in|log in/i],
  ['rate-limit',/too many requests|rate.?limit/i],
  ['challenge',/security check|checking your browser|challenge-platform/i]
 ];
 return {responseBodyBytes:Buffer.byteLength(text,'utf8'),responseBodySha256:createHash('sha256').update(text).digest('hex'),responseSignals:markers.filter(([,pattern])=>pattern.test(lower)).map(([name])=>name)};
}
export function classifyNewsFeedResponse(body='',contentType=''){
 const text=String(body||'').trimStart(),type=String(contentType||'').toLowerCase();
 if(/<rss\b/i.test(text))return 'rss';
 if(/<feed\b/i.test(text)||/application\/(?:atom|atom\+xml)/i.test(type))return 'atom';
 if(/<!doctype\s+html|<html\b/i.test(text)||type.includes('text/html'))return 'html';
 if(!text)return 'empty';
 return 'unknown';
}
export function serializeFeedFailure(row={}){
 const output={query:String(row.query||''),error:String(row.error||'unknown-feed-error'),retryAttempted:row.retryAttempted===true};
 if(Number.isFinite(row.status))output.status=row.status;
 if(row.contentType)output.contentType=String(row.contentType);
 if(row.responseFormat)output.responseFormat=String(row.responseFormat);
 if(row.retryAfter)output.retryAfter=String(row.retryAfter);
 if(row.responseHost)output.responseHost=String(row.responseHost).toLowerCase();
 if(row.redirected===true)output.redirected=true;
 if(row.responsePath)output.responsePath=String(row.responsePath).slice(0,256);
 if(Number.isFinite(row.responseBodyBytes))output.responseBodyBytes=Math.max(0,Math.floor(row.responseBodyBytes));
 if(/^[a-f0-9]{64}$/i.test(String(row.responseBodySha256||'')))output.responseBodySha256=String(row.responseBodySha256).toLowerCase();
 if(Array.isArray(row.responseSignals))output.responseSignals=[...new Set(row.responseSignals.filter(value=>['captcha','robot-check','access-denied','unusual-traffic','consent','sign-in','rate-limit','challenge'].includes(value)))].slice(0,8);
 return output;
}

export function mergeQueryFailureHistory(existing=[],{runId,occurredAt,googleFailures=[],bingFailures=[]}={}){
 const rows=Array.isArray(existing)?existing:[];
 const seen=new Set(rows.map(row=>[row.runId,row.sourceId,row.query].join('|')));
 const additions=[];
 for(const [sourceId,failures] of [['google-news-rss',googleFailures],['bing-news-rss',bingFailures]]){
  for(const row of failures||[]){
   const key=[String(runId),sourceId,String(row.query||'')].join('|');
   if(seen.has(key))continue;
   seen.add(key);
   const entry={runId:String(runId),sourceId,query:String(row.query||''),error:String(row.error||'unknown-feed-error'),retryAttempted:row.retryAttempted===true,occurredAt};
   if(Number.isFinite(row.status))entry.status=row.status;
   if(row.contentType)entry.contentType=String(row.contentType);
   if(row.responseFormat)entry.responseFormat=String(row.responseFormat);
   if(row.retryAfter)entry.retryAfter=String(row.retryAfter);
   if(row.responseHost)entry.responseHost=String(row.responseHost).toLowerCase();
   if(row.redirected===true)entry.redirected=true;
   if(row.responsePath)entry.responsePath=String(row.responsePath).slice(0,256);
   if(Number.isFinite(row.responseBodyBytes))entry.responseBodyBytes=Math.max(0,Math.floor(row.responseBodyBytes));
   if(/^[a-f0-9]{64}$/i.test(String(row.responseBodySha256||'')))entry.responseBodySha256=String(row.responseBodySha256).toLowerCase();
   if(Array.isArray(row.responseSignals))entry.responseSignals=[...new Set(row.responseSignals.filter(value=>['captcha','robot-check','access-denied','unusual-traffic','consent','sign-in','rate-limit','challenge'].includes(value)))].slice(0,8);
   additions.push(entry);
  }
 }
 return [...rows,...additions];
}

export function serializeQueryFailureHistory(failures=[]){
 return JSON.stringify({schemaVersion:'1.0.0',failures},null,2)+'\n';
}

async function persistQueryFailureHistory({runId,occurredAt,googleFailures,bingFailures}){
 const path=resolve(ROOT,'data/query-failure-history.json');
 let history={schemaVersion:'1.0.0',failures:[]};
 try{history=JSON.parse(await readFile(path,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
 history={schemaVersion:'1.0.0',failures:mergeQueryFailureHistory(history.failures,{runId,occurredAt,googleFailures,bingFailures})};
 await writeFile(path,serializeQueryFailureHistory(history.failures));
 return history;
}
export function parseBingNewsRss(xml,query,now=new Date().toISOString()){
 if(typeof xml!=='string'||classifyNewsFeedResponse(xml)!=='rss')throw new Error('Bing RSS 응답이 아닙니다');
 return [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(([,raw])=>{
  const title=tag(raw,'title'),discoveryUrl=tag(raw,'link'),articleUrl=extractBingNewsArticleUrl(discoveryUrl);
  if(!title||!articleUrl)return null;
  const sourceTag=raw.match(/<(?:news:)?source\b[^>]*>/i)?.[0]||'';
  const sourceName=tag(raw,'news:source')||tag(raw,'source')||'Bing News';
  const sourceUrlCandidate=attr(sourceTag,'url');
  const sourceUrl=sourceUrlCandidate.startsWith('https://')?sourceUrlCandidate:'';
  const dateText=tag(raw,'pubDate'),date=dateText?new Date(dateText):null;
  const publishedAt=date&&!Number.isNaN(date.getTime())?date.toISOString():'';
  const host=new URL(articleUrl).hostname.toLowerCase();
  const id=createHash('sha256').update(articleUrl).digest('hex').slice(0,20);
  const description=tag(raw,'description'),contentEncoded=tag(raw,'content:encoded');
  const thumbnailCandidates=extractRssThumbnailCandidates(raw,description+' '+contentEncoded,articleUrl);
  const thumbnail=thumbnailCandidates[0];
  return {id,title,url:articleUrl,publisherArticleUrl:isPublisherArticleUrl(articleUrl)?articleUrl:'',sourceUrl,discoveryUrl,publisherHost:isPublisherArticleUrl(articleUrl)?host:'',candidateSource:'bing-news-rss-explicit-url-param',candidateSources:[{source:'bing-news-rss-explicit-url-param',feedUrl:bingNewsFeedUrl(query),discoveryUrl,articleUrl,host}],publishedAt,description:description.slice(0,1200),thumbnailUrl:thumbnail?.url||'',thumbnailSource:thumbnail?.source||'',thumbnailCandidates,sourceName,discoverySource:'bing-news-rss',query,discoveredAt:now,status:'candidate',relevanceScore:relevanceScore(title,description)};
 }).filter(Boolean);
}
export function extractOpenGraphImageCandidates(html='',baseUrl=''){
 const source=String(html||''),candidates=[];
 for(const match of source.matchAll(/<meta\b[^>]*>/gi)){
  const tag=match[0],key=(attr(tag,'property')||attr(tag,'name')||'').toLowerCase(),content=attr(tag,'content');
  const map={'og:image':1,'og:image:secure_url':1,'twitter:image':2,'twitter:image:src':2};
  if(content&&map[key])candidates.push({url:content,source:key,priority:map[key],baseUrl});
 }
 for(const match of source.matchAll(/<link\b[^>]*>/gi)){
  const tag=match[0],rel=attr(tag,'rel').toLowerCase().split(/\s+/);
  if(rel.includes('image_src')){const href=attr(tag,'href');if(href)candidates.push({url:href,source:'link:image_src',priority:3,baseUrl});}
 }
 for(const match of source.matchAll(/<(?:meta|img)\b[^>]*>/gi)){
  const tag=match[0],itemprop=attr(tag,'itemprop').toLowerCase();
  if(itemprop==='image'){
   const value=attr(tag,'content')||attr(tag,'src')||attr(tag,'data-src');
   if(value)candidates.push({url:value,source:'itemprop:image',priority:4,baseUrl});
  }
 }
 for(const match of source.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
  try{
   const parsed=JSON.parse(match[1].replace(/^\s*<!--|-->\s*$/g,''));
   const visit=node=>{
    if(!node)return;
    if(Array.isArray(node)){node.forEach(visit);return;}
    if(typeof node!=='object')return;
    for(const key of ['image','thumbnailUrl','contentUrl']){
     const value=node[key];
     if(typeof value==='string')candidates.push({url:value,source:'jsonld:'+key,priority:5,baseUrl});
     else if(Array.isArray(value))value.forEach(v=>{if(typeof v==='string')candidates.push({url:v,source:'jsonld:'+key,priority:5,baseUrl});else if(v&&typeof v==='object'&&typeof v.url==='string')candidates.push({url:v.url,source:'jsonld:'+key,priority:5,baseUrl});});
     else if(value&&typeof value==='object'&&typeof value.url==='string')candidates.push({url:value.url,source:'jsonld:'+key,priority:5,baseUrl});
    }
    Object.values(node).forEach(value=>{if(value&&typeof value==='object')visit(value);});
   };
   visit(parsed);
  }catch{}
 }
 return dedupeImageCandidates(candidates,12).map(({url,source,priority})=>({url,source,priority}));
}
export function extractOpenGraphImage(html=''){return extractOpenGraphImageCandidates(html)[0]?.url||'';}
export function shouldRetryThumbnailFetch(meta,now=Date.now()){
 if(!meta||!meta.status||!meta.fetchedAt)return true;
 const fetchedAt=Date.parse(meta.fetchedAt),current=typeof now==='string'?Date.parse(now):Number(now);
 if(!Number.isFinite(fetchedAt)||!Number.isFinite(current))return true;
 const age=Math.max(0,current-fetchedAt),day=86400000;
 if(['assigned','found','duplicate-rejected','wrapper-only'].includes(meta.status))return age>=30*day;
 if(meta.status==='missing')return age>=7*day;
 if(meta.status==='failed'){
  if(Number(meta.statusCode)===405||['not-found','forbidden','rate-limited','method-not-allowed'].includes(meta.errorCode))return age>=7*day;
  return age>=day;
 }
 return true;
}
export async function enrichThumbnails(items,{fetchImpl=fetch,limit=12,timeoutMs=5000,concurrency=3,offset=0,now=new Date().toISOString(),protectedIds=[]}={}){
 const protectedSet=protectedIds instanceof Set?protectedIds:new Set(protectedIds.map(String));
 const missing=items.filter(item=>!protectedSet.has(String(item.id||''))&&!item.thumbnailUrl&&isPublisherArticleUrl(item.publisherArticleUrl)&&shouldRetryThumbnailFetch(item.thumbnailMetaFetch,now));
 const start=missing.length?Math.abs(Number(offset)||0)%missing.length:0;
 const targets=Array.from({length:Math.min(limit,missing.length)},(_,index)=>missing[(start+index)%missing.length]);
 const results=new Array(targets.length);let cursor=0;
 async function worker(){while(true){const index=cursor++;if(index>=targets.length)return;const item=targets[index],articleUrl=item.publisherArticleUrl;let response=null,finalUrl=articleUrl;try{
  response=await fetchImpl(articleUrl,{method:'GET',redirect:'follow',headers:{'user-agent':'Mozilla/5.0 (compatible; HaewonArchiveBot/0.2; thumbnail metadata)'},signal:AbortSignal.timeout(timeoutMs)});
  finalUrl=String(response.url||articleUrl);
  if(!response.ok){const error=new Error('HTTP '+response.status);error.statusCode=response.status;throw error;}
  if(new URL(finalUrl).protocol!=='https:'){const error=new Error('redirected article URL is not HTTPS');error.errorCode='redirect-non-https';throw error;}
  const parsedUrl=new URL(finalUrl),isGoogleWrapper=isGoogleNewsWrapperUrl(finalUrl);
  const extracted=extractOpenGraphImageCandidates(await response.text(),finalUrl);
  const candidates=isGoogleWrapper?extracted.map(row=>({...row,source:'google-news-wrapper:'+row.source,priority:90})):extracted;
  const candidate=isGoogleWrapper?null:(candidates[0]||null);
  results[index]={id:item.id,thumbnailUrl:candidate?.url||'',candidate,candidates,status:isGoogleWrapper&&extracted.length?'wrapper-only':candidate?'found':'missing',statusCode:response.status||200,errorCode:'',publisherArticleUrl:articleUrl,sourceUrl:item.sourceUrl||'',resolvedArticleUrl:finalUrl,resolvedArticleHost:parsedUrl.hostname,fetchedAt:now};
 }catch(error){
  const statusCode=Number(error?.statusCode||response?.status)||null;
  const errorCode=error?.errorCode||(statusCode===405?'method-not-allowed':statusCode===429?'rate-limited':statusCode===403?'forbidden':statusCode===404||statusCode===410?'not-found':statusCode>=500?'server-error':/timeout|abort/i.test(String(error?.name||'')+' '+String(error?.message||''))?'timeout':'network-error');
  let resolvedArticleHost='';try{resolvedArticleHost=new URL(finalUrl).hostname;}catch{}
  results[index]={id:item.id,thumbnailUrl:'',status:'failed',statusCode,errorCode,publisherArticleUrl:articleUrl,sourceUrl:item.sourceUrl||'',resolvedArticleUrl:finalUrl,resolvedArticleHost,fetchedAt:now};
 }}
 }
 await Promise.all(Array.from({length:Math.min(concurrency,targets.length)},worker));
 const usedUrls=new Set(items.map(item=>{try{const url=new URL(item.thumbnailUrl||'');if(url.protocol==='https:'){url.hash='';return url.href;}}catch{}return ''}).filter(Boolean));
 let assigned=0,duplicateRejected=0;
 for(const result of results){if(!result?.thumbnailUrl)continue;try{const url=new URL(result.thumbnailUrl);if(url.protocol!=='https:')continue;url.hash='';if(usedUrls.has(url.href)){duplicateRejected++;result.status='duplicate-rejected';result.assigned=false;}else{usedUrls.add(url.href);assigned++;result.status='assigned';result.assigned=true;}}catch{}}
 const resultById=new Map(results.filter(Boolean).map(row=>[String(row.id),row]));
 const enriched=items.map(item=>{
  const result=resultById.get(String(item.id||''));if(!result)return item;
  const metaCandidates=(result.candidates||[]).slice(0,12);
  const withMeta={...item,thumbnailMetaCandidates:metaCandidates.length?metaCandidates:item.thumbnailMetaCandidates||[],thumbnailMetaFetch:{status:result.status,publisherArticleUrl:result.publisherArticleUrl||'',sourceUrl:result.sourceUrl||'',resolvedArticleUrl:result.resolvedArticleUrl||'',resolvedArticleHost:result.resolvedArticleHost||'',fetchedAt:result.fetchedAt||now,statusCode:result.statusCode??null,errorCode:result.errorCode||''}};
  if(!result.assigned)return withMeta;
  return {...withMeta,thumbnailUrl:result.thumbnailUrl,thumbnailSource:result.candidate?.source||'article-meta',thumbnailProvenance:{source:result.candidate?.source||'article-meta',url:result.thumbnailUrl,articleUrl:result.resolvedArticleUrl||item.publisherArticleUrl,observedAt:result.fetchedAt||now}};
 });
 return {items:enriched,attempted:targets.length,found:results.filter(r=>r?.candidate).length,assigned,duplicateRejected,wrapperOnly:results.filter(r=>r?.status==='wrapper-only').length,missing:results.filter(r=>r?.status==='missing').length,failed:results.filter(r=>r?.status==='failed').length,results};
}
export function canonicalCandidateUrl(value){
 try{
  const url=new URL(String(value||''));
  if(!/^https?:$/.test(url.protocol))return '';
  url.hostname=url.hostname.toLowerCase().replace(/^www\./,'');
  url.hash='';
  for(const key of [...url.searchParams.keys()])if(/^utm_/i.test(key)||/^(?:fbclid|gclid|mc_cid|mc_eid|_ga|igshid)$/i.test(key))url.searchParams.delete(key);
  url.searchParams.sort();
  return url.toString().replace(/\/$/,'');
 }catch{return ''}
}
export function canonicalCandidateTitle(value=''){
 return String(value||'').replace(/<[^>]*>/g,' ').replace(/&amp;/gi,'&').normalize('NFKC').toLocaleLowerCase().replace(/\b(?:youtube|youtu\.be)\b/g,'').replace(/[\p{P}\p{S}\s]+/gu,'').trim();
}
export function mergeImageCandidateLists(...lists){const seen=new Set(),out=[];for(const candidate of lists.flat()){if(!candidate?.url)continue;const key=String(candidate.url)+'|'+String(candidate.source||'');if(seen.has(key))continue;seen.add(key);out.push(candidate);}return out.slice(0,16);}
export function summarizeCandidateAdditions(existing=[],incoming=[],merged=mergeCandidates(existing,incoming)){
 const existingIds=new Set(existing.map(item=>String(item?.id||'')));
 const existingUrls=new Set(existing.map(item=>String(item?.url||'').toLowerCase()).filter(Boolean));
 const incomingUrls=new Set(incoming.map(item=>String(item?.url||'').toLowerCase()).filter(Boolean));
 return {
  newUrlCandidates:[...incomingUrls].filter(url=>!existingUrls.has(url)).length,
  added:merged.filter(item=>!existingIds.has(String(item?.id||''))).length
 };
}
export function mergeCandidates(existing,incoming,{protectedIds=[]}={}){
 const protectedSet=protectedIds instanceof Set?protectedIds:new Set(protectedIds.map(String));
 const map=new Map(),aliases=new Map();
 for(const item of [...existing,...incoming]){
  const titleKey=canonicalCandidateTitle(item?.title),urlKey=canonicalCandidateUrl(item?.url);
  const titleAlias=titleKey.length>=32?'title:'+titleKey:'';
  const urlAlias=urlKey?'url:'+urlKey:'';
  const key=aliases.get(urlAlias)||aliases.get(titleAlias)||titleAlias||urlAlias;
  if(!item?.url||!key)continue;
  const prior=map.get(key);
  if(!prior)map.set(key,{...item,publisherArticleUrl:isPublisherArticleUrl(item.publisherArticleUrl)?item.publisherArticleUrl:''});
  else {
   const preservePrior=protectedSet.has(String(prior.id||''));
   const merged={...prior,publishedAt:prior.publishedAt||item.publishedAt||'',description:(prior.description||'').length>=(item.description||'').length?prior.description:item.description,sourceName:prior.sourceName||item.sourceName,sourceUrl:item.sourceUrl||prior.sourceUrl||'',publisherArticleUrl:isPublisherArticleUrl(item.publisherArticleUrl)?item.publisherArticleUrl:isPublisherArticleUrl(prior.publisherArticleUrl)?prior.publisherArticleUrl:'',thumbnailSource:prior.thumbnailSource||item.thumbnailSource||'',thumbnailCandidates:mergeImageCandidateLists(prior.thumbnailCandidates,item.thumbnailCandidates),thumbnailMetaCandidates:mergeImageCandidateLists(prior.thumbnailMetaCandidates,item.thumbnailMetaCandidates),candidateSources:[...(prior.candidateSources||[]),...(item.candidateSources||[])].filter((row,index,array)=>array.findIndex(other=>other.source===row.source&&other.articleUrl===row.articleUrl)===index),publisherHost:prior.publisherHost||item.publisherHost||'',discoveryUrl:prior.discoveryUrl||item.discoveryUrl||'',candidateSource:prior.candidateSource||item.candidateSource||'',relevanceScore:Math.max(Number(prior.relevanceScore||0),Number(item.relevanceScore||0))};
   if(!preservePrior){
    merged.thumbnailUrl=prior.thumbnailUrl||item.thumbnailUrl||'';
    merged.thumbnailMetaFetch=prior.thumbnailMetaFetch??item.thumbnailMetaFetch??null;
   }
   map.set(key,merged);
  }
  aliases.set(urlAlias,key);if(titleAlias)aliases.set(titleAlias,key);
 }
 return [...map.values()].sort((a,b)=>(Number(b.relevanceScore||0)-Number(a.relevanceScore||0))||(b.publishedAt||b.discoveredAt||'').localeCompare(a.publishedAt||a.discoveredAt||''));
}

export function assertExistingThumbnailFieldsPreserved(existing=[],updated=[]){
 const byId=new Map((Array.isArray(updated)?updated:[]).map(item=>[String(item?.id||''),item]));
 const fieldSnapshot=item=>['thumbnailUrl','thumbnailMetaFetch'].map(key=>[Object.prototype.hasOwnProperty.call(item||{},key),item?.[key]]);
 let changedRecords=0;
 for(const prior of Array.isArray(existing)?existing:[]){const current=byId.get(String(prior?.id||''));if(!current||JSON.stringify(fieldSnapshot(prior))!==JSON.stringify(fieldSnapshot(current)))changedRecords++;}
 if(changedRecords)throw new Error('Existing thumbnailUrl/thumbnailMetaFetch preservation invariant failed for '+changedRecords+' records');
 return {checkedRecords:Array.isArray(existing)?existing.length:0,changedRecords:0};
}
export const GOOGLE_NEWS_RSS_FRESHNESS_FILTER='when:30d';
export const NEWSIS_ENTERTAINMENT_RSS_URL='https://nwww.newsis.com/RSS/entertain.xml';
// Google News RSS supports this empirically observed (undocumented) query operator.
// Bing RSS remains unchanged; Microsoft's freshness parameter documents the API, not this RSS feed.
export function newsFeedUrl(query){return 'https://news.google.com/rss/search?q='+encodeURIComponent(String(query||'').trim()+' '+GOOGLE_NEWS_RSS_FRESHNESS_FILTER)+'&hl=ko&gl=KR&ceid=KR:ko';}
function summarizeRssImageSignalItems(items,articleUrlResolver){
 const count=(pattern,value)=>[...String(value||'').matchAll(pattern)].length;
 let sourceUrlItems=0,publisherArticleUrlItems=0,mediaThumbnailTags=0,mediaContentTags=0,enclosureTags=0;
 let imageMediaContentTags=0,imageEnclosureTags=0,contentEncodedItems=0,descriptionImageTags=0,contentEncodedImageTags=0,itemsWithImageSignals=0;
 for(const item of items){
  const description=tag(item,'description'),encoded=tag(item,'content:encoded');
  const descriptionImages=count(/<(?:img|source)\b/gi,description);
  const encodedImages=count(/<(?:img|source)\b/gi,encoded);
  const mediaTags=[...item.matchAll(/<(media:thumbnail|media:content|enclosure)\b[^>]*>/gi)].map(match=>({name:match[1].toLowerCase(),raw:match[0]}));
  const imageMediaTags=mediaTags.filter(({name,raw})=>{
   if(name==='media:thumbnail')return true;
   return /^image\//i.test(attr(raw,'type'))||attr(raw,'medium').toLowerCase()==='image';
  });
  sourceUrlItems+=/^https:\/\//i.test(attr(item.match(/<source\b[^>]*>/i)?.[0]||'','url'))?1:0;
  publisherArticleUrlItems+=articleUrlResolver(item)?1:0;
  mediaThumbnailTags+=mediaTags.filter(row=>row.name==='media:thumbnail').length;
  mediaContentTags+=mediaTags.filter(row=>row.name==='media:content').length;
  enclosureTags+=mediaTags.filter(row=>row.name==='enclosure').length;
  imageMediaContentTags+=imageMediaTags.filter(row=>row.name==='media:content').length;
  imageEnclosureTags+=imageMediaTags.filter(row=>row.name==='enclosure').length;
  contentEncodedItems+=/<content:encoded\b/i.test(item)?1:0;
  descriptionImageTags+=descriptionImages;
  contentEncodedImageTags+=encodedImages;
  if(imageMediaTags.length||descriptionImages||encodedImages)itemsWithImageSignals++;
 }
 return {items:items.length,sourceUrlItems,publisherArticleUrlItems,mediaThumbnailTags,mediaContentTags,enclosureTags,imageMediaContentTags,imageEnclosureTags,contentEncodedItems,descriptionImageTags,contentEncodedImageTags,itemsWithImageSignals};
}
function isNewsisHost(value){const host=String(value||'').toLowerCase();return host==='newsis.com'||host.endsWith('.newsis.com');}
function isNewsisHttpsArticleUrl(value){try{const url=new URL(String(value||''));return url.protocol==='https:'&&!url.username&&!url.password&&url.pathname!=='/'&&isNewsisHost(url.hostname);}catch{return false;}}
export function parseNewsisRss(xml,now=new Date().toISOString()){
 if(classifyNewsFeedResponse(xml)!=='rss')throw new Error('뉴시스 RSS 응답이 아닙니다');
 const parsed=parseRss(xml,'newsis-entertainment',now);
 const direct=parsed.filter(item=>isNewsisHttpsArticleUrl(item.publisherArticleUrl||item.url));
 const relevancePattern=/(오해원|해원|haewon|nmixx|엔믹스)/i;
 const titleMatches=direct.filter(item=>relevancePattern.test(cleanDiscoveryText(String(item.title||'')))).length;
 const descriptionMatches=direct.filter(item=>relevancePattern.test(cleanDiscoveryText(String(item.description||'')))).length;
 // Some publisher feeds place article text in content:encoded rather than description.
 // Use it only as an ephemeral relevance signal; never persist or display the article body.
 const contentEncodedByUrl=new Map([...String(xml).matchAll(/<item\\b[^>]*>(.*?)<\\/item>/gis)].map(([,raw])=>{
  const link=tag(raw,'link'),guid=tag(raw,'guid');
  const articleUrl=isNewsisHttpsArticleUrl(link)?link:isNewsisHttpsArticleUrl(guid)?guid:'';
  return [articleUrl,tag(raw,'content:encoded')];
 }).filter(([url])=>Boolean(url)));
 const withImages=direct.map(item=>({item,contentEncoded:contentEncodedByUrl.get(item.publisherArticleUrl||item.url)||'',thumbnailCandidates:(Array.isArray(item.thumbnailCandidates)?item.thumbnailCandidates:[]).filter(candidate=>isNewsisHttpsArticleUrl(candidate.url)).map(candidate=>({...candidate,source:'newsis-rss:'+String(candidate.source||'rss-image')}))}));
 const contentEncodedMatches=withImages.filter(row=>relevancePattern.test(cleanDiscoveryText(String(row.contentEncoded||'')))).length;
 const titleDescriptionMatches=direct.filter(item=>relevancePattern.test(cleanDiscoveryText(String(item.title||'')+' '+String(item.description||'')))).length;
 const items=withImages.filter(row=>relevancePattern.test(cleanDiscoveryText(String(row.item.title||'')+' '+String(row.item.description||'')+' '+String(row.contentEncoded||'')))).map(({item,thumbnailCandidates})=>{
  const articleUrl=item.publisherArticleUrl||item.url,host=new URL(articleUrl).hostname.toLowerCase();
  return {...item,url:articleUrl,publisherArticleUrl:articleUrl,publisherHost:host,sourceUrl:'https://www.newsis.com/',sourceName:'뉴시스',discoveryUrl:articleUrl,candidateSource:'newsis-rss-explicit-https-link',candidateSources:[{source:'newsis-rss-explicit-https-link',feedUrl:NEWSIS_ENTERTAINMENT_RSS_URL,articleUrl,host}],discoverySource:'newsis-rss',query:'newsis-entertainment',thumbnailUrl:'',thumbnailSource:'',thumbnailCandidates};
 });
 const directItemsWithImageCandidates=withImages.filter(row=>row.thumbnailCandidates.length>0).length;
 const directImageCandidates=withImages.reduce((sum,row)=>sum+row.thumbnailCandidates.length,0);
 return {items,feedItems:[...String(xml).matchAll(/<item(?:\\s|>)/gi)].length,directHttpsPublisherArticleUrls:direct.length,relevantCandidates:items.length,itemsWithImageCandidates:items.filter(item=>item.thumbnailCandidates.length>0).length,imageCandidates:items.reduce((sum,item)=>sum+item.thumbnailCandidates.length,0),relevanceDiagnostics:{titleKeywordMatches:titleMatches,descriptionKeywordMatches:descriptionMatches,titleOrDescriptionMatches:titleDescriptionMatches,contentEncodedKeywordMatches:contentEncodedMatches,titleDescriptionOrContentEncodedMatches:items.length,excludedWithoutKeyword:Math.max(0,direct.length-items.length),directItemsWithImageCandidates,directImageCandidates}};
}
export function summarizeThumbnailEnrichment(report={}){return {attempted:Number(report.attempted||0),found:Number(report.found||0),assigned:Number(report.assigned||0),duplicateRejected:Number(report.duplicateRejected||0),wrapperOnly:Number(report.wrapperOnly||0),missing:Number(report.missing||0),failed:Number(report.failed||0)};}

export function summarizePublisherRssThumbnailEnrichment(report={}){return {attempted:Number(report.attempted||0),processed:Number(report.processed||0),found:Number(report.found||0),assigned:Number(report.assigned||0),duplicateRejected:Number(report.duplicateRejected||0),missing:Number(report.missing||0),failed:Number(report.failed||0)};}

export async function verifyPublisherRssThumbnails(items,{fetchImpl=fetch,limit=8,timeoutMs=5000,concurrency=3,offset=0,now=new Date().toISOString(),protectedIds=[]}={}){
 const protectedSet=protectedIds instanceof Set?protectedIds:new Set(protectedIds.map(String));
 const eligible=items.filter(item=>{
  if(protectedSet.has(String(item.id||'')))return false;
  const fromNewsis=item.discoverySource==='newsis-rss'||(item.candidateSources||[]).some(row=>row.source==='newsis-rss-explicit-https-link');
  return fromNewsis&&!item.thumbnailUrl&&Array.isArray(item.thumbnailCandidates)&&item.thumbnailCandidates.some(row=>String(row.source||'').startsWith('newsis-rss:'))&&shouldRetryThumbnailFetch(item.thumbnailMetaFetch,now);
 });
 const start=eligible.length?Math.abs(Number(offset)||0)%eligible.length:0;
 const targets=Array.from({length:Math.min(Math.max(0,Number(limit)||0),eligible.length)},(_,index)=>eligible[(start+index)%eligible.length]);
 const usedUrls=new Set(items.map(item=>{try{const url=new URL(item.thumbnailUrl||'');if(url.protocol==='https:'&&!url.username&&!url.password){url.hash='';return url.href;}}catch{}return ''}).filter(Boolean));
 const reserved=new Set(usedUrls),results=new Array(targets.length);let cursor=0;
 async function worker(){while(true){
  const index=cursor++;if(index>=targets.length)return;
  const item=targets[index],candidate=(item.thumbnailCandidates||[]).find(row=>String(row.source||'').startsWith('newsis-rss:')&&isNewsisHttpsArticleUrl(row.url));
  if(!candidate){results[index]={id:item.id,status:'missing',statusCode:null,errorCode:'no-https-newsis-image-candidate',candidate:null,fetchedAt:now};continue;}
  let normalizedUrl='';try{const url=new URL(candidate.url);url.hash='';normalizedUrl=url.href;}catch{}
  if(!normalizedUrl||reserved.has(normalizedUrl)){
   const imageHost=normalizedUrl?new URL(normalizedUrl).hostname.toLowerCase():'';
   results[index]={id:item.id,status:'duplicate-rejected',statusCode:null,errorCode:'',candidate:{...candidate,url:normalizedUrl||candidate.url},fetchedAt:now,resolvedImageHost:imageHost};
   continue;
  }
  reserved.add(normalizedUrl);
  let response=null,finalUrl=normalizedUrl;
  try{
   response=await fetchImpl(normalizedUrl,{method:'HEAD',redirect:'follow',headers:{'user-agent':'Mozilla/5.0 (compatible; HaewonArchiveBot/0.2; publisher RSS image validation)'},signal:AbortSignal.timeout(timeoutMs)});
   finalUrl=String(response.url||normalizedUrl);
   const statusCode=Number(response.status)||null,contentType=String(response.headers?.get?.('content-type')||'').split(';')[0].trim().toLowerCase();
   const final=new URL(finalUrl),secure=final.protocol==='https:'&&!final.username&&!final.password,owned=isNewsisHost(final.hostname);
   if(!response.ok){
    const errorCode=statusCode===405?'method-not-allowed':statusCode===429?'rate-limited':statusCode===403?'forbidden':statusCode===404||statusCode===410?'not-found':statusCode>=500?'server-error':'http-error';
    results[index]={id:item.id,status:'failed',statusCode,errorCode,candidate:{...candidate,url:normalizedUrl},fetchedAt:now,resolvedImageHost:final.hostname.toLowerCase(),contentType};
   }else if(!secure||!owned||!contentType.startsWith('image/')){
    const errorCode=!secure?'redirect-non-https':!owned?'off-publisher-image-host':'non-image-content-type';
    results[index]={id:item.id,status:'missing',statusCode,errorCode,candidate:{...candidate,url:normalizedUrl},fetchedAt:now,resolvedImageHost:final.hostname.toLowerCase(),contentType};
   }else{
    results[index]={id:item.id,status:'assigned',statusCode,errorCode:'',candidate:{...candidate,url:normalizedUrl},fetchedAt:now,resolvedImageUrl:final.href,resolvedImageHost:final.hostname.toLowerCase(),contentType};
   }
  }catch(error){
   let host='';try{host=new URL(finalUrl).hostname.toLowerCase();}catch{}
   results[index]={id:item.id,status:'failed',statusCode:Number(error?.statusCode)||null,errorCode:/timeout|abort/i.test(String(error?.name||'')+' '+String(error?.message||''))?'timeout':'network-error',candidate:{...candidate,url:normalizedUrl},fetchedAt:now,resolvedImageHost:host};
  }
 }}
 await Promise.all(Array.from({length:Math.min(Math.max(1,Number(concurrency)||1),targets.length)},worker));
 const byId=new Map(results.filter(Boolean).map(row=>[String(row.id),row]));
 let found=0,assigned=0,duplicateRejected=0,missing=0,failed=0;
 const enriched=items.map(item=>{
  const result=byId.get(String(item.id||''));if(!result)return item;
  const meta={status:result.status,source:'rss-image-head',publisherArticleUrl:item.publisherArticleUrl||'',sourceUrl:item.sourceUrl||'',resolvedArticleUrl:item.publisherArticleUrl||'',resolvedArticleHost:item.publisherHost||'',fetchedAt:result.fetchedAt,statusCode:result.statusCode??null,errorCode:result.errorCode||'',resolvedImageHost:result.resolvedImageHost||''};
  if(result.status==='assigned'){found++;assigned++;return {...item,thumbnailUrl:result.candidate.url,thumbnailSource:result.candidate.source||'newsis-rss:rss-description-html',thumbnailProvenance:{source:result.candidate.source||'newsis-rss:rss-description-html',url:result.candidate.url,articleUrl:item.publisherArticleUrl,observedAt:now},thumbnailMetaFetch:meta};}
  if(result.status==='duplicate-rejected')duplicateRejected++;
  else if(result.status==='missing')missing++;
  else if(result.status==='failed')failed++;
  return {...item,thumbnailMetaFetch:meta};
 });
 return {items:enriched,attempted:results.filter(row=>row&&row.status!=='duplicate-rejected').length,processed:results.filter(Boolean).length,found,assigned,duplicateRejected,missing,failed,results};
}

export function summarizeRssImageSignals(xml=''){
 const items=[...String(xml).matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(([,item])=>item);
 return summarizeRssImageSignalItems(items,item=>isPublisherArticleUrl(tag(item,'link'))||isPublisherArticleUrl(tag(item,'guid')));
}
export function summarizeBingRssImageSignals(xml=''){
 const items=[...String(xml).matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(([,item])=>item);
 return summarizeRssImageSignalItems(items,item=>isPublisherArticleUrl(extractBingNewsArticleUrl(tag(item,'link'))));
}
function normalizeQueryMetricUrl(value=''){
 try{
  const url=new URL(String(value||''));
  if(!['https:','http:'].includes(url.protocol)||url.username||url.password)return '';
  url.hash='';
  for(const key of [...url.searchParams.keys()])if(/^utm_/i.test(key)||/^(?:fbclid|gclid|mc_cid|mc_eid|_ga|igshid)$/i.test(key))url.searchParams.delete(key);
  url.searchParams.sort();
  return url.href.replace(/\/$/,'');
 }catch{return '';}
}
function normalizeQueryMetricTitle(value=''){
 return String(value||'').replace(/<[^>]*>/g,' ').replace(/&amp;/gi,'&').normalize('NFKC').toLocaleLowerCase().replace(/\b(?:youtube|youtu\.be)\b/g,'').replace(/[\p{P}\p{S}\s]+/gu,'').trim();
}
function percentile(values,p){
 if(!values.length)return null;
 const sorted=[...values].sort((a,b)=>a-b);
 const position=(sorted.length-1)*p,lower=Math.floor(position),upper=Math.ceil(position);
 const value=sorted[lower]+(sorted[upper]-sorted[lower])*(position-lower);
 return Math.round(value*10)/10;
}
export function summarizeQueryPerformance(items=[],queries=[],now=new Date().toISOString()){
 const createRow=query=>({query,candidates:0,urls:new Set(),titles:new Map(),titleKeywordMatches:0,explicitPublisherUrls:0,publicationLagHours:[],unknownDates:0,futureDated:0,publicationFreshness:{within7Days:0,within30Days:0,within90Days:0,olderThan90Days:0,unknown:0,future:0}});
 const rows=new Map(queries.map(query=>[query,createRow(query)]));
 const urlOwners=new Map();
 for(const item of items){
  const query=String(item.query||'');
  if(!rows.has(query))rows.set(query,createRow(query));
  const row=rows.get(query);row.candidates++;
  const url=normalizeQueryMetricUrl(item.url);
  if(url){row.urls.add(url);if(!urlOwners.has(url))urlOwners.set(url,new Set());urlOwners.get(url).add(query);}
  const title=normalizeQueryMetricTitle(item.title);
  if(title.length>=32)row.titles.set(title,(row.titles.get(title)||0)+1);
  if(/오해원|해원|haewon/i.test(String(item.title||'')))row.titleKeywordMatches++;
  if(normalizeQueryMetricUrl(item.publisherArticleUrl))row.explicitPublisherUrls++;
  const published=Date.parse(item.publishedAt||''),discovered=Date.parse(now);
  if(!Number.isFinite(published)||!Number.isFinite(discovered)){row.unknownDates++;row.publicationFreshness.unknown++;}
  else if(published>discovered){row.futureDated++;row.publicationFreshness.future++;}
  else {
   const ageHours=(discovered-published)/3600000;
   row.publicationLagHours.push(ageHours);
   if(ageHours<=24*7)row.publicationFreshness.within7Days++;
   else if(ageHours<=24*30)row.publicationFreshness.within30Days++;
   else if(ageHours<=24*90)row.publicationFreshness.within90Days++;
   else row.publicationFreshness.olderThan90Days++;
  }
 }
 return [...rows.values()].map(row=>{
  const duplicateTitleGroups=[...row.titles.values()].filter(count=>count>1);
  const duplicateTitleOccurrences=duplicateTitleGroups.reduce((sum,count)=>sum+count-1,0);
  const crossQueryDuplicateUrls=[...row.urls].filter(url=>(urlOwners.get(url)?.size||0)>1).length;
  return {
   query:row.query,
   candidates:row.candidates,
   publicationFreshness:{...row.publicationFreshness,within7DaysRate:row.candidates?Math.round(row.publicationFreshness.within7Days/row.candidates*100):null,within30DaysRate:row.candidates?Math.round((row.publicationFreshness.within7Days+row.publicationFreshness.within30Days)/row.candidates*100):null},
   uniqueCandidates:row.urls.size,
   duplicateUrlOccurrences:Math.max(0,row.candidates-row.urls.size),
   duplicateTitleGroups:duplicateTitleGroups.length,
   duplicateTitleOccurrences,
   titleKeywordMatches:row.titleKeywordMatches,
   titleKeywordMatchRate:row.candidates?Math.round(row.titleKeywordMatches/row.candidates*100):null,
   explicitPublisherUrls:row.explicitPublisherUrls,
   explicitPublisherUrlRate:row.candidates?Math.round(row.explicitPublisherUrls/row.candidates*100):null,
   crossQueryDuplicateUrls,
   datedCandidates:row.publicationLagHours.length,
   unknownDates:row.unknownDates,
   futureDated:row.futureDated,
   medianPublicationLagHours:percentile(row.publicationLagHours,0.5),
   p90PublicationLagHours:percentile(row.publicationLagHours,0.9)
  };
 });
}
export function summarizeQueryPerformanceBySource(items=[],queries=[],now=new Date().toISOString()){
 return {
  googleNewsRss:summarizeQueryPerformance(items.filter(item=>item.discoverySource==='google-news-rss'),queries,now),
  bingNewsRss:summarizeQueryPerformance(items.filter(item=>item.discoverySource==='bing-news-rss'),queries,now),
  newsisRss:summarizeQueryPerformance(items.filter(item=>item.discoverySource==='newsis-rss'),['newsis-entertainment'],now)
 };
}

export async function collectFeeds({queries=getDailySearches(),fetchImpl=fetch,now=new Date().toISOString()}={}){
 const incoming=[],failures=[],bingFailures=[];
 const rssImageSignals={items:0,sourceUrlItems:0,publisherArticleUrlItems:0,mediaThumbnailTags:0,mediaContentTags:0,enclosureTags:0,imageMediaContentTags:0,imageEnclosureTags:0,contentEncodedItems:0,descriptionImageTags:0,contentEncodedImageTags:0,itemsWithImageSignals:0};
 const bingRssImageSignals={items:0,sourceUrlItems:0,publisherArticleUrlItems:0,mediaThumbnailTags:0,mediaContentTags:0,enclosureTags:0,imageMediaContentTags:0,imageEnclosureTags:0,contentEncodedItems:0,descriptionImageTags:0,contentEncodedImageTags:0,itemsWithImageSignals:0};
 let publisherRss={sourceId:'newsis-rss',status:'failed',requested:1,successful:0,feedHost:'nwww.newsis.com',finalHost:'',httpStatus:null,contentType:'',responseFormat:'unknown',feedItems:0,directHttpsPublisherArticleUrls:0,candidates:0,itemsWithImageCandidates:0,imageCandidates:0,relevanceDiagnostics:{titleKeywordMatches:0,descriptionKeywordMatches:0,titleOrDescriptionMatches:0,excludedWithoutKeyword:0,directItemsWithImageCandidates:0,directImageCandidates:0},errorCode:'not-attempted'};
 for(const query of queries){
  let responseStatus=null,contentType='',responseFormat='',retryAfter='',responseHost='',redirected=false;
  try{
   const response=await fetchImpl(newsFeedUrl(query),{headers:{'user-agent':'HaewonArchiveBot/0.2 (public RSS index)'},signal:AbortSignal.timeout(20000)});
   responseStatus=Number.isFinite(Number(response.status))?Number(response.status):null;
   contentType=String(response.headers?.get?.('content-type')||'');
   retryAfter=String(response.headers?.get?.('retry-after')||'');
   responseHost=getFeedResponseHost(response.url);
   redirected=response.redirected===true;
   if(!response.ok)throw new Error('HTTP '+response.status);
   const xml=await response.text();
   responseFormat=classifyNewsFeedResponse(xml,contentType);
   const signals=summarizeRssImageSignals(xml);
   for(const [key,value] of Object.entries(signals))rssImageSignals[key]=(rssImageSignals[key]||0)+value;
   incoming.push(...parseRss(xml,query,now));
  }catch(error){if(!responseFormat&&contentType)responseFormat=classifyNewsFeedResponse('',contentType);failures.push({query,error:String(error?.message||error),status:responseStatus,contentType,responseFormat,retryAttempted:false,...(retryAfter?{retryAfter}:{})});}
 }
 let bingSuccessfulQueries=0;
 for(const query of queries){
  let responseStatus=null,contentType='',responseFormat='',retryAfter='',responseHost='',responsePath='',redirected=false,responseBody='';
  try{
   const response=await fetchImpl(bingNewsFeedUrl(query),{headers:{'user-agent':'HaewonArchiveBot/0.2 (public Bing News RSS)'},signal:AbortSignal.timeout(20000)});
   responseStatus=Number.isFinite(Number(response.status))?Number(response.status):null;
   contentType=String(response.headers?.get?.('content-type')||'');
   retryAfter=String(response.headers?.get?.('retry-after')||'');
   responseHost=getFeedResponseHost(response.url);
   responsePath=getFeedResponsePath(response.url);
   redirected=response.redirected===true;
   if(!response.ok)throw new Error('HTTP '+response.status);
   responseBody=await response.text();
   const xml=responseBody;
   responseFormat=classifyNewsFeedResponse(xml,contentType);
   const signals=summarizeBingRssImageSignals(xml);
   for(const [key,value] of Object.entries(signals))bingRssImageSignals[key]=(bingRssImageSignals[key]||0)+value;
   const rows=parseBingNewsRss(xml,query,now);
   incoming.push(...rows);
   bingSuccessfulQueries++;
  }catch(error){if(!responseFormat&&contentType)responseFormat=classifyNewsFeedResponse('',contentType);const diagnostics=responseFormat==='html'?summarizeHtmlResponse(responseBody):{};bingFailures.push({query,error:String(error?.message||error),status:responseStatus,contentType,responseFormat,retryAttempted:false,...(retryAfter?{retryAfter}:{}),...(responseHost?{responseHost}:{}),...(responsePath?{responsePath}:{}),...(redirected?{redirected:true}:{}),...diagnostics});}
 }
 try{
  const response=await fetchImpl(NEWSIS_ENTERTAINMENT_RSS_URL,{headers:{'user-agent':'HaewonArchiveBot/0.2 (official publisher RSS)'},signal:AbortSignal.timeout(20000)});
  publisherRss.httpStatus=Number.isFinite(Number(response.status))?Number(response.status):null;
  publisherRss.contentType=String(response.headers?.get?.('content-type')||'');
  const finalFeedUrl=String(response.url||NEWSIS_ENTERTAINMENT_RSS_URL);
  const finalFeed=new URL(finalFeedUrl);publisherRss.finalHost=finalFeed.hostname.toLowerCase();
  if(!response.ok)throw Object.assign(new Error('Newsis RSS HTTP '+response.status),{statusCode:response.status});
  if(finalFeed.protocol!=='https:'||!isNewsisHost(finalFeed.hostname))throw Object.assign(new Error('Newsis RSS redirected outside its HTTPS publisher host'),{errorCode:'OFF_PUBLISHER_FEED_REDIRECT'});
  const xml=await response.text();publisherRss.responseFormat=classifyNewsFeedResponse(xml,publisherRss.contentType);
  const parsed=parseNewsisRss(xml,now);
  publisherRss={...publisherRss,status:'success',successful:1,errorCode:'',feedItems:parsed.feedItems,directHttpsPublisherArticleUrls:parsed.directHttpsPublisherArticleUrls,candidates:parsed.relevantCandidates,itemsWithImageCandidates:parsed.itemsWithImageCandidates,imageCandidates:parsed.imageCandidates,relevanceDiagnostics:parsed.relevanceDiagnostics};
  incoming.push(...parsed.items);
 }catch(error){
  const statusCode=Number(error?.statusCode||publisherRss.httpStatus)||null;
  publisherRss={...publisherRss,status:'failed',successful:0,errorCode:error?.errorCode||(statusCode===429?'HTTP_429':statusCode===403?'HTTP_403':statusCode===404?'HTTP_404':statusCode===503?'HTTP_503':publisherRss.responseFormat==='rss'?'PUBLISHER_RSS_ERROR':'PUBLISHER_FEED_UNAVAILABLE')};
 }
 const googleCandidates=incoming.filter(item=>item.discoverySource==='google-news-rss').length;
 const bingCandidates=incoming.filter(item=>item.discoverySource==='bing-news-rss').length;
 const publisherCandidates=incoming.filter(item=>item.discoverySource==='newsis-rss').length;
 return {incoming,failures,queries:queries.length,successfulQueries:queries.length-failures.length,bingSuccessfulQueries,bingFailures,googleCandidates,bingCandidates,publisherCandidates,publisherRss,rssImageSignals,bingRssImageSignals};
}
async function main(){
 const path=resolve(ROOT,'data/discovery.json'),existing=JSON.parse(await readFile(path,'utf8')),now=new Date().toISOString();
 const queriesList=getDailySearches(undefined,undefined,process.env.GITHUB_EVENT_NAME||'',process.env.GITHUB_EVENT_SCHEDULE||'',process.env.GITHUB_EVENT_INPUTS_SEARCH_PACK||'');
 const {incoming,failures,queries,successfulQueries,bingSuccessfulQueries,bingFailures,googleCandidates,bingCandidates,publisherCandidates,publisherRss,rssImageSignals,bingRssImageSignals}=await collectFeeds({queries:queriesList,now});
 await persistQueryFailureHistory({runId:process.env.GITHUB_RUN_ID||'local-'+Date.now(),occurredAt:now,googleFailures:failures,bingFailures});

 if(successfulQueries===0&&bingSuccessfulQueries===0&&publisherRss.status!=='success'){
  await writeFile(resolve(ROOT,'data/news-collection-status.json'),JSON.stringify({schemaVersion:'1.0.0',collectedAt:now,searchPack:SEARCH_PACKS.findIndex(pack=>JSON.stringify(pack)===JSON.stringify(queriesList)),googleNewsRssFreshnessFilter:GOOGLE_NEWS_RSS_FRESHNESS_FILTER,googleCandidates:0,publisherCandidates:0,publisherRss,sourceQueries:summarizeQueryPerformanceBySource([],queriesList,now),queries:summarizeQueryPerformance([],queriesList,now),requestedQueries:queries,successfulQueries,bingSuccessfulQueries,bingCandidates,bingFailedQueries:bingFailures.map(serializeFeedFailure),failedQueries:failures.map(serializeFeedFailure),rssImageSignals,bingRssImageSignals,fetched:0,uniqueIncoming:0,newUrlCandidates:0,added:0,totalCandidates:existing.length},null,2)+'\n');
  console.warn(JSON.stringify({status:'skipped',reason:'all-news-feeds-unavailable',queries,successfulQueries,failedQueries:failures,existingCandidatesPreserved:existing.length}));
  return;
 }
 const protectedIds=new Set(existing.map(item=>String(item?.id||'')));
 const merged=mergeCandidates(existing,incoming,{protectedIds});
 const cycleOffset=Math.floor(Date.now()/21600000);
 const publisherRssThumbnailEnrichment=await verifyPublisherRssThumbnails(merged,{offset:cycleOffset,now,protectedIds});
 const thumbnailEnrichment=await enrichThumbnails(publisherRssThumbnailEnrichment.items,{offset:cycleOffset,now,protectedIds});
 const mergedWithThumbnails=thumbnailEnrichment.items;
 const thumbnailPreservation=assertExistingThumbnailFieldsPreserved(existing,mergedWithThumbnails);
 const uniqueIncoming=new Set(incoming.map(item=>item?.url?.toLowerCase()).filter(Boolean));
 const {newUrlCandidates,added}=summarizeCandidateAdditions(existing,incoming,mergedWithThumbnails);
 const perQuery=summarizeQueryPerformance(incoming.filter(item=>item.discoverySource!=='newsis-rss'),queriesList,now);
 const rssImageCandidateRows=incoming.flatMap(item=>item.thumbnailCandidates||[]);
 const rssImageCandidateSources=Object.fromEntries(rssImageCandidateRows.reduce((map,candidate)=>map.set(candidate.source,(map.get(candidate.source)||0)+1),new Map()));
 const incomingMerged=mergeCandidates([],incoming);
 const deduplicationComparison={before:incoming.length,after:incomingMerged.length,collapsed:Math.max(0,incoming.length-incomingMerged.length),method:'normalized exact headline first; canonical URL fallback'};
 await writeFile(path,JSON.stringify(mergedWithThumbnails,null,2)+'\n');
 await writeFile(resolve(ROOT,'data/news-collection-status.json'),JSON.stringify({schemaVersion:'1.0.0',collectedAt:now,searchPack:SEARCH_PACKS.findIndex(pack=>JSON.stringify(pack)===JSON.stringify(queriesList)),googleNewsRssFreshnessFilter:GOOGLE_NEWS_RSS_FRESHNESS_FILTER,googleCandidates,publisherCandidates,publisherRss,sourceQueries:summarizeQueryPerformanceBySource(incoming,queriesList,now),queries:perQuery,requestedQueries:queries,successfulQueries,bingSuccessfulQueries,bingCandidates,bingFailedQueries:bingFailures.map(serializeFeedFailure),failedQueries:failures.map(serializeFeedFailure),fetched:incoming.length,uniqueIncoming:uniqueIncoming.size,newUrlCandidates,added,rssImageSignals,bingRssImageSignals,rssImageCandidateArticles:incoming.filter(item=>(item.thumbnailCandidates||[]).length>0).length,rssImageCandidatesTotal:rssImageCandidateRows.length,rssImageCandidateSources,publisherRssThumbnailEnrichment:{attempted:publisherRssThumbnailEnrichment.attempted,processed:publisherRssThumbnailEnrichment.processed,found:publisherRssThumbnailEnrichment.found,assigned:publisherRssThumbnailEnrichment.assigned,duplicateRejected:publisherRssThumbnailEnrichment.duplicateRejected,missing:publisherRssThumbnailEnrichment.missing,failed:publisherRssThumbnailEnrichment.failed,results:publisherRssThumbnailEnrichment.results},thumbnailEnrichment:{attempted:thumbnailEnrichment.attempted,found:thumbnailEnrichment.found,assigned:thumbnailEnrichment.assigned,duplicateRejected:thumbnailEnrichment.duplicateRejected,wrapperOnly:thumbnailEnrichment.wrapperOnly,missing:thumbnailEnrichment.missing,failed:thumbnailEnrichment.failed,results:thumbnailEnrichment.results.map(({id,status,candidate,candidates,assigned,publisherArticleUrl,sourceUrl,resolvedArticleUrl,resolvedArticleHost})=>({id,status,candidate,candidates,assigned,publisherArticleUrl,sourceUrl,resolvedArticleUrl,resolvedArticleHost}))},deduplicationComparison,thumbnailPreservation:{...thumbnailPreservation,protectedExistingIds:protectedIds.size,fields:['thumbnailUrl','thumbnailMetaFetch']},totalCandidates:merged.length},null,2)+'\n');
 console.log(JSON.stringify({queries,successfulQueries,bingSuccessfulQueries,bingCandidates,publisherRss,publisherRssThumbnailEnrichment:summarizePublisherRssThumbnailEnrichment(publisherRssThumbnailEnrichment),bingFailures,failedQueries:failures,rssImageSignals,bingRssImageSignals,fetched:incoming.length,uniqueIncoming:uniqueIncoming.size,newUrlCandidates,added,duplicates:incoming.length-uniqueIncoming.size,thumbnailEnrichment:summarizeThumbnailEnrichment(thumbnailEnrichment),total:merged.length}));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(e=>{console.error(e);process.exitCode=1});