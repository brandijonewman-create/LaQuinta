'use client';

// The Collaborator seat for an article's topic (Brandi Jo, Dec 19, 2026).
// "That sliding sidebar thing is not very compelling for somebody to say,
// yeah, let me give you 199 bucks." The card sells the demand: this page
// answers a question La Quinta golf households search, and one business gets
// every lead it brings. Shown on the cover, in the Decision Brief, in the
// sliding panel and in the phone bar. Once a business holds the seat, its
// name shows instead. No price and no invented numbers on the card.

import { useEffect, useState } from 'react';

const JOIN = '/join'; // La Quinta's own join page (Brandi Jo, Dec 19: it went to Scottsdale)

export function useSeatHolder(seat) {
  const [holder, setHolder] = useState(null);
  useEffect(() => {
    if (!seat) return;
    fetch(`https://scottsdalegolflifestyle.com/api/join/seats?market=la-quinta`)
      .then((r) => r.json())
      .then((d) => {
        const found = (d.seats || []).find((x) => x.category === seat.key);
        if (found && found.business) setHolder({ name: found.business });
      })
      .catch(() => {});
  }, [seat]);
  return holder;
}

export function seatCopy(seat) {
  const noun = seat.noun.split(' ').map((w) => (w === w.toUpperCase() ? w : w.toLowerCase())).join(' ');
  return {
    heading: `Featured La Quinta ${seat.noun}`,
    noun,
    join: `${JOIN}?category=${encodeURIComponent(seat.key)}`,
    pitch: `La Quinta golf households search this question. This page answers it.`,
    promise: `One ${noun} holds this seat, named as the local ${seat.topic} expert on every page of this site and in the articles that fit its expertise.`,
    cta: `Claim the ${noun} seat`,
  };
}

// variant: "hero" (on the cover photo), "brief" (inside the Decision Brief),
// "panel" (sliding sidebar).
export default function OpenSeat({ seat, variant = 'panel', tabIndex }) {
  const holder = useSeatHolder(seat);
  if (!seat) return null;
  const c = seatCopy(seat);

  if (holder) {
    return (
      <div className={variant === 'hero' ? 'max-w-2xl p-4 sm:p-5 bg-ink/55 backdrop-blur-sm border border-white/15 text-white' : ''}>
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-terracotta">{c.heading}</p>
        <p className="mt-1 font-serif text-2xl leading-tight text-white">{holder.name}</p>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 max-w-2xl p-4 sm:p-5 bg-ink/55 backdrop-blur-sm border border-white/15 text-white">
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-terracotta">{c.heading}</p>
          <p className="mt-1 font-serif text-xl sm:text-2xl leading-tight">This seat is open.</p>
          <p className="mt-1 text-[13px] text-white/80 leading-snug">{c.promise}</p>
        </div>
        <a href={c.join} className="shrink-0 text-center bg-terracotta hover:bg-terracotta-dark text-palm font-bold text-[15px] px-5 py-3 rounded-md">{c.cta}</a>
      </div>
    );
  }

  if (variant === 'brief') {
    return (
      <div className="border-t border-white/15 pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-terracotta">{c.heading}</p>
        <p className="mt-1 font-serif text-xl leading-tight text-white">This seat is open.</p>
        <p className="mt-1 text-[14px] text-sand-50/80 leading-snug">{c.promise}</p>
        <a href={c.join} className="mt-4 block sm:inline-block text-center bg-terracotta hover:bg-terracotta-dark text-palm font-bold text-[15px] px-5 py-3 rounded-md">{c.cta}</a>
      </div>
    );
  }

  return (
    <>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.28em] text-terracotta">{c.heading}</p>
      <p className="font-serif text-2xl leading-tight text-white">Be the {c.noun} they find.</p>
      <p className="mt-3 text-[14px] leading-relaxed text-sand-50/85">{c.pitch}</p>
      <p className="mt-2 text-[14px] leading-relaxed text-sand-50/85">{c.promise}</p>
      <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/70">One seat. This one is open.</p>
      <a href={c.join} tabIndex={tabIndex} className="mt-5 block text-center bg-terracotta hover:bg-terracotta-dark text-palm font-bold text-[15px] px-4 py-3 rounded-md">{c.cta}</a>
    </>
  );
}
