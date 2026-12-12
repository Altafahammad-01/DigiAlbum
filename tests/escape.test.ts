import { describe, expect, it } from 'vitest';
import { escapeHtml, isSafeImageDataUrl } from '../src/core/escape';

describe('escapeHtml', () => {
  it('escapes markup characters', () => {
    expect(escapeHtml(`<img src=x onerror="a('b')">&`)).toBe(
      '&lt;img src=x onerror=&quot;a(&#39;b&#39;)&quot;&gt;&amp;',
    );
  });
  it('leaves plain text alone', () => {
    expect(escapeHtml('Day one at the beach')).toBe('Day one at the beach');
  });
});

describe('isSafeImageDataUrl', () => {
  it('accepts base64 raster images', () => {
    expect(isSafeImageDataUrl('data:image/webp;base64,AAAA')).toBe(true);
    expect(isSafeImageDataUrl('data:image/jpeg;base64,/9j/4AAQ==')).toBe(true);
  });
  it('rejects svg, other schemes and attribute breakouts', () => {
    expect(isSafeImageDataUrl('data:image/svg+xml;base64,AAAA')).toBe(false);
    expect(isSafeImageDataUrl('https://example.com/a.png')).toBe(false);
    expect(isSafeImageDataUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeImageDataUrl('data:image/png;base64,AAAA" onerror="x')).toBe(false);
  });
});
