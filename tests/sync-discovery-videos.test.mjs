import test from 'node:test';
import assert from 'node:assert/strict';
import { youtubeId, discoveryVideos, resolveYoutubeCandidates } from '../scripts/sync-discovery-videos.mjs';
import { extractExplicitYoutubeVideoUrls, filterUnresolvedVideoCandidates } from '../js/discovery-kind.mjs';

test('extracts YouTube IDs only from explicit HTTPS YouTube watch, short, shorts and embed URLs',()=>{
 assert.equal(youtubeId('https://www.youtube.com/watch?v=abcdefghijk'),'abcdefghijk');
 assert.equal(youtubeId('https://youtu.be/abcdefghijk'),'abcdefghijk');
 assert.equal(youtubeId('https://youtube.com/shorts/abcdefghijk'),'abcdefghijk');
 assert.equal(youtubeId('https://youtube.com/embed/abcdefghijk'),'abcdefghijk');
 assert.equal(youtubeId('http://youtu.be/abcdefghijk'),'');
 assert.equal(youtubeId('https://example.com/watch?v=abcdefghijk'),'');
 assert.equal(youtubeId('https://news.google.com/rss/articles/abcdefghijk'),'');
});

test('news discovered YouTube candidates become schema-shaped video records',()=>{
 const [video]=discoveryVideos([{title:'Haewon clip',url:'https://youtu.be/abcdefghijk',description:'clip',sourceName:'News RSS',discoveredAt:'2026-11-20T12:00:00Z'}],'2026-11-21T00:00:00Z');
 assert.equal(video.id,'abcdefghijk');
 assert.equal(video.sourceId,'news-discovery-youtube');
 assert.equal(video.origin,'unverified');
 assert.equal(video.thumbnailUrl,'https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg');
 assert.equal(video.publishedAt,'2026-11-20T12:00:00.000Z');
 assert.equal(video.relevance,true);
});

test('extracts literal HTTPS YouTube URLs embedded in public metadata without decoding wrappers',()=>{
 const item={url:'https://news.google.com/rss/articles/opaque-token',description:'<a href="https://youtu.be/abcdefghijk">watch</a> and https://www.youtube.com/watch?v=lmnopqrstuv.'};
 assert.deepEqual(extractExplicitYoutubeVideoUrls(item),['https://youtu.be/abcdefghijk','https://www.youtube.com/watch?v=lmnopqrstuv']);
 assert.deepEqual(resolveYoutubeCandidates([item]).map(row=>row.url),['https://youtu.be/abcdefghijk']);
 assert.equal(filterUnresolvedVideoCandidates([item]).length,0);
 const wrapper={url:'https://news.google.com/rss/articles/opaque-token?url=https%3A%2F%2Fyoutu.be%2Fabcdefghijk',title:'Haewon fancam'};
 assert.deepEqual(extractExplicitYoutubeVideoUrls(wrapper),[]);
 assert.equal(filterUnresolvedVideoCandidates([wrapper]).length,1);
});

test('non-YouTube candidates are not copied to video archive',()=>{
 assert.deepEqual(discoveryVideos([{title:'News',url:'https://example.com/news'}]),[]);
});

test('only explicit HTTPS YouTube URLs from public item metadata are accepted',()=>{
 const items=[
  {id:'wrapper',title:'Haewon fancam - YouTube',url:'https://news.google.com/rss/articles/opaque-token'},
  {id:'direct',title:'Direct YouTube link',url:'https://www.youtube.com/watch?v=abcdefghijk'},
  {id:'publisher',title:'Publisher metadata URL',url:'https://news.google.com/rss/articles/another-token',publisherArticleUrl:'https://youtu.be/lmnopqrstuv'},
  {id:'insecure',title:'Insecure direct URL',url:'http://youtu.be/abcdefghijk'}
 ];
 const accepted=resolveYoutubeCandidates(items);
 assert.deepEqual(accepted.map(item=>[item.id,item.url]),[
  ['direct','https://www.youtube.com/watch?v=abcdefghijk'],
  ['publisher','https://youtu.be/lmnopqrstuv']
 ]);
});

test('candidate resolver contains no HTTP fetch or redirect-following behavior',async()=>{
 const source=await (await import('node:fs/promises')).readFile(new URL('../scripts/sync-discovery-videos.mjs',import.meta.url),'utf8');
 assert.doesNotMatch(source,/fetchImpl|redirect:\\s*['"]follow['"]/);
});


test('discovery video sync preserves an explicitly supplied candidate channel label without promoting trust',()=>{
 const [video]=discoveryVideos([{title:'Haewon fancam',url:'https://www.youtube.com/watch?v=abcdefghijk',channelName:'MBCkpop watermark (uploader unverified)',sourceName:'Public index',discoveredAt:'2026-12-01T00:00:00Z'}],'2026-12-02T00:00:00Z');
 assert.equal(video.channelName,'MBCkpop watermark (uploader unverified)');
 assert.equal(video.origin,'unverified');
});


test('resolves explicit video URLs nested on an existing discovery record without duplicating its title',()=>{
 const wrapper={id:'legacy',title:'Haewon fancam news wrapper',url:'https://news.google.com/rss/articles/opaque-token',thumbnailUrl:'https://images.example/legacy.jpg',publicVideoCandidates:[{id:'candidate',title:'Haewon broadcast fancam',url:'https://www.youtube.com/watch?v=abcdefghijk',channelName:'MBCkpop watermark (uploader unverified)',sourceName:'Public index'}]};
 const [candidate]=resolveYoutubeCandidates([wrapper]);
 assert.equal(candidate.id,'candidate');
 assert.equal(candidate.url,'https://www.youtube.com/watch?v=abcdefghijk');
 assert.equal(candidate.channelName,'MBCkpop watermark (uploader unverified)');
 assert.equal(candidate.thumbnailUrl,undefined);
});
