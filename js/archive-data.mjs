async function fetchJson(fetchImpl, path, required) {
  try {
    const response = await fetchImpl(path, { cache: 'no-store' });
    if (!response.ok) {
      if (required) throw new Error('영상 데이터를 불러오지 못했습니다.');
      return null;
    }
    return await response.json();
  } catch (error) {
    if (required) {
      if (error instanceof Error && error.message === '영상 데이터를 불러오지 못했습니다.') throw error;
      throw new Error('영상 데이터를 불러오지 못했습니다.');
    }
    return null;
  }
}

export async function loadArchiveData({ fetchImpl = fetch, dataBase = './data/' } = {}) {
  const [videos, collectionStatus, photos, sources, qualityMetrics] = await Promise.all([
    fetchJson(fetchImpl, dataBase + 'videos.json', true),
    fetchJson(fetchImpl, dataBase + 'collection-status.json', false),
    fetchJson(fetchImpl, dataBase + 'photos.json', false),
    fetchJson(fetchImpl, dataBase + 'sources.json', false),
    fetchJson(fetchImpl, dataBase + 'quality-metrics.json', false)
  ]);
  if (!Array.isArray(videos)) throw new Error('영상 데이터 형식이 올바르지 않습니다.');
  return {
    videos,
    collectionStatus: collectionStatus && typeof collectionStatus === 'object' && !Array.isArray(collectionStatus) ? collectionStatus : null,
    photos: Array.isArray(photos) ? photos : [],
    sources: Array.isArray(sources) ? sources : [],
    qualityMetrics: qualityMetrics && typeof qualityMetrics === 'object' && !Array.isArray(qualityMetrics) ? qualityMetrics : null
  };
}
