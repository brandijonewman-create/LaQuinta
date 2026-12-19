'use client';

// Founding Collaborator claim form (network offer, Dec 5, 2026).
// Brandi Jo: every Collaborator applies at /collaborators/apply. We confirm the
// category is open by hand, one business per category per site, then email
// the checkout link. Portable: no site-specific imports, so every market
// repo can carry the same file.

import { useState } from 'react';

const PLANS = [
  { value: 'monthly', label: '$199 a month' },
  { value: 'annual', label: '$1,990 a year, two months free' },
];

export default function ClaimCategoryForm({ siteName = '', categories = [], initialPlan = 'monthly', initialCategory = '' }) {
  const [form, setForm] = useState({
    name: '', businessName: '', category: (initialCategory || '').slice(0, 80), email: '', phone: '', website: '',
    plan: initialPlan === 'annual' ? 'annual' : 'monthly', notes: '', _hp: '',
  });
  const [state, setState] = useState({ sending: false, done: false, error: '' });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const missing = [['name', 'your name'], ['businessName', 'business name'], ['category', 'category'], ['email', 'email']]
      .filter(([k]) => !form[k].trim()).map(([, l]) => l);
    if (missing.length) { setState({ sending: false, done: false, error: `Please add ${missing.join(', ')}.` }); return; }
    setState({ sending: true, done: false, error: '' });
    try {
      const res = await fetch('/api/collaborator-claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, sourcePath: typeof window !== 'undefined' ? window.location.pathname + window.location.search : '' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') { try { window.gtag('event', 'collaborator_claim', { category: form.category, plan: form.plan || '' }); } catch (_) {} }
      setState({ sending: false, done: true, error: '' });
    } catch (err) {
      setState({ sending: false, done: false, error: err.message });
    }
  }

  if (state.done) {
    return (
      <div className="border border-current/20 p-8 md:p-10 text-center">
        <h2 className="font-serif text-3xl mb-3">Your claim is in.</h2>
        <p className="leading-relaxed opacity-80 max-w-xl mx-auto">
          Thank you, {form.name.split(' ')[0]}. We confirm that {form.category} is open on {siteName || 'this site'}, then email your checkout link to {form.email} within one business day. Your category is held for you while we confirm.
        </p>
      </div>
    );
  }

  const input = 'w-full border border-black/15 bg-white px-4 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-black/10';
  return (
    <form onSubmit={onSubmit} className="border border-black/10 bg-white p-6 md:p-10 text-left">
      {state.error && <p className="mb-6 border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{state.error}</p>}
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Your name" required><input className={input} value={form.name} onChange={update('name')} autoComplete="name" /></Field>
        <Field label="Business name" required><input className={input} value={form.businessName} onChange={update('businessName')} autoComplete="organization" /></Field>
        <Field label="Your category" required>
          {categories.length ? (
            <select className={input} value={form.category} onChange={update('category')}>
              <option value="">Choose your category</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          ) : (
            <input className={input} value={form.category} onChange={update('category')} placeholder="Example: Pool service" />
          )}
        </Field>
        <Field label="Email" required><input className={input} type="email" value={form.email} onChange={update('email')} autoComplete="email" /></Field>
        <Field label="Phone"><input className={input} type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" /></Field>
        <Field label="Website"><input className={input} type="url" value={form.website} onChange={update('website')} placeholder="https://" /></Field>
      </div>
      <fieldset className="mt-6">
        <legend className="block text-[12px] font-semibold uppercase tracking-wider opacity-70 mb-2">Your plan</legend>
        <div className="flex flex-wrap gap-3">
          {PLANS.map((p) => (
            <label key={p.value} className={`cursor-pointer border px-4 py-2.5 text-sm ${form.plan === p.value ? 'border-black/60 font-semibold' : 'border-black/15'}`}>
              <input type="radio" name="plan" value={p.value} checked={form.plan === p.value} onChange={update('plan')} className="mr-2" />{p.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6">
        <Field label="Anything we should know"><textarea className={input} rows={4} value={form.notes} onChange={update('notes')} /></Field>
      </div>
      <input type="text" name="_hp" value={form._hp} onChange={update('_hp')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-xs opacity-60 max-w-md">One business per category. We confirm yours is open, then email your checkout link.</p>
        <button type="submit" disabled={state.sending} className="bg-black text-white px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] disabled:opacity-50">
          {state.sending ? 'Sending' : 'Claim your category'}
        </button>
      </div>
    </form>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="block text-[12px] font-semibold uppercase tracking-wider opacity-70 mb-1.5">{label}{required && <span className="text-amber-600 ml-1">*</span>}</span>
      {children}
    </label>
  );
}
