'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { TYPES, keepSearch, lastSearch, norm, prepare, readList, safeTerm, search } from '@/lib/site-search';
import { SERVICES } from '@/lib/featured-service';
import { trackEvent } from '@/lib/analytics';

const FIRST = 6;
const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// The Collaborator whose category the reader is asking about, by name or by
// service; otherwise the site's realtor.
function expertFor(experts, q) {
  const n = norm(q);
  if (!n) return null;
  const seats = SERVICES.filter((s) => s.match.test(n)).map((s) => s.key);
  return experts.find((e) => norm(e.name).includes(n) || norm(e.category).includes(n))
    || experts.find((e) => seats.includes(e.seat))
    || experts.find((e) => e.type === 'realtor') || null;
}

function Titles({ heading, items }) {
  if (!items.length) return null;
  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl text-palm">{heading}</h2>
      <ul className="mt-3 divide-y divide-palm/10 border-y border-palm/10">
        {items.map((a) => (
          <li key={a.h}><Link href={a.h} className="flex items-center justify-between gap-4 py-4 text-palm hover:text-terracotta-dark transition">{a.n}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link></li>
        ))}
      </ul>
    </section>
  );
}

export default function SearchPage({ latest, experts, place }) {
  const [q, setQ] = useState('');
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);
  const [read, setRead] = useState([]);
  const [more, setMore] = useState({});
  const box = useRef(null);

  function load() {
    setFailed(false);
    fetch('/search-index.json')
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((d) => setRows(prepare(d)))
      .catch(() => setFailed(true));
  }
  useEffect(() => {
    setQ(new URLSearchParams(window.location.search).get('q') || lastSearch());
    setRead(readList());
    load();
    box.current?.focus();
  }, []);

  const { results, close } = useMemo(() => (rows ? search(rows, q) : { results: [], close: false }), [rows, q]);
  const asked = norm(q).length > 1;
  const expert = asked ? expertFor(experts, q) : null;
  const seen = useMemo(() => new Set(read.map((x) => x.h)), [read]);

  // One count per finished search, words only.
  useEffect(() => {
    if (!rows || !asked) return undefined;
    const t = setTimeout(() => {
      const term = safeTerm(q);
      if (term) trackEvent('search', { search_term: term, results_count: close ? 0 : results.length });
    }, 1500);
    return () => clearTimeout(t);
  }, [q, rows, asked, close, results.length]);

  function type(v) { setQ(v); setMore({}); keepSearch(v); }

  return (
    <div className="mx-auto max-w-3xl px-6 pb-16 pt-24 lg:pt-32">
      <h1 className="font-serif text-4xl text-palm md:text-5xl">Search La Quinta Golf Lifestyle</h1>
      <form role="search" onSubmit={(e) => { e.preventDefault(); box.current?.blur(); }} className="relative mt-7">
        <label htmlFor="site-search" className="sr-only">Search articles, communities, clubs and local services</label>
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-palm/60" aria-hidden="true" />
        <input id="site-search" ref={box} type="search" value={q} onChange={(e) => type(e.target.value)} autoComplete="off" enterKeyHint="search"
          placeholder="An article, community or club"
          className="w-full rounded-full border border-palm/25 bg-white py-4 pl-14 pr-5 text-[16px] text-palm placeholder:text-palm/60 focus:border-palm focus:outline-none focus:ring-2 focus:ring-gold" />
      </form>

      <p aria-live="polite" className={asked ? 'mt-5 text-sm text-palm/75' : 'sr-only'}>
        {asked && (failed ? 'Search did not load.' : !rows ? 'Searching' : close ? 'No exact match. These come closest.' : results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : `Nothing matches "${q.trim()}" yet. Try a club name or a single word.`)}
      </p>
      {asked && failed && <button type="button" onClick={load} className="mt-3 rounded-full bg-palm px-6 py-3 text-sm font-semibold text-sand-50">Try again</button>}

      {expert && (
        <Link href={expert.href} data-collaborator="search" onClick={() => trackEvent('collaborator_click', { placement: 'search', collaborator: expert.name })} className="mt-6 flex items-center gap-4 rounded-xl bg-palm p-5 text-sand-50 transition hover:bg-palm-700">
          {expert.photo && <img src={expert.photo} alt="" className="h-16 w-16 rounded-full object-cover" />}
          <span className="min-w-0 flex-1">
            <span className="block text-sm text-gold">Your {place} {expert.type === 'realtor' ? 'realtor' : `${expert.category.toLowerCase()} expert`}</span>
            <span className="block font-serif text-2xl">{expert.name}</span>
            {expert.headline && <span className="block text-sm text-sand-50/80">{expert.headline}</span>}
          </span>
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </Link>
      )}

      {asked && TYPES.map(({ key, label }) => {
        const all = results.filter((r) => r.t === key);
        if (!all.length) return null;
        const list = more[key] ? all : all.slice(0, FIRST);
        return (
          <section key={key} className="mt-10" aria-labelledby={`found-${key}`}>
            <h2 id={`found-${key}`} className="font-serif text-2xl text-palm">{label}</h2>
            <ul className="mt-3 divide-y divide-palm/10 border-y border-palm/10">
              {list.map((r) => (
                <li key={r.h}>
                  <Link href={r.h} className="group block py-4">
                    <span className="block font-serif text-xl leading-snug text-palm transition group-hover:text-terracotta-dark">{r.n}</span>
                    {r.s && <span className="mt-1 block text-[15px] text-palm/75 line-clamp-2">{r.s}</span>}
                    {(r.d || seen.has(r.h)) && <span className="mt-1.5 block text-sm text-palm/70">{[r.d && day(r.d), seen.has(r.h) && 'You read this'].filter(Boolean).join(', ')}</span>}
                  </Link>
                </li>
              ))}
            </ul>
            {all.length > list.length && <button type="button" onClick={() => setMore((m) => ({ ...m, [key]: true }))} className="mt-4 text-sm font-semibold text-terracotta-dark underline underline-offset-4">Show all {all.length}</button>}
          </section>
        );
      })}

      {!asked && <Titles heading="Articles you read" items={read.slice(0, 10)} />}
      {(!asked || (rows && !results.length)) && <Titles heading="Newest articles" items={latest} />}
      <p className="mt-10 text-sm text-palm/75">Looking for a business by name? <Link href="/directory" className="text-terracotta-dark underline underline-offset-4">Search the directory</Link></p>
    </div>
  );
}
