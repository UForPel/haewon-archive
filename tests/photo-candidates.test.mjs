import test from 'node:test';
import assert from 'node:assert/strict';
import { photoCandidateFromDiscovery, mergePhotoCandidates } from '../scripts/collect-photo-candidates.mjs';

const row={title:'오해원 공항 사진',description:'Haewon airport photo',publisherArticleUrl:'https://news.example/haewon-photo',sourceName:'Example News',publishedAt:'2026-12-02T00:00:00Z',thumbnailUrl:'https://img.example/photo.jpg',discoveredAt:'2026-12-02T01:00:00Z'};
const provenanceRow={...row,title:'NMIXX 해원 방송 인터뷰',description:'Haewon interview',thumbnailMetaCandidates:[{source:'og:image',url:row.thumbnailUrl,priority:1}],thumbnailMetaFetch:{status:'assigned',publisherArticleUrl:row.publisherArticleUrl,resolvedArticleUrl:row.publisherArticleUrl,resolvedArticleHost:'news.example',fetchedAt:'2026-12-02T00:00:00Z',statusCode:200}};

test('photo candidate requires Haewon relevance, photo signal and explicit HTTPS publisher URL',()=>{
 assert.ok(photoCandidateFromDiscovery(row));
 assert.equal(photoCandidateFromDiscovery({...row,publisherArticleUrl:'',url:'https://news.google.com/rss/articles/opaque'}),null);
 assert.equal(photoCandidateFromDiscovery({...row,title:'일반 연예 뉴스',description:'unrelated event coverage'}),null);
 assert.equal(photoCandidateFromDiscovery({...row,publisherArticleUrl:'http://news.example/photo'}),null);
});

test('photo candidates are append-only by URL and exclude already curated photo links',()=>{
 const candidate=photoCandidateFromDiscovery(row);
 const merged=mergePhotoCandidates([], [row,row], []);
 assert.equal(merged.length,1);
 assert.equal(merged[0].status,'pending-review');
 assert.deepEqual(mergePhotoCandidates([], [row], [{url:row.publisherArticleUrl}]),[]);
 assert.equal(mergePhotoCandidates([candidate], [{...row,title:'updated title'}], [])[0].id,candidate.id);
});

test('stored metadata candidate and fetch record establish article-bound image provenance',()=>{
 const candidate=photoCandidateFromDiscovery(provenanceRow);
 assert.ok(candidate);
 assert.equal(candidate.candidateSource,'public-article-image-preview');
 assert.equal(candidate.status,'pending-review');
 assert.deepEqual(candidate.thumbnailProvenance,{articleUrl:row.publisherArticleUrl,resolvedArticleUrl:row.publisherArticleUrl,resolvedArticleHost:'news.example',url:row.thumbnailUrl,source:'og:image',observedAt:'2026-12-02T00:00:00Z',fetchStatus:'assigned',statusCode:200});
});

test('article image preview requires exact requested article, image URL and approved metadata field',()=>{
 assert.equal(photoCandidateFromDiscovery({...provenanceRow,thumbnailMetaFetch:{...provenanceRow.thumbnailMetaFetch,publisherArticleUrl:'https://other.example/article'}}),null);
 assert.equal(photoCandidateFromDiscovery({...provenanceRow,thumbnailMetaCandidates:[{source:'og:image',url:'https://img.example/other.jpg'}]}),null);
 assert.equal(photoCandidateFromDiscovery({...provenanceRow,thumbnailMetaCandidates:[{source:'jsonld:image',url:row.thumbnailUrl}]}),null);
 assert.equal(photoCandidateFromDiscovery({...provenanceRow,thumbnailUrl:'http://img.example/photo.jpg'}),null);
 assert.equal(photoCandidateFromDiscovery({...provenanceRow,thumbnailMetaFetch:{...provenanceRow.thumbnailMetaFetch,resolvedArticleUrl:'http://news.example/article'}}),null);
});

test('syndicated image provenance from a different fetched article is rejected',()=>{
 const syndicated={...provenanceRow,publisherArticleUrl:'https://ca.news.yahoo.com/original-story',thumbnailMetaFetch:{...provenanceRow.thumbnailMetaFetch,publisherArticleUrl:'https://www.yahoo.com/other-story',resolvedArticleUrl:'https://www.yahoo.com/other-story'}};
 assert.equal(photoCandidateFromDiscovery(syndicated),null);
});

test('body-image and weight-loss framing is not added to the photo review queue',()=>{
 const sensitive={...provenanceRow,title:'NMIXX Haewon slimmer look',description:'weight loss discussion'};
 assert.equal(photoCandidateFromDiscovery(sensitive),null);
});

test('existing review state is preserved when candidate metadata is refreshed',()=>{
 const candidate=photoCandidateFromDiscovery(row);
 const existing={...candidate,status:'published'};
 const merged=mergePhotoCandidates([existing],[{...row,title:'updated title'}],[]);
 assert.equal(merged[0].status,'published');
});
