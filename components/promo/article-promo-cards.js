'use client';

// Promo cards at the end of every article, above the FAQ (Brandi Jo, Dec 8, 2026).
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
    <aside className="mt-16 space-y-6" aria-label="Get featured">
      {realtorSeatOpen && (
        <div className="border-2 border-terracotta bg-sand-50 p-6 md:p-8">
          <div className="text-[11px] uppercase tracking-[0.22em] text-terracotta-dark">For real estate agents</div>
          <h2 className="font-serif text-2xl md:text-3xl text-palm mt-3 leading-tight">Get featured on {siteName}</h2>
          <p className="text-foreground/75 leading-relaxed mt-3">
            Every article here is written for people buying and selling homes in {region}&rsquo;s golf course communities. Put your name and brand on that reach.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/85">
            <Point accent>Every buying, selling and renting contact, sent to you</Point>
            <Point accent>&ldquo;See Homes for Sale&rdquo; opens your own IDX search</Point>
            <Point accent>One SEO and AEO article a week, built to rank on Google and show up in AI answers like ChatGPT and Claude</Point>
            <Point accent>One agent per site. The first yes holds the seat.</Point>
          </ul>
          <Link
            href="/collaborators/apply?plan=monthly&category=Real%20estate%20agent"
            onClick={() => trackEvent('promo_click', { placement: 'article', offer: 'realtor' })}
            className="mt-6 inline-flex items-center gap-2 bg-palm text-sand-50 px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-palm-700 transition-colors"
          >
            Get featured <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      <div className="border border-border bg-white p-6 md:p-8">
        <div className="text-[11px] uppercase tracking-[0.22em] text-terracotta">Founding Collaborator</div>
        <h2 className="font-serif text-2xl md:text-3xl text-palm mt-3 leading-tight">Own your category on {siteName}</h2>
        <p className="text-foreground/75 leading-relaxed mt-3">
          Our readers own golf homes in {region}. One business per category reaches them here.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-foreground/85">
          <Point>Every sign-up from your category&rsquo;s guide, sent to you instantly</Point>
          <Point>Our subscriber list, emailed weekly</Point>
          <Point>One SEO and AEO article a week, built to rank on Google and show up in AI answers like ChatGPT and Claude</Point>
          <Point>Featured as the local expert in our articles</Point>
        </ul>
        <p className="mt-4 text-sm">
          <span className="font-semibold text-palm">$39 a month</span>{' '}
          <span className="text-foreground/65">founding rate, locked for life while you stay</span>
        </p>
        <Link
          href="/collaborators/apply?plan=monthly"
          onClick={() => trackEvent('promo_click', { placement: 'article', offer: 'collaborator' })}
          className="mt-5 inline-flex items-center gap-2 border border-palm text-palm px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-palm hover:text-sand-50 transition-colors"
        >
          Claim your category <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
