import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNewsisRss, collectFeeds, verifyPublisherRssThumbnails, shouldRetryThumbnailFetch, NEWSIS_ENTERTAINMENT_RSS_URL, summarizeQueryPerformanceBySource, summarizePublisherRssThumbnailEnrichment, summarizeThumbnailEnrichment } from '../scripts/collect-news.mjs';
const xml=`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
 <item><title>오해원 인터뷰 현장</title><link>https://www.newsis.com/view/NISX20261129_0000000001</link><guid>https://www.newsis.com/view/NISX20261129_0000000001</guid><pubDate>Sun, 29 Nov 2026 00:00:00 GMT</pubDate><description><![CDATA[<img src="https://image.newsis.com/haewon-article.jpg">]]></description></item>
 <item><title>일반 연예 소식</title><link>https://www.newsis.com/view/NISX20261129_0000000002</link><pubDate>Sun, 29 Nov 2026 00:00:00 GMT</pubDate><description>일반 소식</description></item>
 <item><title>Haewon external mirror must not be collected</title><link>https://example.org/story</link><pubDate>Sun, 29 Nov 2026 00:00:00 GMT</pubDate><description><![CDATA[<img src="https://image.newsis.com/external.jpg">]]></description></item>
</channel></rss>`;
function fakeResponse({body='',status=200,contentType='text/xml',url=NEWSIS_ENTERTAINMENT_RSS_URL}={}){return {ok:status>=200&&status<300,status,url,headers:{get:name=>name.toLowerCase()==='content-type'?contentType:null},text:async()=>body};}

test('Newsis RSS parser keeps only relevant direct HTTPS publisher articles and per-item image candidates',()=>{
 const parsed=parseNewsisRss(xml,'2026-11-29T00:00:00.000Z');
 assert.equal(parsed.feedItems,3);assert.equal(parsed.directHttpsPublisherArticleUrls,2);assert.equal(parsed.relevantCandidates,1);assert.equal(parsed.itemsWithImageCandidates,1);assert.equal(parsed.imageCandidates,1);
 assert.deepEqual(parsed.relevanceDiagnostics,{titleKeywordMatches:1,descriptionKeywordMatches:0,titleOrDescriptionMatches:1,contentEncodedKeywordMatches:0,titleDescriptionOrContentEncodedMatches:1,excludedWithoutKeyword:1,directItemsWithImageCandidates:1,directImageCandidates:1});
 const [item]=parsed.items;
 assert.equal(item.sourceName,'뉴시스');assert.equal(item.discoverySource,'newsis-rss');assert.equal(item.url,'https://www.newsis.com/view/NISX20261129_0000000001');assert.equal(item.publisherArticleUrl,item.url);assert.equal(item.publisherHost,'www.newsis.com');assert.equal(item.sourceUrl,'https://www.newsis.com/');assert.equal(item.thumbnailUrl,'');assert.equal(item.thumbnailCandidates[0].source,'newsis-rss:rss-description-html');
});

test('collectFeeds records Newsis as a separate source and never folds it into Google/Bing counts',async()=>{
 const result=await collectFeeds({queries:[],now:'2026-11-29T00:00:00.000Z',fetchImpl:async url=>{assert.equal(String(url),NEWSIS_ENTERTAINMENT_RSS_URL);return fakeResponse({body:xml});}});
 assert.equal(result.publisherRss.status,'success');assert.equal(result.publisherRss.feedItems,3);assert.equal(result.publisherRss.directHttpsPublisherArticleUrls,2);assert.equal(result.publisherCandidates,1);assert.equal(result.googleCandidates,0);assert.equal(result.bingCandidates,0);assert.equal(result.incoming.length,1);
 const metrics=summarizeQueryPerformanceBySource(result.incoming,[],'2026-11-29T00:00:00.000Z');
 assert.equal(metrics.googleNewsRss.length,0);assert.equal(metrics.bingNewsRss.length,0);assert.equal(metrics.newsisRss[0].candidates,1);
});

test('Newsis relevance can be established from description metadata even when title has no member keyword',()=>{
 const xml='<rss><channel><item><title>방송 현장 사진</title><link>https://www.newsis.com/view/NISX20261129_0000000004</link><description>엔믹스 해원 인터뷰가 공개됐다</description></item></channel></rss>';
 const parsed=parseNewsisRss(xml,'2026-11-29T00:00:00.000Z');
 assert.equal(parsed.relevantCandidates,1);
 assert.equal(parsed.relevanceDiagnostics.titleKeywordMatches,0);
 assert.equal(parsed.relevanceDiagnostics.descriptionKeywordMatches,1);
 assert.equal(parsed.relevanceDiagnostics.excludedWithoutKeyword,0);
});

test('Newsis relevance can use content:encoded without persisting article body text',()=>{
 const xml='<rss><channel><item><title>방송 현장 사진</title><link>https://www.newsis.com/view/NISX20261129_0000000005</link><description>방송 현장</description><content:encoded><![CDATA[<p>엔믹스 해원 직캠 관련 기사 본문</p>]]></content:encoded></item></channel></rss>';
 const parsed=parseNewsisRss(xml,'2026-11-29T00:00:00.000Z');
 assert.equal(parsed.relevantCandidates,1);
 assert.equal(parsed.relevanceDiagnostics.titleKeywordMatches,0);
 assert.equal(parsed.relevanceDiagnostics.descriptionKeywordMatches,0);
 assert.equal(parsed.relevanceDiagnostics.titleOrDescriptionMatches,0);
 assert.equal(parsed.relevanceDiagnostics.contentEncodedKeywordMatches,1);
 assert.equal(parsed.relevanceDiagnostics.titleDescriptionOrContentEncodedMatches,1);
 assert.equal(parsed.relevanceDiagnostics.excludedWithoutKeyword,0);
 assert.equal(Object.hasOwn(parsed.items[0],'contentEncoded'),false);
 assert.equal(Object.hasOwn(parsed.items[0],'articleBody'),false);
});

test('Newsis feed redirects outside its official HTTPS domain are rejected',async()=>{
 const result=await collectFeeds({queries:[],fetchImpl:async()=>fakeResponse({body:xml,url:'https://example.org/redirected-feed.xml'})});
 assert.equal(result.publisherRss.status,'failed');assert.equal(result.publisherRss.errorCode,'OFF_PUBLISHER_FEED_REDIRECT');assert.equal(result.incoming.length,0);
});

test('verified Newsis image HEAD response assigns one provenance-backed unique image',async()=>{
 const [item]=parseNewsisRss(xml,'2026-11-29T00:00:00.000Z').items;const methods=[];
 const result=await verifyPublisherRssThumbnails([item],{now:'2026-11-29T00:00:00.000Z',fetchImpl:async(url,options)=>{methods.push(options.method);return fakeResponse({status:200,url:String(url),contentType:'image/jpeg'});}});
 assert.deepEqual(methods,['HEAD']);assert.equal(result.attempted,1);assert.equal(result.assigned,1);assert.equal(result.items[0].thumbnailUrl,'https://image.newsis.com/haewon-article.jpg');assert.equal(result.items[0].thumbnailSource,'newsis-rss:rss-description-html');assert.equal(result.items[0].thumbnailProvenance.articleUrl,item.publisherArticleUrl);assert.equal(result.items[0].thumbnailMetaFetch.status,'assigned');
});

test('existing 273 shared legacy image assignments are preserved and block duplicate Newsis assignment',async()=>{
 const shared='https://image.newsis.com/legacy-shared.jpg';const legacy=Array.from({length:273},(_,index)=>({id:'legacy-'+index,thumbnailUrl:shared}));
 const [item]=parseNewsisRss(xml.replace('haewon-article.jpg','legacy-shared.jpg'),'2026-11-29T00:00:00.000Z').items;let calls=0;
 const result=await verifyPublisherRssThumbnails([...legacy,item],{now:'2026-11-29T00:00:00.000Z',fetchImpl:async()=>{calls++;return fakeResponse({contentType:'image/jpeg'});}});
 assert.equal(calls,0);assert.equal(result.attempted,0);assert.equal(result.duplicateRejected,1);assert.equal(result.items.slice(0,273).filter(row=>row.thumbnailUrl===shared).length,273);assert.equal(result.items[273].thumbnailUrl,'');assert.equal(result.items[273].thumbnailMetaFetch.status,'duplicate-rejected');
});

test('Newsis image HEAD 405 is not retried with GET and uses the seven-day backoff',async()=>{
 const [item]=parseNewsisRss(xml,'2026-11-29T00:00:00.000Z').items;const methods=[];const now='2026-11-29T00:00:00.000Z';
 const result=await verifyPublisherRssThumbnails([item],{now,fetchImpl:async(_url,options)=>{methods.push(options.method);return fakeResponse({status:405,contentType:'text/html'});}});
 assert.deepEqual(methods,['HEAD']);assert.equal(result.failed,1);assert.equal(result.items[0].thumbnailMetaFetch.errorCode,'method-not-allowed');assert.equal(shouldRetryThumbnailFetch(result.items[0].thumbnailMetaFetch,Date.parse(now)+6*86400000),false);assert.equal(shouldRetryThumbnailFetch(result.items[0].thumbnailMetaFetch,Date.parse(now)+7*86400000),true);
});

test('Newsis image candidates are not assigned when HEAD reports a non-image content type',async()=>{
 const [item]=parseNewsisRss(xml,'2026-11-29T00:00:00.000Z').items;
 const result=await verifyPublisherRssThumbnails([item],{fetchImpl:async()=>fakeResponse({status:200,contentType:'text/html'})});
 assert.equal(result.assigned,0);assert.equal(result.missing,1);assert.equal(result.items[0].thumbnailUrl,'');
});

test('publisher RSS console summary excludes the full archive and raw result list',()=>{
 const summary=summarizePublisherRssThumbnailEnrichment({items:Array.from({length:1000},()=>({id:'archive-record'})),results:[{url:'https://image.newsis.com/private-path.jpg'}],attempted:2,processed:3,found:2,assigned:1,duplicateRejected:1,missing:0,failed:0});
 assert.deepEqual(summary,{attempted:2,processed:3,found:2,assigned:1,duplicateRejected:1,missing:0,failed:0});
 assert.equal(Object.hasOwn(summary,'items'),false);
 assert.equal(Object.hasOwn(summary,'results'),false);
});

test('article-page thumbnail console summary omits archive items and candidate results',()=>{
 const summary=summarizeThumbnailEnrichment({items:Array.from({length:1000},()=>({id:'archive-record'})),results:[{url:'https://example.test/image.jpg'}],attempted:2,found:1,assigned:1,duplicateRejected:0,wrapperOnly:0,missing:1,failed:0});
 assert.deepEqual(summary,{attempted:2,found:1,assigned:1,duplicateRejected:0,wrapperOnly:0,missing:1,failed:0});
 assert.equal(Object.hasOwn(summary,'items'),false);
 assert.equal(Object.hasOwn(summary,'results'),false);
});
