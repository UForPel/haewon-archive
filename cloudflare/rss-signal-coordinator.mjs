const ALLOWED_HOST_PATHS = new Map([
  ["news.google.com", new Set(["/rss/search"])],
  ["www.bing.com", new Set(["/news/search"])]
]);
const ALLOWED_SOURCE_IDS = new Set(["google-news-rss", "bing-news-rss"]);
export const APPROVED_QUERY_TERMS = new Set([
  "오해원 NMIXX", "해원 엔믹스", "NMIXX Haewon news", "Haewon NMIXX news", "오해원 근황", "Haewon latest news",
  "Haewon NMIXX interview", "오해원 인터뷰", "NMIXX Haewon magazine", "Haewon NMIXX editorial", "해원 화보 인터뷰", "Haewon brand campaign",
  "오해원 방송", "해원 엔믹스 기사", "NMIXX Haewon appearance", "Haewon NMIXX event", "오해원 예능 출연", "Haewon broadcast appearance",
  "오해원 사진", "NMIXX Haewon photos", "해원 팬사이트 프리뷰", "Haewon fansite preview", "site:newsis.com 오해원", "site:newsis.com 엔믹스 해원",
  "오해원 팬미팅 기사", "NMIXX Haewon festival", "Haewon stage appearance news", "해원 공연 행사", "NMIXX Haewon showcase", "Haewon public schedule",
  "NMIXX Haewon Japan news", "오해원 해외 활동", "Haewon international interview", "엔믹스 해원 활동 소식", "Haewon radio appearance", "NMIXX Haewon television",
  "site:youtube.com/watch NMIXX HAEWON fancam", "site:youtube.com/watch 엔믹스 해원 직캠", "site:youtube.com/watch 오해원 직캠", "NMIXX HAEWON concert fancam", "엔믹스 해원 콘서트 직캠", "Haewon NMIXX focus cam fancam"
]);

export const SIGNAL_LIMITS = Object.freeze({
  leaseMs: 60_000, requestTimeoutMs: 8_000, responseBytes: 256 * 1024,
  itemsPerFeed: 20, itemsPerBatch: 32, payloadBytes: 48 * 1024,
  maxFeedsPerTick: 3, maxDispatchesPerDay: 12,
  minDispatchIntervalMs: 30 * 60_000, pollIntervalMs: 15 * 60_000,
  maxRecentItemIds: 100,
  failureAuditRetentionEvents: 128,
  maxStorageReadsPerTickBudget: 40,
  maxStorageWritesPerTickBudget: 20,
  backoffMs: [15, 30, 60, 120, 240, 360].map(minutes => minutes * 60_000)
});
const encoder = new TextEncoder();
const bytes = value => encoder.encode(String(value)).byteLength;
const FAILURE_AUDIT_KEY = "failure-audit:v1";
const EMPTY_AUDIT_DIGEST = "0".repeat(64);
function failureAuditCanonical(event) {
  return JSON.stringify([event.sequence, event.occurredAt, event.sourceId, event.status, event.code, event.nextPollAt]);
}
export async function verifyFailureAuditSummary(summary, cryptoImpl = crypto) {
  if (!summary) return { valid: true, eventCount: 0, digest: EMPTY_AUDIT_DIGEST, retainedCount: 0 };
  if (summary.schemaVersion !== 1 || !Number.isSafeInteger(summary.eventCount) || summary.eventCount < 0 ||
      !Array.isArray(summary.retainedEvents) || summary.retainedEvents.length > SIGNAL_LIMITS.failureAuditRetentionEvents ||
      !/^[a-f0-9]{64}$/.test(summary.digest || "") || !/^[a-f0-9]{64}$/.test(summary.firstRetainedPreviousDigest || "")) {
    return { valid: false, reason: "invalid-summary-shape" };
  }
  const expectedRetained = Math.min(summary.eventCount, SIGNAL_LIMITS.failureAuditRetentionEvents);
  if (summary.retainedEvents.length !== expectedRetained) return { valid: false, reason: "retained-count-mismatch" };
  if (summary.eventCount === 0) {
    const valid = summary.digest === EMPTY_AUDIT_DIGEST && summary.firstRetainedPreviousDigest === EMPTY_AUDIT_DIGEST;
    return { valid, reason: valid ? undefined : "invalid-empty-summary", eventCount: 0, digest: summary.digest, retainedCount: 0 };
  }
  let previousDigest = summary.firstRetainedPreviousDigest;
  const firstSequence = summary.eventCount - summary.retainedEvents.length + 1;
  for (let index = 0; index < summary.retainedEvents.length; index++) {
    const event = summary.retainedEvents[index];
    if (event.sequence !== firstSequence + index || event.previousDigest !== previousDigest ||
        !/^[a-f0-9]{64}$/.test(event.digest || "")) return { valid: false, reason: "broken-audit-chain", sequence: event.sequence };
    const expectedDigest = await sha256(previousDigest + "\\n" + failureAuditCanonical(event), cryptoImpl);
    if (event.digest !== expectedDigest) return { valid: false, reason: "event-digest-mismatch", sequence: event.sequence };
    previousDigest = event.digest;
  }
  const valid = previousDigest === summary.digest;
  return { valid, reason: valid ? undefined : "summary-digest-mismatch", eventCount: summary.eventCount, digest: summary.digest, retainedCount: summary.retainedEvents.length };
}
const safeText = value => String(value || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/\s+/g, " ").trim();

async function sha256(value, cryptoImpl = crypto) {
  const digest = await cryptoImpl.subtle.digest("SHA-256", encoder.encode(String(value)));
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}
async function readBoundedBody(response, maxBytes) {
  const declaredLength = Number(response.headers.get("content-length") || 0);
  if (declaredLength > maxBytes) throw new Error("feed-response-too-large");
  if (!response.body?.getReader) {
    const text = await response.text();
    if (bytes(text) > maxBytes) throw new Error("feed-response-too-large");
    return text;
  }
  const reader = response.body.getReader(), chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) { await reader.cancel(); throw new Error("feed-response-too-large"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { merged.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(merged);
}
function selectBatchItems(items) {
  const selected = [];
  for (const item of items.slice(0, SIGNAL_LIMITS.itemsPerBatch)) {
    const candidate = [...selected, item];
    if (bytes(JSON.stringify(candidate)) > SIGNAL_LIMITS.payloadBytes) break;
    selected.push(item);
  }
  return selected;
}
export function validateApprovedFeed(feed) {
  if (!feed || !ALLOWED_SOURCE_IDS.has(String(feed.sourceId || ""))) throw new Error("RSS source ID is not in the current approved source set.");
  let url;
  try { url = new URL(String(feed.url || "")); } catch { throw new Error("Invalid RSS feed URL."); }
  const paths = ALLOWED_HOST_PATHS.get(url.hostname.toLowerCase());
  if (url.protocol !== "https:" || url.username || url.password || !paths?.has(url.pathname) || url.hash) throw new Error("RSS feed URL is outside the approved Google/Bing feed endpoints.");
  if (url.href.length > 2048) throw new Error("RSS feed URL is too long.");
  if (!APPROVED_QUERY_TERMS.has(url.searchParams.get("q") || "")) throw new Error("RSS query is not in the current collector search-pack allowlist.");
  return { sourceId: String(feed.sourceId), url: url.href };
}
function readTag(xml, name) {
  const escaped = name.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
  const match = String(xml).match(new RegExp("<" + escaped + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + escaped + ">", "i"));
  return match ? safeText(match[1]) : "";
}
function readAtomLink(entry) {
  const tags = [...String(entry).matchAll(/<link\b([^>]*)\/?\s*>/gi)];
  for (const [, attributes] of tags) {
    const rel = attributes.match(/\brel\s*=\s*(["'])(.*?)\1/i)?.[2] || "alternate";
    const href = attributes.match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2] || "";
    if (href && rel === "alternate") return safeText(href);
  }
  return "";
}
export async function parseFeedMetadata(xml, sourceId, cryptoImpl = crypto) {
  const body = String(xml || "");
  const rss = [...body.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(match => match[1]);
  const atom = rss.length ? [] : [...body.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)].map(match => match[1]);
  const items = [];
  for (const entry of (rss.length ? rss : atom).slice(0, SIGNAL_LIMITS.itemsPerFeed)) {
    const title = readTag(entry, "title").slice(0, 300);
    const rawUrl = rss.length ? readTag(entry, "link") : readAtomLink(entry);
    const guid = readTag(entry, rss.length ? "guid" : "id").slice(0, 500);
    const rawDate = readTag(entry, rss.length ? "pubDate" : "published") || readTag(entry, "updated");
    const parsedDate = rawDate ? new Date(rawDate) : null;
    const publishedAt = parsedDate && Number.isFinite(parsedDate.getTime()) ? parsedDate.toISOString() : "";
    let itemUrl = "";
    try { const parsedUrl = new URL(rawUrl); if (parsedUrl.protocol === "https:" && !parsedUrl.username && !parsedUrl.password) itemUrl = parsedUrl.href; } catch { /* GUID-only items may still have a stable key. */ }
    const stableRef = itemUrl || guid;
    if (!title || !stableRef || !publishedAt) continue;
    const itemId = await sha256(sourceId + "\n" + stableRef + "\n" + publishedAt, cryptoImpl);
    items.push({ sourceId, itemId, itemUrl, guid, title, publishedAt });
  }
  return items;
}
function parseRetryAfter(value, nowMs) {
  const raw = String(value || "").trim();
  if (!raw) return null;
  if (/^\d+(?:\.\d+)?$/.test(raw)) return nowMs + Math.ceil(Number(raw) * 1000);
  const date = Date.parse(raw);
  return Number.isFinite(date) ? Math.max(nowMs, date) : null;
}
function backoffUntil(sourceId, failures, nowMs) {
  const base = SIGNAL_LIMITS.backoffMs[Math.min(Math.max(failures - 1, 0), SIGNAL_LIMITS.backoffMs.length - 1)];
  const jitterSeed = [...sourceId].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return nowMs + base + (jitterSeed % 60_000);
}
function makeSignalId(items) { return sha256(items.map(item => item.itemId).sort().join("\n")); }
function makeBatch(items, nowMs) {
  return makeSignalId(items).then(signalId => ({ signalId, createdAt: new Date(nowMs).toISOString(), items: items.slice(0, SIGNAL_LIMITS.itemsPerBatch), attempts: 0, nextAttemptAt: nowMs, dispatchState: "pending" }));
}
export class RssSignalCoordinator {
  constructor(state, env = {}) { this.state = state; this.env = env; }
  async fetch() { return new Response("RSS signal coordinator runtime is disabled; mock-only implementation.", { status: 423 }); }
  async acquireLease(nowMs) {
    const owner = "tick-" + nowMs + "-" + Math.random().toString(36).slice(2, 10);
    const acquired = await this.state.storage.transaction(async () => {
      // SQLite-backed Durable Objects use the storage API directly inside a transaction.
      // The legacy transaction callback object is obsolete on the Free-plan SQLite backend.
      const current = await this.state.storage.get("lease");
      if (current && current.expiresAt > nowMs) return false;
      await this.state.storage.put("lease", { owner, expiresAt: nowMs + SIGNAL_LIMITS.leaseMs });
      return true;
    });
    return acquired ? owner : null;
  }
  async releaseLease(owner) {
    await this.state.storage.transaction(async () => {
      const current = await this.state.storage.get("lease");
      if (current?.owner === owner) await this.state.storage.delete("lease");
    });
  }
  async recordFailure(sourceId, nowMs, status, code, nextPollAt, failureCount) {
    const storage = this.state.storage;
    await storage.transaction(async () => {
      const previous = await storage.get(FAILURE_AUDIT_KEY) || {
        schemaVersion: 1,
        eventCount: 0,
        digest: EMPTY_AUDIT_DIGEST,
        firstRetainedPreviousDigest: EMPTY_AUDIT_DIGEST,
        retainedEvents: []
      };
      const integrity = await verifyFailureAuditSummary(previous);
      if (!integrity.valid) throw new Error("failure-audit-integrity-check-failed:" + integrity.reason);
      const sequence = previous.eventCount + 1;
      const event = {
        sequence,
        occurredAt: new Date(nowMs).toISOString(),
        sourceId,
        status,
        code: String(code).slice(0, 80),
        nextPollAt,
        previousDigest: previous.digest
      };
      event.digest = await sha256(event.previousDigest + "\\n" + failureAuditCanonical(event));
      const retainedEvents = [...previous.retainedEvents, event];
      let firstRetainedPreviousDigest = previous.firstRetainedPreviousDigest;
      if (retainedEvents.length > SIGNAL_LIMITS.failureAuditRetentionEvents) {
        const removed = retainedEvents.shift();
        firstRetainedPreviousDigest = removed.digest;
      }
      await storage.put(FAILURE_AUDIT_KEY, {
        schemaVersion: 1,
        eventCount: sequence,
        digest: event.digest,
        firstRetainedPreviousDigest,
        retainedEvents
      });
    });
  }
  async runTick({ feeds = [], fetchImpl = fetch, nowMs = Date.now(), isProductionBusy = async () => false, dispatch = null, getDispatchStatus = null, cryptoImpl = crypto } = {}) {
    const owner = await this.acquireLease(nowMs);
    if (!owner) return { status: "locked", polled: 0, queued: 0, dispatched: false };
    try {
      const existingOutbox = await this.state.storage.get("outbox");
      const existingQueue = await this.state.storage.get("queued-items") || [];
      const mayPollFeeds = !existingOutbox && existingQueue.length === 0;
      const approvedFeeds = mayPollFeeds ? feeds.slice(0, SIGNAL_LIMITS.maxFeedsPerTick).map(validateApprovedFeed) : [];
      let polled = 0, newItems = [];
      const sourceUpdates = [];
      for (const feed of approvedFeeds) {
        const key = "source:" + feed.sourceId, previous = await this.state.storage.get(key) || {};
        if (previous.disabled || (previous.nextPollAt || 0) > nowMs) continue;
        const headers = { Accept: "application/rss+xml, application/atom+xml, application/xml;q=0.9" };
        let responseStatus = previous.lastStatus || 0;
        if (previous.etag) headers["If-None-Match"] = previous.etag;
        if (previous.lastModified) headers["If-Modified-Since"] = previous.lastModified;
        try {
          const response = await fetchImpl(feed.url, { method: "GET", headers, redirect: "manual", signal: AbortSignal.timeout(SIGNAL_LIMITS.requestTimeoutMs) });
          polled++;
          responseStatus = response.status;
          if (response.status === 304) {
            await this.state.storage.put(key, { ...previous, lastCheckedAt: nowMs, lastSuccessAt: nowMs, failureCount: 0, lastStatus: 304, lastError: "", nextPollAt: nowMs + SIGNAL_LIMITS.pollIntervalMs });
            continue;
          }
          if (response.status === 429 || response.status >= 500 || response.status === 401 || response.status === 403 || response.status === 404 || response.status >= 300 && response.status < 400) {
            const failures = (previous.failureCount || 0) + 1;
            const retryAfter = response.status === 429 ? parseRetryAfter(response.headers.get("retry-after"), nowMs) : null;
            const nextPollAt = retryAfter ?? backoffUntil(feed.sourceId, failures, nowMs);
            const failureCode = response.status === 429 ? "rate-limited" : response.status >= 500 ? "upstream-server-error" : response.status === 401 || response.status === 403 || response.status === 404 ? "source-disabled-for-review" : "redirect-not-followed";
            await this.state.storage.put(key, { ...previous, lastCheckedAt: nowMs, failureCount: failures, lastStatus: response.status, lastError: failureCode, nextPollAt, disabled: response.status === 401 || response.status === 403 || response.status === 404 });
            await this.recordFailure(feed.sourceId, nowMs, response.status, failureCode, nextPollAt, failures);
            continue;
          }
          if (!response.ok) throw new Error("HTTP " + response.status);
          if (response.redirected) throw new Error("redirected-feed-response");
          const contentType = response.headers.get("content-type") || "";
          if (!/application\/(?:rss\+xml|atom\+xml|xml)|text\/xml/i.test(contentType)) throw new Error("invalid-feed-content-type");
          const body = await readBoundedBody(response, SIGNAL_LIMITS.responseBytes);
          if (!/<rss\b|<feed\b/i.test(body)) throw new Error("invalid-feed-document");
          const parsed = await parseFeedMetadata(body, feed.sourceId, cryptoImpl);
          const recent = new Set(previous.recentItemIds || []);
          const pending = await this.state.storage.get("queued-items") || [];
          const outbox = await this.state.storage.get("outbox");
          const pendingIds = new Set([...(outbox?.items || []), ...pending].map(item => item.itemId));
          newItems.push(...parsed.filter(item => !recent.has(item.itemId) && !pendingIds.has(item.itemId)));
          const recentItemIds = [...new Set([...(previous.recentItemIds || []), ...parsed.map(item => item.itemId)])].slice(-SIGNAL_LIMITS.maxRecentItemIds);
          sourceUpdates.push([key, { ...previous, etag: response.headers.get("etag") || previous.etag || "", lastModified: response.headers.get("last-modified") || previous.lastModified || "", lastDigest: await sha256(parsed.map(item => item.itemId).sort().join("\n"), cryptoImpl), recentItemIds, lastCheckedAt: nowMs, lastSuccessAt: nowMs, failureCount: 0, lastStatus: 200, lastError: "", nextPollAt: nowMs + SIGNAL_LIMITS.pollIntervalMs, disabled: false }]);
        } catch (error) {
          const failures = (previous.failureCount || 0) + 1;
          const failureCode = error?.name === "TimeoutError" || error?.name === "AbortError" ? "timeout" : String(error?.message || "feed-error").slice(0, 80);
          const nextPollAt = backoffUntil(feed.sourceId, failures, nowMs);
          await this.state.storage.put(key, { ...previous, lastCheckedAt: nowMs, failureCount: failures, lastStatus: responseStatus, lastError: failureCode, nextPollAt });
          await this.recordFailure(feed.sourceId, nowMs, responseStatus, failureCode, nextPollAt, failures);
        }
      }
      const queue = await this.state.storage.get("queued-items") || [];
      const queueIds = new Set(queue.map(item => item.itemId));
      for (const item of newItems) if (!queueIds.has(item.itemId)) queue.push(item);
      const outbox = await this.state.storage.get("outbox");
      if (outbox) await this.state.storage.put("queued-items", queue);
      else if (queue.length) {
        const batchItems = selectBatchItems(queue), remainder = queue.slice(batchItems.length);
        if (batchItems.length) { await this.state.storage.put("outbox", await makeBatch(batchItems, nowMs)); await this.state.storage.put("queued-items", remainder); }
        else await this.state.storage.put("queued-items", queue.slice(1));
      }
      if (sourceUpdates.length) await this.state.storage.transaction(async () => {
        for (const [key, value] of sourceUpdates) await this.state.storage.put(key, value);
      });
      const currentOutbox = await this.state.storage.get("outbox");
      if (!currentOutbox) return { status: "idle", polled, queued: queue.length, dispatched: false };
      if (await isProductionBusy()) return { status: "deferred-production-busy", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
      if (currentOutbox.dispatchState === "in_progress") {
        if (!getDispatchStatus) return { status: "awaiting-workflow-completion", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
        const observed = await getDispatchStatus(currentOutbox);
        if (observed?.state === "success") {
          const history = (await this.state.storage.get("dispatch-history") || []).filter(time => time > nowMs - 24 * 60 * 60_000);
          await this.state.storage.delete("outbox");
          await this.state.storage.put("dispatch-history", [...history, currentOutbox.dispatchedAt || nowMs]);
          return { status: "acknowledged", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: true };
        }
        if (observed?.state !== "failure") return { status: "awaiting-workflow-completion", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
        const retryAt = backoffUntil("dispatch", currentOutbox.attempts + 1, nowMs);
        await this.state.storage.put("outbox", { ...currentOutbox, attempts: currentOutbox.attempts + 1, dispatchState: "pending", nextAttemptAt: retryAt });
        return { status: "dispatch-failed-retained", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
      }
      if (!dispatch) return { status: "queued-dry-run", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
      if (currentOutbox.nextAttemptAt > nowMs) return { status: "cooldown", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
      const history = (await this.state.storage.get("dispatch-history") || []).filter(time => time > nowMs - 24 * 60 * 60_000);
      if (history.length >= SIGNAL_LIMITS.maxDispatchesPerDay || (history.length && nowMs - history.at(-1) < SIGNAL_LIMITS.minDispatchIntervalMs)) return { status: "dispatch-budget-deferred", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
      let result;
      try { result = await dispatch(currentOutbox); } catch { result = { state: "failure" }; }
      if (result?.state === "success") {
        await this.state.storage.delete("outbox");
        await this.state.storage.put("dispatch-history", [...history, nowMs]);
        return { status: "acknowledged", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: true };
      }
      const attempts = currentOutbox.attempts + 1;
      const retryAt = result?.state === "in_progress" ? nowMs + 60_000 : backoffUntil("dispatch", attempts, nowMs);
      await this.state.storage.put("outbox", { ...currentOutbox, attempts, dispatchedAt: result?.state === "in_progress" ? nowMs : currentOutbox.dispatchedAt || null, nextAttemptAt: retryAt, dispatchState: result?.state === "in_progress" ? "in_progress" : "pending" });
      if (result?.state === "in_progress") return { status: "awaiting-workflow-completion", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
      return { status: "dispatch-failed-retained", polled, queued: currentOutbox.items.length, signalId: currentOutbox.signalId, dispatched: false };
    } finally { await this.releaseLease(owner); }
  }
}
