import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PROMPT_PATH = resolve(ROOT, 'GEMINI_MASTER_PROMPT.md');
const DISCOVERY_PATH = resolve(ROOT, 'data/discovery.json');
const OUTPUT_PATH = resolve(ROOT, 'data/gemini-review.json');
const MAX_CANDIDATES = 40;
const MAX_INPUT_CHARS = 45000;

export function selectGeminiCandidates(records, limit = MAX_CANDIDATES) {
  if (!Array.isArray(records)) throw new Error('Discovery data must be an array.');
  return records
    .filter(row => row && typeof row === 'object' && typeof row.id === 'string' && typeof row.title === 'string')
    .sort((a, b) => String(b.discoveredAt || b.collectedAt || '').localeCompare(String(a.discoveredAt || a.collectedAt || '')))
    .slice(0, limit)
    .map(row => ({
      id: row.id,
      title: String(row.title).slice(0, 500),
      url: typeof row.url === 'string' ? row.url.slice(0, 2000) : '',
      publisherArticleUrl: typeof row.publisherArticleUrl === 'string' ? row.publisherArticleUrl.slice(0, 2000) : '',
      sourceName: typeof row.sourceName === 'string' ? row.sourceName.slice(0, 120) : '',
      discoverySource: typeof row.discoverySource === 'string' ? row.discoverySource.slice(0, 120) : '',
      publishedAt: typeof row.publishedAt === 'string' ? row.publishedAt.slice(0, 80) : '',
      discoveredAt: typeof row.discoveredAt === 'string' ? row.discoveredAt.slice(0, 80) : '',
      description: typeof row.description === 'string' ? row.description.slice(0, 500) : '',
      thumbnailUrl: typeof row.thumbnailUrl === 'string' ? row.thumbnailUrl.slice(0, 2000) : '',
      relevanceScore: Number.isFinite(row.relevanceScore) ? row.relevanceScore : null
    }));
}

function onlyKeys(value, allowed, label) {
  if (Object.keys(value).some(key => !allowed.includes(key))) throw new Error(label+' contains unexpected fields.');
}

export function validateGeminiReview(value, candidateIds) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Gemini output must be an object.');
  onlyKeys(value, ['reviews','duplicateGroups','searchQuerySuggestions','searchStrategyProposal','runAssessmentKo'], 'Gemini output');
  if (!Array.isArray(value.searchQuerySuggestions) || value.searchQuerySuggestions.length > 8) throw new Error('Invalid search query suggestions.');
  if (!Object.hasOwn(value, 'searchStrategyProposal')) throw new Error('Gemini proposal field is required.');
  if (!Array.isArray(value.reviews) || !Array.isArray(value.duplicateGroups)) throw new Error('Gemini output arrays are missing.');
  const allowed = new Set(candidateIds);
  const seen = new Set();
  for (const row of value.reviews) {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error('Gemini review must be an object.');
    onlyKeys(row, ['candidateId','relevance','contentType','category','summaryKo','rationaleKo','confidence'], 'Gemini review');
    if (!allowed.has(row.candidateId) || seen.has(row.candidateId)) throw new Error('Gemini returned an unknown or duplicate candidate ID.');
    seen.add(row.candidateId);
    if (!['direct','indirect','unrelated','uncertain'].includes(row.relevance)) throw new Error('Invalid relevance label.');
    if (!['article','video','social-post','other'].includes(row.contentType)) throw new Error('Invalid content type.');
    if (!['news','interview','broadcast','performance','event','brand','editorial','behind-the-scenes','social','other','uncertain'].includes(row.category)) throw new Error('Invalid category.');
    if (typeof row.summaryKo !== 'string' || row.summaryKo.length > 240) throw new Error('Invalid summary length.');
    if (typeof row.rationaleKo !== 'string' || row.rationaleKo.length > 300) throw new Error('Invalid rationale length.');
    if (!Number.isFinite(row.confidence) || row.confidence < 0 || row.confidence > 1) throw new Error('Invalid confidence.');
  }
  if (value.reviews.length > candidateIds.length) throw new Error('Gemini returned more reviews than supplied candidates.');
  for (const group of value.duplicateGroups) {
    if (!Array.isArray(group) || group.length < 2 || new Set(group).size !== group.length || group.some(id => !allowed.has(id))) throw new Error('Invalid duplicate group.');
  }
  for (const suggestion of value.searchQuerySuggestions) {
    if (!suggestion || typeof suggestion !== 'object' || Array.isArray(suggestion)) throw new Error('Search suggestion must be an object.');
    onlyKeys(suggestion, ['queryKo','purposeKo','evidenceCandidateIds','expectedSignalKo'], 'Search suggestion');
    if (typeof suggestion.queryKo !== 'string' || !suggestion.queryKo.trim() || suggestion.queryKo.length > 160) throw new Error('Invalid suggested query.');
    for (const key of ['purposeKo','expectedSignalKo']) if (typeof suggestion[key] !== 'string' || suggestion[key].length > 240) throw new Error('Invalid search suggestion field.');
    if (!Array.isArray(suggestion.evidenceCandidateIds) || suggestion.evidenceCandidateIds.some(id => !allowed.has(id))) throw new Error('Search suggestion evidence IDs are invalid.');
  }
  const proposal = value.searchStrategyProposal;
  if (proposal !== null) {
    if (!proposal || typeof proposal !== 'object' || Array.isArray(proposal)) throw new Error('Proposal must be an object or null.');
    onlyKeys(proposal, ['target','changeKo','evidenceCandidateIds','rationaleKo','expectedEffectKo','riskKo','evaluationKo'], 'Gemini proposal');
    if (!['SEARCH_STRATEGY.md','CLASSIFICATION_RULES.md'].includes(proposal.target)) throw new Error('Proposal targets a protected path.');
    if (!Array.isArray(proposal.evidenceCandidateIds) || proposal.evidenceCandidateIds.some(id => !allowed.has(id))) throw new Error('Proposal evidence IDs are invalid.');
    for (const key of ['changeKo','rationaleKo','expectedEffectKo','riskKo','evaluationKo']) {
      if (typeof proposal[key] !== 'string' || proposal[key].length > 500) throw new Error('Invalid proposal field: '+key);
    }
  }
  if (typeof value.runAssessmentKo !== 'string' || value.runAssessmentKo.length > 500) throw new Error('Invalid run assessment.');
  return value;
}

export async function runGeminiReview({ apiKey = process.env.GEMINI_API_KEY, model = process.env.GEMINI_MODEL || 'gemini-3.8-flash', fetchImpl = fetch } = {}) {
  if (!apiKey) return { status: 'skipped-no-api-key', written: false };
  const [prompt, raw, newsRaw, qualityRaw] = await Promise.all([
    readFile(PROMPT_PATH, 'utf8'),
    readFile(DISCOVERY_PATH, 'utf8'),
    readFile(resolve(ROOT, 'data/news-collection-status.json'), 'utf8').catch(() => '{}'),
    readFile(resolve(ROOT, 'data/quality-metrics.json'), 'utf8').catch(() => '{}')
  ]);
  const records = JSON.parse(raw);
  const news = JSON.parse(newsRaw);
  const quality = JSON.parse(qualityRaw);
  const candidates = selectGeminiCandidates(records);
  if (!candidates.length) return { status: 'skipped-no-candidates', written: false };
  const runSummary = {
    runId: process.env.GITHUB_RUN_ID || 'local',
    event: process.env.GITHUB_EVENT_NAME || 'local',
    news: {
      fetched: Number(news.fetched) || 0,
      uniqueIncoming: Number(news.uniqueIncoming) || 0,
      added: Number(news.added) || 0,
      googleCandidates: Number(news.googleCandidates) || 0,
      bingCandidates: Number(news.bingCandidates) || 0,
      requestedQueries: Number(news.requestedQueries) || 0,
      successfulQueries: Number(news.successfulQueries) || 0,
      bingSuccessfulQueries: Number(news.bingSuccessfulQueries) || 0,
      failedQueryCount: Array.isArray(news.failedQueries) ? news.failedQueries.length : 0,
      bingFailedQueryCount: Array.isArray(news.bingFailedQueries) ? news.bingFailedQueries.length : 0
    },
    quality: {
      discoveryItems: Number(quality.collection?.discoveryItems) || 0,
      thumbnailItems: Number(quality.thumbnailAudit?.items) || 0,
      thumbnailsMissing: Number(quality.thumbnailAudit?.missing) || 0,
      uniqueThumbnailUrls: Number(quality.thumbnailAudit?.uniqueThumbnailUrls) || 0,
      directPublisherArticleUrls: Number(quality.articleUrlProvenance?.itemsWithPublisherArticleUrl) || 0,
      videoCandidates: Number(quality.videoThumbnailAudit?.candidates) || 0,
      explicitVideoUrls: Number(quality.videoThumbnailAudit?.explicitYoutubeUrlCandidates) || 0
    }
  };
  const input = JSON.stringify({ candidates, runSummary });
  if (input.length > MAX_INPUT_CHARS) throw new Error('Candidate input exceeded the bounded request size.');
  const schema = {
    type: 'OBJECT',
    properties: {
      searchQuerySuggestions: { type: 'ARRAY', items: { type: 'OBJECT', properties: { queryKo: { type: 'STRING' }, purposeKo: { type: 'STRING' }, evidenceCandidateIds: { type: 'ARRAY', items: { type: 'STRING' } }, expectedSignalKo: { type: 'STRING' } }, required: ['queryKo','purposeKo','evidenceCandidateIds','expectedSignalKo'] } },
      reviews: { type: 'ARRAY', items: { type: 'OBJECT', properties: {
        candidateId: { type: 'STRING' }, relevance: { type: 'STRING', enum: ['direct','indirect','unrelated','uncertain'] },
        contentType: { type: 'STRING', enum: ['article','video','social-post','other'] },
        category: { type: 'STRING', enum: ['news','interview','broadcast','performance','event','brand','editorial','behind-the-scenes','social','other','uncertain'] },
        summaryKo: { type: 'STRING' }, rationaleKo: { type: 'STRING' }, confidence: { type: 'NUMBER' }
      }, required: ['candidateId','relevance','contentType','category','summaryKo','rationaleKo','confidence'] } },
      duplicateGroups: { type: 'ARRAY', items: { type: 'ARRAY', items: { type: 'STRING' } } },
      searchStrategyProposal: { type: 'OBJECT', nullable: true, properties: {
        target: { type: 'STRING', enum: ['SEARCH_STRATEGY.md','CLASSIFICATION_RULES.md'] },
        changeKo: { type: 'STRING' }, evidenceCandidateIds: { type: 'ARRAY', items: { type: 'STRING' } },
        rationaleKo: { type: 'STRING' }, expectedEffectKo: { type: 'STRING' }, riskKo: { type: 'STRING' }, evaluationKo: { type: 'STRING' }
      }, required: ['target','changeKo','evidenceCandidateIds','rationaleKo','expectedEffectKo','riskKo','evaluationKo'] },
      runAssessmentKo: { type: 'STRING' }
    },
    required: ['reviews','duplicateGroups','searchQuerySuggestions','searchStrategyProposal','runAssessmentKo']
  };
  const response = await fetchImpl('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey },
    signal: AbortSignal.timeout(45000),
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt+'\n\n다음 후보만 검토하고 지정된 JSON 스키마로 답해. 외부 검색을 했다고 주장하지 마.\n'+input }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 5000, responseMimeType: 'application/json', responseSchema: schema }
    })
  });
  if (!response.ok) throw new Error('Gemini API request failed with HTTP '+response.status+'; response body omitted.');
  const payload = await response.json();
  const text = payload?.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('');
  if (!text) throw new Error('Gemini returned no structured text.');
  const parsed = validateGeminiReview(JSON.parse(text), candidates.map(row => row.id));
  const report = {
    schemaVersion: '1.0.0',
    generatedAt: new Date().toISOString(),
    runId: process.env.GITHUB_RUN_ID || null,
    model,
    status: 'completed',
    candidateCount: candidates.length,
    reviewedCount: parsed.reviews.length,
    usage: {
      promptTokens: Number(payload.usageMetadata?.promptTokenCount) || 0,
      responseTokens: Number(payload.usageMetadata?.candidatesTokenCount) || 0,
      totalTokens: Number(payload.usageMetadata?.totalTokenCount) || 0
    },
    reviews: parsed.reviews,
    duplicateGroups: parsed.duplicateGroups,
    searchQuerySuggestions: parsed.searchQuerySuggestions,
    searchStrategyProposal: parsed.searchStrategyProposal || null,
    runAssessmentKo: parsed.runAssessmentKo
  };
  await writeFile(OUTPUT_PATH, JSON.stringify(report, null, 2)+'\n', { mode: 0o600 });
  return { status: 'completed', written: true, candidateCount: candidates.length, reviewedCount: parsed.reviews.length, proposal: Boolean(parsed.searchStrategyProposal) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const result = await runGeminiReview();
    console.log(JSON.stringify(result));
  } catch (error) {
    console.error('Gemini review failed: '+String(error.message || error).replace(/[\r\n\t]/g,' ').slice(0,300));
    process.exitCode = 1;
  }
}
