import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeNewsCollectionStatus } from '../js/news-collection-summary.mjs';

test('summarizes source counts without confusing feed volume with relevant candidates',()=>{
 const result=summarizeNewsCollectionStatus({
  collectedAt:'2026-12-01T06:56:26.206Z',
  searchPack:3,
  googleCandidates:6,
  bingCandidates:19,
  bingFailedQueries:2,
  sourceQueries:{googleNewsRss:[{},{}],bingNewsRss:[{},{},{}]},
  publisherRss:{status:'success',feedItems:100,candidates:0,imageCandidates:0}
 });
 assert.equal(result.collectedAt,'2026-12-01T06:56:26.206Z');
 assert.deepEqual(result.google,{candidates:6,queryCount:2});
 assert.deepEqual(result.bing,{candidates:19,queryCount:3,failedQueries:2});
 assert.deepEqual(result.newsis,{status:'success',feedItems:100,candidates:0,imageCandidates:0});
});

test('falls back to per-query candidate totals and tolerates missing optional metrics',()=>{
 const result=summarizeNewsCollectionStatus({sourceQueries:{googleNewsRss:[{candidates:2},{candidates:3}],bingNewsRss:[{candidates:4}]}});
 assert.equal(result.google.candidates,5);
 assert.equal(result.bing.candidates,4);
 assert.equal(result.newsis.feedItems,0);
 assert.equal(result.collectedAt,null);
});

test('rejects invalid status roots and clamps invalid counts to zero',()=>{
 assert.throws(()=>summarizeNewsCollectionStatus(null),TypeError);
 const result=summarizeNewsCollectionStatus({googleCandidates:-1,bingCandidates:'bad',publisherRss:{feedItems:-2}});
 assert.equal(result.google.candidates,0);
 assert.equal(result.bing.candidates,0);
 assert.equal(result.newsis.feedItems,0);
});
