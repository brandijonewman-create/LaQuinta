// Site search (Brandi Jo, Dec 26, 2026: returning readers want to find their
// articles again). Pure functions, shared by the index route and the search
// page. Nothing here calls a server: the whole search runs in the browser.
//
// Index row: { t: type, n: title, h: path, s: summary, d: date, w: words }
//   w is every other word on the page, each listed once, so an article is
//   found by something the reader remembers from the middle of it.

export const TYPES = [
  { key: 'article', label: 'Articles' },
  { key: 'community', label: 'Communities' },
  { key: 'club', label: 'Golf clubs and courses' },
  { key: 'guide', label: 'Guides and architects' },
  { key: 'service', label: 'Local services' },
];

const SKIP = new Set('a an the and or for in near me my of to on at is it how do does what which with i you your are be can that this from by about where when was were'.split(' '));

export const norm = (s) => String(s || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/&/g, ' and ').replace(/['\u2018\u2019]/g, '')
  .replace(/[^a-z0-9]+/g, ' ').trim();

const stem = (w) => {
  if (w.length > 4 && w.endsWith('ies')) return `${w.slice(0, -3)}y`;
  if (w.length > 5 && /(ing|ers)$/.test(w)) return w.slice(0, -3);
  if (w.length > 4 && /(er|es|ed)$/.test(w)) return w.slice(0, -2);
  return w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w;
};

export function queryWords(q) {
  const all = norm(q).split(' ').filter(Boolean);
  const kept = all.filter((w) => !SKIP.has(w));
  return kept.length ? kept : all;
}

// Distinct words of a long text, minus the ones already in the title.
export function wordsOf(text, title = '') {
  const have = new Set(norm(title).split(' '));
  const out = new Set();
  for (const w of norm(text).split(' ')) if (w.length > 1 && !SKIP.has(w) && !have.has(w)) out.add(w);
  return [...out].join(' ');
}

// Same word, one letter wrong, missing, extra or swapped.
function oneOff(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1)
    || (x.length > 1 && x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

export function prepare(rows) {
  return rows.map((r) => {
    const title = norm(r.n);
    return { ...r, title, tw: title.split(' '), sw: norm(r.s).split(' '), bw: String(r.w || '').split(' ') };
  });
}

function hit(list, w, st, typo) {
  let best = 0;
  for (const t of list) {
    if (t === w) return 3;
    if (best < 2 && stem(t) === st) best = 2;
    else if (best < 1 && w.length > 1 && t.startsWith(w)) best = 1;
    else if (typo && !best && w.length > 4 && oneOff(t, w)) best = 1;
  }
  return best;
}

function run(items, words, q, { typo = false, need = words.length } = {}) {
  const out = [];
  for (const it of items) {
    let score = 0, found = 0;
    for (const w of words) {
      const st = stem(w);
      const a = hit(it.tw, w, st, typo), b = a === 3 ? 0 : hit(it.sw, w, st, typo), c = a || b ? 0 : hit(it.bw, w, st, typo);
      if (a || b || c) found++;
      score += Math.max(a * 10, b * 3, c);
    }
    if (found < need) continue;
    if (it.title === q) score += 40;
    else if (words.length > 1 && it.title.includes(q)) score += 20;
    out.push({ ...it, score });
  }
  return out.sort((a, b) => b.score - a.score || (b.d || '').localeCompare(a.d || '') || a.n.localeCompare(b.n));
}

// { results, close }. close is true when nothing matched every word and the
// list is the nearest thing to it.
export function search(items, text) {
  const words = queryWords(text);
  if (!words.length) return { results: [], close: false };
  const q = norm(text);
  let results = run(items, words, q);
  if (results.length) return { results, close: false };
  results = run(items, words, q, { typo: true });
  if (!results.length && words.length > 1) results = run(items, words, q, { typo: true, need: Math.ceil(words.length / 2) });
  return { results, close: results.length > 0 };
}

// What readers search for goes to Analytics as words only. Anything that looks
// like an email, a phone or a house number and street stays in the browser.
export function safeTerm(text) {
  const t = String(text || '').trim().slice(0, 80);
  if (t.length < 3 || t.includes('@') || (t.match(/\d/g) || []).length > 5) return null;
  return t.toLowerCase();
}

// Articles this reader opened, kept in their own browser only.
const READ = 'gl-read';
export function readList() {
  try {
    const v = JSON.parse(window.localStorage.getItem(READ) || '[]');
    return Array.isArray(v) ? v.filter((x) => x && typeof x.h === 'string' && x.h.startsWith('/blog/') && typeof x.n === 'string') : [];
  } catch { return []; }
}
export function addRead(h, n) {
  try { window.localStorage.setItem(READ, JSON.stringify([{ h, n }, ...readList().filter((x) => x.h !== h)].slice(0, 30))); } catch { /* private mode */ }
}

// The last search in this tab, so the back button returns to the same results.
const LAST = 'gl-search';
export function lastSearch() { try { return window.sessionStorage.getItem(LAST) || ''; } catch { return ''; } }
export function keepSearch(q) { try { window.sessionStorage.setItem(LAST, q); } catch { /* private mode */ } }
