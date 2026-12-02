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
