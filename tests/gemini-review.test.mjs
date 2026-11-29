import test from 'node:test';
import assert from 'node:assert/strict';
import { selectGeminiCandidates, validateGeminiReview, runGeminiReview } from '../scripts/gemini-review.mjs';

const candidate = { id: 'candidate-1', title: '오해원 인터뷰', url: 'https://example.com/a' };
const valid = {
  reviews: [{ candidateId: 'candidate-1', relevance: 'direct', contentType: 'article', category: 'interview', summaryKo: '해원 인터뷰 기사.', rationaleKo: '제목에 해원 인터뷰가 명시됨.', confidence: 0.92 }],
  duplicateGroups: [],
  searchQuerySuggestions: [],
  searchStrategyProposal: null,
  runAssessmentKo: '제공된 후보 1건을 검토했습니다.'
};

test('candidate selection bounds count and strips unneeded fields', () => {
  const rows = selectGeminiCandidates([candidate, { ...candidate, id: 'candidate-2', privateNote: 'do not forward' }], 1);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, 'candidate-1');
  assert.equal(Object.hasOwn(rows[0], 'privateNote'), false);
});

test('structured Gemini review accepts only supplied candidate IDs and allowed labels', () => {
  assert.deepEqual(validateGeminiReview(valid, ['candidate-1']), valid);
});

test('structured Gemini review rejects invented IDs', () => {
  assert.throws(() => validateGeminiReview({ ...valid, reviews: [{ ...valid.reviews[0], candidateId: 'invented' }] }, ['candidate-1']), /unknown or duplicate/);
});

test('structured Gemini review rejects protected policy targets', () => {
  assert.throws(() => validateGeminiReview({ ...valid, searchStrategyProposal: { target: 'SECURITY_POLICY.md', changeKo: '', evidenceCandidateIds: [], rationaleKo: '', expectedEffectKo: '', riskKo: '', evaluationKo: '' } }, ['candidate-1']), /protected path/);
});

test('Gemini review skips safely when API key is absent', async () => {
  const result = await runGeminiReview({ apiKey: '' });
  assert.deepEqual(result, { status: 'skipped-no-api-key', written: false });
});
