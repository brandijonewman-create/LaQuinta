// The search index, built once with the site and loaded only by /search.
import { communities, architects } from '@/lib/site-config';
import { getAllPosts, getAllGuides } from '@/lib/blog';
import { getLifestyleSlugs, getLifestylePage } from '@/lib/content/lifestyle-content';
import { categoriesWithListings } from '@/lib/directory';
import { WORDS } from '@/lib/search-words';
import { wordsOf } from '@/lib/site-search';

export const dynamic = 'force-static';

const short = (s) => {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  return t.length <= 180 ? t : `${t.slice(0, 180).replace(/[\s,;:.]*\s\S*$/, '')}\u2026`;
};
// Every string inside a value, however deep.
const text = (v) => (typeof v === 'string' ? (/^(https?:|\/)/.test(v) ? '' : v) : v && typeof v === 'object' ? Object.values(v).map(text).join(' ') : '');
// Article text without links, tags and imports.
const plain = (md) => String(md || '').replace(/^(import|export) .*$/gm, ' ').replace(/\]\([^)]*\)/g, ' ').replace(/https?:\S+/g, ' ').replace(/<\/?[A-Za-z][A-Za-z0-9]*/g, ' ');
const iso = (d) => { const t = new Date(d); return Number.isNaN(t.getTime()) ? undefined : t.toISOString().slice(0, 10); };

export async function GET() {
  const rows = [];
  const add = (t, n, h, s, more, d) => { if (n) rows.push({ t, n, h, s: short(s), w: wordsOf(more, `${n} ${short(s)}`), ...(d ? { d } : {}) }); };
  for (const p of getAllPosts()) add('article', p.frontmatter.title, `/blog/${p.slug}`, p.frontmatter.excerpt, `${text([p.frontmatter.keyword, p.frontmatter.category, p.frontmatter.tldr, p.frontmatter.faq])} ${plain(p.content)}`, iso(p.frontmatter.date));
  for (const c of communities) add('community', c.name, `/communities/${c.slug}`, [c.city, c.architect && `designed by ${c.architect}`].filter(Boolean).join(', '), text(c));
  for (const p of getAllGuides()) add('guide', p.frontmatter.title, `/guides/${p.slug}`, p.frontmatter.excerpt, `${text([p.frontmatter.tldr, p.frontmatter.faq])} ${plain(p.content)}`);
  for (const a of architects) add('guide', a.name, `/architects/${a.slug}`, (a.signatureCourses || []).join(', '), text(a));
  for (const slug of getLifestyleSlugs()) { const p = getLifestylePage(slug); add('guide', p?.title || p?.h1, `/lifestyle/${slug}`, p?.description || p?.excerpt || p?.subtitle || '', text(p)); }
  for (const [n, h, s] of [
    ['La Quinta Golf Clubs', '/golf-clubs', 'Private, resort and public clubs.'],
    ['Homes for Sale', '/homes-for-sale', 'Golf homes in La Quinta.'],
    ['Home Valuation', '/home-valuation', 'What your golf home is worth.'],
    ['Community Quiz', '/community-quiz', 'Find the golf community that fits how you live.'],
    ['Compare Communities', '/compare', 'Golf communities side by side.'],
    ['Calendar', '/calendar', 'A new subject every day.'],
  ]) add('guide', n, h, s, '');
  for (const c of categoriesWithListings()) add('service', c.title || c.name, `/directory/${c.slug}`, 'La Quinta directory', text([c.name, c.includes, WORDS[c.slug]]));
  const seen = new Set();
  return Response.json(rows.filter((r) => !seen.has(r.h) && seen.add(r.h)), { headers: { 'X-Robots-Tag': 'noindex' } });
}
