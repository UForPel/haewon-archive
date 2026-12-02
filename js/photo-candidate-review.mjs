export function normalizePhotoCandidateReviews(value, candidateIds = []) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const allowed = new Set(candidateIds.map(String));
  return Object.fromEntries(Object.entries(value).filter(([id, status]) => allowed.has(id) && status === 'reviewed'));
}

function publishedUrlSet(photos = []) {
  return new Set(photos.map(item => String(item?.url || '').trim().toLowerCase()).filter(Boolean));
}

export function getPhotoCandidateStatus(candidate, photos = [], reviews = {}) {
  const url = String(candidate?.url || '').trim().toLowerCase();
  if (url && publishedUrlSet(photos).has(url)) return 'published';
  return reviews[String(candidate?.id || '')] === 'reviewed' ? 'reviewed' : 'pending';
}

export function filterPhotoCandidates(candidates = [], photos = [], reviews = {}, filter = 'pending') {
  return candidates.filter(candidate => {
    const status = getPhotoCandidateStatus(candidate, photos, reviews);
    return filter === 'all' || status === filter;
  });
}

export function summarizePhotoCandidates(candidates = [], photos = [], reviews = {}) {
  const counts = { all: candidates.length, pending: 0, reviewed: 0, published: 0 };
  for (const candidate of candidates) counts[getPhotoCandidateStatus(candidate, photos, reviews)] += 1;
  return counts;
}
