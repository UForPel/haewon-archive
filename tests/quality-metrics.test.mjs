import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeCollection, summarizeVideoThumbnailAudit, auditLinks, summarizeThumbnailUrls, auditThumbnailResponses, summarizeThumbnailEnrichmentByHost, classifyMissingThumbnailReason, summarizeMissingThumbnailDiagnostics } from '../scripts/quality-metrics.mjs';
test('YouTube thumbnail response audit requires successful image content type',async()=>{
 const report=await auditThumbnailResponses([
  {thumbnailUrl:'https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg'},
  {thumbnailUrl:'https://i.ytimg.com/vi/lmnopqrstuv/hqdefault.jpg'},
  {thumbnailUrl:'https://i.ytimg.com/vi/zzzzzzzzzzz/hqdefault.jpg'}
 ],{limit:10,fetchImpl:async url=>String(url).includes('abcdefghijk')?new Response('',{status:200,headers:{'content-type':'image/jpeg'}}):String(url).includes('lmnopqrstuv')?new Response('',{status:200,headers:{'content-type':'text/html'}}):new Response('',{status:404,headers:{'content-type':'text/html'}})});
 assert.equal(report.checked,3);
 assert.equal(report.results.filter(row=>row.ok&&row.isImage).length,1);
 assert.equal(report.nonImage.length,1);
 assert.equal(report.broken.length,1);
});

test('video audit recognizes only explicit YouTube URLs embedded in public metadata',()=>{
 const report=summarizeVideoThumbnailAudit([], [{title:'Haewon fancam',url:'https://news.google.com/rss/articles/opaque',description:'<a href="https://youtu.be/abcdefghijk">original</a>',thumbnailUrl:'https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg'}]);
 assert.equal(report.discoveryVideoCandidates,1);
 assert.equal(report.explicitYoutubeUrlCandidates,1);
 assert.equal(report.explicitYoutubeUrlCandidatesInAdditionalMetadata,1);
 assert.equal(report.explicitYoutubeUrlCandidatesWithMatchingThumbnail,1);
 assert.equal(report.unresolvedVideoCandidates,0);
});

test('source coverage and classification metrics are based on candidate data',()=>{
 const report=summarizeCollection({videos:[{id:'v1'}],discovery:[{title:'Haewon official interview',sourceName:'A',url:'https://example.com/a',thumbnailUrl:'https://example.com/t',publishedAt:'2026-11-23'},{title:'Haewon event',sourceName:'A',url:'https://example.com/b'}],newsStatus:{requestedQueries:4,successfulQueries:3,fetched:5,uniqueIncoming:4,added:2,totalCandidates:10},videoStatus:{status:'success'},reviews:[]});
 assert.equal(report.sources[0].source,'A');assert.equal(report.sources[0].items,2);assert.equal(report.sources[0].thumbnailCoverage,50);assert.equal(report.collection.newsQuerySuccessRate,75);assert.equal(report.sourceCollectionStatus[0].successRate,75);assert.equal(report.sourceCollectionStatus[1].successRate,100);assert.equal(report.collection.videosTotal,1);assert.equal(report.collection.duplicateGroupsCurrent,2);assert.equal(report.collection.duplicateItemsCollapsedCurrent,0);assert.equal(report.classification.reviewedSamples,0);assert.equal(report.classification.accuracy,null);assert.equal(report.classification.accuracyLabel,'not measured (no category review labels)');
});
test('link audit counts response codes and reports broken links',async()=>{
 const report=await auditLinks([{url:'https://good.test',thumbnailUrl:'https://bad.test/thumb'}],{fetchImpl:async url=>({status:url.includes('bad')?404:200}),limit:5});
 assert.equal(report.checked,2);assert.equal(report.sampledItems,1);assert.equal(report.broken.length,1);assert.equal(report.rateLimited,0);assert.equal(report.unreachable,0);assert.equal(report.thumbnailMissing,0);assert.equal(report.broken[0].status,404);
});
test('429 rate limits are not counted as broken URLs',async()=>{const report=await auditLinks([{url:'https://limited.test'}],{fetchImpl:async()=>({status:429})});assert.equal(report.broken.length,0);assert.equal(report.rateLimited,1);});
test('link audit reports network errors without crashing',async()=>{
 const report=await auditLinks([{url:'https://err.test'}],{fetchImpl:async()=>{throw new Error('network');}});
 assert.equal(report.broken.length,0);assert.equal(report.unreachable,1);assert.match(report.results[0].error,/network/);
});

test('review metrics expose exact-label and per-category agreement',()=>{const report=summarizeCollection({discovery:[{title:'Haewon interview'}],reviews:[{title:'Haewon interview',expectedCategory:'interview'}]});assert.equal(report.classification.accuracy,100);assert.equal(report.classification.exactSingleLabelAccuracy,100);assert.equal(report.classification.perCategoryReview.interview.accuracy,100);});
test('duplicate comparison uses normalized headline groups',()=>{const report=summarizeCollection({discovery:[{title:'Same headline — a sufficiently long news article about Haewon',url:'https://news.google.com/rss/articles/a'},{title:'Same headline a sufficiently long news article about Haewon',url:'https://news.google.com/rss/articles/b'}]});assert.equal(report.collection.newsCandidatesTotal,2);assert.equal(report.collection.duplicateGroupsCurrent,1);assert.equal(report.collection.duplicateItemsCollapsedCurrent,1);assert.equal(report.collection.deduplicationComparison.before,2);assert.equal(report.collection.deduplicationComparison.after,1);});
test('quality report uses incoming collection dedupe before-after comparison',()=>{const report=summarizeCollection({discovery:[{title:'A candidate headline long enough for title matching',url:'https://news.google.com/rss/articles/a'}],newsStatus:{deduplicationComparison:{before:10,after:7,collapsed:3,method:'title-first'}}});assert.equal(report.collection.deduplicationComparison.before,10);assert.equal(report.collection.deduplicationComparison.after,7);assert.equal(report.collection.deduplicationComparison.collapsed,3);});
test('thumbnail audit reports repeated URLs and host distribution without treating variants as duplicates',()=>{const report=summarizeThumbnailUrls([{thumbnailUrl:'https://img.example/a.jpg'},{thumbnailUrl:'https://img.example/a.jpg#fragment'},{thumbnailUrl:'https://cdn.example/b.jpg'},{thumbnailUrl:''}]);assert.equal(report.items,4);assert.equal(report.withThumbnail,3);assert.equal(report.missing,1);assert.equal(report.uniqueThumbnailUrls,2);assert.equal(report.repeatedUrlGroups,1);assert.equal(report.repeatedItems,1);assert.equal(report.hosts.length,2);});

test('thumbnail response audit identifies broken, non-image and valid image responses',async()=>{
 const report=await auditThumbnailResponses([{thumbnailUrl:'https://ok.test/a.jpg'},{thumbnailUrl:'https://text.test/page'},{thumbnailUrl:'https://bad.test/a.png'}],{fetchImpl:async url=>({status:url.includes('bad')?404:200,headers:{get:()=>url.includes('text')?'text/html':'image/jpeg'}})});
 assert.equal(report.checked,3);assert.equal(report.nonImage.length,1);assert.equal(report.broken.length,1);assert.equal(report.results.find(row=>row.url.includes('ok')).isImage,true);
});
test('thumbnail heuristic flags repeated URLs and obvious logo-like path hints without claiming visual certainty',()=>{
 const report=summarizeThumbnailUrls([{thumbnailUrl:'https://img.test/logo.png'},{thumbnailUrl:'https://img.test/logo.png'},{thumbnailUrl:'https://cdn.test/photo.jpg'},{thumbnailUrl:''}]);
 assert.equal(report.repeatedUrlGroups,1);assert.equal(report.repeatedItems,1);assert.equal(report.heuristicFlaggedUrls,1);assert.ok(report.heuristicFlags[0].flags.includes('name-suggests-logo-icon'));
});

test('thumbnail audit warns when one image URL dominates a sample',()=>{const report=summarizeThumbnailUrls(Array.from({length:10},(_,i)=>({thumbnailUrl:i<8?'https://img.test/shared.jpg':'https://img.test/unique'+i+'.jpg'})));assert.equal(report.dominantThumbnailCount,8);assert.equal(report.dominantThumbnailShare,80);assert.equal(report.concentrationWarning,true);});
test('thumbnail audit does not warn for evenly distributed small samples',()=>{const report=summarizeThumbnailUrls([{thumbnailUrl:'https://img.test/a.jpg'},{thumbnailUrl:'https://img.test/b.jpg'},{thumbnailUrl:'https://img.test/c.jpg'},{thumbnailUrl:'https://img.test/d.jpg'}]);assert.equal(report.concentrationWarning,false);});


test('collection quality metrics retain thumbnail assignment and duplicate rejection outcomes',()=>{const report=summarizeCollection({newsStatus:{thumbnailEnrichment:{attempted:12,found:12,assigned:1,duplicateRejected:11,missing:0,failed:0}}});assert.equal(report.collection.thumbnailEnrichment.assigned,1);assert.equal(report.collection.thumbnailEnrichment.duplicateRejected,11);});


test('quality metrics include thumbnail provenance counts and per-attempt source candidates',()=>{const report=summarizeCollection({discovery:[{thumbnailUrl:'https://cdn.test/rss.jpg',thumbnailSource:'media:thumbnail'},{thumbnailUrl:'https://cdn.test/og.jpg',thumbnailSource:'og:image'},{thumbnailUrl:'https://cdn.test/old.jpg'}],newsStatus:{thumbnailEnrichment:{attempted:2,found:2,assigned:1,duplicateRejected:1,missing:0,failed:0,results:[{id:'a',status:'assigned',candidate:{url:'https://cdn.test/og.jpg',source:'og:image'}},{id:'b',status:'duplicate-rejected',candidate:{url:'https://cdn.test/og.jpg',source:'og:image'}}]}}});assert.equal(report.thumbnailProvenance.assignedBySource['media:thumbnail'],1);assert.equal(report.thumbnailProvenance.assignedBySource['og:image'],1);assert.equal(report.thumbnailProvenance.assignedBySource['unverified-legacy'],1);assert.equal(report.thumbnailProvenance.assignedTotal,3);assert.equal(report.thumbnailProvenance.unverifiedLegacyAssignments,1);assert.equal(report.thumbnailProvenance.missingThumbnailCount,0);assert.equal(report.thumbnailProvenance.sourceProvenanceCoverage,67);assert.equal(report.collection.thumbnailEnrichment.results.length,2);assert.equal(report.collection.thumbnailEnrichment.results[1].status,'duplicate-rejected');});

test('article URL provenance separates publisher, final, source-site and discovery hosts',()=>{
 const report=summarizeCollection({discovery:[
  {id:'g',title:'Google wrapper story',url:'https://news.google.com/rss/articles/opaque',sourceUrl:'https://publisher.example/',discoveryUrl:'https://news.google.com/rss/articles/opaque',thumbnailMetaFetch:{resolvedArticleHost:'news.google.com',status:'wrapper-only'}},
  {id:'b',title:'Bing direct story',url:'https://publisher.example/story/1',publisherArticleUrl:'https://publisher.example/story/1',publisherHost:'publisher.example',discoverySource:'bing-news-rss',discoveryUrl:'http://www.bing.com/news/apiclick.aspx?url=x',candidateSource:'bing-news-rss-explicit-url-param',candidateSources:[{source:'bing-news-rss-explicit-url-param'}],thumbnailMetaFetch:{resolvedArticleHost:'www.publisher.example'}}
 ],newsStatus:{bingSuccessfulQueries:4,bingFailedQueries:[],bingCandidates:1}});
 assert.equal(report.articleUrlProvenance.itemsWithPublisherArticleUrl,1);
 assert.equal(report.articleUrlProvenance.bingNewsItems,1);
 assert.equal(report.articleUrlProvenance.candidateSourceCounts['bing-news-rss-explicit-url-param'],1);
 assert.equal(report.articleUrlProvenance.publisherHosts['publisher.example'],1);
 assert.equal(report.articleUrlProvenance.finalHosts['www.publisher.example'],1);
 assert.equal(report.articleUrlProvenance.finalHosts['news.google.com'],undefined);
 assert.equal(report.articleUrlProvenance.wrapperOnlyMetadataHosts['news.google.com'],1);
 assert.equal(report.articleUrlProvenance.sourceSiteHosts['publisher.example'],1);
 assert.equal(report.articleUrlProvenance.discoveryWrapperHosts['www.bing.com'],1);
 assert.equal(report.collection.bingNewsQueriesSuccessful,4);
 assert.equal(report.collection.bingNewsCandidates,1);
});

test('publisher metadata diagnostics aggregate attempts, outcomes and final hosts by publisher',()=>{
 const rows=summarizeThumbnailEnrichmentByHost([
  {publisherHost:'news.example',thumbnailMetaFetch:{status:'assigned',resolvedArticleHost:'cdn.example',fetchedAt:'2026-11-24T00:00:00Z'}},
  {publisherHost:'news.example',thumbnailMetaFetch:{status:'failed',errorCode:'forbidden',resolvedArticleHost:'news.example'}},
  {publisherHost:'other.example',thumbnailMetaFetch:{status:'missing',resolvedArticleHost:'other.example'}}
 ]);
 assert.equal(rows[0].host,'news.example');assert.equal(rows[0].attempted,2);assert.equal(rows[0].assigned,1);assert.equal(rows[0].failed,1);assert.equal(rows[0].errorCodes.forbidden,1);assert.equal(rows[0].finalHosts['cdn.example'],1);
 assert.equal(rows[1].missing,1);
});

test('publisher metadata assignment rate recognizes legacy persisted article provenance',()=>{
 const rows=summarizeThumbnailEnrichmentByHost([
  {publisherHost:'news.example',thumbnailUrl:'https://cdn.example/a.jpg',thumbnailProvenance:{articleUrl:'https://news.example/a'},thumbnailMetaFetch:{status:'found',resolvedArticleUrl:'https://news.example/a'}},
  {publisherHost:'news.example',thumbnailMetaFetch:{status:'found',resolvedArticleUrl:'https://news.example/b'}}
 ]);
 assert.equal(rows[0].attempted,2);assert.equal(rows[0].found,2);assert.equal(rows[0].assigned,1);
 assert.equal(rows[0].successRate,50);assert.equal(rows[0].candidateRate,100);assert.equal(rows[0].assignmentRate,50);
});


test('source metrics distinguish discovery links from explicit publisher article URLs',()=>{const report=summarizeCollection({discovery:[{title:'Google wrapper',sourceName:'Google News',url:'https://news.google.com/rss/articles/opaque',sourceUrl:'https://publisher.example/'},{title:'Direct publisher article',sourceName:'Bing News',url:'https://publisher.example/story',publisherArticleUrl:'https://publisher.example/story'}]});const google=report.sources.find(row=>row.source==='Google News'),bing=report.sources.find(row=>row.source==='Bing News');assert.equal(google.urlCoverage,100);assert.equal(google.publisherArticleUrlCoverage,0);assert.equal(bing.urlCoverage,100);assert.equal(bing.publisherArticleUrlCoverage,100);assert.equal(report.articleUrlProvenance.itemsWithPublisherArticleUrl,1);});
test('thumbnail provenance excludes missing images from unknown-source counts',()=>{const report=summarizeCollection({discovery:[{thumbnailUrl:'https://cdn.test/known.jpg',thumbnailSource:'og:image'},{thumbnailUrl:'https://cdn.test/legacy.jpg'},{thumbnailUrl:''}]});assert.deepEqual(report.thumbnailProvenance.assignedBySource,{'og:image':1,'unverified-legacy':1});assert.equal(report.thumbnailProvenance.assignedTotal,2);assert.equal(report.thumbnailProvenance.unverifiedLegacyAssignments,1);assert.equal(report.thumbnailProvenance.missingThumbnailCount,1);assert.equal(report.thumbnailProvenance.sourceProvenanceCoverage,50);});


test('quality report measures Haewon, NMIXX and video candidate separation independently',()=>{
 const report=summarizeCollection({discovery:[
  {id:'h',title:'오해원 단독 인터뷰',url:'https://publisher.test/h',publisherArticleUrl:'https://publisher.test/h',thumbnailUrl:'https://img.publisher.test/h.jpg',thumbnailSource:'og:image'},
  {id:'n',title:'NMIXX 새 앨범 기사',url:'https://publisher.test/n',publisherArticleUrl:'https://publisher.test/n'},
  {id:'v',title:'Haewon fancam stage',url:'https://news.google.com/rss/articles/video'},
  {id:'o',title:'일반 연예 뉴스',url:'https://publisher.test/o'}
 ]});
 assert.deepEqual(report.discoveryRelevance,{
  totalCandidates:4,articleCandidates:3,videoCandidates:1,
  verifiedPublisherArticles:2,verifiedHaewonArticles:1,
  verifiedPublisherArticlesWithProvenanceThumbnail:1,verifiedHaewonWithProvenanceThumbnail:1,
  haewonTitleMatches:1,nmixxTitleMatches:1,otherArticleCandidates:1,
  defaultScope:'haewon-title-match'
 });
});


test('social profile and post URLs are excluded from publisher article coverage and verified counts',()=>{
 const report=summarizeCollection({discovery:[
  {id:'profile',title:'Haewon profile',sourceName:'X',url:'https://x.com/NMlXX_Haewon',publisherArticleUrl:'https://x.com/NMlXX_Haewon',publisherHost:'x.com',thumbnailMetaFetch:{status:'failed',resolvedArticleHost:'x.com'}},
  {id:'post',title:'Haewon public post',sourceName:'X',url:'https://x.com/nmixxiee/status/2112842130163114298',publisherArticleUrl:'https://x.com/nmixxiee/status/2112842130163114298',publisherHost:'x.com'}
 ]});
 assert.equal(report.articleUrlProvenance.itemsWithPublisherArticleUrl,0);
 assert.equal(report.articleUrlProvenance.publisherHosts['x.com'],undefined);
 assert.equal(report.sources.find(row=>row.source==='X').publisherArticleUrlCoverage,0);
 assert.equal(report.discoveryRelevance.verifiedPublisherArticles,0);
 assert.equal(report.discoveryRelevance.verifiedHaewonArticles,0);
});

test('missing thumbnail reasons use only explicit article, image and fetch metadata',()=>{
 assert.equal(classifyMissingThumbnailReason({url:'https://news.google.com/rss/articles/opaque',sourceUrl:'https://publisher.example/'}),'google-news-wrapper-without-publisher-article-url');
 assert.equal(classifyMissingThumbnailReason({url:'https://publisher.example/story',publisherArticleUrl:'https://publisher.example/story',thumbnailMetaFetch:{status:'failed',errorCode:'forbidden'}}),'publisher-fetch-failed:forbidden');
 assert.equal(classifyMissingThumbnailReason({url:'https://publisher.example/story',publisherArticleUrl:'https://publisher.example/story',thumbnailMetaFetch:{status:'missing'}}),'publisher-page-no-image-candidate');
 assert.equal(classifyMissingThumbnailReason({url:'https://publisher.example/story',publisherArticleUrl:'https://publisher.example/story',thumbnailCandidates:[{url:'https://img.publisher.example/a.jpg'}]}),'explicit-image-candidate-not-assigned');
 assert.equal(classifyMissingThumbnailReason({url:'https://publisher.example/story',publisherArticleUrl:'https://publisher.example/story'}),'publisher-metadata-not-attempted-or-not-recorded');
 assert.equal(classifyMissingThumbnailReason({url:'https://publisher.example/story',thumbnailUrl:'https://img.publisher.example/a.jpg'}),null);
});
test('missing thumbnail diagnostics separate source-site links from publisher article URLs',()=>{
 const report=summarizeMissingThumbnailDiagnostics([
  {sourceName:'Google News',url:'https://news.google.com/rss/articles/opaque',sourceUrl:'https://publisher.example/'},
  {sourceName:'Publisher',url:'https://publisher.example/story',publisherArticleUrl:'https://publisher.example/story',sourceUrl:'https://publisher.example/',thumbnailMetaFetch:{status:'failed',errorCode:'forbidden'}},
  {sourceName:'Publisher',url:'https://publisher.example/other',publisherArticleUrl:'https://publisher.example/other',thumbnailMetaFetch:{status:'missing'}},
  {sourceName:'Publisher',url:'https://publisher.example/has-image',publisherArticleUrl:'https://publisher.example/has-image',thumbnailUrl:'https://img.publisher.example/a.jpg'}
 ]);
 assert.equal(report.items,4);assert.equal(report.missing,3);assert.equal(report.classified,3);assert.equal(report.unclassified,0);
 assert.equal(report.byReason['google-news-wrapper-without-publisher-article-url'],1);
 assert.equal(report.byReason['publisher-fetch-failed:forbidden'],1);
 assert.equal(report.byReason['publisher-page-no-image-candidate'],1);
 const google=report.bySource.find(row=>row.source==='Google News');
 assert.equal(google.missingWithPublisherArticleUrl,0);assert.equal(google.missingWithSourceSiteUrl,1);
 const publisher=report.bySource.find(row=>row.source==='Publisher');
 assert.equal(publisher.missing,2);assert.equal(publisher.missingWithPublisherArticleUrl,2);assert.equal(publisher.missingWithSourceSiteUrl,0,'source-site URL must not be counted as source-only when a publisher article URL is explicit');
});

test('Newsis RSS candidate and verified image metrics remain separate from Google and Bing',()=>{
 const report=summarizeCollection({
  discovery:[{id:'n',title:'오해원 뉴시스 기사',sourceName:'뉴시스',url:'https://www.newsis.com/view/NISX1',publisherArticleUrl:'https://www.newsis.com/view/NISX1',publisherHost:'www.newsis.com',discoverySource:'newsis-rss',thumbnailUrl:'https://image.newsis.com/n.jpg',thumbnailSource:'newsis-rss:rss-description-html'}],
  newsStatus:{publisherCandidates:1,publisherRss:{status:'success',requested:1,successful:1,candidates:1},publisherRssThumbnailEnrichment:{attempted:1,processed:1,found:1,assigned:1,duplicateRejected:0,missing:0,failed:0}}
 });
 assert.equal(report.articleUrlProvenance.newsisRssItems,1);assert.equal(report.collection.publisherRssCandidates,1);assert.equal(report.collection.publisherRssStatus,'success');assert.equal(report.collection.publisherRssThumbnailEnrichment.assigned,1);assert.equal(report.sourceCollectionStatus[3].source,'Newsis Entertainment RSS');assert.equal(report.sourceCollectionStatus[3].successRate,100);
});

test('video thumbnail audit separates verified archive thumbnails from unresolved fancam candidates',()=>{
 const shared='https://lh3.googleusercontent.com/shared-video-image=s0-w300';
 const discovery=Array.from({length:10},(_,i)=>({id:'shared-'+i,title:'Haewon fancam '+i,url:'https://news.google.com/rss/articles/wrapper-'+i,thumbnailUrl:shared}));
 discovery.push({id:'missing',title:'Haewon fancam missing image',url:'https://news.google.com/rss/articles/missing'},{id:'other',title:'NMIXX Haewon YouTube clip',url:'https://news.google.com/rss/articles/other',thumbnailUrl:'https://cdn.example/article-card.jpg'},{id:'direct',title:'Haewon fancam direct video',url:'https://youtu.be/abcdefghijk',thumbnailUrl:'https://i2.ytimg.com/vi/abcdefghijk/hqdefault.jpg'});
 const report=summarizeVideoThumbnailAudit([{id:'abcdefghijk',thumbnailUrl:'https://i2.ytimg.com/vi/abcdefghijk/hqdefault.jpg'},{id:'lmnopqrstuv',thumbnailUrl:''}],discovery);
 assert.equal(report.discoveryVideoCandidates,13);assert.equal(report.explicitYoutubeUrlCandidates,1);assert.equal(report.explicitYoutubeUrlCandidatesWithMatchingThumbnail,1);assert.equal(report.unresolvedVideoCandidates,12);assert.equal(report.unresolvedWithThumbnailUrl,11);assert.equal(report.unresolvedMissingThumbnail,1);assert.equal(report.unresolvedRepeatedUnverifiedThumbnail,10);assert.equal(report.unresolvedWithProvenanceImage,0);assert.equal(report.unresolvedOtherUnverifiedThumbnail,1);assert.equal(report.archivedVideos,2);assert.equal(report.archivedVideosWithThumbnail,1);assert.equal(report.archivedVideosWithMatchingYoutubeThumbnail,1);assert.equal(report.archivedVideosMissingThumbnail,1);
});

test('video thumbnail audit finds explicit YouTube URLs in nested public metadata without decoding wrappers',()=>{
 const discovery=[
  {id:'nested',title:'Haewon fancam from public feed',url:'https://news.google.com/rss/articles/wrapper',metadata:{video:{url:'https://youtu.be/abcdefghijk'}} ,thumbnailUrl:'https://i2.ytimg.com/vi/abcdefghijk/hqdefault.jpg'},
  {id:'wrapper',title:'Haewon YouTube fancam wrapper',url:'https://news.google.com/rss/articles/opaque',metadata:{candidate:{url:'https://news.google.com/rss/articles/opaque'}}},
  {id:'insecure',title:'Haewon YouTube video clip',url:'https://news.google.com/rss/articles/insecure',metadata:{videoUrl:'http://youtu.be/lmnopqrstuv'}}
 ];
 const report=summarizeVideoThumbnailAudit([],discovery);
 assert.equal(report.discoveryVideoCandidates,3);
 assert.equal(report.explicitYoutubeUrlCandidates,1);
 assert.equal(report.explicitYoutubeUrlCandidatesInAdditionalMetadata,1);
 assert.equal(report.explicitYoutubeUrlCandidatesWithMatchingThumbnail,1);
 assert.equal(report.unresolvedVideoCandidates,2);
 assert.equal(report.unresolvedMissingThumbnail,2);
});
