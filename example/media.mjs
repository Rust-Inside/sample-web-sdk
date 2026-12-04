export function reportMedia(origin, token) {
  const authorization = { Authorization: `Bearer ${token}` };

  async function policy() {
    const response = await fetch(new URL('/v1/upload-policy', origin), {
      headers: authorization, cache: 'no-store',
    });
    if (!response.ok) throw new Error(`첨부 설정을 가져올 수 없습니다 (HTTP ${response.status}).`);
    const data = await response.json();
    return { extensions: [...data.image_extensions, ...data.video_extensions], maxBytes: data.max_bytes };
  }

  function validate(file, { extensions, maxBytes }) {
    const dot = file.name.lastIndexOf('.');
    if (dot < 1 || !extensions.includes(file.name.slice(dot + 1).toLowerCase())) {
      throw new Error('서버에서 허용하지 않는 확장자입니다.');
    }
    if (file.size > maxBytes) throw new Error(`파일 크기는 ${maxBytes / 1048576} MiB까지 가능합니다.`);
  }

  async function upload(reportId, file) {
    validate(file, await policy());
    const url = new URL(`/v1/reports/${encodeURIComponent(reportId)}/attachments`, origin);
    url.searchParams.set('filename', file.name);
    const response = await fetch(url, {
      method: 'POST', headers: { ...authorization, 'Content-Type': 'application/octet-stream' }, body: file,
    });
    if (response.status === 415) throw new Error('파일 형식이 확장자 또는 서버의 허용 목록과 일치하지 않습니다.');
    if (!response.ok) throw new Error(`첨부에 실패했습니다 (HTTP ${response.status}).`);
    return response.json();
  }

  return { policy, validate, upload };
}
