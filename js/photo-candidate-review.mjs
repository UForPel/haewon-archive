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

export function hasPhotoCandidatePreview(candidate = {}) {
  return /^https:\/\//i.test(String(candidate.thumbnailUrl || ''));
}

export function isRecentPhotoCandidate(candidate = {}, now = new Date().toISOString(), maxAgeDays = 30) {
  const published = Date.parse(candidate.publishedAt || candidate.discoveredAt || '');
  const current = Date.parse(now);
  if (!Number.isFinite(published) || !Number.isFinite(current) || published > current) return false;
  return current - published <= maxAgeDays * 24 * 60 * 60 * 1000;
}

export function isHistoricalPhotoCandidate(candidate = {}, now = new Date().toISOString(), maxAgeDays = 30) {
  const published = Date.parse(candidate.publishedAt || candidate.discoveredAt || '');
  const current = Date.parse(now);
  if (!Number.isFinite(published) || !Number.isFinite(current) || published > current) return false;
  return current - published > maxAgeDays * 24 * 60 * 60 * 1000;
}

export function filterPhotoCandidates(candidates = [], photos = [], reviews = {}, filter = 'pending', now = new Date().toISOString()) {
  return candidates.filter(candidate => {
    if (filter === 'recent') return isRecentPhotoCandidate(candidate, now);
    if (filter === 'historical') return isHistoricalPhotoCandidate(candidate, now);
    if (filter === 'with-preview') return hasPhotoCandidatePreview(candidate);
    const status = getPhotoCandidateStatus(candidate, photos, reviews);
    return filter === 'all' || status === filter;
  });
}

export function summarizePhotoCandidates(candidates = [], photos = [], reviews = {}, now = new Date().toISOString()) {
  const counts = { all: candidates.length, pending: 0, reviewed: 0, published: 0, recent: 0, historical: 0, 'with-preview': 0 };
  for (const candidate of candidates) {
    counts[getPhotoCandidateStatus(candidate, photos, reviews)] += 1;
    if (isRecentPhotoCandidate(candidate, now)) counts.recent += 1;
    if (isHistoricalPhotoCandidate(candidate, now)) counts.historical += 1;
    if (hasPhotoCandidatePreview(candidate)) counts['with-preview'] += 1;
  }
  return counts;
}
