import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const MAX_AGE_MS=7*24*60*60*1000;

export async function auditVideoThumbnails(videos=[],{fetchImpl=fetch,now=new Date().toISOString(),existingRecords=[],concurrency=4,timeoutMs=8000}={}) {
 const prior=new Map(existingRecords.map(row=>[String(row.videoId||''),row]));
 const results=new Array(videos.length);let cursor=0;
 async function check(video) {
  const videoId=String(video?.id||'');
  const thumbnailUrl=String(video?.thumbnailUrl||'');
  let url;try{url=new URL(thumbnailUrl);}catch{return {videoId,thumbnailUrl,statusCode:null,contentType:'',ok:false,errorCode:'invalid-url',checkedAt:now};}
  if(url.protocol!=='https:'||!['i.ytimg.com','i1.ytimg.com','i2.ytimg.com','i3.ytimg.com','i4.ytimg.com'].includes(url.hostname))return {videoId,thumbnailUrl,statusCode:null,contentType:'',ok:false,errorCode:'disallowed-host',checkedAt:now};
  const cached=prior.get(videoId);
  if(cached?.checkedAt&&Number.isFinite(Date.parse(cached.checkedAt))&&Date.parse(now)-Date.parse(cached.checkedAt)<MAX_AGE_MS)return {...cached,thumbnailUrl};
  let response=null,method='HEAD',errorCode='';
  try {
   response=await fetchImpl(thumbnailUrl,{method,redirect:'follow',signal:AbortSignal.timeout(timeoutMs)});
   if(response.status===405||response.status===501){method='GET';response=await fetchImpl(thumbnailUrl,{method,headers:{range:'bytes=0-0'},redirect:'follow',signal:AbortSignal.timeout(timeoutMs)});}
   const contentType=String(response.headers?.get?.('content-type')||'').split(';')[0].trim().toLowerCase();
   const finalUrl=String(response.url||thumbnailUrl);
   let finalProtocol='';try{finalProtocol=new URL(finalUrl).protocol;}catch{}
   const ok=Boolean(response.ok&&finalProtocol==='https:'&&contentType.startsWith('image/'));
   if(!response.ok)errorCode='http-'+response.status;
   else if(finalProtocol!=='https:')errorCode='non-https-final-url';
   else if(!contentType.startsWith('image/'))errorCode='non-image-content-type';
   try{await response.body?.cancel();}catch{}
   return {videoId,thumbnailUrl,statusCode:response.status,contentType,ok,errorCode,method,checkedAt:now};
  }catch(error){try{await response?.body?.cancel();}catch{}return {videoId,thumbnailUrl,statusCode:Number(response?.status)||null,contentType:'',ok:false,errorCode:String(error?.name||'network-error').slice(0,80),method,checkedAt:now};}
 }
 async function worker(){while(true){const index=cursor++;if(index>=videos.length)return;results[index]=await check(videos[index]);}}
 await Promise.all(Array.from({length:Math.min(Math.max(1,concurrency),videos.length)},worker));
 return {schemaVersion:'1.0.0',checkedAt:now,checked:results.length,ok:results.filter(x=>x.ok).length,failed:results.filter(x=>!x.ok).length,records:results};
}

async function main(){
 const videos=JSON.parse(await readFile(resolve(ROOT,'data/videos.json'),'utf8'));
 const path=resolve(ROOT,'data/video-thumbnail-health.json');
 let existing={records:[]};try{existing=JSON.parse(await readFile(path,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
 const report=await auditVideoThumbnails(videos,{existingRecords:Array.isArray(existing.records)?existing.records:[]});
 await writeFile(path,JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({status:'success',checked:report.checked,ok:report.ok,failed:report.failed}));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(error=>{console.error(error);process.exitCode=1});
