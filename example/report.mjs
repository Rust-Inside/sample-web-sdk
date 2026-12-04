import { reportMedia } from './media.mjs';
import { Configuration, DefaultApi, ReportReason } from 'sample-rust-core-web';

export async function loadReports(origin, token) {
  const api = new DefaultApi(new Configuration({ basePath: origin, apiKey: `Bearer ${token}` }));
  const response = await fetch(new URL('/v1/report-feed', origin), {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`Feed returned HTTP ${response.status}`);
  const feed = await response.json();
  const profile = await api.getMe();
  const posts = feed.posts.map(post => ({
    id: post.id,
    canReport: api.canReport(feed.viewer_id, post.author_id),
  }));
  return {
    profile,
    posts,
    media: reportMedia(origin, token),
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
