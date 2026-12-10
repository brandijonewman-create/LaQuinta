'use client';

// Announcement band above the header (Brandi Jo, Dec 8, 2026; design A, Dec 9).
// While the Real Estate Collaborator seat is open (lib/exclusive-partner.js
// status not 'signed'): "One La Quinta realtor seat is open." + "Claim the seat".
// After: "La Quinta golf homeowners read this site." + "Get featured".
// Fixed height (h-11); <main> carries pt-11 in app/layout.js. No dismiss, no image.

import Link from 'next/link';
import { partner } from '@/lib/exclusive-partner';

export default function AnnouncementBand() {
  const seatOpen = partner.status !== 'signed';
  const place = 'La Quinta';
  const offer = seatOpen ? 'realtor_seat' : 'collaborators';
  const href = seatOpen ? '/collaborators#realtor' : '/collaborators#plans';

  return (
    <div className="flex h-11 items-center justify-center gap-3 bg-sand-100 px-4 text-[13px] leading-none text-palm md:gap-4 md:text-sm">
      {seatOpen && <span className="h-2 w-2 shrink-0 rounded-full bg-terracotta-dark" aria-hidden="true" />}
      <span className="truncate">
        {seatOpen ? (
          <>
            <span className="font-semibold md:hidden">One realtor seat is open.</span>
            <span className="hidden font-semibold md:inline">One {place} realtor seat is open.</span>
            <span className="hidden opacity-85 md:inline"> The first yes holds it.</span>
          </>
        ) : (
          <>
            <span className="font-semibold md:hidden">Golf homeowners read this site.</span>
            <span className="hidden font-semibold md:inline">{place} golf homeowners read this site.</span>
            <span className="hidden opacity-85 md:inline"> Put your business in front of them.</span>
          </>
        )}
      </span>
      <Link
        href={href}
        onClick={() => {
          if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
            try { window.gtag('event', 'promo_click', { placement: 'band', offer }); } catch (_) {}
          }
        }}
        className={
          seatOpen
            ? 'shrink-0 whitespace-nowrap rounded-full bg-palm px-3.5 py-1.5 text-xs font-semibold text-sand-50 transition hover:bg-palm-700'
            : 'shrink-0 whitespace-nowrap rounded-full border border-palm px-3.5 py-1.5 text-xs font-semibold text-palm transition hover:bg-palm hover:text-sand-50'
        }
      >
        {seatOpen ? 'Claim the seat' : 'Get featured'}
      </Link>
    </div>
  );
}
