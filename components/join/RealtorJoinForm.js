'use client';

// The Real Estate Collaborator seat (Brandi Jo, Dec 19, 2026): free through
// December 31, 2027, then $79 a month from January 1, 2028. The first realtor
// to put a card on file holds the seat. We also ask for their IDX home search,
// so our "See Homes for Sale" buttons open their listings.

import { useEffect, useRef, useState } from 'react';
import { loadStripe } from './stripe-client';

const GIVE = [
  'Every "See Homes for Sale" button on the site opens your own IDX search',
  'Your name and link on every page and in every article',
  'The top card on every community guide',
  'Featured as the local expert in at least one of our articles every month',
  'The only realtor on the site, closed to every other agent while you stay',
  'Bonus: every buying, selling and renting contact from the site comes straight to you',
];

export default function RealtorJoinForm({ markets, initialMarket, siteName, apiBase, onOtherCategory, hero }) {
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
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">Welcome, {done.name?.split(' ')[0] || 'and thank you'}.</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">
          You now represent {done.marketName} Golf Lifestyle as its Real Estate Collaborator. Every buying, selling and renting contact from the site comes to {done.email}.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">
          Within one business day, every &ldquo;See Homes for Sale&rdquo; button on the site opens your IDX search. Your seat is complimentary through December 31, 2027. Membership is $79 a month starting January 1, 2028. Your welcome email is on its way.
        </p>
      </section>
    );
  }

  if (step === 'confirming') {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 md:py-24">
        <p className="text-lg text-ink/80">Confirming your reservation&hellip;</p>
      </section>
    );
  }

  const site = `${marketName} Golf Lifestyle`;
  const showPitch = step === 'form' || step === 'taken';
  const cta = 'inline-flex items-center justify-center rounded-full bg-ink px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:opacity-90';

  return (
    <div className="text-ink">
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        {hero?.image && (
          <>
            <img src={hero.image} alt={hero.alt || ''} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/30" aria-hidden="true" />
          </>
        )}
        <div className="relative mx-auto max-w-5xl px-4 py-16 md:py-28">
          <p className="text-xs uppercase tracking-[0.22em] text-amber-300">By invitation · One realtor for {site}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">Be the realtor every golf buyer in {marketName} finds.</h1>
          <p className="mt-5 max-w-2xl font-serif text-xl leading-snug text-white/90 md:text-2xl">
            One realtor per site, named as the local real estate expert on every page and in every article.
          </p>
          <dl className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
            {[
              ['One seat', `The only realtor on ${site}`],
              ['Complimentary', 'Through December 31, 2027'],
              ['$79 a month', 'Starting January 1, 2028'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <dt className="font-serif text-2xl">{k}</dt>
                <dd className="mt-1 text-sm text-white/80">{v}</dd>
              </div>
            ))}
          </dl>
          {showPitch && (
            <a href="#hold-seat" className="mt-10 inline-flex items-center justify-center rounded-full bg-amber-400 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-ink hover:bg-amber-300">Reserve your seat</a>
          )}
        </div>
        {hero?.note && <p className="absolute bottom-2 right-3 text-[10px] text-white/60">{hero.note}</p>}
      </section>

      <section className="mx-auto grid max-w-5xl gap-12 px-4 py-14 md:grid-cols-[1fr_1.05fr] md:py-20">
        {/* LEFT: the offer */}
        <div>
          <p className="text-lg leading-relaxed text-ink/80">
            Golf Lifestyle Network is a technology company built by a golfer, entrepreneur and real estate investor. We answer the questions people ask Google and ChatGPT about living the golf lifestyle in {marketName}: which community fits, what the HOA costs, how club membership works. Every reader who asks about a home goes to one realtor. That realtor can be you.
          </p>

          {/* Intent buyers (Brandi Jo, Dec 23, 2026: "We place our collaborators in front of intent buyers ... We provide authority.") */}
          <h2 className="mt-12 font-serif text-2xl md:text-3xl">In front of buyers who are ready to decide</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">
            Other services sell lists of people who once searched. We place you in front of the buyers themselves: qualified golf buyers and homeowners in {marketName}, researching which community, which home and which realtor, and ready to make a decision. We provide the authority. You become the name they call.
          </p>

          <h2 className="mt-12 font-serif text-2xl md:text-3xl">What you get</h2>
          <ul className="mt-5 space-y-3">
            {GIVE.map((g) => (
              <li key={g} className="flex gap-3 text-[16px] leading-relaxed text-ink/85">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />{g}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-serif text-2xl md:text-3xl">How it works</h2>
          <ol className="mt-5 space-y-5">
            {[
              ['Reserve your seat', `Share your details and a card to reserve the ${marketName} seat in your name. Your first charge is January 1, 2028.`],
              ['Go live', 'Within one business day, every "See Homes for Sale" button on the site opens your IDX search.'],
              ['Become the name', 'Your name and link go live on every page and article of the site. Buying, selling and renting contacts come straight to your email as a bonus.'],
              ['January 1, 2028', 'Membership continues at $79 a month.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-white">{i + 1}</span>
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-ink/75">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* RIGHT: the form */}
        <div id="hold-seat" className="scroll-mt-24">
          <div className="rounded-2xl border-2 border-amber-500 bg-white p-6 shadow-sm md:sticky md:top-24 md:p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-amber-700">Reserve the {marketName} seat</p>
            <p className="mt-2 font-serif text-2xl leading-snug">Complimentary through 2027. $79 a month from January 1, 2028.</p>

            {step === 'taken' && (
              <div className="mt-6 rounded-lg border border-ink/15 bg-sand-50 p-5">
                <p className="text-lg">{error}</p>
                <p className="mt-3 text-ink/75">Choose another market, or reply to our email to be first in line for this one.</p>
                <button type="button" onClick={() => { setStep('form'); setError(''); }} className="mt-5 rounded-full border border-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider">
                  Choose another market
                </button>
              </div>
            )}

            {step === 'form' && (
              <form onSubmit={claim} className="mt-6 space-y-5">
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
                  {busy ? 'Checking availability…' : 'Reserve my seat'}
                </button>
                <p className="text-xs text-ink/60">Complimentary through December 31, 2027, then $79 a month starting January 1, 2028. One realtor represents {marketName}, reserved in the order realtors join.</p>
                {onOtherCategory && (
                  <p className="text-sm text-ink/70">Not a realtor? <button type="button" onClick={onOtherCategory} className="font-semibold underline underline-offset-4">Explore other categories</button></p>
                )}
              </form>
            )}

            <div className={step === 'card' ? 'mt-6' : 'hidden'}>
              <p className="mb-4 text-sm text-ink/70">
                {form.name}, Real Estate Collaborator, {marketName}. Complimentary through 2027. $79 a month from January 1, 2028.
              </p>
              <div ref={mountRef} />
            </div>
          </div>
        </div>
      </section>

      {showPitch && (
        <>
          <section className="bg-ink text-white">
            <div className="mx-auto max-w-3xl px-4 py-14 md:py-20">
              <h2 className="font-serif text-3xl md:text-4xl">Your next buyer is asking AI right now</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                Golf buyers no longer scroll through ten blue links. They ask ChatGPT, Google&rsquo;s AI answers and Perplexity which community fits them, and they get one answer back. AI names the sources that teach and share value without a price tag.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                We publish those answers for {marketName}, built to rank on Google and get cited by AI. Your name sits inside every one of them, and every reader who raises a hand about a home comes to you.
              </p>
            </div>
          </section>

          <section className="mx-auto max-w-3xl px-4 py-14 md:py-20">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <img src="/images/brandi-jo-newman.webp" alt="Brandi Jo Newman, Publisher" width="160" height="160" className="h-36 w-36 shrink-0 rounded-full object-cover shadow-md sm:h-40 sm:w-40" />
              <div>
                <h2 className="font-serif text-3xl md:text-4xl">Meet the Publisher</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink/80">
              Brandi Jo Newman is a golfer, entrepreneur and real estate investor. She played professional golf for 11 years on six continents. She still plays several times a week, travels to golf destinations and competes as a top amateur. For 30 years she has built and marketed businesses while investing in real estate. Today she advises small business founders on how to step out of their company&rsquo;s day to day without selling it. Every site in the network carries her standard: verified facts, real answers and one trusted business per category.
                </p>
              </div>
            </div>

            <h2 className="mt-14 font-serif text-3xl md:text-4xl">Questions realtors ask</h2>
            <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {[
                ['When does billing begin?', 'January 1, 2028, at $79 a month. Your seat is complimentary until then.'],
                ['Why a card now?', `Each site carries one realtor. Your card reserves the ${marketName} seat in your name.`],
                ['Do you list homes?', `We publish the guide to living the golf lifestyle in ${marketName}. Your IDX search shows the listings: every "See Homes for Sale" button on the site opens it.`],
                ['What if the seat is taken?', 'Reply to any of our emails to be first in line, or reserve the seat in another market in the network.'],
              ].map(([q, a]) => (
                <div key={q} className="py-5">
                  <dt className="font-semibold">{q}</dt>
                  <dd className="mt-2 text-ink/75">{a}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 rounded-2xl bg-sand-50 p-8 text-center">
              <p className="font-serif text-2xl md:text-3xl">One realtor represents the golf lifestyle in {marketName}.</p>
              <a href="#hold-seat" className={`${cta} mt-6`}>Reserve your seat</a>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
