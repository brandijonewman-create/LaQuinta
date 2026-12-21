'use client';

// New golf homes alert (Brandi Jo, Dec 20, 2026): one email box on every
// page of the site, so every golf home buyer who visits can join the La Quinta
// buyers list. On a community page the alert names that community; on every
// other page it covers golf homes across La Quinta. Posts to
// /api/listings-alert, which saves the buyer to the leads collection and sends
// the request to the Real Estate Collaborator and OWNER_EMAIL at once.

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { partner } from '@/lib/exclusive-partner';
import { communities } from '@/lib/site-config';

// The community quiz carries its own form (Brandi Jo, Dec 21, 2026: take this box off).
const EXCLUDED_PATHS = ['/privacy', '/terms', '/admin', '/community-quiz'];
const EXCLUDED_PREFIXES = [
  '/api/',
  '/admin/',
  '/join',
  '/collaborators',
  '/opengraph-image',
  '/og-image',
  '/robots',
  '/sitemap',
];

function communityFor(pathname) {
  const m = pathname.match(/^\/communities\/([^/]+)/);
  if (!m) return null;
  return communities.find((c) => c.slug === m[1]) || null;
}

export default function ListingsAlert() {
  const pathname = usePathname() || '/';
  const [email, setEmail] = useState('');
  // Three questions, no phone (Brandi Jo, Dec 21, 2026).
  const [name, setName] = useState('');
  const [movingFrom, setMovingFrom] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const [error, setError] = useState('');

  if (EXCLUDED_PATHS.includes(pathname)) return null;
  if (EXCLUDED_PREFIXES.some((p) => pathname.startsWith(p))) return null;

  const community = communityFor(pathname);
  const place = community ? community.name : 'La Quinta';
  const k = partner.status === 'signed' ? partner.signed : null;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/listings-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          movingFrom,
          community: community ? community.name : '',
          page: pathname,
          website: '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        try { window.gtag('event', 'generate_lead', { lead_type: 'listings_alert', community: place }); } catch (_) {}
      }
      setStatus('ok');
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="new-golf-homes" aria-label={`New golf homes at ${place}`} className="bg-palm text-sand-50 border-t-2 border-gold">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 sm:py-12 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <div className="text-[10px] uppercase tracking-[0.28em] text-gold">New golf homes</div>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight mt-2">
            {k ? `Get ${k.name.split(' ')[0]}'s new ${place} golf listings first.` : `Be first to see new golf homes at ${place}.`}
          </h2>
          <p className="text-sm text-sand-50/80 mt-3 max-w-xl">
            {k
              ? `Leave your email for new golf home listings at ${place}. Your request goes straight to ${k.name}, ${k.brokerage}.`
              : `Leave your email for new golf home listings at ${place}.`}
          </p>
        </div>

        {status === 'ok' ? (
          <div className="border border-gold/60 p-5">
            <p className="font-serif text-xl">You are on the list for {place}.</p>
            <p className="text-sm text-sand-50/80 mt-2">
              {k ? `${k.name.split(' ')[0]} has your request now.` : 'Your request is in.'}
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="grid gap-3">
              <label className="block">
                <span className="sr-only">Name</span>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name"
                  className="w-full bg-sand-50 text-palm px-4 py-3 text-sm placeholder:text-palm/50 focus:outline-none focus:ring-2 focus:ring-gold" />
              </label>
              <label className="block">
                <span className="sr-only">Email</span>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="Your email"
                  className="w-full bg-sand-50 text-palm px-4 py-3 text-sm placeholder:text-palm/50 focus:outline-none focus:ring-2 focus:ring-gold" />
              </label>
              <label className="block">
                <span className="sr-only">Where are you moving from?</span>
                <input type="text" value={movingFrom} onChange={(e) => setMovingFrom(e.target.value)} placeholder="Where are you moving from?"
                  className="w-full bg-sand-50 text-palm px-4 py-3 text-sm placeholder:text-palm/50 focus:outline-none focus:ring-2 focus:ring-gold" />
              </label>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="bg-gold text-palm font-semibold px-6 py-3 text-xs uppercase tracking-[0.22em] hover:bg-sand-50 transition-colors disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : (k ? `Send me ${k.name.split(' ')[0]}'s new listings` : 'Send me new homes')}
              </button>
            </div>
            {status === 'error' && <p className="text-sm text-gold mt-3">{error}</p>}
            <p className="text-[11px] text-sand-50/60 mt-3">
              Your email goes to the realtor featured on this site, as our{' '}
              <a href="/privacy" className="underline hover:text-gold">Privacy Policy</a> explains.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
