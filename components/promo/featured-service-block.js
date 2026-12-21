'use client';

// Featured service spot on every article (Brandi Jo, Dec 13, 2026). Renders
// after the TLDR (placement "top") and after the article body ("bottom").
// Open seat: says the spot is open and links to /join for that category.
// Taken seat: shows the business holding it, from site.config
// featuredCollaborators[key] (name, blurb, url) or, failing that, the paid
// seat list on the scottsdale project. No price here; price is at checkout.

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

function track(placement, key, state) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    try { window.gtag('event', 'featured_spot_click', { placement, category: key, state }); } catch (_) {}
  }
}

// market: seat-list key; joinBase: the join page (the La Quinta and Palm
// Beaches repos pass the scottsdale /join URL, which takes ?market=).
export default function FeaturedServiceBlock({ service, placement = 'top', place, directoryHref, collaborator: configured, market = 'la-quinta', joinBase = 'https://scottsdalegolflifestyle.com/join' }) {
  const [paid, setPaid] = useState(null);

  useEffect(() => {
    if (configured) return;
    fetch(`https://scottsdalegolflifestyle.com/api/join/seats?market=${encodeURIComponent(market)}`)
      .then((r) => r.json())
      .then((d) => {
        const seat = (d.seats || []).find((s) => s.category === service.key);
        if (seat && seat.business) setPaid({ name: seat.business });
      })
      .catch(() => {});
  }, [configured, service.key, market]);

  const holder = configured || paid;
  const heading = `Featured ${place} ${service.noun}`;
  // Lowercase for mid-sentence use, keeping acronyms (CPA, AC).
  const noun = service.realtor ? 'realtor' : service.noun.split(' ').map((w) => (w === w.toUpperCase() ? w : w.toLowerCase())).join(' ');
  const topic = service.topic;

  if (holder) {
    const href = holder.url || directoryHref;
    return (
      <aside data-collaborator="featured" className="not-prose my-10 border-2 border-terracotta bg-sand-50 p-6 md:p-7 text-base" aria-label={heading}>
        <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta-dark">{heading}</p>
        <p className="mt-2 font-serif text-2xl leading-tight text-palm">{holder.name}</p>
        <p className="mt-2 leading-relaxed text-foreground/75">
          {holder.blurb || `Our local ${topic} expert, named in every ${topic} article we publish.`}
        </p>
        {href && (
          holder.url ? (
            <a href={href} target="_blank" rel="sponsored noopener" onClick={() => track(placement, service.key, 'taken')} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-palm hover:text-palm-700">
              Visit {holder.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link href={href} onClick={() => track(placement, service.key, 'taken')} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-palm hover:text-palm-700">
              See their listing <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )
        )}
      </aside>
    );
  }

  const top = placement === 'top';
  const reach = service.realtor
    ? 'Every reader who asks about buying, selling or renting goes straight to them'
    : `Every reader who asks for ${topic} help goes straight to them`;

  return (
    <aside data-collaborator="featured" className="not-prose my-10 border-2 border-dashed border-terracotta bg-sand-50 p-6 md:p-7 text-base" aria-label={heading}>
      <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta-dark">{heading}</p>
      <p className="mt-2 font-serif text-2xl leading-tight text-palm">Reserved for one {place} {noun}.</p>
      <p className="mt-2 leading-relaxed text-foreground/75">
        {top
          ? `The business chosen here is our local expert, named in every ${topic} article we publish.`
          : `${reach}, and the business chosen here is named in every ${topic} article we publish.`}
      </p>
      <Link
        href={`${joinBase}?market=${encodeURIComponent(market)}&category=${encodeURIComponent(service.key)}`}
        onClick={() => track(placement, service.key, 'open')}
        className="mt-5 inline-flex items-center gap-2 bg-palm text-sand-50 px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-palm-700 transition-colors"
      >
        Claim the featured {noun} spot <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      {!top && directoryHref && (
        <p className="mt-4 text-sm text-foreground/70">
          Looking for a {noun} today? <Link href={directoryHref} className="underline underline-offset-2 hover:text-palm">Browse our {topic} directory</Link>.
        </p>
      )}
    </aside>
  );
}
