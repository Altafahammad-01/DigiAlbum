import { escapeHtml } from '../escape';
import type { Template } from '../types';
import { renderFigure } from './shared';

export const grid: Template = {
  id: 'grid',
  name: 'Grid Gallery',
  css: `
.album { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.5rem; }
.album figure { margin: 0; }
.album img { width: 100%; height: 250px; object-fit: cover; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,.1); transition: transform .3s; display: block; }
.album img:hover { transform: scale(1.03); }
.album figcaption { margin-top: .5rem; font-size: .875rem; color: #4b5563; }
@media (prefers-reduced-motion: reduce) { .album img { transition: none; } .album img:hover { transform: none; } }
`,
  renderBody(album) {
    const figures = album.photos.map(renderFigure).join('\n');
    return `<h1>${escapeHtml(album.title)}</h1>\n<main class="album">\n${figures}\n</main>`;
  },
};
