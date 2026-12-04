import { loadReports } from './report.mjs';

const token = process.env.SAMPLE_API_TOKEN;
if (!token) throw new Error('Set SAMPLE_API_TOKEN');
const origin = process.env.SAMPLE_API_ORIGIN ?? 'http://127.0.0.1:8080';
const app = await loadReports(origin, token);
for (const post of app.posts) {
  if (!post.canReport) {
    console.log(`Skipped ${post.id}`);
    continue;
  }
  const receipt = await app.report(post.id);
  console.log(`${app.profile.displayName} · ${receipt.reportId}`);
}
