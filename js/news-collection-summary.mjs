const count = value => {
 const parsed = Number(value);
 return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
};

const sumCandidates = rows => Array.isArray(rows)
 ? rows.reduce((total, row) => total + count(row?.candidates), 0)
 : 0;

export function summarizeNewsCollectionStatus(status) {
 if (!status || typeof status !== 'object' || Array.isArray(status)) {
  throw new TypeError('News collection status must be an object');
 }
 const queries = status.sourceQueries && typeof status.sourceQueries === 'object'
  ? status.sourceQueries
  : {};
 const googleQueries = Array.isArray(queries.googleNewsRss) ? queries.googleNewsRss : [];
 const bingQueries = Array.isArray(queries.bingNewsRss) ? queries.bingNewsRss : [];
 const publisher = status.publisherRss && typeof status.publisherRss === 'object'
  ? status.publisherRss
  : {};
 const timestamp = typeof status.collectedAt === 'string' && Number.isFinite(Date.parse(status.collectedAt))
  ? new Date(status.collectedAt).toISOString()
  : null;

 return {
  collectedAt: timestamp,
  searchPack: count(status.searchPack),
  google: {
   candidates: count(status.googleCandidates ?? sumCandidates(googleQueries)),
   queryCount: googleQueries.length
  },
  bing: {
   candidates: count(status.bingCandidates ?? sumCandidates(bingQueries)),
   queryCount: bingQueries.length,
   failedQueries: count(status.bingFailedQueries ?? status.failedQueries)
  },
  newsis: {
   status: typeof publisher.status === 'string' ? publisher.status : 'unknown',
   feedItems: count(publisher.feedItems),
   candidates: count(publisher.candidates),
   imageCandidates: count(publisher.imageCandidates)
  }
 };
}
