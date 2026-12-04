import { reportPost } from './report.mjs';

const token = process.env.SAMPLE_API_TOKEN;
if (!token) throw new Error('Set SAMPLE_API_TOKEN');
const origin = process.env.SAMPLE_API_ORIGIN ?? 'http://127.0.0.1:8080';
const { profile, receipt } = await reportPost(origin, token, 'post-42');
console.log(`${profile.displayName} · ${receipt.reportId}`);
