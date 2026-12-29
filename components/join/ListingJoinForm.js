'use client';

// Paid directory listing sign-up, $19 a month (Brandi Jo, Dec 29, 2026).

import { useEffect, useRef, useState } from 'react';
import { loadStripe } from './stripe-client';

const API = 'https://scottsdalegolflifestyle.com';
const EMPTY = { business: '', category: '', description: '', website: '', street: '', city: '', state: '', zip: '', hideStreet: false, phone: '', name: '', email: '', agreed: false };

export default function ListingJoinForm({ market, siteName, complimentaryHref }) {
  const [form, setForm] = useState(EMPTY);
  const [step, setStep] = useState('form'); // form | card | confirming | done
  const [error, setError] = useState('');
  const [realtor, setRealtor] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const mountRef = useRef(null);
  const checkoutRef = useRef(null);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('session_id');
    if (id) {
      setStep('confirming');
      fetch(`${API}/api/join/listing?session_id=${encodeURIComponent(id)}`)
        .then((r) => r.json())
        .then((d) => {
          if (d.ok && d.paid) { setDone(d); setStep('done'); return; }
          setError(d.error || 'Your payment was not completed. Please try again.');
          setStep('form');
        })
        .catch(() => { setError('We could not confirm your payment. Please refresh this page.'); setStep('form'); });
    }
    return () => { try { checkoutRef.current?.destroy(); } catch (_) {} };
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const input = 'mt-1 w-full rounded-md border border-ink/20 bg-white px-4 py-3 text-base text-ink focus:border-ink focus:outline-none';
  const label = 'block text-sm font-semibold text-ink';

  async function submit(e) {
    e.preventDefault();
    setError('');
    setRealtor(false);
    setBusy(true);
    try {
      const res = await fetch(`${API}/api/join/listing`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, market, returnBase: window.location.origin }),
      });
      const d = await res.json();
      if (!d.ok) { setRealtor(Boolean(d.realtor)); setError(d.error || 'Something went wrong. Please try again.'); return; }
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

  if (step === 'confirming') return <section className="mx-auto max-w-2xl px-4 py-20 text-lg text-ink/80">Confirming your payment&hellip;</section>;
  if (step === 'done') {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 md:py-24 text-ink">
        <h1 className="font-serif text-4xl leading-tight md:text-5xl">Welcome, {done.name?.split(' ')[0]}.</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">We received the details for {done.business}. We confirm every business before its listing goes live on {siteName}, and your article publishes within your first month. Your welcome email is on its way.</p>
      </section>
    );
  }

  const field = (k, text, props = {}, wide = false) => (
    <label className={`${label}${wide ? ' sm:col-span-2' : ''}`}>{text}<input required value={form[k]} onChange={set(k)} className={input} {...props} /></label>
  );

  return (
    <div className="text-ink">
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-5xl px-4 pb-14 pt-28 md:pb-20 md:pt-32">
          <p className="text-xs uppercase tracking-[0.22em] text-amber-300">The Directory</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">List your business on {siteName}.</h1>
          <p className="mt-5 max-w-2xl text-xl leading-snug text-white/90">$19 a month. Your details in front of golf households, and an article about your business in the first month.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-5xl gap-12 px-4 py-14 md:grid-cols-[1fr_1.2fr] md:py-20">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl">What you get</h2>
          <ul className="mt-5 space-y-3">
            {['Your business name, street address and phone number', 'A link to your website', 'One article built for Google and AI answers, published in your first month', 'A place on your category page'].map((g) => (
              <li key={g} className="flex gap-3 leading-relaxed text-ink/85"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />{g}</li>
            ))}
          </ul>
          <h2 className="mt-12 font-serif text-2xl md:text-3xl">Good to know</h2>
          <ul className="mt-5 space-y-3 leading-relaxed text-ink/85">
            <li>We confirm every business is real and local before its listing goes live. If yours is not a fit, we refund your payment in full.</li>
            <li>When you cancel, your listing and website link come down. The article stays on the site with your name and link removed.</li>
            <li>Website links are marked as sponsored in the page code.</li>
          </ul>
          <p className="mt-10 leading-relaxed text-ink/80">Want to be the one expert we name in your category? <a href="/join" className="font-semibold underline underline-offset-4">Become a Collaborator</a>.</p>
          <p className="mt-4 text-sm leading-relaxed text-ink/70">A complimentary listing shows your business name, city and a short description. <a href={complimentaryHref} className="underline underline-offset-4">Request one</a>.</p>
        </div>
        <div className="rounded-2xl border-2 border-amber-500 bg-white p-6 shadow-sm md:p-8">
          <p className="font-serif text-2xl">$19 a month, until you cancel</p>
          {step === 'form' && (
            <form onSubmit={submit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {field('business', 'Business name', { autoComplete: 'organization', maxLength: 200 }, true)}
                {field('category', 'What you do, for example landscaping', { maxLength: 100 }, true)}
                {field('description', 'One-line description', { maxLength: 300 }, true)}
                {field('website', 'Website, for example yourbusiness.com', { inputMode: 'url', autoComplete: 'url', maxLength: 300 }, true)}
                {field('street', 'Street address', { autoComplete: 'street-address', maxLength: 200 }, true)}
                {field('city', 'City', { autoComplete: 'address-level2', maxLength: 100 })}
                <div className="grid grid-cols-2 gap-5">
                  {field('state', 'State', { autoComplete: 'address-level1', maxLength: 40 })}
                  {field('zip', 'ZIP', { autoComplete: 'postal-code', maxLength: 20 })}
                </div>
                <label className="flex gap-3 text-sm text-ink/80 sm:col-span-2"><input type="checkbox" checked={form.hideStreet} onChange={set('hideStreet')} className="mt-1 h-4 w-4" />Show my city only and keep my street address private</label>
                {field('phone', 'Business phone', { type: 'tel', autoComplete: 'tel', maxLength: 50 })}
                {field('name', 'Your name', { autoComplete: 'name', maxLength: 200 })}
                {field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 200 }, true)}
              </div>
              <label className="flex gap-3 text-sm text-ink/80"><input required type="checkbox" checked={form.agreed} onChange={set('agreed')} className="mt-1 h-4 w-4" /><span>I agree to the <a href="/terms" target="_blank" className="underline underline-offset-4">Terms of Use</a>, including the paid directory listing terms.</span></label>
              {error && <p className="text-sm font-semibold text-red-700" role="alert">{error} {realtor && <a href="/join/realtor" className="underline">Go to the realtor page</a>}</p>}
              <button type="submit" disabled={busy} className="w-full rounded-full bg-ink px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:opacity-90 disabled:opacity-60">{busy ? 'Opening checkout…' : 'Continue to payment'}</button>
              <p className="text-xs text-ink/70">$19 today, then $19 a month until you cancel.</p>
            </form>
          )}
          <div className={step === 'card' ? 'mt-6' : 'hidden'}><div ref={mountRef} /></div>
        </div>
      </section>
    </div>
  );
}
