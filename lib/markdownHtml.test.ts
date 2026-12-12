import { describe, expect, it } from 'vitest';
import { markdownToHtml } from './markdownHtml';

describe('markdownToHtml images', () => {
  it('turns a lone image with a title into a figure with a caption', () => {
    const html = markdownToHtml('![A chart of users](/blog/x/users.webp "Internet users in Nepal, 2025 to 2026")');
    expect(html).toBe(
      '<figure><img src="/blog/x/users.webp" alt="A chart of users" loading="lazy"><figcaption>Internet users in Nepal, 2025 to 2026</figcaption></figure>',
    );
  });

  it('keeps an image without a caption and drops unsafe sources', () => {
    expect(markdownToHtml('![x](/a.webp)')).toBe('<figure><img src="/a.webp" alt="x" loading="lazy"></figure>');
    expect(markdownToHtml('![x](javascript:alert(1))')).not.toContain('javascript');
  });

  it('does not turn an inline image into a stray link', () => {
    const html = markdownToHtml('See ![logo](/l.png) here and [a link](/contact).');
    expect(html).toContain('<img src="/l.png" alt="logo" loading="lazy">');
    expect(html).toContain('<a href="/contact">a link</a>');
    expect(html).not.toContain('!<a');
  });
});
