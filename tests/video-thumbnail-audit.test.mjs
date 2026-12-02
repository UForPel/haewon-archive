import test from 'node:test';
import assert from 'node:assert/strict';
import { auditVideoThumbnails } from '../scripts/audit-video-thumbnails.mjs';

test('thumbnail audit requires HTTPS ytimg image responses and records HTTP status',async()=>{
 const rows=await auditVideoThumbnails([{id:'abcdefghijk',thumbnailUrl:'https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg'}],{now:'2026-12-02T00:00:00Z',fetchImpl:async(url,options)=>{assert.equal(options.method,'HEAD');return new Response(null,{status:200,headers:{'content-type':'image/jpeg'}});}});
 assert.equal(rows.ok,1);assert.equal(rows.records[0].statusCode,200);assert.equal(rows.records[0].contentType,'image/jpeg');
});

test('thumbnail audit rejects non-image content and falls back from unsupported HEAD',async()=>{
 let calls=0;
 const rows=await auditVideoThumbnails([{id:'abcdefghijk',thumbnailUrl:'https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg'},{id:'lmnopqrstuv',thumbnailUrl:'https://i.ytimg.com/vi/lmnopqrstuv/hqdefault.jpg'}],{now:'2026-12-02T00:00:00Z',fetchImpl:async(url,options)=>{calls++;if(url.includes('abcdefghijk'))return new Response(null,{status:200,headers:{'content-type':'text/html'}});if(options.method==='HEAD')return new Response(null,{status:405});return new Response(null,{status:200,headers:{'content-type':'image/webp'}});}});
 assert.equal(calls,3);assert.equal(rows.failed,1);assert.equal(rows.records[0].errorCode,'non-image-content-type');assert.equal(rows.records[1].ok,true);assert.equal(rows.records[1].method,'GET');
});

test('thumbnail audit reuses fresh cached status and rejects unsafe hosts',async()=>{
 let calls=0;
 const rows=await auditVideoThumbnails([{id:'abcdefghijk',thumbnailUrl:'https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg'},{id:'bad',thumbnailUrl:'https://example.com/image.jpg'}],{now:'2026-12-02T00:00:00Z',existingRecords:[{videoId:'abcdefghijk',thumbnailUrl:'https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg',statusCode:200,contentType:'image/jpeg',ok:true,checkedAt:'2026-12-01T00:00:00Z'}],fetchImpl:async()=>{calls++;throw new Error('should not fetch');}});
 assert.equal(calls,0);assert.equal(rows.ok,1);assert.equal(rows.records[1].errorCode,'disallowed-host');
});
