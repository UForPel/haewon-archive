import { filterPhotoCandidates, getPhotoCandidateStatus, isHistoricalPhotoCandidate, isRecentPhotoCandidate, normalizePhotoCandidateReviews, summarizePhotoCandidates } from './photo-candidate-review.mjs';

const host = document.querySelector('#photo-candidate-review');
if (host) {
  const STORAGE_KEY = 'haewon-photo-candidate-reviews-v1';
  let candidates = [];
  let photos = [];
  let reviews = {};
  let filter = 'pending';
  const heading = document.createElement('div'); heading.className = 'photo-candidate-review-toolbar';
  const summary = document.createElement('p'); summary.className = 'photo-meta'; summary.setAttribute('role', 'status'); summary.setAttribute('aria-live', 'polite');
  const filters = document.createElement('div'); filters.className = 'filters photo-candidate-filters';
  const list = document.createElement('div'); list.className = 'photo-candidate-grid';
  const note = document.createElement('p'); note.className = 'photo-policy';
  note.textContent = '후보의 출처 원문과 미리보기 응답을 확인하는 화면입니다. 검토 표시는 현재 브라우저에만 저장되며 photos.json을 자동 변경하지 않습니다. 이미 정식 사진 목록에 들어간 URL은 중복 승격하지 않습니다.';
  const labels = { pending: '검토 대기', reviewed: '브라우저 검토 완료', published: '정식 등록됨' };
  const filterLabels = { pending: '미검토', reviewed: '검토 완료', published: '정식 등록', recent: '최근 30일', 'with-preview': '미리보기 있음', all: '전체 후보' };
  const buttons = {};
  for (const key of ['pending', 'recent', 'historical', 'with-preview', 'reviewed', 'published', 'all']) {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'filter'; button.textContent = filterLabels[key]; button.setAttribute('aria-pressed', String(key === filter));
    button.addEventListener('click', () => { filter = key; render(); }); buttons[key] = button; filters.append(button);
  }
  heading.append(summary, filters);
  host.replaceChildren(heading, note, list);

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews)); return true; }
    catch { summary.textContent = '브라우저 저장 공간이 부족해 검토 표시를 저장하지 못했습니다.'; return false; }
  }

  function render() {
    const counts = summarizePhotoCandidates(candidates, photos, reviews);
    summary.textContent = '전체 ' + counts.all + '개 · 최근 30일 ' + counts.recent + '개 · 30일 이전 ' + counts.historical + '개 · 미검토 ' + counts.pending + '개 · 검토 완료 ' + counts.reviewed + '개 · 정식 등록 ' + counts.published + '개';
    const candidateSummary = document.querySelector('#candidate-summary-count');
    const photoSummary = document.querySelector('#photo-summary-count');
    if (candidateSummary) candidateSummary.textContent = String(counts.pending);
    if (photoSummary) photoSummary.textContent = String(photos.length);
    for (const [key, button] of Object.entries(buttons)) {
      button.classList.toggle('active', key === filter);
      button.setAttribute('aria-pressed', String(key === filter));
      button.textContent = filterLabels[key] + ' (' + counts[key] + ')';
    }
    list.replaceChildren();
    const visible = filterPhotoCandidates(candidates, photos, reviews, filter).sort((a, b) => (b.publishedAt || b.discoveredAt || '').localeCompare(a.publishedAt || a.discoveredAt || ''));
    if (!visible.length) {
      const empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = '이 조건에 해당하는 사진 후보가 없습니다.'; list.append(empty); return;
    }
    for (const candidate of visible) {
      const card = document.createElement('article'); card.className = 'photo-candidate-card';
      const media = document.createElement('div'); media.className = 'photo-candidate-media';
      const imageStatus = document.createElement('span'); imageStatus.className = 'photo-candidate-image-status'; imageStatus.textContent = candidate.thumbnailUrl ? '미리보기 확인 중' : '미리보기 URL 없음';
      if (/^https:\/\//i.test(String(candidate.thumbnailUrl || ''))) {
        const image = document.createElement('img'); image.loading = 'lazy'; image.alt = candidate.title + ' 기사 미리보기'; image.src = candidate.thumbnailUrl;
        image.addEventListener('load', () => { imageStatus.textContent = '미리보기 로드 확인'; imageStatus.classList.add('is-loaded'); }, { once: true });
        image.addEventListener('error', () => { image.remove(); imageStatus.textContent = '미리보기 로드 실패'; imageStatus.classList.add('is-failed'); }, { once: true });
        media.append(image);
      }
      media.append(imageStatus);
      const body = document.createElement('div'); body.className = 'photo-candidate-body';
      const title = document.createElement('h3'); title.textContent = candidate.title || '제목 미상 후보';
      const meta = document.createElement('p'); meta.className = 'photo-meta'; meta.textContent = [candidate.sourceName || '출처 미상', candidate.publishedAt ? String(candidate.publishedAt).slice(0, 10) : '게시일 미상', candidate.candidateSource || '수집 출처 미상'].join(' · ');
      const freshness = document.createElement('p'); freshness.className = 'photo-meta'; freshness.textContent = isRecentPhotoCandidate(candidate) ? '최근 30일 게시' : isHistoricalPhotoCandidate(candidate) ? '30일 이전 게시 · 과거 자료' : '게시일 확인 필요';
      const status = document.createElement('span'); status.className = 'photo-candidate-status'; status.textContent = labels[getPhotoCandidateStatus(candidate, photos, reviews)];
      const actions = document.createElement('div'); actions.className = 'photo-candidate-actions';
      const open = document.createElement('a'); open.href = candidate.url; open.target = '_blank'; open.rel = 'noopener noreferrer'; open.textContent = '출처 원문 열기 ↗'; actions.append(open);
      if (status.textContent !== labels.published) {
        const review = document.createElement('button'); review.type = 'button'; review.className = 'secondary-button'; review.textContent = reviews[candidate.id] === 'reviewed' ? '검토 대기로 되돌리기' : '검토 완료 표시';
        review.addEventListener('click', () => {
          if (reviews[candidate.id] === 'reviewed') delete reviews[candidate.id]; else reviews[candidate.id] = 'reviewed';
          if (persist()) render();
        });
        actions.append(review);
      }
      body.append(title, meta, freshness, status, actions); card.append(media, body); list.append(card);
    }
  }

  async function start() {
    try {
      const [candidateResponse, photoResponse] = await Promise.all([
        fetch('data/photo-candidates.json', { cache: 'no-store' }),
        fetch('data/photos.json', { cache: 'no-store' })
      ]);
      if (!candidateResponse.ok || !photoResponse.ok) throw new Error('사진 후보 데이터를 불러오지 못했습니다.');
      const [candidateData, photoData] = await Promise.all([candidateResponse.json(), photoResponse.json()]);
      if (!Array.isArray(candidateData) || !Array.isArray(photoData)) throw new Error('사진 후보 데이터 형식이 올바르지 않습니다.');
      candidates = candidateData.filter(item => item && typeof item.id === 'string' && /^https:\/\//i.test(String(item.url || '')));
      photos = photoData;
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      reviews = normalizePhotoCandidateReviews(stored, candidates.map(item => item.id));
      render();
    } catch (error) {
      const message = document.createElement('p'); message.className = 'empty'; message.textContent = error.message || '사진 후보를 불러오지 못했습니다.'; list.replaceChildren(message);
    }
  }
  start();
}
