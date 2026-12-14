'use client';

import { useState } from 'react';
import { site } from '@/lib/site-config';

// Universal contact form. Rendered at the bottom of every content page via
// the root layout. The parent page passes a `subject` (e.g. "The Madison
// Club" or "The 2026 buyer's guide") which contextualizes the headline and
// gets stamped onto every submission and welcome email.
//
// While the Exclusive Market Partner slot is OPEN, submissions route via
// Resend to OWNER_EMAIL only (see /app/lib/email.js). No partner card is
// rendered, buyers see a single-column form.

export default function ContextualContactForm({
  subject = 'La Quinta golf real estate',
  eyebrow,
  headline,
  intro,
  variant = 'default', // 'default' | 'compact'
  submitLabel,
  formId,
  questionLabel,
  questionPlaceholder,
  realtor, // Real Estate Collaborator (lib/exclusive-partner signed); wide navy band (Dec 14, 2026)
}) {
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const first = realtor ? realtor.name.split(' ')[0] : null;
  const derivedHeadline =
    headline || (realtor ? `Ask ${first} about ${subject}` : `Interested in ${subject}?`);
  const derivedIntro =
    intro ||
    (realtor
      ? `${realtor.name}, our California-licensed realtor, reads every note and replies within one business day. Tell her what you would like to know about ${subject}.`
      : null) ||
    `Send us a note. We'll reply within one business day with information tailored to your interest in ${subject}. Your note may go to the Collaborator featured on this page, as our Privacy Policy explains.`;

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          subject,
          page: typeof window !== 'undefined' ? window.location.pathname : '',
          // Simple honeypot for bot filtering.
          website: '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') { try { window.gtag('event', 'generate_lead', { lead_type: 'contact' }); } catch (_) {} }
      setStatus('ok');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Something went wrong. Please try again.');
    }
  };

  if (status === 'ok') {
    return (
      <section id={formId} className="container py-16 lg:py-20">
        <div className="mx-auto max-w-2xl border border-border bg-sand-50 p-10 text-center">
          <div className="editorial-eyebrow mb-4 justify-center inline-flex"><span className="editorial-rule" />Thank you</div>
          <h2 className="font-serif text-3xl text-palm mb-4">Your note is on its way.</h2>
          <p className="text-foreground/75 leading-relaxed">
            We&rsquo;ll reply within one business day. A confirmation is being emailed to you now.
          </p>
        </div>
      </section>
    );
  }

  const isCompact = variant === 'compact';

  const dark = Boolean(realtor);
  const labelCls = dark ? 'text-[11px] uppercase tracking-[0.22em] text-palm/70' : 'text-[11px] uppercase tracking-[0.22em] text-foreground/60';
  const inputCls = dark
    ? 'mt-2 w-full border-b border-palm/30 bg-transparent py-2 text-palm focus:outline-none focus:border-gold transition-colors'
    : 'mt-2 w-full border-b border-border bg-transparent py-2 text-palm focus:outline-none focus:border-terracotta transition-colors';
  const areaCls = dark
    ? 'mt-2 w-full border border-palm/25 bg-white p-3 text-palm placeholder:text-foreground/40 focus:outline-none focus:border-gold transition-colors'
    : 'mt-2 w-full border border-border bg-transparent p-3 text-palm focus:outline-none focus:border-terracotta transition-colors';

  return (
    <section id={formId} className={dark ? 'container py-16 lg:py-20' : ''}>
     <div className={dark ? 'bg-sand-100 border-2 border-gold p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start shadow-sm' : 'container py-16 lg:py-24'}>
      {dark && (
        <div className="lg:col-span-4 flex lg:flex-col items-center lg:items-start gap-5">
          {realtor.photo && (
            <img src={realtor.photo} alt={`${realtor.name}, ${realtor.brokerage}`} loading="lazy"
              className="h-24 w-24 lg:h-40 lg:w-40 rounded-full object-cover object-top border-2 border-gold shrink-0" />
          )}
          <div>
            <div className="text-[10px] uppercase tracking-[0.26em] text-gold">Your La Quinta realtor</div>
            <div className="font-serif text-2xl text-palm mt-1">{realtor.name}</div>
            <p className="text-sm text-foreground/75 mt-2 leading-relaxed">La Quinta Country Club member since 2000. Selling La Quinta golf homes since 2007.</p>
            <p className="text-[11px] text-foreground/55 mt-2">{realtor.brokerage} &middot; {realtor.license}</p>
            {(realtor.idxUrl || realtor.website) && (
              <a href={realtor.idxUrl || realtor.website} target="_blank" rel="noopener"
                className="inline-block mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-palm underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark">
                See homes for sale
              </a>
            )}
          </div>
        </div>
      )}
      <div className={dark ? 'lg:col-span-8' : 'mx-auto max-w-2xl'}>
        <div className={dark ? 'flex items-center mb-4' : 'editorial-eyebrow mb-4'}>
          <span className="editorial-rule" />
          <span className={dark ? 'text-xs uppercase tracking-[0.32em] text-gold-dark' : ''}>{eyebrow || site.name}</span>
        </div>
        <h2 className={dark ? 'font-serif text-3xl md:text-4xl text-palm leading-tight' : 'font-serif text-3xl md:text-4xl text-palm leading-tight'}>
          {derivedHeadline}
        </h2>
        <p className={dark ? 'text-foreground/75 leading-relaxed mt-4' : 'text-foreground/70 leading-relaxed mt-4'}>{derivedIntro}</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className={labelCls}>Full name</span>
              <input
                required
                value={form.name}
                onChange={onChange('name')}
                className={inputCls}
                autoComplete="name"
              />
            </label>
            <label className="block">
              <span className={labelCls}>Phone</span>
              <input
                type="tel"
                value={form.phone}
                onChange={onChange('phone')}
                className={inputCls}
                autoComplete="tel"
              />
            </label>
          </div>

          <label className="block">
            <span className={labelCls}>Email</span>
            <input
              type="email"
              required
              value={form.email}
              onChange={onChange('email')}
              className={inputCls}
              autoComplete="email"
            />
          </label>

          <label className="block">
            <span className={labelCls}>
              {questionLabel || `What would you like to know about ${subject}?`}
            </span>
            <textarea
              value={form.message}
              onChange={onChange('message')}
              rows={4}
              className={areaCls}
              placeholder={questionPlaceholder || 'Timeline, price range, must-haves, or just ask anything.'}
            />
          </label>

          {status === 'error' && (
            <p className={dark ? 'text-sm text-terracotta' : 'text-sm text-terracotta'}>{error}</p>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className={realtor
                ? 'inline-flex items-center gap-2 bg-palm text-sand-50 font-semibold px-7 py-3.5 text-sm uppercase tracking-[0.22em] hover:bg-gold hover:text-palm transition-colors disabled:opacity-60'
                : 'inline-flex items-center gap-2 bg-palm text-sand-50 px-6 py-3 text-sm uppercase tracking-[0.22em] hover:bg-gold hover:text-palm transition-colors disabled:opacity-60'}
            >
              {status === 'sending' ? 'Sending\u2026' : (submitLabel || 'Send message')}
            </button>
            <span className={dark ? 'text-xs text-foreground/60' : 'text-xs text-foreground/55'}>
              {realtor ? `Your note goes straight to ${first}.` : 'Your note goes to our team and the Collaborator featured on this page.'}
            </span>
          </div>
        </form>
      </div>
     </div>
    </section>
  );
}
