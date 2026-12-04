import { openAsBlob } from 'node:fs';
import { basename } from 'node:path';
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
  const path = process.env.SAMPLE_ATTACHMENT;
  if (path) {
    const blob = await openAsBlob(path);
    const result = await app.api.uploadAttachment(receipt.reportId, new File([blob], basename(path)));
    console.log('Attachment', result.attachmentId);
  }
}
