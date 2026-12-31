'use client';

// One-page Collaborator join (Brandi Jo, Dec 10, 2026): "Short profile, name,
// contacts, market... just minimal stuff so they're not distracted" and then
// payment on the same page through Stripe Embedded Checkout. The longer
// onboarding questions come after payment, optional.

import { PRICE_NOTE, StruckPrice } from './JoinPrice';
import { useEffect, useRef, useState } from 'react';
import JoinIntro from './JoinIntro';
import RealtorJoinForm from './RealtorJoinForm';
import { loadStripe } from './stripe-client';

// STRIPE_SECRET_KEY lives on the scottsdale project only, so every market's
// form calls the scottsdale API.
export const API_HOST = 'https://scottsdalegolflifestyle.com';

export const MARKETS = [
  ['scottsdale', 'Scottsdale'],
  ['la-quinta', 'La Quinta'],
  ['palm-beach', 'Palm Beaches'],
  ['paradise-coast', 'Naples'],
  ['gold-coast', 'Fort Lauderdale'],
  ['venice', 'Venice'],
  ['las-vegas-valley', 'Las Vegas'],
  ['indian-wells', 'Indian Wells'],
  ['palm-springs', 'Palm Springs'],
  ['palm-desert-and-indian-wells', 'Palm Desert'],
  ['east-valley', 'East Valley'],
  ['north-san-diego-county', 'San Diego'],
  ['mauritius', 'Mauritius'],
  ['piney-woods', 'Piney Woods'],
];

const CATEGORIES = [
  'Real estate agent',
  'Mortgage lender',
  'Title and escrow',
  'Home and auto insurance',
  'Home inspector',
  'Real estate attorney',
  'Estate planning and elder law attorney',
  'Wealth management',
  'CPA',
  'Custom home builder',
  'General contractor and remodeler',
  'Kitchen and bath remodeling',
  'Interior designer',
  'Roofing and gutters',
  'Windows and doors',
  'Pool builder',
  'Pool service',
  'Landscaping',
  'AC and heating',
  'Plumber',
  'Electrician',
  'Pest control',
  'Movers',
  'Property management',
  'Home watch',
  // The 10 categories added Dec 20, 2026 (claude/decision-2026-12-20-collaborator-categories-35.md).
  'Golf cart dealers',
  'Concierge medicine',
  'Medicare insurance',
  'Club fitting and golf instruction',
  'Golf fitness',
  'Home automation and security',
  'Private chefs',
  'Wine cellars',
  // The 14 categories added Dec 21, 2026 (claude/decision-2026-12-21-join-14-categories.md): 49 total.
  'Architects and structural engineers',
  'Painting and wall finishes',
  'Window coverings, shades and tint',
  'Art galleries',
  'Furniture, rugs and antiques',
  'Garage doors',
  'Cabinetry and built-ins',
  'House cleaning',
  'Demolition and excavation',
  'Jewelry and watches',
  'Classic car restoration',
  'Luxury appliances and repair',
  'Art framing, installation and shipping',
  'Artificial turf',
  // Added Dec 21, 2026 (claude/decision-2026-12-21-join-in-home-care.md): 50 total.
  'In-home care and home health',
  // Added Dec 25, 2026: tree service is its own category, separate from landscaping. 51 total.
  'Tree service',
];

function matchCategory(q) {
  if (!q) return '';
  const n = q.toLowerCase().replace(/[^a-z]/g, '');
  if (/realtor|realestateagent|realestate$/.test(n)) return 'Real estate agent';
  // Exact match first, so "real-estate-attorney" never lands on the realtor seat.
  const exact = CATEGORIES.find((c) => c.toLowerCase().replace(/[^a-z]/g, '') === n);
  if (exact) return exact;
  return CATEGORIES.find((c) => c.toLowerCase().replace(/[^a-z]/g, '').startsWith(n.slice(0, 8))) || '';
}

export default function JoinForm({ market: siteMarket = 'scottsdale', siteName = 'Golf Lifestyle', heldCategories = [], lockMarket = false, realtor = null }) {
  const categories = CATEGORIES.filter((c) => !heldCategories.includes(c));
  const [step, setStep] = useState('profile'); // profile | pay | done | taken
  const [form, setForm] = useState({ name: '', email: '', phone: '', business: '', market: siteMarket, category: '', billing: 'monthly' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [taken, setTaken] = useState(null);
  const mountRef = useRef(null);
  const checkoutRef = useRef(null);
  const formRef = useRef(null);
  const [formInView, setFormInView] = useState(false);

  // Sticky claim bar (Dec 21, 2026): hidden once the form is on screen or passed.
  useEffect(() => {
    if (!formRef.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0.05 });
    io.observe(formRef.current);
    return () => io.disconnect();
  }, [step]);

  // Every buy button on the page: set the plan, then go to the form.
  const claim = (plan) => {
    if (plan) setForm((f) => ({ ...f, billing: plan }));
  };

  const apiBase = siteMarket === 'scottsdale' ? '' : API_HOST;

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const sessionId = p.get('session_id');
    // A realtor back from card checkout: the realtor form confirms its own session.
    if (sessionId && matchCategory(p.get('category')) === 'Real estate agent') {
      setForm((f) => ({ ...f, market: !lockMarket && MARKETS.some(([k]) => k === p.get('market')) ? p.get('market') : f.market, category: 'Real estate agent' }));
      return;
    }
    if (sessionId) {
      setStep('confirming');
      fetch(`${apiBase}/api/join?session_id=${encodeURIComponent(sessionId)}`)
        .then((r) => r.json())
        .then((d) => {
          if (d.ok && d.paid) {
            setDone(d);
            setStep('done');
          } else {
            setError('We could not confirm the payment. Nothing was charged twice; please try again.');
            setStep('profile');
          }
        })
        .catch(() => {
          setError('We could not confirm the payment. Please refresh this page.');
          setStep('profile');
        });
      return;
    }
    setForm((f) => ({
      ...f,
      market: !lockMarket && MARKETS.some(([k]) => k === p.get('market')) ? p.get('market') : f.market,
      category: categories.includes(matchCategory(p.get('category'))) ? matchCategory(p.get('category')) : f.category,
      billing: p.get('plan') === 'annual' ? 'annual' : f.billing,
    }));
    return () => {
      try { checkoutRef.current?.destroy(); } catch (_) {}
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let live = true;
    setTaken(null);
    fetch(`${apiBase}/api/collaborators?market=${encodeURIComponent(form.market)}`)
      .then((r) => r.json())
      .then((d) => { if (live) setTaken(d.ok ? d.taken || [] : []); })
      .catch(() => { if (live) setTaken([]); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.market]);

  const slug = (c) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const openCategories = categories.filter((c) => !(taken || []).includes(slug(c)));

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function startPayment(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await fetch(`${apiBase}/api/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, returnBase: window.location.origin }),
      });
      const d = await res.json();
      if (d.taken) {
        setStep('taken');
        setError(d.error);
        return;
      }
      if (!d.ok) {
        setError(d.error || 'Something went wrong. Please try again.');
        return;
      }
      if (typeof window.gtag === 'function') {
        try { window.gtag('event', 'collaborator_claim', { market: form.market, category: form.category, billing: form.billing }); } catch (_) {}
      }
      setStep('pay');
      const stripe = await loadStripe();
      const checkout = await stripe.initEmbeddedCheckout({ fetchClientSecret: async () => d.clientSecret });
      checkoutRef.current = checkout;
      checkout.mount(mountRef.current);
    } catch (err) {
      setError('Payment could not open. Please try again.');
      setStep('profile');
    } finally {
      setBusy(false);
    }
  }

  const marketName = (MARKETS.find(([k]) => k === form.market) || [])[1] || siteName;
  const price = form.billing === 'annual' ? '$790 a year' : '$79 a month';
  const input = 'mt-1 w-full rounded-md border border-ink/20 bg-white px-4 py-3 text-base text-ink focus:border-ink focus:outline-none';
  const label = 'block text-sm font-semibold text-ink';

  // The realtor seat (Dec 19, 2026): its own form. $79 a month from day one.
  if (form.category === 'Real estate agent' && (step === 'profile' || step === 'taken')) {
    return (
      <RealtorJoinForm
        markets={MARKETS}
        initialMarket={form.market}
        siteName={siteName}
        apiBase={apiBase}
        onOtherCategory={() => setForm((f) => ({ ...f, category: '' }))}
      />
    );
  }

  if (step === 'done' && done) {
    const onboard = `https://golflifestyle.net/onboard/?${new URLSearchParams({
      name: done.name || '', email: done.email || '', market: done.market || '', business: done.business || '', category: done.category || '',
    }).toString()}`;
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-ink/60">Founding Collaborator</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">You&rsquo;re in, {done.name?.split(' ')[0] || 'welcome'}.</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">
          {done.business} holds the {done.category} seat on {done.marketName} Golf Lifestyle. Your receipt is on its way to {done.email}.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">
          Next, add your logo, photos and bio so we can publish your profile and write your first article. It takes about five minutes.
        </p>
        <a href={onboard} className="mt-8 inline-flex rounded-full bg-ink px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:opacity-90">
          Finish your profile
        </a>
      </section>
    );
  }

  return (
    <>
    {(step === 'profile' || step === 'taken') && <JoinIntro marketName={marketName} realtor={realtor} onClaim={claim} />}
    {step === 'profile' && !formInView && (
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-palm/95 px-4 py-3 text-white shadow-2xl backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <p className="text-sm leading-snug md:text-base">One business per category<span className="hidden sm:inline"> on {marketName} Golf Lifestyle</span>.</p>
          <a href="#open-categories" className="shrink-0 rounded-full bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-wider text-palm hover:bg-gold-dark md:px-7 md:text-sm">
            Claim Your Category
          </a>
        </div>
      </div>
    )}
    <section id="open-categories" ref={formRef} className="mx-auto max-w-2xl scroll-mt-24 px-4 py-14 md:py-20">
      {step === 'profile' && (
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold-dark">Founding Collaborator</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-ink md:text-4xl">Claim your category on {marketName} Golf Lifestyle</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80"><StruckPrice className="mr-2 text-ink/60" /><span className="font-semibold">$79 a month</span> or $790 a year, two months free. {PRICE_NOTE} One business per category.</p>
        </div>
      )}

      {step === 'confirming' && <p className="mt-10 text-lg text-ink/80">Confirming your payment&hellip;</p>}

      {step === 'taken' && (
        <div className="mt-10 rounded-lg border border-ink/15 bg-white p-6">
          <p className="text-lg text-ink">{error}</p>
          <p className="mt-3 text-ink/75">Pick another category or market, or reply to our email to join the waitlist for this seat.</p>
          <button type="button" onClick={() => { setStep('profile'); setError(''); }} className="mt-5 rounded-full border border-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ink">
            Choose again
          </button>
        </div>
      )}

      {step === 'profile' && (
        <form onSubmit={startPayment} className="mt-8 space-y-5">
          <label className={label}>Your category
            <select required value={form.category} onChange={set('category')} className={`${input} text-lg`}>
              <option value="">{taken === null ? 'Checking which seats are open…' : 'Choose your category'}</option>
              {openCategories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={label}>Your name<input required autoComplete="name" value={form.name} onChange={set('name')} className={input} /></label>
            <label className={label}>Business name<input required autoComplete="organization" value={form.business} onChange={set('business')} className={input} /></label>
            <label className={label}>Email<input required type="email" autoComplete="email" value={form.email} onChange={set('email')} className={input} /></label>
            <label className={label}>Phone<input required type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className={input} /></label>
            {lockMarket ? (
              <div className={label}>Market<p className={`${input} bg-sand-50`}>{marketName}</p></div>
            ) : (
              <label className={label}>Market
                <select required value={form.market} onChange={set('market')} className={input}>
                  {MARKETS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
                </select>
              </label>
            )}
          </div>
          <fieldset className="flex flex-wrap gap-3 pt-2">
            {[['monthly', '$79 a month'], ['annual', '$790 a year, two months free']].map(([k, t]) => (
              <label key={k} className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold ${form.billing === k ? 'border-ink bg-ink text-white' : 'border-ink/30 text-ink'}`}>
                <input type="radio" name="billing" value={k} checked={form.billing === k} onChange={set('billing')} className="sr-only" />
                {t}
              </label>
            ))}
          </fieldset>
          {error && <p className="text-sm font-semibold text-red-700" role="alert">{error}</p>}
          <button type="submit" disabled={busy} className="w-full rounded-full bg-ink px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:opacity-90 disabled:opacity-60">
            {busy ? 'Checking your seat…' : `Continue to payment, ${price}`}
          </button>
          <p className="text-xs text-ink/60">We check that your category is open on {marketName} Golf Lifestyle before you pay.</p>
        </form>
      )}

      <div className={step === 'pay' ? 'mt-10' : 'hidden'}>
        <p className="mb-4 text-sm text-ink/70">
          {form.business}, {form.category}, {marketName}. {price}.
        </p>
        <div ref={mountRef} />
      </div>
    </section>
    </>
  );
}
