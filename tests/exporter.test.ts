import { describe, expect, it } from 'vitest';
import { exportAlbum, templates } from '../src/core';
import type { Album } from '../src/core';

const IMG = 'data:image/webp;base64,AAAA';
const album = (over: Partial<Album> = {}): Album => ({
  title: 'Summer',
  template: 'grid',
  photos: [{ id: '1', name: 'a.jpg', dataUrl: IMG, caption: 'Day one' }],
  ...over,
});

describe('exportAlbum', () => {
  it.each(templates.map((t) => t.id))('renders a full document for template %s', (id) => {
    const html = exportAlbum(album({ template: id }));
    expect(html.startsWith('<!DOCTYPE html>')).toBe(true);
    expect(html).toContain(`<img src="${IMG}"`);
    expect(html).toContain('<figcaption>Day one</figcaption>');
    expect(html).toContain('<title>Summer</title>');
  });

  it('includes a strict CSP and no external references', () => {
    const html = exportAlbum(album());
    expect(html).toContain("default-src 'none'");
    expect(html).not.toMatch(/https?:\/\//);
    expect(html).not.toContain('<script');
  });

  it('escapes title and captions', () => {
    const html = exportAlbum(
      album({
        title: '<script>alert(1)</script>',
        photos: [{ id: '1', name: 'a.jpg', dataUrl: IMG, caption: '"><img src=x onerror=alert(1)>' }],
      }),
    );
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<img src=x');
    expect(html).toContain('&lt;script&gt;');
  });

  it('skips photos with unsafe sources', () => {
    const html = exportAlbum(
      album({
        photos: [
          { id: '1', name: 'ok.jpg', dataUrl: IMG },
          { id: '2', name: 'bad.jpg', dataUrl: 'javascript:alert(1)' },
        ],
      }),
    );
    expect(html.match(/<img /g)).toHaveLength(1);
    expect(html).not.toContain('javascript:');
  });

  it('falls back to a default title', () => {
    expect(exportAlbum(album({ title: '   ' }))).toContain('<title>My Album</title>');
  });

  it('throws for empty albums and unknown templates', () => {
    expect(() => exportAlbum(album({ photos: [] }))).toThrow(/no photos/);
    expect(() => exportAlbum(album({ template: 'nope' }))).toThrow(/Unknown template/);
  });
});
