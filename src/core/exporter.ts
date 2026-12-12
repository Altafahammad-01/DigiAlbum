import { escapeHtml } from './escape';
import { getTemplate } from './templates';
import type { Album } from './types';

const CSP = "default-src 'none'; img-src data:; style-src 'unsafe-inline'";

const BASE_CSS = `
*, *::before, *::after { box-sizing: border-box; }
body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: #f3f4f6; color: #111827; margin: 0; padding: 2rem; }
body > * { max-width: 1000px; margin-inline: auto; }
h1 { font-size: 1.75rem; margin: 0 0 1.5rem; }
`;

/** Build a complete, self-contained HTML document for the album. */
export function exportAlbum(album: Album): string {
  if (album.photos.length === 0) {
    throw new Error('Cannot export an album with no photos');
  }
  const template = getTemplate(album.template);
  const title = escapeHtml(album.title.trim() || 'My Album');
  const body = template.renderBody({ ...album, title: album.title.trim() || 'My Album' });

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${title}</title>
<style>${BASE_CSS}${template.css}</style>
</head>
<body>
${body}
</body>
</html>
`;
}
