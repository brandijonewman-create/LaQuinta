'use client';

// The Real Estate Collaborator seat (Brandi Jo, Dec 19, 2026): free through
// December 31, 2027, then $199 a month from January 1, 2028. The first realtor
// to put a card on file holds the seat. We also ask for their IDX home search,
// so our "See Homes for Sale" buttons open their listings.

import { useEffect, useRef, useState } from 'react';
import { loadStripe } from './stripe-client';

const GIVE = [
  'Every buying, selling and renting contact from the site, sent straight to you',
  'Every "See Homes for Sale" button on the site opens your IDX search',
  'The top card on every community guide',
  'Your name and link on every page and in every article',
  'The only realtor on the site. One agent per site, and the first card on file holds the seat',
];

export default function RealtorJoinForm({ markets, initialMarket, siteName, apiBase, onOtherCategory }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', brokerage: '', idxUrl: '', market: initialMarket });
  const [step, setStep] = useState('form'); // form | card | confirming | done | taken
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const mountRef = useRef(null);
  const checkoutRef = useRef(null);

  // Back from card checkout: confirm the card is saved and the seat is ours.
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get('session_id');
    if (sessionId) {
      setStep('confirming');
      fetch(`${apiBase}/api/join/realtor?session_id=${encodeURIComponent(sessionId)}`)
        .then((r) => r.json())
        .then((d) => {
          if (d.ok && d.complete) {
            if (typeof window.gtag === 'function') {
              try { window.gtag('event', 'realtor_seat_claim', { market: d.market }); } catch (_) {}
            }
            setDone(d);
            setStep('done');
          } else if (d.taken) {
            setError(d.error);
            setStep('taken');
          } else {
            setError('We could not confirm your card. Please try again.');
            setStep('form');
          }
        })
        .catch(() => {
          setError('We could not confirm your card. Please refresh this page.');
          setStep('form');
        });
    }
    return () => {
      try { checkoutRef.current?.destroy(); } catch (_) {}
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const marketName = (markets.find(([k]) => k === form.market) || [])[1] || siteName;
  const input = 'mt-1 w-full rounded-md border border-ink/20 bg-white px-4 py-3 text-base text-ink focus:border-ink focus:outline-none';
  const label = 'block text-sm font-semibold text-ink';

  async function claim(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await fetch(`${apiBase}/api/join/realtor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, returnBase: window.location.origin }),
      });
      const d = await res.json();
      if (d.taken) {
        setError(d.error);
        setStep('taken');
        return;
      }
      if (!d.ok) {
        setError(d.error || 'Something went wrong. Please try again.');
        return;
      }
      setStep('card');
      const stripe = await loadStripe();
      const checkout = await stripe.initEmbeddedCheckout({ fetchClientSecret: async () => d.clientSecret });
      checkoutRef.current = checkout;
      checkout.mount(mountRef.current);
    } catch (_) {
      setError('Something went wrong. Please try again.');
      setStep('form');
    } finally {
      setBusy(false);
    }
  }

  if (step === 'done' && done) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-ink/60">Real Estate Collaborator</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">The seat is yours, {done.name?.split(' ')[0] || 'welcome'}.</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">
          You hold the realtor seat on {done.marketName} Golf Lifestyle. From now on, every buying, selling and renting contact from the site goes to {done.email}.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">
          Within one business day, every &ldquo;See Homes for Sale&rdquo; button on the site opens your IDX search. The seat is free through December 31, 2027; your card is charged $199 a month starting January 1, 2028. A welcome email is on its way.
        </p>
      </section>
    );
  }

  if (step === 'confirming') {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 md:py-24">
        <p className="text-lg text-ink/80">Confirming your seat&hellip;</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-14 md:py-20">
      <p className="text-xs uppercase tracking-[0.22em] text-amber-700">For realtors · Free through 2027</p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">Own the realtor seat on {marketName} Golf Lifestyle. Free through 2027.</h1>
      <p className="mt-5 text-lg leading-relaxed text-ink/80">
        Our readers are buying and selling homes in {marketName}&rsquo;s golf course communities. One realtor gets every one of them. We ask for one thing: your listings, through your IDX home search.
      </p>

      <ul className="mt-8 space-y-3 rounded-2xl border-2 border-amber-500 bg-white p-6 md:p-8">
        {GIVE.map((g) => (
          <li key={g} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />{g}
          </li>
        ))}
      </ul>

      {step === 'taken' && (
        <div className="mt-10 rounded-lg border border-ink/15 bg-white p-6">
          <p className="text-lg text-ink">{error}</p>
          <p className="mt-3 text-ink/75">Pick another market below, or reply to our email to join the waitlist for this seat.</p>
          <button type="button" onClick={() => { setStep('form'); setError(''); }} className="mt-5 rounded-full border border-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ink">
            Choose another market
          </button>
        </div>
      )}

      {step === 'form' && (
        <form onSubmit={claim} className="mt-10 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={label}>Your name<input required autoComplete="name" value={form.name} onChange={set('name')} className={input} /></label>
            <label className={label}>Brokerage<input required autoComplete="organization" value={form.brokerage} onChange={set('brokerage')} className={input} /></label>
            <label className={label}>Email<input required type="email" autoComplete="email" value={form.email} onChange={set('email')} className={input} /></label>
            <label className={label}>Phone<input required type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className={input} /></label>
            <label className={`${label} sm:col-span-2`}>Market
              <select required value={form.market} onChange={set('market')} className={input}>
                {markets.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
              </select>
            </label>
            <label className={`${label} sm:col-span-2`}>Your IDX home search link
              <input required type="url" inputMode="url" placeholder="https://" value={form.idxUrl} onChange={set('idxUrl')} className={input} />
              <span className="mt-1 block text-xs font-normal text-ink/60">The page on your website where buyers search the MLS. Our &ldquo;See Homes for Sale&rdquo; buttons will open it.</span>
            </label>
          </div>
          {error && <p className="text-sm font-semibold text-red-700" role="alert">{error}</p>}
          <button type="submit" disabled={busy} className="w-full rounded-full bg-ink px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:opacity-90 disabled:opacity-60">
            {busy ? 'Checking the seat…' : 'Hold the seat with your card'}
          </button>
          <p className="text-xs text-ink/60">Free through December 31, 2027. Your card is charged $199 a month starting January 1, 2028. The first realtor with a card on file holds the {marketName} seat.</p>
          {onOtherCategory && (
            <p className="text-sm text-ink/70">Not a realtor? <button type="button" onClick={onOtherCategory} className="font-semibold underline underline-offset-4">Claim another category</button></p>
          )}
        </form>
      )}

      <div className={step === 'card' ? 'mt-10' : 'hidden'}>
        <p className="mb-4 text-sm text-ink/70">
          {form.name}, realtor seat, {marketName}. $0 today. $199 a month starting January 1, 2028.
        </p>
        <div ref={mountRef} />
      </div>
    </section>
  );
}
