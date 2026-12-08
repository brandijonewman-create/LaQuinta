'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

// Directory search (Dec 8, 2026). Matches business names and category names.
// Also sends old /directory#category links to the new category pages.
export default function DirectorySearch({ index, categories }) {
  const [q, setQ] = useState('');
  const router = useRouter();

  useEffect(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '';
    if (hash && categories.some((c) => c.slug === hash)) router.replace(`/directory/${hash}`);
  }, [categories, router]);

  const term = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (term.length < 2) return { cats: [], biz: [] };
    const cats = categories.filter((c) => c.name.toLowerCase().includes(term)).slice(0, 6);
    const biz = index
      .filter((l) => l.n.toLowerCase().includes(term) || l.cn.toLowerCase().includes(term))
      .slice(0, 12);
    return { cats, biz };
  }, [term, index, categories]);

  return (
    <div className="relative">
      <label htmlFor="directory-search" className="sr-only">Search the directory</label>
      <div className="flex items-center gap-3 border border-palm/30 bg-white px-5 py-4 shadow-sm focus-within:border-palm">
        <Search size={20} className="text-palm/60 shrink-0" aria-hidden="true" />
        <input
          id="directory-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a business or a service, like pool, roofer or golf lessons"
          className="w-full bg-transparent text-base text-foreground placeholder:text-foreground/45 outline-none"
          autoComplete="off"
        />
      </div>

      {term.length >= 2 ? (
        <div className="mt-3 border border-border bg-white p-5">
          {results.cats.length === 0 && results.biz.length === 0 ? (
            <p className="text-sm text-foreground/70">No matches yet. Try a shorter word, or browse the categories below.</p>
          ) : null}
          {results.cats.length > 0 ? (
            <div className="mb-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-foreground/55 mb-2">Categories</p>
              <ul className="flex flex-wrap gap-2">
                {results.cats.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/directory/${c.slug}`} className="inline-block border border-palm/25 px-3 py-1.5 text-sm text-palm hover:bg-palm hover:text-sand-50">
                      {c.name} ({c.count})
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {results.biz.length > 0 ? (
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-foreground/55 mb-2">Businesses</p>
              <ul className="divide-y divide-border">
                {results.biz.map((l) => (
                  <li key={`${l.n}-${l.c}`}>
                    <Link href={`/directory/${l.c}`} className="flex items-baseline justify-between gap-4 py-2 hover:text-palm">
                      <span className="font-serif text-lg text-palm">{l.n}</span>
                      <span className="text-xs text-foreground/60 text-right">{l.cn}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
