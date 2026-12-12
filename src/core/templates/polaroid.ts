import { escapeHtml } from '../escape';
import type { Template } from '../types';
import { renderFigure } from './shared';

export const polaroid: Template = {
  id: 'polaroid',
  name: 'Polaroid Stack',
  css: `
.album { display: flex; flex-direction: column; align-items: center; gap: 3rem; padding: 2rem 0; }
.album figure { margin: 0; width: 90%; max-width: 500px; background: #fff; padding: 1rem 1rem 1.25rem; box-shadow: 0 10px 25px rgba(0,0,0,.15); border: 1px solid #e5e7eb; transition: transform .4s; }
.album figure:nth-child(even) { transform: rotate(2deg); }
.album figure:nth-child(odd) { transform: rotate(-2deg); }
.album figure:hover { transform: rotate(0) scale(1.05); z-index: 10; position: relative; }
.album img { width: 100%; height: auto; display: block; }
.album figcaption { min-height: 2.5rem; padding-top: .75rem; text-align: center; font-size: 1rem; color: #374151; }
@media (prefers-reduced-motion: reduce) { .album figure { transition: none; } .album figure:hover { transform: none; } }
`,
  renderBody(album) {
    const figures = album.photos.map(renderFigure).join('\n');
    return `<h1>${escapeHtml(album.title)}</h1>\n<main class="album">\n${figures}\n</main>`;
  },
};
