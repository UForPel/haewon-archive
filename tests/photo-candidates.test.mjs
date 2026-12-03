import test from 'node:test';
import assert from 'node:assert/strict';
import { photoCandidateFromDiscovery, mergePhotoCandidates } from '../scripts/collect-photo-candidates.mjs';

const row={title:'오해원 공항 사진',description:'Haewon airport photo',publisherArticleUrl:'https://news.example/haewon-photo',sourceName:'Example News',publishedAt:'2026-12-02T00:00:00Z',thumbnailUrl:'https://img.example/photo.jpg',discoveredAt:'2026-12-02T01:00:00Z'};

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


test('provenance-backed publisher image previews can enter review without photo wording',()=>{
 const imageRow={...row,title:'NMIXX 해원 방송 인터뷰',description:'Haewon interview',thumbnailProvenance:{source:'og:image',url:row.thumbnailUrl,articleUrl:row.publisherArticleUrl,observedAt:'2026-12-02T00:00:00Z'}};
 const candidate=photoCandidateFromDiscovery(imageRow);
 assert.ok(candidate);
 assert.equal(candidate.candidateSource,'public-article-image-preview');
 assert.equal(candidate.status,'pending-review');
});

test('article image preview requires exact article and image provenance and an approved metadata field',()=>{
 const provenance={source:'og:image',url:row.thumbnailUrl,articleUrl:row.publisherArticleUrl,observedAt:'2026-12-02T00:00:00Z'};
 assert.equal(photoCandidateFromDiscovery({...row,title:'NMIXX Haewon interview',description:'interview',thumbnailProvenance:{...provenance,articleUrl:'https://other.example/article'}}),null);
 assert.equal(photoCandidateFromDiscovery({...row,title:'NMIXX Haewon interview',description:'interview',thumbnailProvenance:{...provenance,url:'https://img.example/other.jpg'}}),null);
 assert.equal(photoCandidateFromDiscovery({...row,title:'NMIXX Haewon interview',description:'interview',thumbnailProvenance:{...provenance,source:'unknown:image'}}),null);
 assert.equal(photoCandidateFromDiscovery({...row,title:'NMIXX Haewon interview',description:'interview',thumbnailProvenance:provenance,thumbnailUrl:'http://img.example/photo.jpg'}),null);
});

test('body-image and weight-loss framing is not added to the photo review queue',()=>{
 const sensitive={...row,title:'NMIXX Haewon slimmer look',description:'weight loss discussion',thumbnailProvenance:{source:'og:image',url:row.thumbnailUrl,articleUrl:row.publisherArticleUrl,observedAt:'2026-12-02T00:00:00Z'}};
 assert.equal(photoCandidateFromDiscovery(sensitive),null);
});

test('existing review state is preserved when candidate metadata is refreshed',()=>{
 const candidate=photoCandidateFromDiscovery(row);
 const existing={...candidate,status:'published'};
 const merged=mergePhotoCandidates([existing],[{...row,title:'updated title'}],[]);
 assert.equal(merged[0].status,'published');
});
