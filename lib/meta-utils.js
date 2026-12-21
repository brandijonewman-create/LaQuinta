import { site } from '@/lib/site-config';

// Shared SEO helpers (Ahrefs Site Audit fixes, Dec 21, 2026).

/**
 * Keep a meta description inside Google's snippet length (160 characters).
 * Cuts at the last full sentence when one ends past 110 characters, else at
 * the last whole word, so no description ends mid-word.
 */
export function clampDescription(text, max = 160) {
  if (!text) return text;
  const t = String(text).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  if (sentence >= 110) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '.';
}

/**
 * Complete Open Graph set for a page. A page-level openGraph replaces the
 * layout's, so url, site name, type and image are always set here.
 */
export function ogFor(path, { title, description, image, type = 'website', ...rest } = {}) {
  return {
    type,
    siteName: site.name,
    url: `${site.url}${path}`,
    title,
    description: clampDescription(description),
    images: [image ? (image.startsWith('/') ? `${site.url}${image}` : image) : { url: `${site.url}/og-image`, width: 1200, height: 630, alt: site.name }],
    ...rest,
  };
}

// Title that fits Google's 60-character display once the site name template
// is added; falls back to an absolute title without the suffix.
export function fitTitle(title) {
  return `${title} · ${site.name}`.length <= 60 ? title : { absolute: title };
}
