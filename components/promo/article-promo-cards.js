'use client';

// Promo cards at the end of every article, below the FAQ (Brandi Jo, Dec 8, 2026; moved below the FAQ Dec 19).
// 1. "Get featured" for realtors, shown only while the Real Estate
//    Collaborator seat is open (lib/exclusive-partner.js status 'open').
// 2. "Own your category" for every other business, always shown.
// Rendered in the page HTML (no pop-up, no image), kept out of Article and
// FAQ schema. Clicks log GA4 event promo_click.

import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

function Point({ children, accent }) {
  return (
    <li className="flex gap-2.5">
      <Check className={`w-4 h-4 mt-1 shrink-0 ${accent ? 'text-terracotta-dark' : 'text-palm'}`} aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

export default function ArticlePromoCards({ siteName, region, realtorSeatOpen }) {
  return (
    <aside data-collaborator="get-featured" className="mt-16 space-y-6" aria-label="Get featured">
      {realtorSeatOpen && (
        <div className="border-2 border-terracotta bg-sand-50 p-6 md:p-8">
          <div className="text-[11px] uppercase tracking-[0.22em] text-terracotta-dark">For realtors</div>
          <h2 className="font-serif text-2xl md:text-3xl text-palm mt-3 leading-tight">Represent the {region.replace(/^the /, '')} golf lifestyle.</h2>
          <p className="text-foreground/75 leading-relaxed mt-3">
            Every article here is written for golfers living the golf lifestyle in {region}&rsquo;s private golf communities. One realtor is their trusted name for every home question.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/85">
            <Point accent>Named as the local real estate expert on every page and in our real estate articles</Point>
            <Point accent>&ldquo;See Homes for Sale&rdquo; opens your own IDX search</Point>
            <Point accent>Bonus: buying, selling and renting contacts go straight to you</Point>
            <Point accent>$79 a month, locked for life while you stay. One realtor per site.</Point>
          </ul>
          <Link
            href="/join/realtor"
            onClick={() => trackEvent('promo_click', { placement: 'article', offer: 'realtor' })}
            className="mt-6 inline-flex items-center gap-2 bg-palm text-sand-50 px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-palm-700 transition-colors"
          >
            Request the invitation <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      <div className="border border-border bg-white p-6 md:p-8">
        <div className="text-[11px] uppercase tracking-[0.22em] text-terracotta">Founding Collaborator</div>
        <h2 className="font-serif text-2xl md:text-3xl text-palm mt-3 leading-tight">Own your category on {siteName}</h2>
        <p className="text-foreground/75 leading-relaxed mt-3">
          Our readers are buying, selling and living the golf lifestyle in {region}. One business per category reaches them here.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-foreground/85">
          <Point>Named as the local expert in your category&rsquo;s articles</Point>
          <Point>Your name and link on every page and in the articles that fit your expertise</Point>
        </ul>
        <p className="mt-4 text-sm">
          <span className="font-semibold text-palm">$79 a month</span>{' '}
          <span className="text-foreground/65">founding rate, locked for life while you stay</span>
        </p>
        <Link
          href="/join"
          onClick={() => trackEvent('promo_click', { placement: 'article', offer: 'collaborator' })}
          className="mt-5 inline-flex items-center gap-2 border border-palm text-palm px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-palm hover:text-sand-50 transition-colors"
        >
          Claim your category <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
