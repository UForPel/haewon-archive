import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const HAEWON=/(?:오해원|해원|haewon)/i;
const PHOTO=/(?:사진|포토|화보|공항|출국|입국|팬사이트|프리뷰|photo|pictorial|airport|fansite|preview|concept photo|gallery)/i;
const BODY_IMAGE_TOPIC=/(?:야윈|슬림|다이어트|체중|몸매|외모\\s*고민|마른|살이?\\s*빠|slimmer|slim|weight\\s*loss|body\\s*image)/i;
const APPROVED_IMAGE_META=new Set(['og:image','twitter:image']);

function articleImageProvenance(item,url){
  const fetch=item.thumbnailMetaFetch||{};
  if(fetch.publisherArticleUrl!==url||!['assigned','found'].includes(fetch.status))return null;
  const meta=(Array.isArray(item.thumbnailMetaCandidates)?item.thumbnailMetaCandidates:[])
    .find(candidate=>APPROVED_IMAGE_META.has(String(candidate.source||'').toLowerCase())&&candidate.url===item.thumbnailUrl);
  if(!meta)return null;
  let imageUrl,resolvedUrl;
  try{imageUrl=new URL(String(item.thumbnailUrl||''));resolvedUrl=new URL(String(fetch.resolvedArticleUrl||''));}
  catch{return null;}
  if(imageUrl.protocol!=='https:'||imageUrl.username||imageUrl.password||resolvedUrl.protocol!=='https:'||resolvedUrl.username||resolvedUrl.password||!resolvedUrl.pathname||resolvedUrl.pathname==='/')return null;
  return {
    articleUrl:url,
    resolvedArticleUrl:resolvedUrl.href,
    resolvedArticleHost:String(fetch.resolvedArticleHost||resolvedUrl.hostname),
    url:imageUrl.href,
    source:String(meta.source).toLowerCase(),
    observedAt:String(fetch.fetchedAt||''),
    fetchStatus:String(fetch.status),
    statusCode:Number.isInteger(fetch.statusCode)?fetch.statusCode:null
  };
}

export function photoCandidateFromDiscovery(item={}) {
  const url=String(item.publisherArticleUrl||'').trim();
  const text=String(item.title||'')+' '+String(item.description||'');
  if(!url||!HAEWON.test(text)||BODY_IMAGE_TOPIC.test(text))return null;
  let parsed;try{parsed=new URL(url);}catch{return null;}
  if(parsed.protocol!=='https:'||parsed.username||parsed.password||!parsed.pathname||parsed.pathname==='/')return null;
  const hasPhotoIntent=PHOTO.test(text);
  const provenance=articleImageProvenance(item,parsed.href);
  if(!hasPhotoIntent&&!provenance)return null;
  const id=createHash('sha256').update(parsed.href).digest('hex').slice(0,20);
  return {
    id,
    title:String(item.title||'해원 사진 후보').trim().slice(0,120),
    sourceName:String(item.sourceName||item.discoverySource||'출처 미상').slice(0,80),
    url:parsed.href,
    publishedAt:String(item.publishedAt||''),
    thumbnailUrl:String(item.thumbnailUrl||''),
    thumbnailCandidates:Array.isArray(item.thumbnailCandidates)?item.thumbnailCandidates.slice(0,8):[],
    ...(provenance?{thumbnailProvenance:provenance}:{}),
    candidateSource:hasPhotoIntent?String(item.discoverySource||item.candidateSource||'public-rss'):'public-article-image-preview',
    status:'pending-review',
    discoveredAt:String(item.discoveredAt||new Date().toISOString())
  };
}

export function mergePhotoCandidates(existing=[],discovery=[],photos=[]) {
  const curated=new Set(photos.map(item=>String(item.url||'').trim()).filter(Boolean));
  const byUrl=new Map();
  for(const item of existing){if(item?.url)byUrl.set(String(item.url),item);}
  for(const item of discovery){const candidate=photoCandidateFromDiscovery(item);if(!candidate||curated.has(candidate.url))continue;const prior=byUrl.get(candidate.url);byUrl.set(candidate.url,prior?{...prior,...candidate,status:prior.status||candidate.status}:candidate);}
  return [...byUrl.values()].sort((a,b)=>(b.publishedAt||b.discoveredAt||'').localeCompare(a.publishedAt||a.discoveredAt||''));
}

async function main(){
 const discovery=JSON.parse(await readFile(resolve(ROOT,'data/discovery.json'),'utf8'));
 const photos=JSON.parse(await readFile(resolve(ROOT,'data/photos.json'),'utf8'));
 const path=resolve(ROOT,'data/photo-candidates.json');
 let existing=[];try{existing=JSON.parse(await readFile(path,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
 const merged=mergePhotoCandidates(existing,discovery,photos);
 await writeFile(path,JSON.stringify(merged,null,2)+'\\n');
 console.log(JSON.stringify({status:'success',discovery:discovery.length,candidates:merged.length,pendingReview:merged.filter(x=>x.status==='pending-review').length,curatedPhotos:photos.length}));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(error=>{console.error(error);process.exitCode=1});
