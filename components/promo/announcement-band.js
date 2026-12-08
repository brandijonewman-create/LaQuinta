'use client';

// Announcement band above the header (Brandi Jo, Dec 8, 2026).
// One line on every page, fixed height (h-9) so nothing shifts after load.
// <main> carries a matching pt-9 in app/layout.js. No dismiss button: hiding
// it after load would move the page. Text only, no image, no extra script.

import Link from 'next/link';
import { site } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

export default function AnnouncementBand() {
  return (
    <div className="h-9 bg-[#7A5A3E] text-sand-50 text-[12px] md:text-[13px] leading-none flex items-center justify-center px-4">
      <Link
        href="/collaborators"
        onClick={() => trackEvent('promo_click', { placement: 'band', offer: 'collaborators' })}
        className="truncate hover:underline underline-offset-2"
      >
        <span className="md:hidden">Realtors and businesses: get featured &rarr;</span>
        <span className="hidden md:inline">
          Realtors and local businesses: get featured on {site.name}. <span className="underline underline-offset-2">See how</span> &rarr;
        </span>
      </Link>
    </div>
  );
}
