'use client';

// The category's Collaborator seat on the first screen of each directory page
// (Brandi Jo, Dec 21, 2026: "meet the market where they are"). Open seat: the
// claim card, straight to /join with the category chosen. Held seat: the
// business that holds it. Seats come from the scottsdale API, like the footer.

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { seatSlug } from '@/lib/directory-seats';

const API_HOST = 'https://scottsdalegolflifestyle.com';

function track(action, category) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    try { window.gtag('event', 'directory_seat_click', { action, category }); } catch (_) {}
  }
}

const box = 'mt-8 max-w-4xl flex flex-col gap-5 border-l-4 border-gold bg-palm p-6 text-sand-50 md:flex-row md:items-center md:justify-between md:gap-8 md:p-8';
const button = 'inline-flex shrink-0 self-start whitespace-nowrap bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-palm transition hover:bg-sand-50 md:self-auto';

export default function CategorySeat({ seat }) {
  const [holder, setHolder] = useState(null);

  useEffect(() => {
    if (!seat) return undefined;
    let live = true;
    fetch(`${API_HOST}/api/collaborators?market=la-quinta`)
      .then((r) => r.json())
      .then((d) => {
        if (!live || !d.ok) return;
        const hit = (d.collaborators || []).find((c) => seatSlug(c.category) === seat.slug);
        if (hit) setHolder(hit);
        else if ((d.taken || []).includes(seat.slug)) setHolder({ business: '', url: '' });
      })
      .catch(() => {});
    return () => { live = false; };
  }, [seat]);

  if (holder) {
    return (
      <div data-collaborator="directory-seat" className={box}>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-gold">{seat.label} Collaborator</p>
          <p className="mt-2 font-serif text-2xl leading-snug">{holder.business || 'This seat is taken.'}</p>
        </div>
        {holder.url ? (
          <a href={holder.url} target="_blank" rel="sponsored noopener" onClick={() => track('visit', seat.slug)} className={button}>Visit website</a>
        ) : null}
      </div>
    );
  }

  return (
    <div data-collaborator="directory-seat" className={box}>
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-gold">Open seat</p>
        <h2 className="mt-2 font-serif text-2xl leading-snug">
          {seat ? `${seat.label}: this seat is open.` : 'Be the business La Quinta golf homeowners find.'}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-sand-50/85">
          One business per category becomes the named local expert on La Quinta Golf Lifestyle, with its name and link on every page and article in its category. $79 a month, locked for life while you stay.
        </p>
      </div>
      <Link
        href={seat ? `/join?category=${encodeURIComponent(seat.label)}` : '/join'}
        onClick={() => track('claim', seat ? seat.slug : 'general')}
        className={button}
      >
        {seat ? 'Claim the seat' : 'See open seats'}
      </Link>
    </div>
  );
}
