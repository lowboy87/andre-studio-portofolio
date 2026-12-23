export function extractDriveFileId(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed.includes('drive.google.com') && !trimmed.includes('docs.google.com')) {
    return '';
  }
  const pathMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (pathMatch && pathMatch[1]) return pathMatch[1];

  try {
    const u = new URL(trimmed);
    const idParam = u.searchParams.get('id');
    if (idParam) return idParam;
  } catch {
    const qMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (qMatch && qMatch[1]) return qMatch[1];
  }
  return '';
}

export function resolveImageUrl(url) {
  if (!url) return '';
  const id = extractDriveFileId(url);
  if (id) {
    return `https://drive.google.com/thumbnail?id=${id}&sz=w1600`;
  }
  return url.trim();
}

export function getVideoEmbedUrl(url) {
  if (!url) return '';
  try {
    const u = new URL(url.trim());
    if (u.hostname === 'drive.google.com' || u.hostname === 'docs.google.com') {
      const id = extractDriveFileId(url);
      return id ? `https://drive.google.com/file/d/${id}/preview` : '';
    }
    if (u.hostname.includes('youtube.com')) {
      if (u.pathname.startsWith('/shorts/')) {
        const id = u.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}` : '';
      }
      const v = u.searchParams.get('v');
      return v ? `https://www.youtube.com/embed/${v}` : '';
    }
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}` : '';
    }
    if (u.hostname.includes('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : '';
    }
  } catch {
    return '';
  }
  return '';
}
