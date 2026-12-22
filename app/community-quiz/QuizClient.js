'use client';

// La Quinta community quiz (redesign, Dec 21, 2026).
// One question per screen, big image or icon answers, progress bar and back
// button, built for one hand on a phone. The result is the payoff: the top
// match with its image, two lines on why it fits, two runners-up, and Kathy
// Schowe (the Real Estate Collaborator) front and center. The lead form asks
// three questions (name, email, where they are moving from) and posts to
// /api/quiz/gate, which saves the lead and emails OWNER_EMAIL and Kathy.
// A Collaborator shows in every fold of every screen.

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { quizQuestions } from '@/lib/quiz-matcher';
import { partner } from '@/lib/exclusive-partner';
import { trackEvent } from '@/lib/analytics';
import {
  ArrowLeft, ArrowRight, Check, RotateCcw, Share2, Copy as CopyIcon,
  Mail as MailIcon, MessageSquare, Phone, Flag, CalendarDays, Users,
  Mountain, KeyRound, Home, Gem, Crown, Sun, Snowflake, Plane, Search,
} from 'lucide-react';

const ICONS = {
  flag: Flag, calendar: CalendarDays, users: Users, mountain: Mountain,
  key: KeyRound, home: Home, gem: Gem, crown: Crown, sun: Sun,
  snowflake: Snowflake, plane: Plane,
};

const INTRO_IMAGE = '/images/hero/homepage-hero-golden-hour.webp';
const MARKET = 'La Quinta';
const SHARE_SITE = 'La Quinta Golf Lifestyle';

// ---- Shareable-URL encoding: /community-quiz?a=<qid>:<val>,... ----------
function encodeAnswers(answers) {
  return quizQuestions.filter((q) => answers[q.id]).map((q) => `${q.id}:${answers[q.id]}`).join(',');
}
function decodeAnswers(str) {
  if (!str) return null;
  const out = {};
  for (const pair of str.split(',')) {
    const i = pair.indexOf(':');
    if (i > 0) out[pair.slice(0, i)] = pair.slice(i + 1);
  }
  const ok = quizQuestions.every((q) => q.options.some((o) => o.value === out[q.id]));
  return ok ? out : null;
}

function digits(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (!d) return null;
  return d.length === 10 ? `+1${d}` : `+${d}`;
}

function joinWords(list) {
  if (list.length <= 1) return list.join('');
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
}

function AiCredit({ className = '' }) {
  return (
    <span className={`pointer-events-none absolute z-10 text-[9px] uppercase tracking-[0.2em] text-white/80 [text-shadow:_0_1px_3px_rgba(0,0,0,0.7)] ${className}`}>
      AI-generated image
    </span>
  );
}

// ---- The Real Estate Collaborator -------------------------------------------
function useKathy() {
  const k = partner.status === 'signed' ? partner.signed : null;
  if (!k) return null;
  return {
    ...k,
    first: k.name.split(' ')[0],
    tel: digits(k.phone),
    email: k.leadEmail || null,
    homes: k.idxUrl || k.website,
    profile: '/kathy-schowe',
  };
}

function track(action, placement) {
  trackEvent('realtor_click', { action, placement });
}

function Portrait({ k, size = 'h-14 w-14' }) {
  return k.photo ? (
    <img
      src={k.photo}
      alt={`${k.name}, ${k.brokerage}`}
      className={`${size} shrink-0 rounded-full object-cover object-top ring-2 ring-gold ring-offset-2 ring-offset-transparent bg-palm`}
    />
  ) : (
    <div className={`${size} shrink-0 rounded-full bg-palm ring-2 ring-gold flex items-center justify-center font-serif text-sand-50`} aria-hidden="true">
      {k.name.split(' ').map((w) => w[0]).join('')}
    </div>
  );
}

// Her number and email written out, for phones where the buttons fail.
function KathyContactLines({ k, placement, className = '' }) {
  if (!k.phone && !k.email) return null;
  return (
    <div className={`space-y-1.5 text-white ${className}`}>
      {k.phone && (
        <a href={`tel:${k.tel}`} onClick={() => track('call_number', placement)} className="flex items-center gap-2.5 text-base hover:underline underline-offset-4">
          <Phone size={15} className="text-gold shrink-0" /> {k.phone}
        </a>
      )}
      {k.email && (
        <a href={`mailto:${k.email}`} onClick={() => track('email', placement)} className="flex items-center gap-2.5 text-base hover:underline underline-offset-4 break-all">
          <MailIcon size={15} className="text-gold shrink-0" /> {k.email}
        </a>
      )}
    </div>
  );
}

// Slim strip: photo, name linked to the profile, call and text.
function KathyStrip({ k, placement, dark = false, compact = false, className = '' }) {
  if (!k) return null;
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Portrait k={k} size="h-11 w-11" />
      <div className="min-w-0 flex-1">
        <div className={`text-[10px] uppercase tracking-[0.22em] ${dark ? 'text-gold' : 'text-terracotta-dark'} ${compact ? 'hidden' : ''}`}>{MARKET} Real Estate Collaborator</div>
        <Link
          href={k.profile}
          onClick={() => track('profile', placement)}
          className={`font-serif ${compact ? 'text-base' : 'text-lg'} leading-tight hover:underline underline-offset-4 ${dark ? 'text-white' : 'text-palm'}`}
        >
          {k.name}
        </Link>
      </div>
      {k.tel && (
        <div className="flex gap-2 shrink-0">
          <a
            href={`tel:${k.tel}`}
            onClick={() => track('call', placement)}
            aria-label={`Call ${k.first}`}
            className={`h-11 w-11 rounded-full flex items-center justify-center transition ${dark ? 'bg-gold text-palm hover:bg-sand-50' : 'bg-palm text-sand-50 hover:bg-palm-700'}`}
          >
            <Phone size={17} />
          </a>
          <a
            href={`sms:${k.tel}`}
            onClick={() => track('text', placement)}
            aria-label={`Text ${k.first}`}
            className={`h-11 w-11 rounded-full flex items-center justify-center border transition ${dark ? 'border-white/40 text-white hover:bg-white hover:text-palm' : 'border-palm text-palm hover:bg-palm hover:text-sand-50'}`}
          >
            <MessageSquare size={17} />
          </a>
        </div>
      )}
    </div>
  );
}

// Full card for the result: photo, name, call, text, See homes with Kathy.
function KathyCard({ k, placement }) {
  if (!k) return null;
  return (
    <div className="bg-palm text-sand-50 p-6 sm:p-7 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gold/70" />
      <div className="text-[11px] uppercase tracking-[0.26em] text-gold">Your {MARKET} Real Estate Collaborator</div>
      <div className="mt-5 flex items-center gap-4">
        <Portrait k={k} size="h-20 w-20" />
        <div className="min-w-0">
          <Link
            href={k.profile}
            onClick={() => track('profile', placement)}
            className="font-serif text-2xl sm:text-[28px] leading-tight text-white hover:underline underline-offset-4"
          >
            {k.name}
          </Link>
          <p className="text-[13px] text-sand-50/75 mt-1">{k.brokerage} &middot; {k.license}</p>
        </div>
      </div>
      <p className="text-sm text-sand-50/85 leading-relaxed mt-5">
        La Quinta Country Club member since 2000. Selling La Quinta golf homes since 2007.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-2">
        {k.tel && (
          <a
            href={`tel:${k.tel}`}
            onClick={() => track('call', placement)}
            className="h-12 flex items-center justify-center gap-2 border border-white/40 text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-white hover:text-palm transition"
          >
            <Phone size={15} /> Call
          </a>
        )}
        {k.tel && (
          <a
            href={`sms:${k.tel}`}
            onClick={() => track('text', placement)}
            className="h-12 flex items-center justify-center gap-2 border border-white/40 text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-white hover:text-palm transition"
          >
            <MessageSquare size={15} /> Text
          </a>
        )}
        {k.homes && (
          <a
            href={k.homes}
            target="_blank"
            rel="noopener"
            onClick={() => track('see_homes', placement)}
            className="col-span-2 h-12 flex items-center justify-center gap-2 bg-gold text-palm text-xs font-semibold uppercase tracking-[0.16em] hover:bg-sand-50 transition"
          >
            <Search size={15} /> See homes with {k.first}
          </a>
        )}
      </div>
      <KathyContactLines k={k} placement={placement} className="mt-5" />
    </div>
  );
}

// ---- Main ---------------------------------------------------------------------
export default function QuizClient({ communityMeta = {} }) {
  const k = useKathy();
  // stage: 'intro' | 'q' | 'result'
  const [stage, setStage] = useState('intro');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [match, setMatch] = useState(null);
  const [scoring, setScoring] = useState(false);
  const [arrivedViaLink, setArrivedViaLink] = useState(false);
  const [picked, setPicked] = useState(null);

  // Lead form: three questions, no phone.
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [movingFrom, setMovingFrom] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const topRef = useRef(null);
  const once = useRef(false);

  const total = quizQuestions.length;
  const q = quizQuestions[step];

  function scrollTop() {
    if (typeof window === 'undefined' || !topRef.current) return;
    const y = topRef.current.getBoundingClientRect().top + window.scrollY - 150;
    if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }

  async function score(a) {
    const r = await fetch('/api/quiz/score', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ answers: a }),
    });
    const data = await r.json();
    if (!data.ok || !data.top) throw new Error(data.error || 'Score failed');
    return data;
  }

  // Shared link: ?a=... opens straight on the result.
  useEffect(() => {
    if (once.current) return;
    once.current = true;
    const parsed = decodeAnswers(new URLSearchParams(window.location.search).get('a'));
    if (!parsed) return;
    setAnswers(parsed);
    setScoring(true);
    score(parsed)
      .then((data) => {
        setMatch(data);
        setStage('result');
        setArrivedViaLink(true);
        trackEvent('quiz_result_shared_view', { top_match: data.top.slug });
      })
      .catch(() => {})
      .finally(() => setScoring(false));
  }, []);

  // Keep the address bar shareable on the result.
  useEffect(() => {
    if (stage !== 'result') return;
    const encoded = encodeAnswers(answers);
    const params = new URLSearchParams(window.location.search);
    if (encoded && params.get('a') !== encoded) {
      params.set('a', encoded);
      window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
    }
    setShareUrl(window.location.href);
  }, [stage, answers]);

  function start() {
    setStage('q');
    setStep(0);
    trackEvent('quiz_start', { market: MARKET });
    setTimeout(scrollTop, 30);
  }

  function pick(value) {
    if (picked) return;
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    setPicked(value);
    setTimeout(async () => {
      setPicked(null);
      if (step < total - 1) {
        setStep(step + 1);
        scrollTop();
        return;
      }
      setScoring(true);
      try {
        const data = await score(next);
        setMatch(data);
        setStage('result');
        setArrivedViaLink(false);
        trackEvent('quiz_complete', { top_match: data.top.slug, score: data.top.score });
        scrollTop();
      } catch {
        setError('We could not load your match. Please try again.');
      } finally {
        setScoring(false);
      }
    }, 260);
  }

  function back() {
    setError('');
    if (stage === 'result') { setStage('q'); setStep(total - 1); setSent(false); return; }
    if (step > 0) setStep(step - 1);
    else setStage('intro');
    scrollTop();
  }

  function restart() {
    setStep(0); setAnswers({}); setMatch(null); setSent(false); setError('');
    setArrivedViaLink(false); setShareUrl(''); setStage('q');
    window.history.replaceState({}, '', window.location.pathname);
    trackEvent('quiz_start', { market: MARKET, restart: true });
    setTimeout(scrollTop, 30);
  }

  async function submitLead(e) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true); setError('');
    try {
      const r = await fetch('/api/quiz/gate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, email, movingFrom, answers, website: '' }),
      });
      const data = await r.json();
      if (!r.ok || !data.ok) throw new Error(data.error || 'Something went wrong.');
      setSent(true);
      trackEvent('generate_lead', { lead_type: 'community_quiz' });
      trackEvent('quiz_lead', { top_match: match?.top?.slug });
    } catch (err) {
      setError(err.message || 'Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  // ---- Share -------------------------------------------------------------
  const url = shareUrl || '';
  const shareText = match ? `My ${MARKET} golf community match is ${match.top.name}. Take the one-minute quiz to find yours:` : '';
  async function onCopy() {
    try { await navigator.clipboard.writeText(url); } catch { /* user can copy by hand */ }
    setCopied(true);
    trackEvent('quiz_result_share', { channel: 'copy', top_match: match?.top?.slug });
    setTimeout(() => setCopied(false), 2400);
  }
  async function onNative() {
    if (!navigator.share) return onCopy();
    try {
      await navigator.share({ title: `My ${MARKET} community match`, text: shareText, url });
      trackEvent('quiz_result_share', { channel: 'native', top_match: match?.top?.slug });
    } catch { /* cancelled */ }
  }

  // ---- Loading a shared match ---------------------------------------------
  if (scoring && stage !== 'q') {
    return (
      <div ref={topRef} className="max-w-2xl mx-auto text-center pt-48 pb-24">
        <div className="inline-block h-7 w-7 border-2 border-palm/20 border-t-gold rounded-full animate-spin" />
        <p className="text-foreground/60 mt-4 text-sm">Finding your match&hellip;</p>
      </div>
    );
  }

  // ---- INTRO: full-screen photo hero ------------------------------------------
  if (stage === 'intro') {
    return (
      <section ref={topRef} className="relative min-h-[100svh] w-full overflow-hidden flex items-end -mb-24">
        <img src={INTRO_IMAGE} alt="A desert golf green beside a lake at sunset, with palms and the Santa Rosa Mountains behind" className="absolute inset-0 w-full h-full object-cover quiz-zoom" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent hidden lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gold z-10" />
        <AiCredit className="bottom-5 right-4" />
        <div className="relative w-full container pt-40 pb-14 lg:pb-20 quiz-fade">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-end">
            <div>
              <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-white [text-shadow:_0_1px_8px_rgba(0,0,0,0.8)]">
                <span className="h-0.5 w-10 bg-gold" />Community match
              </div>
              <h1 className="font-serif text-white text-balance text-[2.6rem] sm:text-6xl lg:text-7xl leading-[1.02] mt-5 [text-shadow:_0_2px_18px_rgba(0,0,0,0.55)]">
                Find your {MARKET} golf community.
              </h1>
              <p className="text-white text-lg sm:text-xl mt-6 leading-relaxed max-w-xl [text-shadow:_0_1px_10px_rgba(0,0,0,0.7)]">
                Six questions on how you play and how you want to live. Your match from {Object.keys(communityMeta).length || 28} {MARKET} communities.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={start}
                  className="h-16 px-10 bg-gold text-palm text-sm font-semibold uppercase tracking-[0.22em] inline-flex items-center justify-center gap-3 hover:bg-sand-50 transition shadow-2xl"
                >
                  Start the quiz <ArrowRight size={17} />
                </button>
                <span className="text-sm text-white [text-shadow:_0_1px_8px_rgba(0,0,0,0.8)]">About one minute.</span>
              </div>
              <ul className="mt-8 hidden sm:flex flex-wrap gap-x-6 gap-y-2 text-[12px] uppercase tracking-[0.18em] text-white [text-shadow:_0_1px_8px_rgba(0,0,0,0.8)]">
                {quizQuestions.map((x) => (
                  <li key={x.id} className="flex items-center gap-2"><Check size={13} className="text-gold" />{x.eyebrow}</li>
                ))}
              </ul>
            </div>
            {k && (
              <div className="bg-black/35 backdrop-blur-md border border-white/20 p-6 sm:p-10">
                <div className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-white font-semibold">{MARKET} Real Estate Collaborator</div>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-6">
                  <Portrait k={k} size="h-36 w-36 sm:h-44 sm:w-44 ring-4" />
                  <div className="min-w-0">
                    <Link
                      href={k.profile}
                      onClick={() => track('profile', 'quiz_intro')}
                      className="font-serif text-4xl sm:text-5xl leading-tight text-white hover:underline underline-offset-4 [text-shadow:_0_1px_8px_rgba(0,0,0,0.6)]"
                    >
                      {k.name}
                    </Link>
                    <p className="text-base text-white/90 mt-2">{k.brokerage}</p>
                  </div>
                </div>
                <p className="text-base text-white/90 mt-5 leading-relaxed">
                  La Quinta Country Club member since 2000. Selling La Quinta golf homes since 2007.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  {k.tel && (
                    <a href={`tel:${k.tel}`} onClick={() => track('call', 'quiz_intro')} className="h-12 flex items-center justify-center gap-2 border border-white/50 text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-white hover:text-palm transition">
                      <Phone size={15} /> Call
                    </a>
                  )}
                  {k.tel && (
                    <a href={`sms:${k.tel}`} onClick={() => track('text', 'quiz_intro')} className="h-12 flex items-center justify-center gap-2 border border-white/50 text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-white hover:text-palm transition">
                      <MessageSquare size={15} /> Text
                    </a>
                  )}
                  {k.homes && (
                    <a href={k.homes} target="_blank" rel="noopener" onClick={() => track('see_homes', 'quiz_intro')} className="col-span-2 h-12 flex items-center justify-center gap-2 bg-white text-palm text-xs font-semibold uppercase tracking-[0.16em] hover:bg-sand-50 transition">
                      <Search size={15} /> See homes with {k.first}
                    </a>
                  )}
                </div>
                <KathyContactLines k={k} placement="quiz_intro" className="mt-5 [text-shadow:_0_1px_6px_rgba(0,0,0,0.6)]" />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Every screen after the intro sits below the fixed header.
  // ---- RESULT ---------------------------------------------------------------
  if (stage === 'result' && match) {
    const top = match.top;
    const meta = (s) => communityMeta[s] || {};
    const topMeta = meta(top.slug);
    const fit = (top.reasons || []).slice(0, 3);
    return (
      <div className="container pt-32 lg:pt-40 pb-16 lg:pb-24">
      <div ref={topRef} className="quiz-fade pb-24 sm:pb-0">
        {arrivedViaLink && (
          <div className="mb-8 border border-gold/50 bg-gold/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-sm text-foreground/80">Someone shared their {MARKET} community match with you. Take the quiz to find yours.</p>
            <button type="button" onClick={restart} className="h-11 px-5 bg-palm text-sand-50 text-xs font-semibold uppercase tracking-[0.18em] shrink-0">Start my quiz</button>
          </div>
        )}

        {/* Fold 1: the match, Kathy and the lead form */}
        <div className="grid lg:grid-cols-[1.45fr_1fr] gap-6 lg:gap-8 items-start">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden shadow-xl">
              {topMeta.image && <img src={topMeta.image} alt={`${top.name}, ${MARKET}`} className="absolute inset-0 w-full h-full object-cover quiz-zoom" />}
              <div className="absolute inset-0 bg-gradient-to-t from-palm/90 via-palm/25 to-transparent" />
              {topMeta.image && <AiCredit className="top-3 right-4" />}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8">
                <div className="text-[11px] uppercase tracking-[0.3em] text-gold">Your match</div>
                <h1 className="font-serif text-white text-4xl sm:text-5xl leading-[1.05] mt-2 text-balance">{top.name}</h1>
              </div>
            </div>
            <div className="bg-white border border-border border-t-0 p-5 sm:p-7">
              <p className="font-serif text-xl text-palm leading-snug">{top.why}</p>
              {fit.length > 0 && (
                <p className="text-foreground/70 mt-2 leading-relaxed">It fits what you told us: {joinWords(fit)}.</p>
              )}
              <div className="mt-6 flex flex-col sm:flex-row gap-2">
                <Link href={`/communities/${top.slug}`} className="h-12 px-6 bg-palm text-sand-50 text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 hover:bg-palm-700 transition">
                  Explore {top.name} <ArrowRight size={14} />
                </Link>
                {topMeta.article && (
                  <Link href={topMeta.article.href} className="h-12 px-6 border border-palm text-palm text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center hover:bg-palm hover:text-sand-50 transition">
                    Read the buyer&rsquo;s guide
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <KathyCard k={k} placement="quiz_result" />

            <div id="send-match" className="bg-sand-100 border border-border p-6 sm:p-7">
              {sent ? (
                <div className="text-center py-4">
                  <div className="h-12 w-12 rounded-full bg-gold text-palm flex items-center justify-center mx-auto"><Check size={22} /></div>
                  <h2 className="font-serif text-2xl text-palm mt-4">Sent to {k ? k.first : 'our team'}.</h2>
                  <p className="text-sm text-foreground/70 mt-2 leading-relaxed">
                    {k ? `${k.name} has your match and your answers.` : 'We have your match and your answers.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={submitLead}>
                  <div className="text-[11px] uppercase tracking-[0.24em] text-terracotta-dark">Three quick questions</div>
                  <h2 className="font-serif text-2xl text-palm mt-2 leading-tight">Send your match to {k ? k.first : 'us'}.</h2>
                  <p className="text-sm text-foreground/70 mt-2 leading-relaxed">
                    {k ? `${k.first} sees your top match, your runners-up and your answers.` : 'We see your top match, your runners-up and your answers.'}
                  </p>
                  <div className="mt-5 space-y-3">
                    <label className="block">
                      <span className="sr-only">Your name</span>
                      <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" className="w-full h-12 border border-border bg-white px-4 text-base focus:outline-none focus:border-palm" />
                    </label>
                    <label className="block">
                      <span className="sr-only">Email</span>
                      <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="Email" className="w-full h-12 border border-border bg-white px-4 text-base focus:outline-none focus:border-palm" />
                    </label>
                    <label className="block">
                      <span className="sr-only">Where are you moving from?</span>
                      <input required value={movingFrom} onChange={(e) => setMovingFrom(e.target.value)} autoComplete="address-level2" placeholder="Where are you moving from?" className="w-full h-12 border border-border bg-white px-4 text-base focus:outline-none focus:border-palm" />
                    </label>
                    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                      <label>Do not fill<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
                    </div>
                  </div>
                  {error && <p className="text-sm text-destructive mt-3">{error}</p>}
                  <button type="submit" disabled={submitting} className="mt-4 w-full py-4 bg-palm text-sand-50 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-palm-700 transition disabled:opacity-60">
                    {submitting ? 'Sending\u2026' : `Send to ${k ? k.first : 'us'}`}
                  </button>
                  <p className="text-[11px] text-foreground/55 mt-3 leading-relaxed">
                    Your details go to this site&rsquo;s Collaborators, our Real Estate Collaborator included, as our <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a> explains.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Fold 2: runners-up */}
        <div className="mt-14 lg:mt-20">
          <div className="editorial-eyebrow mb-3"><span className="editorial-rule" />Also a strong fit</div>
          <h2 className="font-serif text-3xl text-palm">Your two runners-up</h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-5">
            {match.runnersUp.map((r, i) => {
              const m = meta(r.slug);
              return (
                <div key={r.slug} className="bg-white border border-border flex flex-col">
                  <Link href={`/communities/${r.slug}`} className="relative block aspect-[16/10] overflow-hidden group">
                    {m.image && <img src={m.image} alt={`${r.name}, ${MARKET}`} className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-palm/80 to-transparent" />
                    {m.image && <AiCredit className="top-3 right-3" />}
                    <div className="absolute bottom-0 p-5">
                      <div className="text-[10px] uppercase tracking-[0.26em] text-gold">Runner-up {i + 1}</div>
                      <div className="font-serif text-2xl text-white mt-1">{r.name}</div>
                    </div>
                  </Link>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-sm text-foreground/75 leading-relaxed flex-1">{r.why}</p>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em]">
                      <Link href={`/communities/${r.slug}`} className="text-palm hover:text-terracotta-dark inline-flex items-center gap-1.5">See the community <ArrowRight size={13} /></Link>
                      {m.article && <Link href={m.article.href} className="text-palm hover:text-terracotta-dark">Buyer&rsquo;s guide</Link>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {k && (
            <div className="mt-6 bg-white border border-border p-4 sm:p-5">
              <KathyStrip k={k} placement="quiz_runners_up" />
            </div>
          )}
        </div>

        {/* Fold 3: share, retake, Kathy */}
        <div className="mt-14 lg:mt-20 bg-palm text-sand-50 p-6 sm:p-10 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-[11px] uppercase tracking-[0.26em] text-gold">Share this match</div>
            <p className="font-serif text-2xl mt-2 leading-snug">Send it to your spouse, family or advisor. The link opens on this result.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={onCopy} className="h-11 px-5 bg-gold text-palm text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2">
                {copied ? <><Check size={14} /> Copied</> : <><CopyIcon size={14} /> Copy link</>}
              </button>
              <a href={`sms:?&body=${encodeURIComponent(`${shareText} ${url}`)}`} onClick={() => trackEvent('quiz_result_share', { channel: 'sms' })} className="h-11 px-5 border border-white/40 text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 hover:bg-white hover:text-palm transition"><MessageSquare size={14} /> Text</a>
              <a href={`mailto:?subject=${encodeURIComponent(`My ${MARKET} community match: ${top.name}`)}&body=${encodeURIComponent(`${shareText}\n\n${url}\n\nvia ${SHARE_SITE}`)}`} onClick={() => trackEvent('quiz_result_share', { channel: 'email' })} className="h-11 px-5 border border-white/40 text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 hover:bg-white hover:text-palm transition"><MailIcon size={14} /> Email</a>
              <button type="button" onClick={onNative} className="sm:hidden h-11 px-5 border border-white/40 text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2"><Share2 size={14} /> More</button>
            </div>
            <div className="mt-6 flex flex-wrap gap-5 text-xs uppercase tracking-[0.16em] text-sand-50/75">
              <button type="button" onClick={back} className="inline-flex items-center gap-2 hover:text-white"><ArrowLeft size={14} /> Change an answer</button>
              <button type="button" onClick={restart} className="inline-flex items-center gap-2 hover:text-white"><RotateCcw size={14} /> Retake the quiz</button>
            </div>
          </div>
          <div className="border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8">
            <p className="text-sm text-sand-50/80 mb-4">Want to walk {top.name}? Talk with {k ? k.first : 'a local realtor'}.</p>
            <KathyStrip k={k} placement="quiz_share" dark />
          </div>
        </div>

        <p className="text-xs text-foreground/55 mt-8 italic">
          A match, not a recommendation to buy. Walk the community and verify what matters with a licensed California professional.
        </p>
      </div>
      {/* Phone: Kathy stays in reach on every scroll of the result */}
        {k && (
          <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-palm/95 backdrop-blur border-t border-gold/40 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <KathyStrip k={k} placement="quiz_result_bar" dark compact />
          </div>
        )}
      </div>
    );
  }

  // ---- QUESTION ------------------------------------------------------------
  const answered = answers[q.id];
  const hasImages = q.options.some((o) => o.image);
  return (
    <div className="container pt-32 lg:pt-40 pb-16 lg:pb-24">
    <div ref={topRef} className="max-w-4xl mx-auto pb-28 sm:pb-0">
      {/* Progress and back */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={back}
          aria-label="Back"
          className="h-11 w-11 shrink-0 rounded-full border border-border bg-white text-palm flex items-center justify-center hover:border-palm transition"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1">
          <div className="flex justify-between text-[11px] uppercase tracking-[0.22em] text-foreground/55">
            <span>{q.eyebrow}</span>
            <span>{step + 1} of {total}</span>
          </div>
          <div className="mt-2 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
            {quizQuestions.map((x, i) => (
              <div key={x.id} className="h-1.5 bg-border overflow-hidden rounded-full">
                <div className={`h-full bg-gold transition-all duration-500 ${i < step || (i === step && picked) ? 'w-full' : i === step ? 'w-1/3' : 'w-0'}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div key={q.id} className="quiz-fade">
        <h1 className="font-serif text-palm text-balance text-3xl md:text-[2.6rem] leading-[1.1] mt-8 sm:mt-10">{q.label}</h1>
        {q.note && <p className="text-sm text-foreground/60 mt-2">{q.note}</p>}

        <div className={`mt-7 grid gap-3 sm:gap-4 ${q.options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'} ${hasImages ? 'lg:grid-cols-4' : ''}`}>
          {q.options.map((o) => {
            const on = (picked || answered) === o.value;
            const Icon = ICONS[o.icon];
            if (o.image) {
              return (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => pick(o.value)}
                  aria-pressed={on}
                  className={`group relative text-left overflow-hidden aspect-[4/5] sm:aspect-[3/4] transition-all duration-200 active:scale-[0.98] ${on ? 'ring-[3px] ring-gold ring-offset-2 ring-offset-sand-50' : 'hover:-translate-y-0.5 hover:shadow-xl'}`}
                >
                  <img src={o.image} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-palm/95 via-palm/40 to-palm/0" />
                  <AiCredit className="top-2 right-2.5 !text-[8px]" />
                  {on && <span className="absolute top-2.5 left-2.5 h-7 w-7 rounded-full bg-gold text-palm flex items-center justify-center"><Check size={15} /></span>}
                  <span className="absolute bottom-0 inset-x-0 p-3.5 sm:p-5">
                    <span className="block font-serif text-white text-lg sm:text-xl leading-tight">{o.label}</span>
                    <span className="block text-[12px] sm:text-[13px] text-sand-50/80 leading-snug mt-1">{o.detail}</span>
                  </span>
                </button>
              );
            }
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => pick(o.value)}
                aria-pressed={on}
                className={`relative text-left p-4 sm:p-6 min-h-[150px] sm:min-h-[180px] flex flex-col border transition-all duration-200 active:scale-[0.98] ${on ? 'bg-palm border-palm text-sand-50 shadow-xl' : 'bg-white border-border hover:border-palm hover:-translate-y-0.5 hover:shadow-lg'}`}
              >
                <span className={`h-12 w-12 rounded-full flex items-center justify-center ${on ? 'bg-gold text-palm' : 'bg-sand-100 text-terracotta-dark'}`}>
                  {on ? <Check size={20} /> : Icon ? <Icon size={20} /> : null}
                </span>
                <span className={`block font-serif text-lg sm:text-xl leading-tight mt-auto pt-4 ${on ? 'text-white' : 'text-palm'}`}>{o.label}</span>
                <span className={`block text-[12px] sm:text-[13px] leading-snug mt-1 ${on ? 'text-sand-50/80' : 'text-foreground/60'}`}>{o.detail}</span>
              </button>
            );
          })}
        </div>
      </div>

      {error && <p className="text-sm text-destructive mt-4">{error}</p>}
      {scoring && <p className="text-sm text-foreground/60 mt-4">Finding your match&hellip;</p>}

      {/* Collaborator in the fold (desktop) */}
      <div className="hidden sm:block mt-10 border-t border-border pt-6">
        <KathyStrip k={k} placement="quiz_question" />
      </div>

      {/* Phone: one-handed bar with back and Kathy */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center gap-3">
          <button type="button" onClick={back} className="h-11 px-4 border border-border text-palm text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 shrink-0">
            <ArrowLeft size={15} /> Back
          </button>
          <KathyStrip k={k} placement="quiz_question_bar" compact className="flex-1 min-w-0" />
        </div>
      </div>
    </div>
    </div>
  );
}
