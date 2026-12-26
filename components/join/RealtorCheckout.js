'use client';

// The realtor checkout (Brandi Jo, Dec 19, 2026: "we need a special checkout
// for realtors"). Its own page, /join/realtor: the realtor form alone, $79 a
// month from day one. Every realtor button on the site points here.

import RealtorJoinForm from './RealtorJoinForm';
import { MARKETS, API_HOST } from './JoinForm';

export default function RealtorCheckout({ market, siteName, hero }) {
  const apiBase = market === 'scottsdale' ? '' : API_HOST;
  const initial = (() => {
    if (typeof window === 'undefined') return market;
    const q = new URLSearchParams(window.location.search).get('market');
    return MARKETS.some(([k]) => k === q) ? q : market;
  })();
  return (
    <RealtorJoinForm
      markets={MARKETS}
      initialMarket={initial}
      siteName={siteName}
      apiBase={apiBase}
      onOtherCategory={() => { window.location.href = '/join'; }}
      hero={hero}
    />
  );
}
