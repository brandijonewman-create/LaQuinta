'use client';

// Inline "Ask Kathy" form inside the article body (Brandi Jo, Dec 15, 2026:
// "I vision the form to be on the page of the article inline").
// Sits between two sections of the article, so a reader can reach the
// Real Estate Collaborator without leaving the story. Posts to the same
// /api/contact route as the bottom form, so every note goes to Kathy and
// to OWNER_EMAIL. Renders nothing while the realtor seat is open.

import { useState } from 'react';
import { partner } from '@/lib/exclusive-partner';

const INTENTS = ['Buying', 'Selling', 'Buying and selling', 'Just exploring'];

export default function RealtorInlineForm({ subject }) {
  const k = partner.signed;
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', intent: '', message: '' });

  if (partner.status !== 'signed' || !k) return null;
  const first = k.name.split(' ')[0];

  const onChange = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setError('');
    try {
      const lines = [];
      if (form.intent) lines.push(`Interest: ${form.intent}`);
      if (form.message) lines.push(form.message);
      lines.push(`(Sent from the form inside the article "${subject}".)`);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: lines.join('\n\n'),
          subject,
          page: typeof window !== 'undefined' ? window.location.pathname : '',
          website: '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        try { window.gtag('event', 'generate_lead', { lead_type: 'article_inline', intent: form.intent || 'none' }); } catch (_) {}
      }
      setStatus('ok');
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Something went wrong. Please try again.');
    }
  };

  const labelCls = 'text-[11px] uppercase tracking-[0.22em] text-palm/70';
  const inputCls = 'mt-1 w-full border-b border-palm/30 bg-transparent py-2 text-palm focus:outline-none focus:border-gold transition-colors';

  return (
    <aside id="ask-realtor-inline" data-collaborator="ask" className="not-prose my-12 scroll-mt-28 bg-sand-100 border-2 border-gold p-5 sm:p-8 shadow-sm" aria-label={`Ask ${k.name}`}>
      <div className="flex items-center gap-4">
        {k.photo ? (
          <img src={k.photo} alt={`${k.name}, ${k.brokerage}`} loading="lazy"
            className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-full object-cover object-top border-2 border-gold" />
        ) : null}
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.26em] text-gold-dark">Your La Quinta realtor</div>
          <div className="font-serif text-2xl text-palm leading-tight mt-1">Ask {first} about this</div>
          <p className="text-[11px] text-foreground/60 mt-1">{k.name} &middot; {k.brokerage} &middot; {k.license}</p>
        </div>
      </div>

      {status === 'ok' ? (
        <div className="mt-6 border-t border-gold/40 pt-6">
          <p className="font-serif text-xl text-palm">Your note is on its way to {first}.</p>
          <p className="text-sm text-foreground/75 mt-2">A confirmation is being emailed to you now. Keep reading below.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className={labelCls}>Full name</span>
              <input required value={form.name} onChange={onChange('name')} className={inputCls} autoComplete="name" />
            </label>
            <label className="block">
              <span className={labelCls}>Email</span>
              <input type="email" required value={form.email} onChange={onChange('email')} className={inputCls} autoComplete="email" />
            </label>
            <label className="block">
              <span className={labelCls}>Phone (optional)</span>
              <input type="tel" value={form.phone} onChange={onChange('phone')} className={inputCls} autoComplete="tel" />
            </label>
            <label className="block">
              <span className={labelCls}>I am</span>
              <select value={form.intent} onChange={onChange('intent')} className={inputCls}>
                <option value="">Choose one</option>
                {INTENTS.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </label>
          </div>
          <label className="block">
            <span className={labelCls}>Your question</span>
            <textarea value={form.message} onChange={onChange('message')} rows={3}
              className="mt-1 w-full border border-palm/25 bg-white p-3 text-palm placeholder:text-foreground/40 focus:outline-none focus:border-gold transition-colors"
              placeholder="Community, price range, timeline, or anything this article raised." />
          </label>
          {status === 'error' && <p className="text-sm text-terracotta">{error}</p>}
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status === 'sending'}
              className="inline-flex items-center bg-palm text-sand-50 font-semibold px-6 py-3 text-xs uppercase tracking-[0.22em] hover:bg-gold hover:text-palm transition-colors disabled:opacity-60">
              {status === 'sending' ? 'Sending…' : `Send to ${first}`}
            </button>
            <span className="text-xs text-foreground/60">Your note goes straight to {first}.</span>
          </div>
        </form>
      )}
    </aside>
  );
}
