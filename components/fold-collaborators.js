'use client';

// A Collaborator in every fold of the main content (Brandi Jo, Dec 21, 2026:
// "We want every full scroll to have a collaborator ... in that space. So
// every fold of the page." Header and sidebar alone do not count).
//
// Mounted once in the root layout, so every page and every future page is
// covered. After the page loads it measures <main> against the reader's own
// screen height, finds each stretch of a full screen with no Collaborator in
// it, and places one between two blocks of content in that stretch: an inline
// line, a small card or, for a Collaborator we have quoted, their quote with
// a photo. It never stacks two Collaborator spots back to back, never splits a
// heading from its text, takes a light or dark style to match its section,
// skips photo backgrounds, the sidebar and sticky layers, and never shifts
// what the reader is looking at.
//
// What counts as a Collaborator already on the page: anything marked
// data-collaborator, a link to a Collaborator's profile page, a call or text
// link, or a link to /join. A page names its category with
// <span hidden data-fold-category="pest-control" />; otherwise the Real
// Estate Collaborator.
//
// Pages left alone: /join, /privacy, /terms, admin pages, /collaborators and
// each Collaborator's own profile page (the whole page is the Collaborator).

import { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { usePathname } from 'next/navigation';

const BASE_SKIP = [/^\/join(\/|$)/, /^\/privacy/, /^\/terms/, /^\/admin/, /^\/collaborators(\/|$)/, /^\/api\//, /^\/preview\//];

const NO_PARENT = new Set(['UL', 'OL', 'TABLE', 'TBODY', 'THEAD', 'TFOOT', 'TR', 'DL', 'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'A', 'BUTTON', 'FORM', 'LABEL', 'DETAILS', 'SUMMARY', 'FIELDSET', 'SELECT', 'NAV', 'HEADER', 'FOOTER', 'FIGURE', 'PICTURE', 'BLOCKQUOTE', 'SVG', 'IFRAME', 'VIDEO', 'TEXTAREA', 'DIALOG']);
const NO_SELF = new Set(['A', 'BUTTON', 'LI', 'TR', 'TD', 'TH', 'THEAD', 'TBODY', 'DT', 'DD', 'SUMMARY', 'OPTION', 'LABEL', 'SPAN', 'SVG', 'IMG', 'PICTURE', 'SOURCE', 'BR', 'SCRIPT', 'STYLE', 'TEMPLATE', 'NOSCRIPT', 'INPUT', 'SELECT', 'TEXTAREA', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'IFRAME']);

function track(variant, action, category) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    try { window.gtag('event', 'fold_collaborator_click', { variant, action, category }); } catch (_) {}
  }
}

export function phoneHref(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (!d) return null;
  return d.length === 10 ? `+1${d}` : `+${d}`;
}

function lum(rgb) {
  const m = rgb.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(',').map((x) => parseFloat(x));
  if (a < 0.5) return null;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

// 'photo' on a photo background, true on a dark one, false on a light one.
function photoLayer(n) {
  const r = n.getBoundingClientRect();
  return [...n.children].some((c) => {
    const cs = getComputedStyle(c);
    if (cs.position !== 'absolute' && cs.position !== 'fixed') return false;
    if (!(c.tagName === 'IMG' || c.tagName === 'VIDEO' || c.tagName === 'PICTURE' || c.querySelector('img,video'))) return false;
    const cr = c.getBoundingClientRect();
    return cr.width >= r.width * 0.8 && cr.height >= r.height * 0.6;
  });
}

function onDark(el, main) {
  let n = el;
  while (n && n !== document.documentElement) {
    const cs = getComputedStyle(n);
    if (photoLayer(n)) return 'photo';
    if (cs.backgroundImage && cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) return 'photo';
    const l = lum(cs.backgroundColor);
    if (l !== null) return l < 0.45;
    if (n === main) n = main.parentElement; else n = n.parentElement;
  }
  return false;
}

function isMarkerLink(a, profileSlugs) {
  const h = a.getAttribute('href') || '';
  if (/^(tel:|sms:)/.test(h)) return true;
  if (/^\/join(\/|\?|$)/.test(h) || /golflifestyle\.com\/join/.test(h)) return true;
  const path = h.split(/[?#]/)[0];
  return profileSlugs.some((s) => path === `/${s}`);
}

// Layers that do not count as main content: sidebar, sticky and fixed.
// An <aside> that sits off to one side of the page is the sidebar. One in
// the content column, or stacked under the content on a phone, is content.
function sideAside(n, main) {
  if (n.tagName !== 'ASIDE') return false;
  const r = n.getBoundingClientRect();
  const m = main.getBoundingClientRect();
  return r.left - m.left > m.width * 0.5 || m.right - r.right > m.width * 0.5;
}

function excluded(el, main) {
  let n = el;
  while (n && n !== main) {
    if (sideAside(n, main) || n.hasAttribute('data-fold-skip')) return true;
    const cs = getComputedStyle(n);
    if (cs.position === 'fixed' || cs.position === 'sticky' || cs.display === 'none' || cs.visibility === 'hidden') return true;
    n = n.parentElement;
  }
  return false;
}

// The card a Collaborator link sits in: its largest block up to 420px tall.
function cardOf(a, main) {
  let best = a;
  let n = a.parentElement;
  while (n && n !== main) {
    const h = n.getBoundingClientRect().height;
    if (h > 420) break;
    best = n;
    n = n.parentElement;
  }
  return best;
}

function collectMarks(main, profileSlugs) {
  const sy = window.scrollY;
  const set = new Set();
  main.querySelectorAll('[data-collaborator]').forEach((e) => set.add(e));
  main.querySelectorAll('a[href]').forEach((a) => { if (isMarkerLink(a, profileSlugs)) set.add(a.closest('[data-collaborator]') || cardOf(a, main)); });
  const marks = [];
  for (const e of set) {
    if (excluded(e, main)) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    marks.push({ top: r.top + sy, bottom: r.bottom + sy, el: e });
  }
  return marks.sort((a, b) => a.top - b.top);
}

function containsMarker(el, profileSlugs) {
  if (!el || el.nodeType !== 1) return false;
  if (el.hasAttribute('data-collaborator') || el.closest('[data-collaborator]')) return true;
  if (el.querySelector('[data-collaborator]')) return true;
  if (el.tagName === 'A' && isMarkerLink(el, profileSlugs)) return true;
  return [...el.querySelectorAll('a[href]')].some((a) => isMarkerLink(a, profileSlugs));
}

// Places between two blocks of content where a Collaborator spot fits.
function collectSpots(main, profileSlugs) {
  const sy = window.scrollY;
  const mw = main.getBoundingClientRect().width;
  const spots = [];
  const walk = (parent, depth) => {
    if (depth > 14) return;
    const pcs = getComputedStyle(parent);
    if (pcs.display === 'none' || pcs.position === 'fixed' || pcs.position === 'sticky') return;
    if (parent !== main && (sideAside(parent, main) || parent.hasAttribute('data-fold-skip') || parent.hasAttribute('data-collaborator'))) return;
    if (/(auto|scroll|hidden)/.test(pcs.overflowX) && parent.scrollWidth > parent.clientWidth + 4) return;
    const kids = [...parent.children];
    const pr = parent.getBoundingClientRect();
    const grid = pcs.display.includes('grid');
    const cols = grid ? pcs.gridTemplateColumns.split(' ').filter(Boolean).length : 1;
    const flow = (/^(block|flow-root|list-item)$/.test(pcs.display)) ||
      (pcs.display.includes('flex') && pcs.flexDirection.startsWith('column')) || grid;
    // A list of cards (grid, flex or unbulleted) takes a spot between items;
    // a bulleted list in running text never does.
    const cardList = /^(UL|OL)$/.test(parent.tagName) && (grid || pcs.display.includes('flex') || pcs.listStyleType === 'none');
    const okParent = (flow || cardList) && (!NO_PARENT.has(parent.tagName) || parent.tagName === 'DL' || cardList) && pr.width >= Math.min(mw * 0.5, 560) && !parent.isContentEditable;
    kids.forEach((e, i) => {
      if (e.hasAttribute('data-fold-host')) return;
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.display === 'contents' || cs.position === 'absolute' || cs.position === 'fixed') return;
      // A list item only when it is a card (tall), never inside a list of short facts.
      const tagOk = !NO_SELF.has(e.tagName) || (e.tagName === 'A' && parent.tagName !== 'P' && (grid || parent.tagName === 'DIV')) || (e.tagName === 'LI' && cardList && e.getBoundingClientRect().height > 90);
      // In a list of terms, only between full answers (a FAQ), never inside a facts table.
      const dlOk = parent.tagName !== 'DL' || (e.tagName === 'DIV' && e.getBoundingClientRect().height > 90);
      if (okParent && tagOk && dlOk && !/^inline/.test(cs.display)) {
        const r = e.getBoundingClientRect();
        let rowEnd = true;
        if (grid && cols > 1) {
          const next = kids.slice(i + 1).find((k) => getComputedStyle(k).display !== 'none');
          rowEnd = !next || next.getBoundingClientRect().top >= r.bottom - 1;
        }
        if (r.height > 0 && rowEnd) {
          spots.push({ y: r.bottom + sy, after: e, parent, grid: grid && cols > 1, tag: e.tagName === 'LI' ? 'li' : 'div' });
        }
      }
      if (cs.position !== 'sticky') walk(e, depth + 1);
    });
  };
  walk(main, 0);
  return spots.sort((a, b) => a.y - b.y);
}

function spotOk(s, main, profileSlugs) {
  if (!s.after.isConnected) return false;
  if (excluded(s.after, main)) return false;
  if (containsMarker(s.after, profileSlugs)) return false;
  const n = s.after.nextElementSibling;
  if (n && (n.hasAttribute('data-fold-host') || containsMarker(n, profileSlugs))) return false;
  // Never split a heading from what follows it, or a label from its block.
  if (/^H[1-6]$/.test(s.after.tagName)) return false;
  // Never wedged right under the page's hero.
  if (s.after.matches('h1') || s.after.querySelector('h1')) return false;
  // Never right after a short label (an eyebrow like "FAQ" or "Map" over its heading).
  const ar = s.after.getBoundingClientRect();
  if (ar.height < 48 && (s.after.innerText || '').trim().length < 60) return false;
  // Never between the questions of an accordion.
  const acc = (el) => el && (el.matches('details,summary,[aria-expanded]') || el.querySelector('details,summary,[aria-expanded]'));
  if (acc(s.after) && acc(s.after.nextElementSibling)) return false;
  // Never between a section's intro and its form.
  const box = s.after.closest('section') || s.parent;
  if ([...box.querySelectorAll('form,input,textarea,select')].some((f) => f.getBoundingClientRect().top >= ar.bottom - 1)) return false;
  const lastText = s.after.lastElementChild;
  if (lastText && /^H[1-6]$/.test(lastText.tagName) && !s.after.querySelector('p')) return false;
  const dark = onDark(s.parent, main);
  if (dark === 'photo') return false;
  s.dark = dark === true;
  const pcs = getComputedStyle(s.parent);
  if (pcs.textTransform === 'uppercase' || parseFloat(pcs.fontSize) < 13 || pcs.textAlign === 'center' && s.parent.getBoundingClientRect().width < 500) return false;
  return true;
}

export default function FoldCollaborators({ config }) {
  const pathname = usePathname();
  const roots = useRef([]);
  const busy = useRef(false);
  const count = useRef(0);

  useEffect(() => {
    const skip = [...BASE_SKIP, ...(config.profileSlugs || []).map((s) => new RegExp(`^/${s}/?$`))];
    if (skip.some((re) => re.test(pathname || '/'))) return undefined;

    const clear = () => {
      roots.current.forEach(({ root, host }) => { try { root.unmount(); } catch (_) {} host.remove(); });
      roots.current = [];
      count.current = 0;
    };

    const insert = (spot, main, category) => {
      const host = document.createElement(spot.tag || 'div');
      if (spot.tag === 'li') host.style.listStyle = 'none';
      host.setAttribute('data-fold-host', '');
      host.setAttribute('data-collaborator', 'fold');
      host.className = config.hostClass || '';
      if (spot.grid) host.style.gridColumn = '1 / -1';
      // A full-width section gets the spot in the page's content column, not on the edge.
      if (spot.parent.getBoundingClientRect().width >= window.innerWidth * 0.95) {
        host.style.maxWidth = '72rem';
        host.style.marginLeft = 'auto';
        host.style.marginRight = 'auto';
        host.style.paddingLeft = '1.5rem';
        host.style.paddingRight = '1.5rem';
      }
      host.style.textTransform = 'none';
      host.style.letterSpacing = 'normal';
      host.style.textAlign = 'left';
      spot.after.insertAdjacentElement('afterend', host);
      const root = createRoot(host);
      const i = count.current++;
      flushSync(() => root.render(<FoldSpot config={config} category={category} index={i} dark={Boolean(spot.dark)} />));
      roots.current.push({ root, host });
      return host;
    };

    const run = () => {
      if (busy.current) return;
      const main = document.querySelector('main');
      if (!main) return;
      busy.current = true;
      try {
        const H = window.innerHeight;
        const sy = window.scrollY;
        const vTop = sy;
        const vBot = sy + H;
        const marker = main.querySelector('[data-fold-category]');
        const category = marker ? marker.getAttribute('data-fold-category') : null;
        const slugs = config.profileSlugs || [];
        let inViewportUsed = false;
        for (let pass = 0; pass < 3; pass++) {
          const marks = collectMarks(main, slugs);
          const spots = collectSpots(main, slugs);
          const mainBottom = main.getBoundingClientRect().bottom + sy;
          const stops = [...marks.map((m) => ({ top: m.top, bottom: m.bottom })), { top: mainBottom, bottom: mainBottom, end: true }];
          let cursor = 0;
          let added = 0;
          const near = stops.filter((x) => !x.end);
          for (let si = 0; si < stops.length; si++) {
            const m = stops[si];
            let guard = 0;
            while (m.top - cursor >= H * 0.92 && guard++ < 40) {
              const lo = cursor + H * 0.2;
              const hi = Math.min(cursor + H * 0.8, m.top - 40);
              const usable = (s) => {
                if (s.y <= lo || s.y > m.top - 40) return false;
                // Never back to back with another Collaborator spot.
                if (near.some((n) => s.y > n.top - 160 && s.y < n.bottom + 160)) return false;
                const visible = s.y > vTop && s.y < vBot;
                if (visible && (inViewportUsed || s.y < vTop + H * 0.6)) return false;
                return spotOk(s, main, slugs);
              };
              let pick = null;
              for (let k = spots.length - 1; k >= 0; k--) {
                if (spots[k].y <= hi && usable(spots[k])) { pick = spots[k]; break; }
              }
              if (!pick) pick = spots.find((s) => s.y > hi && usable(s)) || null;
              // A block taller than the screen: take the spot just above it.
              if (!pick) {
                const lo2 = cursor + 160;
                for (let k = spots.length - 1; k >= 0; k--) {
                  const y = spots[k].y;
                  if (y > lo2 && y <= lo && y <= m.top - 40 && !near.some((n) => y > n.top - 160 && y < n.bottom + 160) && !(y > vTop && y < vBot) && spotOk(spots[k], main, slugs)) { pick = spots[k]; break; }
                }
              }
              if (!pick) break;
              if (pick.y > vTop && pick.y < vBot) inViewportUsed = true;
              const host = insert(pick, main, category);
              const hcs = getComputedStyle(host);
              const h = host.getBoundingClientRect().height + parseFloat(hcs.marginTop || 0) + parseFloat(hcs.marginBottom || 0);
              const at = pick.y;
              spots.splice(spots.indexOf(pick), 1);
              // Content below the new spot moves down by its height.
              for (const s of spots) if (s.y > at) s.y += h;
              for (let k = si; k < stops.length; k++) { stops[k].top += h; stops[k].bottom += h; }
              near.push({ top: at, bottom: at + h });
              cursor = at + h;
              added++;
            }
            if (!m.end) cursor = Math.max(cursor, m.bottom);
          }
          if (!added) break;
        }
      } finally {
        busy.current = false;
      }
    };

    let t = setTimeout(run, 900);
    let lastW = window.innerWidth;
    let lastH = 0;
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastW) < 40) return;
      lastW = window.innerWidth;
      clearTimeout(t);
      t = setTimeout(() => { clear(); run(); }, 400);
    };
    window.addEventListener('resize', onResize);
    // Content that opens or loads later (accordions, more results).
    const main = document.querySelector('main');
    const ro = main && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
      const h = main.getBoundingClientRect().height;
      if (busy.current || Math.abs(h - lastH) < 300) return;
      lastH = h;
      clearTimeout(t);
      t = setTimeout(run, 700);
    }) : null;
    if (ro) { lastH = main.getBoundingClientRect().height; ro.observe(main); }
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
      clear();
    };
  }, [pathname, config]);

  return null;
}

// One Collaborator spot. The variant turns over as the page goes down:
// line, card, line, quote (quote only for a Collaborator we have quoted).
// Also used on its own (server-placed) where the first screen needs one.
export function FoldSpot({ config, category, index = 0, variant: fixed, dark = false }) {
  const who = resolve(config, category);
  const order = who.quotes && who.quotes.length ? ['line', 'card', 'line', 'quote'] : ['line', 'card'];
  const variant = fixed || order[index % order.length];
  // On a dark section the theme's ...Dark classes stand in.
  const T = dark ? withDark(config.theme) : config.theme;
  if (who.open) return <OpenSpot who={who} variant={variant} T={T} config={config} index={index} />;
  return <HeldSpot who={who} variant={variant} T={T} index={index} />;
}

function withDark(T) {
  const out = { ...T };
  Object.keys(T).forEach((k) => { if (k.endsWith('Dark')) out[k.slice(0, -4)] = T[k]; });
  return out;
}

function resolve(config, category) {
  const services = config.services || [];
  const key = (category || '').toLowerCase();
  const realtorKeys = ['', 'real-estate-agent', 'realtor', 'realtors', 'real-estate'];
  if (realtorKeys.includes(key)) {
    if (config.realtor) return { ...config.realtor, realtor: true };
    return { open: true, realtor: true, noun: 'realtor', label: 'Real Estate Collaborator', join: config.realtorJoin || '/join/realtor' };
  }
  const svc = services.find((s) => s.key === key || s.dir === key) || { key, noun: titleCase(key), topic: titleCase(key).toLowerCase() };
  const held = (config.holders || []).find((h) => h.key === svc.key || h.key === svc.dir);
  if (held) return { ...held, service: svc };
  const noun = svc.noun.split(' ').map((w) => (w === w.toUpperCase() ? w : w.toLowerCase())).join(' ');
  return { open: true, noun, topic: svc.topic, label: `${svc.noun} Collaborator`, join: config.joinFor(svc.key) };
}

function titleCase(slug) {
  return String(slug || '').split('-').map((w) => (w === 'and' ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}

function Name({ who, T, variant, big }) {
  const cls = big ? T.cardName : T.name;
  if (who.slug) return <a href={`/${who.slug}`} onClick={() => track(variant, 'profile', who.category)} className={cls}>{who.name}</a>;
  if (who.url) return <a href={who.url} target="_blank" rel="sponsored noopener" onClick={() => track(variant, 'site', who.category)} className={cls}>{who.name}</a>;
  return <span className={T.nameText}>{who.name}</span>;
}

function Contact({ who, T, variant, compact }) {
  const tel = phoneHref(who.phone);
  if (!tel) return null;
  return (
    <span className={compact ? T.contactInline : T.contactRow}>
      <a href={`tel:${tel}`} onClick={() => track(variant, 'call', who.category)} className={compact ? T.inlineLink : T.btnSolid}>Call {who.firstName || ''}</a>
      {compact ? <span aria-hidden="true" className={T.dot}> &middot; </span> : null}
      <a href={`sms:${tel}`} onClick={() => track(variant, 'text', who.category)} className={compact ? T.inlineLink : T.btnLine}>Text {who.firstName || ''}</a>
    </span>
  );
}

function Photo({ who, T, size = 'h-14 w-14' }) {
  if (who.photo) return <img src={who.photo} alt={`${who.name}${who.business ? `, ${who.business}` : ''}`} loading="lazy" className={`${size} ${T.photo}`} />;
  const initials = String(who.name || '').split(' ').map((w) => w[0]).slice(0, 2).join('');
  return <div className={`${size} ${T.photoBlank}`} aria-hidden="true">{initials}</div>;
}

function HeldSpot({ who, variant, T, index }) {
  const lines = who.lines && who.lines.length ? who.lines : [['', `, our ${who.label || 'Collaborator'}.`]];
  if (variant === 'line') {
    const [before, after] = lines[Math.floor(index / 2) % lines.length];
    return (
      <p className={T.line}>
        {before}<Name who={who} T={T} variant="line" />{after}{' '}
        <Contact who={who} T={T} variant="line" compact />
      </p>
    );
  }
  if (variant === 'quote') {
    const q = who.quotes[Math.floor(index / 4) % who.quotes.length];
    return (
      <figure className={T.quoteBox}>
        <Photo who={who} T={T} size="h-16 w-16" />
        <div className="min-w-0">
          <p className={T.quoteText}>&ldquo;{q}&rdquo;</p>
          <figcaption className={T.quoteBy}>
            <Name who={who} T={T} variant="quote" />, {who.label}
          </figcaption>
        </div>
      </figure>
    );
  }
  return (
    <div className={T.card}>
      <div className="flex items-center gap-4 min-w-0 flex-1">
        <Photo who={who} T={T} />
        <div className="min-w-0">
          <div className={T.eyebrow}>{who.eyebrow || who.label}</div>
          <Name who={who} T={T} variant="card" big />
          {who.fact && <p className={T.fact}>{who.fact}</p>}
        </div>
      </div>
      <div className={T.cardActions}>
        <Contact who={who} T={T} variant="card" />
        {who.homeSearch && (
          <a href={who.homeSearch} target="_blank" rel="noopener" onClick={() => track('card', 'see_homes', who.category)} className={T.btnLine}>See homes with {who.firstName}</a>
        )}
      </div>
    </div>
  );
}

function OpenSpot({ who, variant, T, config, index }) {
  const place = config.place;
  const lineSet = who.realtor
    ? [
        [`Realtors: one ${place} realtor is the name our golf home buyers meet on every page.`, 'See the Real Estate Collaborator seat'],
        [`The ${place} Real Estate Collaborator seat is open.`, 'See the seat'],
      ]
    : [
        [`Run a ${place} ${who.noun} business? One ${who.noun} is the named ${who.topic} expert on this site.`, `Claim the ${who.noun} seat`],
        [`The ${place} ${who.noun} seat is open.`, 'See the seat'],
      ];
  if (variant === 'line') {
    const [text, cta] = lineSet[Math.floor(index / 2) % lineSet.length];
    return (
      <p className={T.line}>
        {text}{' '}
        <a href={who.join} onClick={() => track('line', 'join', who.realtor ? 'realtor' : who.noun)} className={T.inlineLink}>{cta}</a>
      </p>
    );
  }
  return (
    <div className={T.card}>
      <div className="min-w-0 flex-1">
        <div className={T.eyebrow}>Open seat &middot; {place} {who.label}</div>
        <p className={T.openHead}>{who.realtor ? `Be the realtor ${place} golf buyers meet here.` : `Be the ${who.noun} ${place} golf households meet here.`}</p>
        <p className={T.fact}>{who.realtor ? 'One realtor per site, named on every page and article.' : `One business per category, named on every ${who.topic} page and article.`}</p>
      </div>
      <div className={T.cardActions}>
        <a href={who.join} onClick={() => track('card', 'join', who.realtor ? 'realtor' : who.noun)} className={T.btnSolid}>Claim the seat</a>
      </div>
    </div>
  );
}
