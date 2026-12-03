import test from 'node:test';
import { isExplicitPublisherArticleUrl, extractExplicitYoutubeVideoUrls } from '../js/discovery-kind.mjs';
import assert from 'node:assert/strict';
import {parseRss,parseBingNewsRss,mergeCandidates,newsFeedUrl,bingNewsFeedUrl,relevanceScore,collectFeeds,shouldRetryThumbnailFetch,enrichThumbnails,getDailySearches,SEARCH_PACKS,SEARCHES,summarizeQueryPerformance,summarizeQueryPerformanceBySource,serializeQueryFailureHistory,mergeQueryFailureHistory,summarizeCandidateAdditions,assertExistingThumbnailFieldsPreserved} from '../scripts/collect-news.mjs';
const fixture='<rss><channel><item><title>오해원 인터뷰</title><link>https://news.example/a</link><pubDate>Thu, 20 Nov 2026 02:00:00 GMT</pubDate><description>Haewon interview</description><source>News</source><media:thumbnail url="https://img.example/thumb.jpg" /></item></channel></rss>';
test('RSS에서 제목, 링크, 날짜, 검색 출처 메타데이터를 추출한다',()=>{const [item]=parseRss(fixture,'오해원', '2026-11-20T00:00:00Z');assert.equal(item.title,'오해원 인터뷰');assert.equal(item.url,'https://news.example/a');assert.equal(item.sourceName,'News');assert.equal(item.status,'candidate');assert.equal(item.thumbnailUrl,'https://img.example/thumb.jpg');});
test('new URL candidates are separated from records actually persisted after title deduplication',()=>{
 const title='A sufficiently long headline that should deduplicate across different URLs';
 const existing=[{id:'existing',title,url:'https://news.example/original'}];
 const incoming=[
  {id:'same-title-new-url',title,url:'https://news.example/new-url'},
  {id:'new-record',title:'A separate and sufficiently long headline for a genuinely new record',url:'https://news.example/other'}
 ];
 const merged=mergeCandidates(existing,incoming,{protectedIds:new Set(['existing'])});
 assert.deepEqual(summarizeCandidateAdditions(existing,incoming,merged),{newUrlCandidates:2,added:1});
});

test('protected existing records preserve thumbnail field presence and values exactly',()=>{
 const title='A sufficiently long legacy headline for protected thumbnail metadata';
 const existing=[{id:'legacy-record',title,url:'https://news.example/legacy'}];
 const incoming=[{id:'new-candidate',title,url:'https://news.example/new',thumbnailUrl:'https://images.example/new.jpg',thumbnailMetaFetch:{status:'found'}}];
 const merged=mergeCandidates(existing,incoming,{protectedIds:new Set(['legacy-record'])});
 assert.equal(merged.length,1);
 assert.equal(Object.hasOwn(merged[0],'thumbnailUrl'),false);
 assert.equal(Object.hasOwn(merged[0],'thumbnailMetaFetch'),false);
 assert.doesNotThrow(()=>assertExistingThumbnailFieldsPreserved(existing,merged));
});

test('중복 URL 후보는 하나로 합친다',()=>{const a=parseRss(fixture,'오해원')[0];assert.equal(mergeCandidates([a],[a]).length,1);});
test('검색어는 RSS URL에서 인코딩된다',()=>{assert.match(newsFeedUrl('오해원 NMIXX'),/q=%/);});
test('Google News RSS query applies a bounded 30-day freshness operator',()=>{const url=new URL(newsFeedUrl('NMIXX Haewon festival'));assert.equal(url.searchParams.get('q'),'NMIXX Haewon festival when:30d');assert.equal(url.searchParams.get('ceid'),'KR:ko');});
test('Bing RSS endpoint does not receive the API-only freshness parameter',()=>{const url=new URL(bingNewsFeedUrl('NMIXX Haewon festival'));assert.equal(url.searchParams.get('format'),'rss');assert.equal(url.searchParams.has('freshness'),false);});
test('비 RSS를 거부한다',()=>{assert.throws(()=>parseRss('<html/>','query'),/RSS/);});

test('관련성 점수는 해원 및 NMIXX 키워드에 반응한다',()=>{assert.ok(relevanceScore('오해원 NMIXX 직캠','')>relevanceScore('일반 뉴스',''));});

test('partial feed failure does not discard successful query results',async()=>{
 const fetchImpl=async url=>decodeURIComponent(String(url)).includes('오해원')?new Response(fixture,{status:200}):new Response('',{status:503});
 const result=await collectFeeds({queries:['오해원','해원'],fetchImpl,now:'2026-11-20T00:00:00Z'});
 assert.equal(result.successfulQueries,1);
 assert.equal(result.failures.length,1);
 assert.equal(result.incoming.length,1);
});
test('all query failures are reported without throwing inside collector',async()=>{
 const result=await collectFeeds({queries:['a','b'],fetchImpl:async()=>new Response('',{status:502})});
 assert.equal(result.successfulQueries,0);
 assert.equal(result.failures.length,2);
 assert.equal(result.incoming.length,0);
});

test('dedicated video search pack contains fancam terms without mixing them into the photo pack',()=>{
 const videoPack=SEARCH_PACKS[6],photoPack=SEARCH_PACKS[3];
 assert.equal(videoPack.length,6);
 assert.ok(videoPack.every(query=>/(fancam|직캠)/i.test(query)));
 assert.ok(videoPack.every(query=>query.includes('site:youtube.com/watch')));
 assert.ok(videoPack.some(query=>query.includes('@MCOUNTDOWN')));
 assert.ok(videoPack.some(query=>query.includes('KBS Kpop')));
 assert.ok(videoPack.some(query=>query.includes('MBCkpop')));
 assert.ok(videoPack.some(query=>query.includes('SBSKPOP')));
 assert.ok(videoPack.some(query=>query.includes('Birthday Wish')));
 assert.ok(videoPack.some(query=>query.includes('Heavy Serenade')));
 assert.ok(photoPack.every(query=>!/(fancam|직캠)/i.test(query)));
});

test('RSS YouTube video link is retained as a candidate with its thumbnail',()=>{const xml='<rss><channel><item><title>Haewon official stage video</title><link>https://www.youtube.com/watch?v=video123</link><description>Official clip</description><media:thumbnail url="https://img.example/youtube.jpg" /></item></channel></rss>';const [item]=parseRss(xml,'Haewon');assert.equal(item.url,'https://www.youtube.com/watch?v=video123');assert.equal(item.thumbnailUrl,'https://img.example/youtube.jpg');});

import {extractRssThumbnailCandidates,extractOpenGraphImageCandidates} from '../scripts/collect-news.mjs';
test('RSS enclosure accepts image MIME types but ignores audio',()=>{
 const xml='<item><enclosure url="https://img.example/a.jpg" type="image/jpeg"/><enclosure url="https://audio.example/a.mp3" type="audio/mpeg"/></item>';
 const candidates=extractRssThumbnailCandidates(xml);
 assert.equal(candidates.length,1);assert.equal(candidates[0].source,'enclosure');
});
test('RSS media and description images resolve relative HTTPS URLs with source priority',()=>{
 const xml='<item><media:content url="/media.jpg" medium="image"/><media:thumbnail url="https://img.example/thumb.jpg"/></item>';
 const candidates=extractRssThumbnailCandidates(xml,'<img src="/desc.jpg"/>','https://publisher.example/story');
 assert.deepEqual(candidates.map(x=>x.source),['media:thumbnail','media:content','rss-description-html']);
 assert.equal(candidates[1].url,'https://publisher.example/media.jpg');
});
test('article metadata parser extracts OG, Twitter, JSON-LD and itemprop candidates in priority order',()=>{
 const html='<meta property="og:image" content="/og.jpg"><meta name="twitter:image:src" content="https://img.example/twitter.jpg"><meta itemprop="image" content="/schema.jpg"><script type="application/ld+json">{"@type":"NewsArticle","image":["/jsonld.jpg"]}</script>';
 const candidates=extractOpenGraphImageCandidates(html,'https://publisher.example/article');
 assert.deepEqual(candidates.map(x=>x.source),['og:image','twitter:image:src','itemprop:image','jsonld:image']);
 assert.equal(candidates[0].url,'https://publisher.example/og.jpg');
});
test('image candidates reject non-HTTPS and logo-like image URLs',()=>{
 const html='<meta property="og:image" content="http://img.example/a.jpg"><meta property="og:image:secure_url" content="https://img.example/logo.png">';
 assert.deepEqual(extractOpenGraphImageCandidates(html),[]);
});

import {summarizeRssImageSignals} from '../scripts/collect-news.mjs';
test('RSS response diagnostics count image-bearing structures without storing raw feed bodies',()=>{
 const xml='<rss><channel><item><description><![CDATA[<img src="https://img.test/a.jpg"/>]]></description><media:thumbnail url="https://img.test/a.jpg"/></item><item><content:encoded><![CDATA[<img src="https://img.test/b.jpg"/>]]></content:encoded><enclosure url="https://img.test/b.jpg" type="image/jpeg"/></item></channel></rss>';
 const result=summarizeRssImageSignals(xml);
 assert.equal(result.items,2);assert.equal(result.mediaThumbnailTags,1);assert.equal(result.enclosureTags,1);
 assert.equal(result.descriptionImageTags,1);assert.equal(result.contentEncodedImageTags,1);assert.equal(result.itemsWithImageSignals,2);
});


test('HTTP 405 metadata failures are classified distinctly and backed off for seven days',async()=>{
 const fetchedAt='2026-11-25T00:00:00.000Z',day=86400000;
 const meta={status:'failed',errorCode:'method-not-allowed',fetchedAt};
 assert.equal(shouldRetryThumbnailFetch(meta,Date.parse(fetchedAt)+day),false);
 assert.equal(shouldRetryThumbnailFetch(meta,Date.parse(fetchedAt)+7*day),true);
});

test('HTTP 405 metadata responses preserve the article and never trigger a method fallback',async()=>{
 const methods=[];
 const item={id:'http-405',title:'Haewon article',url:'https://publisher.example/article',publisherArticleUrl:'https://publisher.example/article',thumbnailUrl:''};
 const result=await enrichThumbnails([item],{
  fetchImpl:async(_url,options)=>{methods.push(options.method);return new Response('',{status:405,headers:{Allow:'HEAD'}});},
  now:'2026-11-25T00:00:00.000Z',offset:0
 });
 assert.deepEqual(methods,['GET']);
 assert.equal(result.attempted,1);
 assert.equal(result.failed,1);
 assert.equal(result.items.length,1);
 assert.equal(result.items[0].url,item.url);
 assert.equal(result.items[0].thumbnailMetaFetch.statusCode,405);
 assert.equal(result.items[0].thumbnailMetaFetch.errorCode,'method-not-allowed');
 assert.equal(shouldRetryThumbnailFetch(result.items[0].thumbnailMetaFetch,Date.parse('2026-11-26T00:00:00.000Z')),false);
});


test('legacy HTTP 405 records previously mislabeled network-error also receive seven-day backoff',()=>{
 const fetchedAt='2026-11-25T00:00:00.000Z',day=86400000;
 const legacyMeta={status:'failed',statusCode:405,errorCode:'network-error',fetchedAt};
 assert.equal(shouldRetryThumbnailFetch(legacyMeta,Date.parse(fetchedAt)+day),false);
 assert.equal(shouldRetryThumbnailFetch(legacyMeta,Date.parse(fetchedAt)+6*day),false);
 assert.equal(shouldRetryThumbnailFetch(legacyMeta,Date.parse(fetchedAt)+7*day),true);
});


test('Bing RSS direct YouTube results stay video candidates and never enter publisher-page enrichment',async()=>{
 const videoUrl='https://www.youtube.com/watch?v=abcdefghijk';
 const discoveryUrl='https://www.bing.com/news/apiclick.aspx?url='+encodeURIComponent(videoUrl);
 const xml='<rss><channel><item><title>NMIXX Haewon fancam</title><link>'+discoveryUrl+'</link><description>Haewon stage fancam</description></item></channel></rss>';
 const [item]=parseBingNewsRss(xml,'NMIXX Haewon fancam','2026-12-02T00:00:00.000Z');
 assert.equal(item.url,videoUrl);
 assert.equal(item.publisherArticleUrl,'');
 assert.equal(item.publisherHost,'');
 assert.equal(isExplicitPublisherArticleUrl(videoUrl),false);
 assert.deepEqual(extractExplicitYoutubeVideoUrls(item),[videoUrl]);
 let fetchCount=0;
 const enriched=await enrichThumbnails([item],{fetchImpl:async()=>{fetchCount++;return new Response('<html/>');}});
 assert.equal(enriched.attempted,0);
 assert.equal(fetchCount,0);
});

test('Bing RSS social destinations remain candidates but are not publisher articles or enrichment targets',async()=>{
 const postUrl='https://x.com/nmixxiee/status/2112842130163114298';
 const discoveryUrl='https://www.bing.com/news/apiclick.aspx?url='+encodeURIComponent(postUrl);
 const xml='<rss><channel><item><title>NMIXX Haewon public social post candidate</title><link>'+discoveryUrl+'</link><description>Public social post</description></item></channel></rss>';
 const [item]=parseBingNewsRss(xml,'NMIXX Haewon','2026-11-26T00:00:00.000Z');
 assert.equal(item.url,postUrl);
 assert.equal(item.publisherArticleUrl,'');
 assert.equal(item.publisherHost,'');
 assert.equal(item.candidateSources[0].host,'x.com');
 const [merged]=mergeCandidates([{...item,publisherArticleUrl:postUrl,publisherHost:'x.com'}],[item]);
 assert.equal(merged.url,postUrl);
 assert.equal(merged.publisherArticleUrl,'');
 let fetchCount=0;
 const enriched=await enrichThumbnails([item],{fetchImpl:async()=>{fetchCount++;return new Response('<meta property="og:image" content="https://pbs.twimg.com/example.jpg">');}});
 assert.equal(enriched.attempted,0);
 assert.equal(fetchCount,0);
 assert.equal(enriched.items[0].url,postUrl);
});


test('default query selection ignores inherited Actions dispatch inputs while explicit video dispatch remains opt-in',()=>{
 const day='2026-11-25';
 const defaultPack=getDailySearches(day,0);
 assert.deepEqual(defaultPack,getDailySearches(day,0,'','',''));
 assert.deepEqual(getDailySearches(day,0,'workflow_dispatch','','video'),SEARCH_PACKS[6]);
});

test('news search packs rotate between twice-daily runs and expand topic coverage',()=>{
 const morning=getDailySearches('2026-11-25',0),evening=getDailySearches('2026-11-25',1);
 assert.notDeepEqual(morning,evening);
 assert.equal(SEARCH_PACKS.length,7);
 assert.ok(SEARCH_PACKS.every(pack=>pack.length===6));
 assert.equal(SEARCHES.length,42);
 assert.equal(new Set(SEARCHES).size,42,'all search-pack query phrases must be unique');
 assert.ok(SEARCHES.some(query=>/interview/i.test(query)));
 assert.ok(SEARCHES.some(query=>/광고|brand|campaign/i.test(query)));
 assert.ok(SEARCHES.some(query=>/사진|photos|fansite|프리뷰/i.test(query)));
 assert.ok(SEARCHES.some(query=>/site:newsis\.com/i.test(query)));
 assert.ok(SEARCHES.some(query=>/방송|broadcast|radio/i.test(query)));
});

test('dedicated photo and video dispatches are explicit while hourly schedules remain editorial',()=>{
 const day='2026-12-02';
 assert.deepEqual(getDailySearches(day,17,'workflow_dispatch','','photo'),SEARCH_PACKS[3]);
 assert.deepEqual(getDailySearches(day,8,'workflow_dispatch','','video'),SEARCH_PACKS[6]);
 const scheduled=getDailySearches(day,17,'schedule','17 * * * *');
 assert.ok(SEARCH_PACKS.filter((_,index)=>index!==3&&index!==6).some(pack=>JSON.stringify(pack)===JSON.stringify(scheduled)));
 assert.notDeepEqual(scheduled,SEARCH_PACKS[3]);
 assert.notDeepEqual(scheduled,SEARCH_PACKS[6]);
 assert.notDeepEqual(getDailySearches(day,17,'push','17 * * * *'),SEARCH_PACKS[3]);
 assert.notDeepEqual(getDailySearches(day,17,'push','17 * * * *'),SEARCH_PACKS[6]);
 assert.equal(SEARCH_PACKS[3].length,6);
 assert.equal(SEARCH_PACKS[6].length,6);
});

test('per-query quality metrics measure unique URLs, duplicate titles, relevance proxy and publication lag',()=>{
 const now='2026-11-25T00:00:00Z';
 const rows=[
  {query:'q1',url:'https://news.test/a?utm_source=rss',title:'오해원 인터뷰 특별 기획 기사 내용과 현장 취재를 담은 상세 보도 제목입니다 추가 취재 기록',publisherArticleUrl:'https://news.test/a',publishedAt:'2026-11-24T00:00:00Z'},
  {query:'q1',url:'https://news.test/a',title:'오해원 인터뷰 특별 기획 기사 내용과 현장 취재를 담은 상세 보도 제목입니다 추가 취재 기록',publisherArticleUrl:'',publishedAt:'2026-11-20T00:00:00Z'},
  {query:'q2',url:'https://news.test/a',title:'Haewon interview special story with additional context and a longer headline',publisherArticleUrl:'https://news.test/a',publishedAt:'2026-11-23T00:00:00Z'},
  {query:'q2',url:'https://news.test/b',title:'General unrelated article headline',publisherArticleUrl:'',publishedAt:'not-a-date'}
 ];
 const report=summarizeQueryPerformance(rows,['q1','q2'],now);
 const trackingVariants=summarizeQueryPerformance([
  {query:'q3',url:'https://news.test/story?source=one&utm_source=rss'},
  {query:'q3',url:'https://news.test/story?source=two&utm_source=rss'}
 ],['q3'],now)[0];
 assert.equal(trackingVariants.uniqueCandidates,2,'content-bearing source parameters must not be stripped');

 assert.equal(report[0].candidates,2);
 assert.equal(report[0].uniqueCandidates,1);
 assert.equal(report[0].duplicateUrlOccurrences,1);
 assert.equal(report[0].duplicateTitleOccurrences,1);
 assert.equal(report[0].titleKeywordMatches,2);
 assert.equal(report[0].explicitPublisherUrls,1);
 assert.equal(report[0].crossQueryDuplicateUrls,1);
 assert.equal(report[0].medianPublicationLagHours,72);
 assert.equal(report[1].crossQueryDuplicateUrls,1);
 assert.equal(report[1].unknownDates,1);
});


test('per-query publication freshness separates recent, stale, unknown and future dates',()=>{
 const now='2026-11-26T00:00:00.000Z';
 const rows=[
  {query:'freshness',url:'https://news.test/7d',publishedAt:'2026-11-20T00:00:00.000Z'},
  {query:'freshness',url:'https://news.test/30d',publishedAt:'2026-11-10T00:00:00.000Z'},
  {query:'freshness',url:'https://news.test/90d',publishedAt:'2026-09-10T00:00:00.000Z'},
  {query:'freshness',url:'https://news.test/old',publishedAt:'2026-01-01T00:00:00.000Z'},
  {query:'freshness',url:'https://news.test/unknown',publishedAt:'not-a-date'},
  {query:'freshness',url:'https://news.test/future',publishedAt:'2026-11-27T00:00:00.000Z'}
 ];
 const [report]=summarizeQueryPerformance(rows,['freshness'],now);
 assert.deepEqual(report.publicationFreshness,{within7Days:1,within30Days:1,within90Days:1,olderThan90Days:1,unknown:1,future:1,within7DaysRate:17,within30DaysRate:33});
 assert.equal(report.unknownDates,1);
 assert.equal(report.futureDated,1);
});

import { classifyNewsFeedResponse, getFeedResponseHost, getFeedResponsePath, summarizeHtmlResponse } from '../scripts/collect-news.mjs';
test('feed response host and path diagnostics omit query strings and credentials',()=>{
 assert.equal(getFeedResponseHost('https://WWW.Bing.com/challenge?token=secret'),'www.bing.com');
 assert.equal(getFeedResponseHost('not a url'),'');
 assert.equal(getFeedResponsePath('https://www.bing.com/challenge?token=secret'),'/challenge');
 assert.equal(getFeedResponsePath('not a url'),'');
});
test('HTML response fingerprint stores only body size, digest and coarse challenge markers',()=>{
 const diagnostic=summarizeHtmlResponse('<!doctype html><html><title>Access denied</title><body>unusual traffic</body></html>');
 assert.equal(diagnostic.responseBodyBytes,Buffer.byteLength('<!doctype html><html><title>Access denied</title><body>unusual traffic</body></html>'));
 assert.match(diagnostic.responseBodySha256,/^[a-f0-9]{64}$/);
 assert.deepEqual(diagnostic.responseSignals,['access-denied','unusual-traffic']);
 assert.equal(JSON.stringify(diagnostic).includes('Access denied'),false);
});
test('Bing feed response diagnostics distinguish RSS, Atom, HTML and empty bodies without storing response content',()=>{
 assert.equal(classifyNewsFeedResponse('<rss><channel/></rss>','application/rss+xml'),'rss');
 assert.equal(classifyNewsFeedResponse('<feed xmlns="http://www.w3.org/2005/Atom"/>','application/atom+xml'),'atom');
 assert.equal(classifyNewsFeedResponse('<!doctype html><html/>','text/html'),'html');
 assert.equal(classifyNewsFeedResponse('',''),'empty');
 assert.equal(classifyNewsFeedResponse('unexpected payload','application/octet-stream'),'unknown');
});
test('Bing non-RSS responses retain safe HTML fingerprints without storing response text or query strings',async()=>{
 const body='<!doctype html><html><title>Access denied</title><body>unusual traffic</body></html>';
 const result=await collectFeeds({queries:['diagnostic query'],fetchImpl:async url=>{
  if(String(url).includes('bing.com'))return {ok:true,status:200,url:'https://WWW.Bing.com/challenge?token=secret',redirected:true,headers:new Headers({'content-type':'text/html; charset=utf-8'}),text:async()=>body};
  return new Response(fixture,{status:200,headers:{'content-type':'application/rss+xml'}});
 }});
 assert.equal(result.bingFailures.length,1);
 assert.deepEqual(result.bingFailures[0],{query:'diagnostic query',error:'Bing RSS 응답이 아닙니다',status:200,contentType:'text/html; charset=utf-8',responseFormat:'html',retryAttempted:false,responseHost:'www.bing.com',responsePath:'/challenge',redirected:true,...summarizeHtmlResponse(body)});
 assert.equal(JSON.stringify(result.bingFailures).includes('Access denied'),false);
 assert.equal(JSON.stringify(result.bingFailures).includes('token=secret'),false);
});

import { serializeFeedFailure } from '../scripts/collect-news.mjs';
test('feed failure serializer preserves safe HTML fingerprints and excludes response bodies',()=>{
 const diagnostic=summarizeHtmlResponse('<html>access denied</html>');
 const row=serializeFeedFailure({query:'q',error:'HTTP 429',status:429,contentType:'text/html; charset=utf-8',responseFormat:'html',responseHost:'response.example',responsePath:'/challenge',redirected:true,...diagnostic,body:'private response body'});
 assert.deepEqual(row,{query:'q',error:'HTTP 429',retryAttempted:false,status:429,contentType:'text/html; charset=utf-8',responseFormat:'html',responseHost:'response.example',responsePath:'/challenge',redirected:true,...diagnostic});
 assert.equal(JSON.stringify(row).includes('private response body'),false);
});
test('Google and Bing partial failures preserve HTTP status and response format in collector output',async()=>{
 const result=await collectFeeds({queries:['diagnostic query'],fetchImpl:async url=>{
  if(String(url).includes('bing.com'))return new Response('<!doctype html><html><title>temporary response</title></html>',{status:200,headers:{'content-type':'text/html; charset=utf-8'}});
  return new Response('rate limited',{status:429,headers:{'content-type':'text/html; charset=utf-8'}});
 }});
 assert.deepEqual(result.failures[0],{query:'diagnostic query',error:'HTTP 429',status:429,contentType:'text/html; charset=utf-8',responseFormat:'html',retryAttempted:false});
 assert.deepEqual(result.bingFailures[0],{query:'diagnostic query',error:'Bing RSS 응답이 아닙니다',status:200,contentType:'text/html; charset=utf-8',responseFormat:'html',retryAttempted:false,...summarizeHtmlResponse('<!doctype html><html><title>temporary response</title></html>')});
});


test('append-only failure history stores safe HTML response fingerprints without body content',()=>{
 const body='<html>Access denied unusual traffic</html>',diagnostic=summarizeHtmlResponse(body);
 const rows=mergeQueryFailureHistory([],{runId:'r-html',occurredAt:'2026-12-02T01:00:00.000Z',bingFailures:[{query:'photo query',error:'Bing RSS 응답이 아닙니다',status:200,contentType:'text/html',responseFormat:'html',responseHost:'www.bing.com',responsePath:'/challenge',retryAttempted:false,...diagnostic}]});
 assert.deepEqual(rows[0],{runId:'r-html',sourceId:'bing-news-rss',query:'photo query',error:'Bing RSS 응답이 아닙니다',retryAttempted:false,occurredAt:'2026-12-02T01:00:00.000Z',status:200,contentType:'text/html',responseFormat:'html',responseHost:'www.bing.com',responsePath:'/challenge',...diagnostic});
 assert.equal(JSON.stringify(rows).includes('Access denied'),false);
});
test('serialized failure history is valid JSON with a real trailing newline',()=>{
 const serialized=serializeQueryFailureHistory([{runId:'r1',sourceId:'google-news-rss',query:'q',error:'HTTP 429',retryAttempted:false,occurredAt:'2026-11-27T00:00:00.000Z'}]);
 assert.equal(serialized.endsWith('\\n'),false,'the file must not end with the two literal characters backslash+n');
 assert.equal(serialized.endsWith('\n'),true,'JSON file ends with a newline');
 assert.equal(JSON.parse(serialized).failures.length,1);
});


test('append-only query failure history preserves earlier failures, appends a distinct later failure, and deduplicates replays',()=>{
 const first=[{runId:'45916213360',sourceId:'google-news-rss',query:'오해원 근황',error:'HTTP 429',status:429,contentType:'text/html; charset=UTF-8',responseFormat:'html',retryAttempted:false,occurredAt:'2026-11-27T00:21:13.000Z'}];
 const afterSuccessfulRun=mergeQueryFailureHistory(first,{
  runId:'45926600456',occurredAt:'2026-11-27T02:08:57.000Z',googleFailures:[],bingFailures:[]
 });
 assert.deepEqual(afterSuccessfulRun,first,'a successful later run must not erase a prior failure');
 const second=mergeQueryFailureHistory(afterSuccessfulRun,{
  runId:'45930000000',occurredAt:'2026-11-27T11:17:00.000Z',
  googleFailures:[{query:'오해원 인터뷰',error:'HTTP 503',status:503,contentType:'text/html; charset=utf-8',responseFormat:'html',retryAttempted:false}],
  bingFailures:[]
 });
 assert.equal(second.length,2,'a distinct query failure in a later run is a new event');
 assert.deepEqual(second[0],first[0],'the original event remains byte-for-byte equivalent');
 assert.deepEqual(second[1],{
  runId:'45930000000',sourceId:'google-news-rss',query:'오해원 인터뷰',error:'HTTP 503',
  retryAttempted:false,occurredAt:'2026-11-27T11:17:00.000Z',status:503,
  contentType:'text/html; charset=utf-8',responseFormat:'html'
 });
 const replay=mergeQueryFailureHistory(second,{
  runId:'45930000000',occurredAt:'2026-11-27T11:18:00.000Z',
  googleFailures:[{query:'오해원 인터뷰',error:'HTTP 500',status:500,retryAttempted:false}],
  bingFailures:[]
 });
 assert.deepEqual(replay,second,'replaying the same run/source/query key must not add or rewrite an event');
 const sameQueryNextRun=mergeQueryFailureHistory(replay,{
  runId:'45930000001',occurredAt:'2026-11-27T11:19:00.000Z',
  googleFailures:[{query:'오해원 인터뷰',error:'HTTP 429',status:429,retryAttempted:false}],
  bingFailures:[]
 });
 assert.equal(sameQueryNextRun.length,3,'the same query failing in a different run is a distinct event');
});

test('Retry-After is recorded only from an actual response header and each query is requested once',async()=>{
 let googleCalls=0,bingCalls=0;
 const result=await collectFeeds({queries:['retry-after diagnostic'],fetchImpl:async url=>{
  if(String(url).includes('nwww.newsis.com'))return new Response('',{status:503});
  if(String(url).includes('bing.com')){
   bingCalls++;
   return new Response(fixture,{status:200,headers:{'content-type':'application/rss+xml'}});
  }
  googleCalls++;
  return new Response('rate limited',{status:429,headers:{'content-type':'text/html; charset=utf-8','retry-after':'120'}});
 }});
 assert.equal(googleCalls,1,'Google query must not be blindly retried');
 assert.equal(bingCalls,1,'Bing query must be requested exactly once');
 assert.equal(result.failures.length,1);
 assert.equal(result.failures[0].retryAfter,'120');
 assert.equal(result.failures[0].retryAttempted,false);
 assert.equal(result.bingFailures.length,0);
});


test('per-query freshness metrics are separated by Google and Bing source',()=>{
 const rows=[
  {query:'q',discoverySource:'google-news-rss',url:'https://news.test/google-recent',publishedAt:'2026-11-25T00:00:00.000Z'},
  {query:'q',discoverySource:'bing-news-rss',url:'https://news.test/bing-old',publishedAt:'2026-08-01T00:00:00.000Z'},
  {query:'newsis-entertainment',discoverySource:'newsis-rss',url:'https://www.newsis.com/view/1',publishedAt:'2026-11-26T00:00:00.000Z'}
 ];
 const metrics=summarizeQueryPerformanceBySource(rows,['q'],'2026-11-28T00:00:00.000Z');
 assert.equal(metrics.googleNewsRss[0].candidates,1);
 assert.equal(metrics.googleNewsRss[0].publicationFreshness.within7Days,1);
 assert.equal(metrics.googleNewsRss[0].publicationFreshness.olderThan90Days,0);
 assert.equal(metrics.bingNewsRss[0].candidates,1);
 assert.equal(metrics.bingNewsRss[0].publicationFreshness.olderThan90Days,1);
 assert.equal(metrics.newsisRss[0].candidates,1);
 assert.equal(metrics.newsisRss[0].publicationFreshness.within7Days,1);
});

test('collector reports Google and Bing candidate counts separately',async()=>{
 const bingUrl='https://www.bing.com/news/apiclick.aspx?url='+encodeURIComponent('https://publisher.example/bing-story');
 const bingXml='<rss><channel><item><title>Bing story</title><link>'+bingUrl+'</link><pubDate>Thu, 20 Nov 2026 02:00:00 GMT</pubDate></item></channel></rss>';
 const result=await collectFeeds({queries:['q'],now:'2026-11-28T00:00:00.000Z',fetchImpl:async url=>String(url).includes('bing.com')?new Response(bingXml,{status:200}):new Response(fixture,{status:200})});
 assert.equal(result.googleCandidates,1);
 assert.equal(result.bingCandidates,1);
});
