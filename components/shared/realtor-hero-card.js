'use client';

// Real Estate Collaborator card, above the fold on every real estate page
// (Brandi Jo, Dec 14, 2026: "feature Kathy above the fold").
// Renders inside PageHero children. Shows nothing while the seat is open.
// Facts match the home page RealtorFeature (Kathy's agent page, checked
// Dec 8, 2026). tone="dark" sits on an image hero; tone="light" on a cream hero.

import { usePathname } from 'next/navigation';
import { partner } from '@/lib/exclusive-partner';
import { contactHref } from '@/components/global-contact-section';

function track(action, placement) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    try { window.gtag('event', 'realtor_click', { placement, action }); } catch (_) {}
  }
}

export default function RealtorHeroCard({ tone = 'dark', stacked = false, placement = 'hero' }) {
  const pathname = usePathname();
  const k = partner.signed;
  if (partner.status !== 'signed' || !k) return null;

  const dark = tone === 'dark';
  const first = k.name.split(' ')[0];

  return (
    <div
      data-collaborator="realtor-card"
      className={
        (stacked ? 'flex flex-col gap-4 p-5 ' : 'flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 max-w-2xl p-4 sm:p-5 ') +
        (dark ? 'bg-ink/55 backdrop-blur-sm border border-white/15' : 'bg-white border border-border')
      }
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        {k.photo ? (
          <img
            src={k.photo}
            alt={`${k.name}, ${k.brokerage}`}
            className="h-16 w-16 shrink-0 rounded-full object-cover object-top bg-palm"
          />
        ) : (
          <div className="h-16 w-16 shrink-0 rounded-full bg-palm flex items-center justify-center font-serif text-xl text-sand-50" aria-hidden="true">
            KS
          </div>
        )}
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.26em] text-gold">Your La Quinta realtor</div>
          <a href="/kathy-schowe" onClick={() => track('profile', placement)} className={`block font-serif text-xl leading-tight mt-1 hover:underline underline-offset-4 ${dark ? 'text-white' : 'text-palm'}`}>{k.name}</a>
          <p className={`text-sm leading-snug mt-1 ${dark ? 'text-sand-50/85' : 'text-foreground/75'}`}>
            La Quinta Country Club member since 2000. Selling La Quinta golf homes since 2007.
          </p>
          <p className={`text-[11px] mt-1 ${dark ? 'text-sand-50/60' : 'text-foreground/55'}`}>
            {k.brokerage} &middot; {k.license}
          </p>
        </div>
      </div>
      <div className={stacked ? 'flex flex-col gap-2' : 'flex sm:flex-col gap-2 shrink-0'}>
        <a
          href={k.idxUrl || k.website}
          target="_blank"
          rel="noopener"
          onClick={() => track('see_homes', placement)}
          className="whitespace-nowrap text-center rounded-none bg-gold text-palm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-sand-50 transition"
        >
          See homes for sale
        </a>
        <a
          href={contactHref(pathname)}
          onClick={() => track('ask', placement)}
          className={
            dark
              ? 'whitespace-nowrap text-center rounded-none border border-white/60 text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white hover:text-palm transition'
              : 'whitespace-nowrap text-center rounded-none border border-palm text-palm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50 transition'
          }
        >
          Ask {first}
        </a>
      </div>
    </div>
  );
}
