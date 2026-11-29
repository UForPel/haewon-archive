import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { classifyDiscoveryCategories, classifyDiscoveryItem, groupDiscoveryDuplicates, filterArticleCandidates, filterDiscoveryRelevance, hasExplicitPublisherArticleUrl, isExplicitYoutubeVideoUrl } from '../js/discovery-kind.mjs';
import { compareThumbnailCandidates, buildThumbnailReview } from '../js/thumbnail-comparison.mjs';
import { summarizeThumbnailReviews } from '../js/thumbnail-review.mjs';
import { buildLegacyThumbnailAudit, getVerifiedHaewonArticles, auditVerifiedPublisherArticles } from '../js/article-review.mjs';
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const readJson=async path=>JSON.parse(await readFile(resolve(ROOT,path),'utf8'));
export function summarizeThumbnailUrls(items=[]){
 const urls=new Map(),hosts=new Map();let missingCount=0;
 for(const item of items){let normalized='';try{const url=new URL(item.thumbnailUrl||'');if(url.protocol==='https:'){url.hash='';normalized=url.toString();}}catch{}if(!normalized){missingCount++;continue;}urls.set(normalized,(urls.get(normalized)||0)+1);const host=new URL(normalized).hostname.toLowerCase().replace(/^www\./,'');hosts.set(host,(hosts.get(host)||0)+1);}
 const repeated=[...urls.entries()].filter(([,count])=>count>1).map(([url,count])=>({url,count})).sort((a,b)=>b.count-a.count);
 const heuristicFlags=[...urls.entries()].map(([url,count])=>{const parsed=new URL(url);const suspiciousName=/(?:logo|avatar|icon|favicon|sprite|placeholder|default)/i.test(parsed.pathname);const tinyHint=/(?:w|width|size|sz)=?(?:1|2|3|4|5|6|7|8|9|10|1[0-9]|2[0-4])(?:\b|&|$)|(?:s0-w(?:1[0-9]|2[0-4]))/i.test(parsed.search+parsed.pathname);return {url,count,flags:[...(count>1?['reused-url']:[]),...(suspiciousName?['name-suggests-logo-icon']:[]),...(tinyHint?['small-size-hint']:[])]};}).filter(row=>row.flags.length);
 const withThumbnail=items.length-missingCount,uniqueImageCoverage=items.length?Math.round(urls.size/items.length*100):0,uniqueThumbnailAssignmentRate=withThumbnail?Math.round(urls.size/withThumbnail*100):0;
 return {items:items.length,withThumbnail,missing:missingCount,uniqueThumbnailUrls:urls.size,repeatedUrlGroups:repeated.length,repeatedItems:repeated.reduce((sum,row)=>sum+row.count-1,0),uniqueImageCoverage:uniqueImageCoverage,uniqueThumbnailAssignmentRate,dominantThumbnailCount:[...urls.values()].sort((a,b)=>b-a)[0]||0,dominantThumbnailShare:items.length?Math.round((([...urls.values()].sort((a,b)=>b-a)[0]||0)/items.length)*100):0,concentrationWarning:items.length>=5&&((([...urls.values()].sort((a,b)=>b-a)[0]||0)>=Math.max(5,Math.ceil(items.length*0.2)))),repeatedUrls:repeated.slice(0,20),heuristicFlaggedUrls:heuristicFlags.length,heuristicFlags:heuristicFlags.slice(0,20),hosts:[...hosts.entries()].map(([host,count])=>({host,count})).sort((a,b)=>b.count-a.count)};
}
export function summarizeThumbnailEnrichmentByHost(items=[]){
 const hosts=new Map();
 for(const item of items){const meta=item.thumbnailMetaFetch;if(!meta||!meta.status)continue;let host=String(item.publisherHost||'').toLowerCase();if(!host){try{host=new URL(item.publisherArticleUrl||meta.resolvedArticleUrl||'').hostname.toLowerCase();}catch{}}if(!host)host='unknown';
  const row=hosts.get(host)||{host,attempted:0,assigned:0,found:0,missing:0,failed:0,wrapperOnly:0,duplicateRejected:0,errorCodes:{},finalHosts:{}};
  row.attempted++;const isAssigned=meta.status==='assigned'||Boolean(item.thumbnailUrl&&item.thumbnailProvenance?.articleUrl&&(item.thumbnailProvenance.articleUrl===(meta.resolvedArticleUrl||item.publisherArticleUrl)));if(isAssigned)row.assigned++;if(meta.status==='found'||meta.status==='assigned'||meta.status==='duplicate-rejected')row.found++;if(meta.status==='missing')row.missing++;if(meta.status==='failed')row.failed++;if(meta.status==='wrapper-only')row.wrapperOnly++;if(meta.status==='duplicate-rejected')row.duplicateRejected++;
  if(meta.errorCode)row.errorCodes[meta.errorCode]=(row.errorCodes[meta.errorCode]||0)+1;
  if(meta.resolvedArticleHost)row.finalHosts[meta.resolvedArticleHost]=(row.finalHosts[meta.resolvedArticleHost]||0)+1;
  hosts.set(host,row);
 }
 return [...hosts.values()].map(row=>({...row,successRate:row.attempted?Math.round(row.assigned/row.attempted*100):0,candidateRate:row.attempted?Math.round(row.found/row.attempted*100):0,assignmentRate:row.found?Math.round(row.assigned/row.found*100):null})).sort((a,b)=>b.attempted-a.attempted||a.host.localeCompare(b.host));
}
export function classifyMissingThumbnailReason(item={}) {
 if (/^https:\/\//i.test(String(item.thumbnailUrl||''))) return null;
 const meta=item.thumbnailMetaFetch||{};
 if(meta.status==='wrapper-only') return 'wrapper-only-not-followed';
 if(meta.status==='failed') return 'publisher-fetch-failed:'+(String(meta.errorCode||'unknown').toLowerCase().replace(/[^a-z0-9-]/g,'')||'unknown');
 if(meta.status==='missing') return 'publisher-page-no-image-candidate';
 if(meta.status==='found') return 'candidate-found-not-assigned';
 if(meta.status==='duplicate-rejected') return 'candidate-rejected-as-duplicate';
 const candidates=[...(Array.isArray(item.thumbnailCandidates)?item.thumbnailCandidates:[]),...(Array.isArray(item.thumbnailMetaCandidates)?item.thumbnailMetaCandidates:[])];
 if(candidates.some(row=>/^https:\/\//i.test(String(row?.url||'')))) return 'explicit-image-candidate-not-assigned';
 if(!hasExplicitPublisherArticleUrl(item)){
  let host='';try{host=new URL(String(item.url||item.discoveryUrl||'')).hostname.toLowerCase();}catch{}
  if(host==='news.google.com'||host.endsWith('.news.google.com')) return 'google-news-wrapper-without-publisher-article-url';
  return 'no-explicit-publisher-article-url';
 }
 if(!meta.status) return 'publisher-metadata-not-attempted-or-not-recorded';
 return 'unclassified-missing-thumbnail';
}
export function summarizeMissingThumbnailDiagnostics(items=[]) {
 const bySource=new Map(),byReason={};let missing=0,unclassified=0;
 for(const item of items){
  const source=String(item.sourceName||item.discoverySource||'출처 미상');
  const row=bySource.get(source)||{source,items:0,missing:0,missingWithPublisherArticleUrl:0,missingWithSourceSiteUrl:0,reasons:{}};
  row.items++;
  const reason=classifyMissingThumbnailReason(item);if(!reason){bySource.set(source,row);continue;}
  missing++;row.missing++;byReason[reason]=(byReason[reason]||0)+1;
  if(reason==='unclassified-missing-thumbnail')unclassified++;
  if(hasExplicitPublisherArticleUrl(item))row.missingWithPublisherArticleUrl++;
  if(!hasExplicitPublisherArticleUrl(item)&&/^https:\/\//i.test(String(item.sourceUrl||'')))row.missingWithSourceSiteUrl++;
  row.reasons[reason]=(row.reasons[reason]||0)+1;bySource.set(source,row);
 }
 return {items:items.length,missing,classified:missing-unclassified,unclassified,byReason,bySource:[...bySource.values()].sort((a,b)=>b.missing-a.missing||a.source.localeCompare(b.source))};
}
export function summarizeVideoThumbnailAudit(videos=[],discovery=[]){
 const videoCandidates=discovery.filter(item=>classifyDiscoveryItem(item)==='video');
 const getYoutubeId=value=>{
  try{const url=new URL(String(value||''));if(url.protocol!=='https:'||url.username||url.password)return '';const host=url.hostname.toLowerCase(),parts=url.pathname.split('/').filter(Boolean);if(host==='youtu.be')return parts[0]||'';if(!['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com'].includes(host))return '';if(url.pathname==='/watch')return url.searchParams.get('v')||'';if(['shorts','embed'].includes(parts[0]))return parts[1]||'';}catch{}return '';
 };
 const isMatchingYoutubeThumbnail=(item,id)=>/^[A-Za-z0-9_-]{11}$/.test(id)&&new RegExp('^https://i\\d?\\.ytimg\\.com/vi/'+id+'/[^/?#]+\\.(?:jpg|jpeg|webp)(?:\\?.*)?
 const sourceMap=new Map();
 for(const item of discovery){
  const source=String(item.sourceName||item.discoverySource||'출처 미상');
  const row=sourceMap.get(source)||{source,items:0,withUrl:0,withPublisherArticleUrl:0,withThumbnail:0,withDate:0};
  row.items++;
  if(/^https?:\/\//i.test(item.url||''))row.withUrl++;
  if(hasExplicitPublisherArticleUrl(item))row.withPublisherArticleUrl++;
  if(/^https?:\/\//i.test(item.thumbnailUrl||''))row.withThumbnail++;
  if(Number.isFinite(Date.parse(item.publishedAt||item.discoveredAt||'')))row.withDate++;
  sourceMap.set(source,row);
 }
 const categoryCounts={};
 const reviewed=reviews.filter(r=>typeof r.expectedCategory==='string'&&r.expectedCategory.trim());
 let correct=0;
 for(const item of discovery){
  for(const category of classifyDiscoveryCategories(item))categoryCounts[category]=(categoryCounts[category]||0)+1;
 }
 for(const review of reviewed)if(classifyDiscoveryCategories({title:review.title||'',description:review.description||'',url:review.url||''}).includes(review.expectedCategory))correct++;
 const hostOf=value=>{try{return new URL(String(value||'')).hostname.toLowerCase()}catch{return ''}};
 const countValues=values=>Object.fromEntries([...values.reduce((map,value)=>{if(value)map.set(value,(map.get(value)||0)+1);return map;},new Map())].sort((a,b)=>b[1]-a[1]));
 const candidateSources=discovery.flatMap(item=>{const rows=(item.candidateSources||[]).map(row=>row.source).filter(Boolean);return rows.length?rows:(item.candidateSource?[item.candidateSource]:[]);});
 const articleUrlProvenance={
  totalItems:discovery.length,
  itemsWithPublisherArticleUrl:discovery.filter(hasExplicitPublisherArticleUrl).length,
  bingNewsItems:discovery.filter(item=>item.discoverySource==='bing-news-rss').length,
  newsisRssItems:discovery.filter(item=>item.discoverySource==='newsis-rss').length,
  candidateSourceCounts:countValues(candidateSources),
  publisherHosts:countValues(discovery.filter(hasExplicitPublisherArticleUrl).map(item=>item.publisherHost||hostOf(item.publisherArticleUrl))),
  finalHosts:countValues(discovery.filter(hasExplicitPublisherArticleUrl).map(item=>item.thumbnailMetaFetch?.resolvedArticleHost||'')),
  wrapperOnlyMetadataHosts:countValues(discovery.filter(item=>item.thumbnailMetaFetch?.status==='wrapper-only').map(item=>item.thumbnailMetaFetch?.resolvedArticleHost||'')),
  sourceSiteHosts:countValues(discovery.map(item=>hostOf(item.sourceUrl))),
  discoveryWrapperHosts:countValues(discovery.map(item=>hostOf(item.discoveryUrl)))
 };
 const sourceRows=[...sourceMap.values()].map(s=>({...s,urlCoverage:s.items?Math.round(s.withUrl/s.items*100):0,publisherArticleUrlCoverage:s.items?Math.round(s.withPublisherArticleUrl/s.items*100):0,thumbnailCoverage:s.items?Math.round(s.withThumbnail/s.items*100):0,dateCoverage:s.items?Math.round(s.withDate/s.items*100):0})).sort((a,b)=>b.items-a.items);
 const articleCandidates=filterArticleCandidates(discovery);
 const haewonTitleMatches=filterDiscoveryRelevance(articleCandidates,'haewon');
 const nmixxTitleMatches=filterDiscoveryRelevance(articleCandidates,'nmixx');
 const verifiedPublisherArticles=articleCandidates.filter(hasExplicitPublisherArticleUrl);
 const verifiedHaewonArticles=filterDiscoveryRelevance(articleCandidates,'verified-haewon');
 const hasProvenanceThumbnail=item=>/^https:\/\//i.test(String(item.thumbnailUrl||''))&&Boolean(item.thumbnailSource||item.thumbnailProvenance?.source);
 const verifiedPublisherArticlesWithProvenanceThumbnail=verifiedPublisherArticles.filter(hasProvenanceThumbnail);
 const verifiedHaewonWithProvenanceThumbnail=verifiedHaewonArticles.filter(hasProvenanceThumbnail);
 const dominantLegacyUrl=summarizeThumbnailUrls(discovery).repeatedUrls[0]?.url||'';
 const legacyAudit=dominantLegacyUrl?buildLegacyThumbnailAudit(discovery,dominantLegacyUrl):null;
 const legacyThumbnailAudit=legacyAudit?{
  assignments:legacyAudit.assignments,
  recordsWithPublisherArticleUrl:legacyAudit.recordsWithPublisherArticleUrl,
  recordsWithSourceSiteUrl:legacyAudit.recordsWithSourceSiteUrl,
  sourceSiteHosts:legacyAudit.sourceSiteHosts,
  recordsWithAlternativeCandidates:legacyAudit.recordsWithAlternativeCandidates,
  distinctAlternativeUrls:legacyAudit.distinctAlternativeUrls,
  metadataOutcomes:legacyAudit.metadataOutcomes,
  automaticDeletion:false,
  automaticReplacement:false,
  interpretation:'Repeated legacy assignments are retained. Counts describe explicit per-record metadata and candidates only; no wrapper decoding or access-control bypass is attempted.'
 }:null;
 const matchedArticleIds=new Set([...haewonTitleMatches,...nmixxTitleMatches].map(item=>item.id||item.url||item.title));
 const videoThumbnailAudit=summarizeVideoThumbnailAudit(videos,discovery);
 const discoveryRelevance={totalCandidates:discovery.length,articleCandidates:articleCandidates.length,videoCandidates:discovery.length-articleCandidates.length,verifiedPublisherArticles:verifiedPublisherArticles.length,verifiedHaewonArticles:verifiedHaewonArticles.length,verifiedPublisherArticlesWithProvenanceThumbnail:verifiedPublisherArticlesWithProvenanceThumbnail.length,verifiedHaewonWithProvenanceThumbnail:verifiedHaewonWithProvenanceThumbnail.length,haewonTitleMatches:haewonTitleMatches.length,nmixxTitleMatches:nmixxTitleMatches.length,otherArticleCandidates:Math.max(0,articleCandidates.length-matchedArticleIds.size),defaultScope:'haewon-title-match'};
 const fetched=Number(newsStatus.fetched||0), unique=Number(newsStatus.uniqueIncoming||0), deduped=groupDiscoveryDuplicates(discovery);
 const titleKey=item=>String(item.title||'').replace(/<[^>]*>/g,' ').replace(/&amp;/gi,'&').normalize('NFKC').toLocaleLowerCase().replace(/\b(?:youtube|youtu\.be)\b/g,'').replace(/[\p{P}\p{S}\s]+/gu,'').trim();
 const titleGroups=new Map();for(const item of discovery){const key=titleKey(item);if(key.length>=32)titleGroups.set(key,(titleGroups.get(key)||[]).concat(item));}
 const duplicateTitleGroups=[...titleGroups.values()].filter(group=>group.length>1);
 const perCategoryReview={};let exactCorrect=0;
 for(const review of reviewed){const predicted=classifyDiscoveryCategories({title:review.title||'',description:review.description||'',url:review.url||''});const expected=review.expectedCategory;const exact=predicted.length===1&&predicted[0]===expected;if(exact)exactCorrect++;const row=perCategoryReview[expected]||{samples:0,correct:0};row.samples++;if(predicted.includes(expected))row.correct++;perCategoryReview[expected]=row;}
 for(const row of Object.values(perCategoryReview))row.accuracy=row.samples?Math.round(row.correct/row.samples*100):null;
 const assignedThumbnails=discovery.filter(item=>/^https:\/\//i.test(String(item.thumbnailUrl||'')));
 const missingThumbnailCount=discovery.length-assignedThumbnails.length;
 const unverifiedLegacyAssignments=assignedThumbnails.filter(item=>!item.thumbnailSource&&!item.thumbnailProvenance?.source).length;
 const thumbnailProvenance={assignedTotal:assignedThumbnails.length,assignedBySource:countValues(assignedThumbnails.map(item=>item.thumbnailSource||item.thumbnailProvenance?.source||'unverified-legacy')),unverifiedLegacyAssignments,missingThumbnailCount,sourceProvenanceCoverage:assignedThumbnails.length?Math.round((assignedThumbnails.length-unverifiedLegacyAssignments)/assignedThumbnails.length*100):null};
 return {generatedAt:new Date().toISOString(),discoveryRelevance,videoThumbnailAudit,articleUrlProvenance,thumbnailProvenance,thumbnailMissingDiagnostics:summarizeMissingThumbnailDiagnostics(discovery),thumbnailAudit:summarizeThumbnailUrls(discovery),legacyThumbnailAudit,collection:{newsQueriesRequested:Number(newsStatus.requestedQueries||0),newsQueriesSuccessful:Number(newsStatus.successfulQueries||0),bingNewsQueriesRequested:Number(newsStatus.bingSuccessfulQueries||0)+(Array.isArray(newsStatus.bingFailedQueries)?newsStatus.bingFailedQueries.length:0),bingNewsQueriesSuccessful:Number(newsStatus.bingSuccessfulQueries||0),bingNewsCandidates:Number(newsStatus.bingCandidates||0),newsQuerySuccessRate:newsStatus.requestedQueries?Math.round(newsStatus.successfulQueries/newsStatus.requestedQueries*100):null,youtubeStatus:videoStatus.status||'unknown',videosTotal:videos.length,newsCandidatesTotal:discovery.length,newsUniqueFetched:unique,newsAddedLastRun:Number(newsStatus.added||0),duplicateBeforeMergeLastRun:fetched?Math.max(0,fetched-unique):null,duplicateGroupsCurrent:deduped.length,duplicateItemsCollapsedCurrent:Math.max(0,discovery.length-deduped.length),duplicateTitleGroupsCurrent:duplicateTitleGroups.length,duplicateTitleItemsCollapsedCurrent:duplicateTitleGroups.reduce((sum,group)=>sum+group.length-1,0),deduplicationComparison:newsStatus.deduplicationComparison||{before:discovery.length,after:deduped.length,collapsed:Math.max(0,discovery.length-deduped.length),method:'normalized exact headline first; canonical URL fallback'},publisherRssCandidates:Number(newsStatus.publisherCandidates||0),publisherRssStatus:newsStatus.publisherRss?.status||'unknown',publisherRssThumbnailEnrichment:{attempted:Number(newsStatus.publisherRssThumbnailEnrichment?.attempted||0),processed:Number(newsStatus.publisherRssThumbnailEnrichment?.processed||0),found:Number(newsStatus.publisherRssThumbnailEnrichment?.found||0),assigned:Number(newsStatus.publisherRssThumbnailEnrichment?.assigned||0),duplicateRejected:Number(newsStatus.publisherRssThumbnailEnrichment?.duplicateRejected||0),missing:Number(newsStatus.publisherRssThumbnailEnrichment?.missing||0),failed:Number(newsStatus.publisherRssThumbnailEnrichment?.failed||0)},thumbnailEnrichment:{attempted:Number(newsStatus.thumbnailEnrichment?.attempted||0),found:Number(newsStatus.thumbnailEnrichment?.found||0),assigned:Number(newsStatus.thumbnailEnrichment?.assigned||0),duplicateRejected:Number(newsStatus.thumbnailEnrichment?.duplicateRejected||0),wrapperOnly:Number(newsStatus.thumbnailEnrichment?.wrapperOnly||0),missing:Number(newsStatus.thumbnailEnrichment?.missing||0),failed:Number(newsStatus.thumbnailEnrichment?.failed||0),results:Array.isArray(newsStatus.thumbnailEnrichment?.results)?newsStatus.thumbnailEnrichment.results.slice(0,12):[]}},sources:sourceRows,sourceCollectionStatus:[{source:'Google News RSS',requested:Number(newsStatus.requestedQueries||0),successful:Number(newsStatus.successfulQueries||0),successRate:newsStatus.requestedQueries?Math.round(newsStatus.successfulQueries/newsStatus.requestedQueries*100):null},{source:'NMIXX YouTube Atom',requested:1,successful:videoStatus.status==='success'?1:0,successRate:videoStatus.status==='success'?100:0},{source:'Bing News RSS',requested:Number(newsStatus.bingSuccessfulQueries||0)+(Array.isArray(newsStatus.bingFailedQueries)?newsStatus.bingFailedQueries.length:0),successful:Number(newsStatus.bingSuccessfulQueries||0),successRate:(Number(newsStatus.bingSuccessfulQueries||0)+(Array.isArray(newsStatus.bingFailedQueries)?newsStatus.bingFailedQueries.length:0))?Math.round(Number(newsStatus.bingSuccessfulQueries||0)/(Number(newsStatus.bingSuccessfulQueries||0)+newsStatus.bingFailedQueries.length)*100):null},{source:'Newsis Entertainment RSS',requested:Number(newsStatus.publisherRss?.requested||0),successful:Number(newsStatus.publisherRss?.successful||0),successRate:Number(newsStatus.publisherRss?.requested||0)?Math.round(Number(newsStatus.publisherRss?.successful||0)/Number(newsStatus.publisherRss?.requested||0)*100):null,candidates:Number(newsStatus.publisherCandidates||0)}],classification:{items:discovery.length,categoryCounts,reviewedSamples:reviewed.length,accuracy:reviewed.length?Math.round(correct/reviewed.length*100):null,exactSingleLabelAccuracy:reviewed.length?Math.round(exactCorrect/reviewed.length*100):null,perCategoryReview,accuracyLabel:reviewed.length?'manual-review agreement (expected label included)':'not measured (no category review labels)'},thumbnailReviewMetrics:summarizeThumbnailReviews(discovery,thumbnailReviews),thumbnailEnrichmentByHost:summarizeThumbnailEnrichmentByHost(discovery),linkAudit:{status:'pending',checked:0,broken:[],thumbnailMissing:discovery.filter(item=>!/^https?:\/\//i.test(item.thumbnailUrl||'')).length}};
}
export async function auditThumbnailResponses(items,{fetchImpl=fetch,limit=12,timeoutMs=3500,concurrency=3}={}){
 const urls=[...new Set(items.map(item=>item.thumbnailUrl).filter(url=>{const value=String(url||'');return value.startsWith('https://')||value.startsWith('http://');}))].slice(0,limit);
 const results=new Array(urls.length);let cursor=0;
 async function worker(){while(true){const index=cursor++;if(index>=urls.length)return;const url=urls[index];try{
  const response=await fetchImpl(url,{method:'HEAD',redirect:'follow',signal:AbortSignal.timeout(timeoutMs)});
  const type=response.headers?.get?.('content-type')||'';
  results[index]={url,status:response.status,contentType:type,ok:response.status>=200&&response.status<400,isImage:type.toLowerCase().startsWith('image/')};
 }catch(error){results[index]={url,status:null,contentType:'',ok:false,isImage:false,error:String(error?.message||error)};}}}
 await Promise.all(Array.from({length:Math.min(concurrency,urls.length)},worker));
 return {sampledUniqueUrls:urls.length,checked:results.length,nonImage:results.filter(row=>row.status!==null&&!row.isImage&&row.status>=200&&row.status<400),broken:results.filter(row=>[404,410].includes(row.status)),unreachable:results.filter(row=>row.status===null),rateLimited:results.filter(row=>row.status===429),results};
}
export async function auditLinks(items,{fetchImpl=fetch,limit=40,timeoutMs=3500,concurrency=5}={}){
 const unique=new Map();
 for(const item of items.slice(0,limit)){
  for(const [kind,url] of [['article',item.url],['thumbnail',item.thumbnailUrl]])if(/^https?:\/\//i.test(String(url||''))&&!unique.has(url))unique.set(url,{kind,url});
 }
 const targets=[...unique.values()],results=new Array(targets.length);
 let cursor=0;
 async function worker(){
  while(true){
   const index=cursor++;if(index>=targets.length)return;
   const target=targets[index];
   try{
    const response=await fetchImpl(target.url,{method:'HEAD',redirect:'follow',signal:AbortSignal.timeout(timeoutMs)});
    let status=response.status;
    if(status===405||status===403){const fallback=await fetchImpl(target.url,{method:'GET',redirect:'follow',signal:AbortSignal.timeout(timeoutMs)});status=fallback.status;}
    results[index]={...target,status,ok:status>=200&&status<400};
   }catch(error){results[index]={...target,status:null,ok:false,error:String(error?.message||error)};}
  }
 }
 await Promise.all(Array.from({length:Math.min(concurrency,targets.length)},worker));
 return {status:'completed',sampledItems:Math.min(items.length,limit),checked:results.length,broken:results.filter(r=>[404,410].includes(r.status)),rateLimited:results.filter(r=>r.status===429).length,unreachable:results.filter(r=>!r.ok&&r.status!==429&&![404,410].includes(r.status)).length,thumbnailMissing:items.filter(item=>!/^https?:/i.test(String(item.thumbnailUrl||''))).length,results};
}
async function main(){
 const [videos,discovery,newsStatus,videoStatus,reviews,thumbnailReviewData]=await Promise.all(['data/videos.json','data/discovery.json','data/news-collection-status.json','data/collection-status.json','data/category-reviews.json','data/thumbnail-reviews.json'].map(async path=>{try{return await readJson(path)}catch{return path.endsWith('category-reviews.json')?[]:{labels:{}}}}));
 const report=summarizeCollection({videos,discovery,newsStatus,videoStatus,reviews,thumbnailReviews:thumbnailReviewData.labels||{}});
 report.thumbnailCandidateComparison=compareThumbnailCandidates(discovery,newsStatus.thumbnailEnrichment?.results||[],newsStatus.thumbnailEnrichment||{});
 report.thumbnailReview=buildThumbnailReview(discovery,report.thumbnailAudit);
 report.linkAudit=await auditLinks(discovery);report.thumbnailResponseAudit=await auditThumbnailResponses(discovery);
 report.articleAccessibilityAudit=await auditVerifiedPublisherArticles(getVerifiedHaewonArticles(discovery),{limit:12,offset:Math.floor(Date.now()/21600000)*12});
 await writeFile(resolve(ROOT,'data/quality-metrics.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({sourceCount:report.sources.length,items:report.collection.newsCandidatesTotal,linkAuditChecked:report.linkAudit.checked,brokenLinks:report.linkAudit.broken.length,classificationAccuracy:report.classification.accuracy,accuracySamples:report.classification.reviewedSamples}));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(error=>{console.error(error);process.exitCode=1});
,'i').test(String(item.thumbnailUrl||''));
 const directYoutubeUrlCandidates=videoCandidates.filter(item=>isExplicitYoutubeVideoUrl(item.url)||isExplicitYoutubeVideoUrl(item.publisherArticleUrl));
 const directYoutubeUrlCandidatesWithMatchingThumbnail=directYoutubeUrlCandidates.filter(item=>isMatchingYoutubeThumbnail(item,getYoutubeId(item.url)||getYoutubeId(item.publisherArticleUrl))).length;
 const imageGroups=new Map();for(const item of discovery){const url=String(item.thumbnailUrl||'');if(/^https:\/\//i.test(url))imageGroups.set(url,(imageGroups.get(url)||0)+1);}
 const repeatedUnverifiedUrls=new Set([...imageGroups].filter(([url,count])=>count>=10&&discovery.filter(item=>item.thumbnailUrl===url).every(item=>!item.thumbnailSource&&!item.thumbnailMetaFetch&&!item.publisherArticleUrl)).map(([url])=>url));
 const unresolved=videoCandidates.filter(item=>!isExplicitYoutubeVideoUrl(item.url)&&!isExplicitYoutubeVideoUrl(item.publisherArticleUrl));
 const unresolvedWithThumbnailUrl=unresolved.filter(item=>/^https:\/\//i.test(String(item.thumbnailUrl||'')));
 const unresolvedMissingThumbnail=unresolved.length-unresolvedWithThumbnailUrl.length;
 const unresolvedRepeatedUnverifiedThumbnail=unresolved.filter(item=>item.thumbnailUrl&&repeatedUnverifiedUrls.has(item.thumbnailUrl)).length;
 const unresolvedWithProvenanceImage=unresolved.filter(item=>/^https:\/\//i.test(String(item.thumbnailUrl||''))&&Boolean(item.thumbnailSource||item.thumbnailProvenance?.source)).length;
 const unresolvedOtherUnverifiedThumbnail=Math.max(0,unresolvedWithThumbnailUrl.length-unresolvedRepeatedUnverifiedThumbnail-unresolvedWithProvenanceImage);
 const archivedVideosWithThumbnail=videos.filter(item=>/^https:\/\//i.test(String(item.thumbnailUrl||''))).length;
 const archivedVideosWithMatchingYoutubeThumbnail=videos.filter(item=>isMatchingYoutubeThumbnail(item,String(item.id||''))).length;
 return {discoveryVideoCandidates:videoCandidates.length,explicitYoutubeUrlCandidates:directYoutubeUrlCandidates.length,explicitYoutubeUrlCandidatesWithMatchingThumbnail:directYoutubeUrlCandidatesWithMatchingThumbnail,unresolvedVideoCandidates:unresolved.length,unresolvedWithThumbnailUrl:unresolvedWithThumbnailUrl.length,unresolvedMissingThumbnail,unresolvedRepeatedUnverifiedThumbnail,unresolvedWithProvenanceImage,unresolvedOtherUnverifiedThumbnail,archivedVideos:videos.length,archivedVideosWithThumbnail,archivedVideosWithMatchingYoutubeThumbnail,archivedVideosMissingThumbnail:Math.max(0,videos.length-archivedVideosWithThumbnail),interpretation:'Only explicit HTTPS YouTube URLs can identify a video for thumbnail matching. Repeated unverified wrapper images are counted but never treated as video thumbnails; opaque news-wrapper URLs are not decoded.'};
}
export function summarizeCollection({videos=[],discovery=[],newsStatus={},videoStatus={},reviews=[],thumbnailReviews={}}={}){
 const sourceMap=new Map();
 for(const item of discovery){
  const source=String(item.sourceName||item.discoverySource||'출처 미상');
  const row=sourceMap.get(source)||{source,items:0,withUrl:0,withPublisherArticleUrl:0,withThumbnail:0,withDate:0};
  row.items++;
  if(/^https?:\/\//i.test(item.url||''))row.withUrl++;
  if(hasExplicitPublisherArticleUrl(item))row.withPublisherArticleUrl++;
  if(/^https?:\/\//i.test(item.thumbnailUrl||''))row.withThumbnail++;
  if(Number.isFinite(Date.parse(item.publishedAt||item.discoveredAt||'')))row.withDate++;
  sourceMap.set(source,row);
 }
 const categoryCounts={};
 const reviewed=reviews.filter(r=>typeof r.expectedCategory==='string'&&r.expectedCategory.trim());
 let correct=0;
 for(const item of discovery){
  for(const category of classifyDiscoveryCategories(item))categoryCounts[category]=(categoryCounts[category]||0)+1;
 }
 for(const review of reviewed)if(classifyDiscoveryCategories({title:review.title||'',description:review.description||'',url:review.url||''}).includes(review.expectedCategory))correct++;
 const hostOf=value=>{try{return new URL(String(value||'')).hostname.toLowerCase()}catch{return ''}};
 const countValues=values=>Object.fromEntries([...values.reduce((map,value)=>{if(value)map.set(value,(map.get(value)||0)+1);return map;},new Map())].sort((a,b)=>b[1]-a[1]));
 const candidateSources=discovery.flatMap(item=>{const rows=(item.candidateSources||[]).map(row=>row.source).filter(Boolean);return rows.length?rows:(item.candidateSource?[item.candidateSource]:[]);});
 const articleUrlProvenance={
  totalItems:discovery.length,
  itemsWithPublisherArticleUrl:discovery.filter(hasExplicitPublisherArticleUrl).length,
  bingNewsItems:discovery.filter(item=>item.discoverySource==='bing-news-rss').length,
  newsisRssItems:discovery.filter(item=>item.discoverySource==='newsis-rss').length,
  candidateSourceCounts:countValues(candidateSources),
  publisherHosts:countValues(discovery.filter(hasExplicitPublisherArticleUrl).map(item=>item.publisherHost||hostOf(item.publisherArticleUrl))),
  finalHosts:countValues(discovery.filter(hasExplicitPublisherArticleUrl).map(item=>item.thumbnailMetaFetch?.resolvedArticleHost||'')),
  wrapperOnlyMetadataHosts:countValues(discovery.filter(item=>item.thumbnailMetaFetch?.status==='wrapper-only').map(item=>item.thumbnailMetaFetch?.resolvedArticleHost||'')),
  sourceSiteHosts:countValues(discovery.map(item=>hostOf(item.sourceUrl))),
  discoveryWrapperHosts:countValues(discovery.map(item=>hostOf(item.discoveryUrl)))
 };
 const sourceRows=[...sourceMap.values()].map(s=>({...s,urlCoverage:s.items?Math.round(s.withUrl/s.items*100):0,publisherArticleUrlCoverage:s.items?Math.round(s.withPublisherArticleUrl/s.items*100):0,thumbnailCoverage:s.items?Math.round(s.withThumbnail/s.items*100):0,dateCoverage:s.items?Math.round(s.withDate/s.items*100):0})).sort((a,b)=>b.items-a.items);
 const articleCandidates=filterArticleCandidates(discovery);
 const haewonTitleMatches=filterDiscoveryRelevance(articleCandidates,'haewon');
 const nmixxTitleMatches=filterDiscoveryRelevance(articleCandidates,'nmixx');
 const verifiedPublisherArticles=articleCandidates.filter(hasExplicitPublisherArticleUrl);
 const verifiedHaewonArticles=filterDiscoveryRelevance(articleCandidates,'verified-haewon');
 const hasProvenanceThumbnail=item=>/^https:\/\//i.test(String(item.thumbnailUrl||''))&&Boolean(item.thumbnailSource||item.thumbnailProvenance?.source);
 const verifiedPublisherArticlesWithProvenanceThumbnail=verifiedPublisherArticles.filter(hasProvenanceThumbnail);
 const verifiedHaewonWithProvenanceThumbnail=verifiedHaewonArticles.filter(hasProvenanceThumbnail);
 const dominantLegacyUrl=summarizeThumbnailUrls(discovery).repeatedUrls[0]?.url||'';
 const legacyAudit=dominantLegacyUrl?buildLegacyThumbnailAudit(discovery,dominantLegacyUrl):null;
 const legacyThumbnailAudit=legacyAudit?{
  assignments:legacyAudit.assignments,
  recordsWithPublisherArticleUrl:legacyAudit.recordsWithPublisherArticleUrl,
  recordsWithSourceSiteUrl:legacyAudit.recordsWithSourceSiteUrl,
  sourceSiteHosts:legacyAudit.sourceSiteHosts,
  recordsWithAlternativeCandidates:legacyAudit.recordsWithAlternativeCandidates,
  distinctAlternativeUrls:legacyAudit.distinctAlternativeUrls,
  metadataOutcomes:legacyAudit.metadataOutcomes,
  automaticDeletion:false,
  automaticReplacement:false,
  interpretation:'Repeated legacy assignments are retained. Counts describe explicit per-record metadata and candidates only; no wrapper decoding or access-control bypass is attempted.'
 }:null;
 const matchedArticleIds=new Set([...haewonTitleMatches,...nmixxTitleMatches].map(item=>item.id||item.url||item.title));
 const discoveryRelevance={totalCandidates:discovery.length,articleCandidates:articleCandidates.length,videoCandidates:discovery.length-articleCandidates.length,verifiedPublisherArticles:verifiedPublisherArticles.length,verifiedHaewonArticles:verifiedHaewonArticles.length,verifiedPublisherArticlesWithProvenanceThumbnail:verifiedPublisherArticlesWithProvenanceThumbnail.length,verifiedHaewonWithProvenanceThumbnail:verifiedHaewonWithProvenanceThumbnail.length,haewonTitleMatches:haewonTitleMatches.length,nmixxTitleMatches:nmixxTitleMatches.length,otherArticleCandidates:Math.max(0,articleCandidates.length-matchedArticleIds.size),defaultScope:'haewon-title-match'};
 const fetched=Number(newsStatus.fetched||0), unique=Number(newsStatus.uniqueIncoming||0), deduped=groupDiscoveryDuplicates(discovery);
 const titleKey=item=>String(item.title||'').replace(/<[^>]*>/g,' ').replace(/&amp;/gi,'&').normalize('NFKC').toLocaleLowerCase().replace(/\b(?:youtube|youtu\.be)\b/g,'').replace(/[\p{P}\p{S}\s]+/gu,'').trim();
 const titleGroups=new Map();for(const item of discovery){const key=titleKey(item);if(key.length>=32)titleGroups.set(key,(titleGroups.get(key)||[]).concat(item));}
 const duplicateTitleGroups=[...titleGroups.values()].filter(group=>group.length>1);
 const perCategoryReview={};let exactCorrect=0;
 for(const review of reviewed){const predicted=classifyDiscoveryCategories({title:review.title||'',description:review.description||'',url:review.url||''});const expected=review.expectedCategory;const exact=predicted.length===1&&predicted[0]===expected;if(exact)exactCorrect++;const row=perCategoryReview[expected]||{samples:0,correct:0};row.samples++;if(predicted.includes(expected))row.correct++;perCategoryReview[expected]=row;}
 for(const row of Object.values(perCategoryReview))row.accuracy=row.samples?Math.round(row.correct/row.samples*100):null;
 const assignedThumbnails=discovery.filter(item=>/^https:\/\//i.test(String(item.thumbnailUrl||'')));
 const missingThumbnailCount=discovery.length-assignedThumbnails.length;
 const unverifiedLegacyAssignments=assignedThumbnails.filter(item=>!item.thumbnailSource&&!item.thumbnailProvenance?.source).length;
 const thumbnailProvenance={assignedTotal:assignedThumbnails.length,assignedBySource:countValues(assignedThumbnails.map(item=>item.thumbnailSource||item.thumbnailProvenance?.source||'unverified-legacy')),unverifiedLegacyAssignments,missingThumbnailCount,sourceProvenanceCoverage:assignedThumbnails.length?Math.round((assignedThumbnails.length-unverifiedLegacyAssignments)/assignedThumbnails.length*100):null};
 return {generatedAt:new Date().toISOString(),discoveryRelevance,articleUrlProvenance,thumbnailProvenance,thumbnailMissingDiagnostics:summarizeMissingThumbnailDiagnostics(discovery),thumbnailAudit:summarizeThumbnailUrls(discovery),legacyThumbnailAudit,collection:{newsQueriesRequested:Number(newsStatus.requestedQueries||0),newsQueriesSuccessful:Number(newsStatus.successfulQueries||0),bingNewsQueriesRequested:Number(newsStatus.bingSuccessfulQueries||0)+(Array.isArray(newsStatus.bingFailedQueries)?newsStatus.bingFailedQueries.length:0),bingNewsQueriesSuccessful:Number(newsStatus.bingSuccessfulQueries||0),bingNewsCandidates:Number(newsStatus.bingCandidates||0),newsQuerySuccessRate:newsStatus.requestedQueries?Math.round(newsStatus.successfulQueries/newsStatus.requestedQueries*100):null,youtubeStatus:videoStatus.status||'unknown',videosTotal:videos.length,newsCandidatesTotal:discovery.length,newsUniqueFetched:unique,newsAddedLastRun:Number(newsStatus.added||0),duplicateBeforeMergeLastRun:fetched?Math.max(0,fetched-unique):null,duplicateGroupsCurrent:deduped.length,duplicateItemsCollapsedCurrent:Math.max(0,discovery.length-deduped.length),duplicateTitleGroupsCurrent:duplicateTitleGroups.length,duplicateTitleItemsCollapsedCurrent:duplicateTitleGroups.reduce((sum,group)=>sum+group.length-1,0),deduplicationComparison:newsStatus.deduplicationComparison||{before:discovery.length,after:deduped.length,collapsed:Math.max(0,discovery.length-deduped.length),method:'normalized exact headline first; canonical URL fallback'},publisherRssCandidates:Number(newsStatus.publisherCandidates||0),publisherRssStatus:newsStatus.publisherRss?.status||'unknown',publisherRssThumbnailEnrichment:{attempted:Number(newsStatus.publisherRssThumbnailEnrichment?.attempted||0),processed:Number(newsStatus.publisherRssThumbnailEnrichment?.processed||0),found:Number(newsStatus.publisherRssThumbnailEnrichment?.found||0),assigned:Number(newsStatus.publisherRssThumbnailEnrichment?.assigned||0),duplicateRejected:Number(newsStatus.publisherRssThumbnailEnrichment?.duplicateRejected||0),missing:Number(newsStatus.publisherRssThumbnailEnrichment?.missing||0),failed:Number(newsStatus.publisherRssThumbnailEnrichment?.failed||0)},thumbnailEnrichment:{attempted:Number(newsStatus.thumbnailEnrichment?.attempted||0),found:Number(newsStatus.thumbnailEnrichment?.found||0),assigned:Number(newsStatus.thumbnailEnrichment?.assigned||0),duplicateRejected:Number(newsStatus.thumbnailEnrichment?.duplicateRejected||0),wrapperOnly:Number(newsStatus.thumbnailEnrichment?.wrapperOnly||0),missing:Number(newsStatus.thumbnailEnrichment?.missing||0),failed:Number(newsStatus.thumbnailEnrichment?.failed||0),results:Array.isArray(newsStatus.thumbnailEnrichment?.results)?newsStatus.thumbnailEnrichment.results.slice(0,12):[]}},sources:sourceRows,sourceCollectionStatus:[{source:'Google News RSS',requested:Number(newsStatus.requestedQueries||0),successful:Number(newsStatus.successfulQueries||0),successRate:newsStatus.requestedQueries?Math.round(newsStatus.successfulQueries/newsStatus.requestedQueries*100):null},{source:'NMIXX YouTube Atom',requested:1,successful:videoStatus.status==='success'?1:0,successRate:videoStatus.status==='success'?100:0},{source:'Bing News RSS',requested:Number(newsStatus.bingSuccessfulQueries||0)+(Array.isArray(newsStatus.bingFailedQueries)?newsStatus.bingFailedQueries.length:0),successful:Number(newsStatus.bingSuccessfulQueries||0),successRate:(Number(newsStatus.bingSuccessfulQueries||0)+(Array.isArray(newsStatus.bingFailedQueries)?newsStatus.bingFailedQueries.length:0))?Math.round(Number(newsStatus.bingSuccessfulQueries||0)/(Number(newsStatus.bingSuccessfulQueries||0)+newsStatus.bingFailedQueries.length)*100):null},{source:'Newsis Entertainment RSS',requested:Number(newsStatus.publisherRss?.requested||0),successful:Number(newsStatus.publisherRss?.successful||0),successRate:Number(newsStatus.publisherRss?.requested||0)?Math.round(Number(newsStatus.publisherRss?.successful||0)/Number(newsStatus.publisherRss?.requested||0)*100):null,candidates:Number(newsStatus.publisherCandidates||0)}],classification:{items:discovery.length,categoryCounts,reviewedSamples:reviewed.length,accuracy:reviewed.length?Math.round(correct/reviewed.length*100):null,exactSingleLabelAccuracy:reviewed.length?Math.round(exactCorrect/reviewed.length*100):null,perCategoryReview,accuracyLabel:reviewed.length?'manual-review agreement (expected label included)':'not measured (no category review labels)'},thumbnailReviewMetrics:summarizeThumbnailReviews(discovery,thumbnailReviews),thumbnailEnrichmentByHost:summarizeThumbnailEnrichmentByHost(discovery),linkAudit:{status:'pending',checked:0,broken:[],thumbnailMissing:discovery.filter(item=>!/^https?:\/\//i.test(item.thumbnailUrl||'')).length}};
}
export async function auditThumbnailResponses(items,{fetchImpl=fetch,limit=12,timeoutMs=3500,concurrency=3}={}){
 const urls=[...new Set(items.map(item=>item.thumbnailUrl).filter(url=>{const value=String(url||'');return value.startsWith('https://')||value.startsWith('http://');}))].slice(0,limit);
 const results=new Array(urls.length);let cursor=0;
 async function worker(){while(true){const index=cursor++;if(index>=urls.length)return;const url=urls[index];try{
  const response=await fetchImpl(url,{method:'HEAD',redirect:'follow',signal:AbortSignal.timeout(timeoutMs)});
  const type=response.headers?.get?.('content-type')||'';
  results[index]={url,status:response.status,contentType:type,ok:response.status>=200&&response.status<400,isImage:type.toLowerCase().startsWith('image/')};
 }catch(error){results[index]={url,status:null,contentType:'',ok:false,isImage:false,error:String(error?.message||error)};}}}
 await Promise.all(Array.from({length:Math.min(concurrency,urls.length)},worker));
 return {sampledUniqueUrls:urls.length,checked:results.length,nonImage:results.filter(row=>row.status!==null&&!row.isImage&&row.status>=200&&row.status<400),broken:results.filter(row=>[404,410].includes(row.status)),unreachable:results.filter(row=>row.status===null),rateLimited:results.filter(row=>row.status===429),results};
}
export async function auditLinks(items,{fetchImpl=fetch,limit=40,timeoutMs=3500,concurrency=5}={}){
 const unique=new Map();
 for(const item of items.slice(0,limit)){
  for(const [kind,url] of [['article',item.url],['thumbnail',item.thumbnailUrl]])if(/^https?:\/\//i.test(String(url||''))&&!unique.has(url))unique.set(url,{kind,url});
 }
 const targets=[...unique.values()],results=new Array(targets.length);
 let cursor=0;
 async function worker(){
  while(true){
   const index=cursor++;if(index>=targets.length)return;
   const target=targets[index];
   try{
    const response=await fetchImpl(target.url,{method:'HEAD',redirect:'follow',signal:AbortSignal.timeout(timeoutMs)});
    let status=response.status;
    if(status===405||status===403){const fallback=await fetchImpl(target.url,{method:'GET',redirect:'follow',signal:AbortSignal.timeout(timeoutMs)});status=fallback.status;}
    results[index]={...target,status,ok:status>=200&&status<400};
   }catch(error){results[index]={...target,status:null,ok:false,error:String(error?.message||error)};}
  }
 }
 await Promise.all(Array.from({length:Math.min(concurrency,targets.length)},worker));
 return {status:'completed',sampledItems:Math.min(items.length,limit),checked:results.length,broken:results.filter(r=>[404,410].includes(r.status)),rateLimited:results.filter(r=>r.status===429).length,unreachable:results.filter(r=>!r.ok&&r.status!==429&&![404,410].includes(r.status)).length,thumbnailMissing:items.filter(item=>!/^https?:/i.test(String(item.thumbnailUrl||''))).length,results};
}
async function main(){
 const [videos,discovery,newsStatus,videoStatus,reviews,thumbnailReviewData]=await Promise.all(['data/videos.json','data/discovery.json','data/news-collection-status.json','data/collection-status.json','data/category-reviews.json','data/thumbnail-reviews.json'].map(async path=>{try{return await readJson(path)}catch{return path.endsWith('category-reviews.json')?[]:{labels:{}}}}));
 const report=summarizeCollection({videos,discovery,newsStatus,videoStatus,reviews,thumbnailReviews:thumbnailReviewData.labels||{}});
 report.thumbnailCandidateComparison=compareThumbnailCandidates(discovery,newsStatus.thumbnailEnrichment?.results||[],newsStatus.thumbnailEnrichment||{});
 report.thumbnailReview=buildThumbnailReview(discovery,report.thumbnailAudit);
 report.linkAudit=await auditLinks(discovery);report.thumbnailResponseAudit=await auditThumbnailResponses(discovery);
 report.articleAccessibilityAudit=await auditVerifiedPublisherArticles(getVerifiedHaewonArticles(discovery),{limit:12,offset:Math.floor(Date.now()/21600000)*12});
 await writeFile(resolve(ROOT,'data/quality-metrics.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({sourceCount:report.sources.length,items:report.collection.newsCandidatesTotal,linkAuditChecked:report.linkAudit.checked,brokenLinks:report.linkAudit.broken.length,classificationAccuracy:report.classification.accuracy,accuracySamples:report.classification.reviewedSamples}));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(error=>{console.error(error);process.exitCode=1});
