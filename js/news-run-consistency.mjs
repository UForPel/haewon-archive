export function getNewsSourceMetricMismatches(newsStatus = {}, runLog = {}) {
  const expected = [
    ['google-news-rss', Number(newsStatus.googleCandidates), 'googleCandidates'],
    ['bing-news-rss', Number(newsStatus.bingCandidates), 'bingCandidates'],
    ['newsis-rss', Number(newsStatus.publisherRss?.candidates), 'publisherRss.candidates']
  ];
  const rows = Array.isArray(runLog.sources) ? runLog.sources : [];
  const mismatches = [];

  for (const [sourceId, count, field] of expected) {
    if (!Number.isFinite(count)) continue;
    const row = rows.find(item => item?.sourceId === sourceId);
    if (!row) {
      mismatches.push(`missing run-log source ${sourceId}`);
      continue;
    }
    if (Number(row.itemsSeen) !== count) {
      mismatches.push(`${sourceId} itemsSeen=${row.itemsSeen} but ${field}=${count}`);
    }
  }

  const queryGroups = [
    ['googleNewsRss', Number(newsStatus.googleCandidates)],
    ['bingNewsRss', Number(newsStatus.bingCandidates)]
  ];
  for (const [groupName, expectedCount] of queryGroups) {
    const queryRows = newsStatus.sourceQueries?.[groupName];
    if (!Array.isArray(queryRows)) continue;
    let total = 0;
    for (const row of queryRows) {
      const candidates = Number(row?.candidates);
      const unique = Number(row?.uniqueCandidates);
      if (!Number.isInteger(candidates) || candidates < 0) {
        mismatches.push(`${groupName} has an invalid candidate count`);
        continue;
      }
      if (Number.isInteger(unique) && (unique < 0 || unique > candidates)) {
        mismatches.push(`${groupName} has uniqueCandidates outside 0..candidates`);
      }
      total += candidates;
    }
    if (Number.isFinite(expectedCount) && total !== expectedCount) {
      mismatches.push(`${groupName} per-query total=${total} but source total=${expectedCount}`);
    }
  }

  return mismatches;
}
