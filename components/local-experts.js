'use client';

import { useEffect, useState } from 'react';
import { partner } from '@/lib/exclusive-partner';

// Every Collaborator's name and link on every page and in every article
// (Brandi Jo, Dec 19, 2026: "Their name is on and in every fucking article and
// every fucking page"). Reads the paid seats for this market from the
// scottsdale API. Kathy Schowe first, then every paid Collaborator.
const API_HOST = 'https://scottsdalegolflifestyle.com';

// The Real Estate Collaborator (Kathy Schowe) is listed first on every page
// and in every article. Her seat is complimentary, so it never shows in Stripe.
const REALTOR = partner.status === 'signed' && partner.signed
  ? [{ business: partner.signed.name, category: 'Real Estate Collaborator', url: '/kathy-schowe', internal: true }]
  : [];

export default function LocalExperts({ market, siteName, variant = 'footer' }) {
  const [paid, setPaid] = useState([]);

  useEffect(() => {
    let live = true;
    const base = market === 'scottsdale' && typeof window !== 'undefined' && window.location.hostname.endsWith('scottsdalegolflifestyle.com') ? '' : API_HOST;
    fetch(`${base}/api/collaborators?market=${encodeURIComponent(market)}`)
      .then((r) => r.json())
      .then((d) => { if (live && d.ok) setPaid(d.collaborators || []); })
      .catch(() => {});
    return () => { live = false; };
  }, [market]);

  const list = [...REALTOR, ...paid];
  if (!list.length) return null;

  const items = list.map((c) => (
    <li key={`${c.category}-${c.business}`} className={variant === 'article' ? 'text-ink' : ''}>
      {c.url ? (
        <a href={c.url} {...(c.internal ? {} : { rel: 'sponsored noopener', target: '_blank' })} className="font-semibold underline underline-offset-4 hover:opacity-80">{c.business}</a>
      ) : (
        <span className="font-semibold">{c.business}</span>
      )}
      <span className="opacity-70">, {c.category}</span>
    </li>
  ));

  if (variant === 'article') {
    return (
      <aside className="my-10 rounded-xl border border-ink/15 bg-white p-6" aria-label="Local experts">
        <p className="text-xs uppercase tracking-[0.22em] text-ink/60">Local experts on {siteName}</p>
        <ul className="mt-3 space-y-1.5 text-base">{items}</ul>
        <p className="mt-3 text-xs text-ink/55">Collaborators who support this site.</p>
      </aside>
    );
  }

  return (
    <div className="border-b border-white/10">
      <div className="container py-8">
        <p className="text-xs uppercase tracking-[0.25em] opacity-60">Local experts on {siteName}</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm opacity-90">{items}</ul>
      </div>
    </div>
  );
}
