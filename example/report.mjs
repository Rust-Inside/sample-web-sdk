import { Configuration, DefaultApi, ReportReason } from 'sample-rust-core-web';

async function loadPolicy() {
  const url = new URL('./vendor/report_policy.wasm', import.meta.url);
  if (url.protocol === 'file:') {
    const { readFile } = await import('node:fs/promises');
    return WebAssembly.instantiate(await readFile(url));
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error('Build the Rust report policy first');
  return WebAssembly.instantiate(await response.arrayBuffer());
}

export async function loadReports(origin, token) {
  const module = await loadPolicy();
  const canReport = module.instance.exports.report_can_report;
  const api = new DefaultApi(new Configuration({ basePath: origin, apiKey: `Bearer ${token}` }));
  const response = await fetch(new URL('/v1/report-feed', origin), {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`Feed returned HTTP ${response.status}`);
  const feed = await response.json();
  const profile = await api.getMe();
  const posts = feed.posts.map(post => ({
    id: post.id,
    canReport: Boolean(canReport(feed.viewer_id, post.author_id)),
  }));
  return {
    profile,
    posts,
    async report(targetId) {
      if (!posts.find(post => post.id === targetId)?.canReport) {
        throw new Error('This post cannot be reported');
      }
      return api.report({ reportRequest: { targetId, reason: ReportReason.Spam } });
    },
  };
}

export async function reportPost(origin, token, targetId) {
  const app = await loadReports(origin, token);
  return { profile: app.profile, receipt: await app.report(targetId) };
}
