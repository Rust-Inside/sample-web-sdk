import { Configuration, DefaultApi, ReportReason } from 'sample-rust-core-web';

export async function reportPost(origin, token, targetId) {
  const api = new DefaultApi(new Configuration({ basePath: origin, apiKey: `Bearer ${token}` }));
  const profile = await api.getMe();
  const receipt = await api.report({ reportRequest: { targetId, reason: ReportReason.Spam } });
  return { profile, receipt };
}
