import { escapeHtml, isSafeImageDataUrl } from '../escape';
import type { Photo } from '../types';

/** Render one photo as a <figure>. Photos with an unsafe source are skipped. */
export function renderFigure(photo: Photo, index: number): string {
  if (!isSafeImageDataUrl(photo.dataUrl)) return '';
  const caption = photo.caption?.trim();
  const alt = escapeHtml(caption || photo.name || `Photo ${index + 1}`);
  const figcaption = caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : '';
  return `<figure><img src="${photo.dataUrl}" alt="${alt}" loading="lazy">${figcaption}</figure>`;
}
