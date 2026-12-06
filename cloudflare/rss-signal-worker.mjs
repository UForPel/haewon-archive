export async function invokeSignalCoordinator(namespace, { scheduledTime, cron }) {
  if (!namespace?.idFromName || !namespace?.get) throw new Error("RSS signal coordinator binding is unavailable.");
  const id = namespace.idFromName("haewon-rss-signal-coordinator");
  const stub = namespace.get(id);
  return stub.fetch(new Request("https://rss-signal.internal/tick", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ scheduledTime: Number(scheduledTime), cron: String(cron || "").slice(0, 80) })
  }));
}

export default {
  async scheduled(event, env) {
    // Intentionally disabled until a separate activation review and Wrangler binding change.
    if (env?.RSS_SIGNAL_GATE_ENABLED !== "true" || !env?.RSS_SIGNAL_COORDINATOR) {
      return { status: "disabled", reason: "mock-only implementation; no RSS polling or dispatch" };
    }
    return invokeSignalCoordinator(env.RSS_SIGNAL_COORDINATOR, event);
  }
};
