'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { keepSearch, readList } from '@/lib/site-search';

// The search box on the home page and the Journal. A returning reader also
// sees the last articles they opened.
export default function SearchBox() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [read, setRead] = useState([]);
  useEffect(() => { setRead(readList().slice(0, 3)); }, []);
  return (
    <section className="border-b border-palm/10 bg-sand-50">
      <div className="mx-auto max-w-3xl px-6 py-8">
        <form role="search" action="/search" onSubmit={(e) => { e.preventDefault(); keepSearch(q.trim()); router.push('/search'); }} className="flex gap-2">
          <label htmlFor="search-box" className="sr-only">Search articles, communities and clubs</label>
          <input id="search-box" name="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" enterKeyHint="search" placeholder="Find an article"
            className="min-w-0 flex-1 rounded-full border border-palm/25 bg-white px-6 py-3.5 text-[16px] text-palm placeholder:text-palm/60 focus:border-palm focus:outline-none focus:ring-2 focus:ring-gold" />
          <button type="submit" aria-label="Search" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-palm px-5 text-sm font-semibold text-sand-50 transition hover:bg-palm-700"><Search className="h-5 w-5" aria-hidden="true" /><span className="hidden sm:inline">Search</span></button>
        </form>
        {read.length > 0 && (
          <div className="mt-5 text-[15px]">
            <h2 className="font-semibold text-palm">Articles you read</h2>
            <ul className="mt-1">{read.map((a) => <li key={a.h}><Link href={a.h} className="block py-1.5 text-palm/80 underline decoration-palm/25 underline-offset-4 hover:text-terracotta-dark">{a.n}</Link></li>)}</ul>
          </div>
        )}
      </div>
    </section>
  );
}
