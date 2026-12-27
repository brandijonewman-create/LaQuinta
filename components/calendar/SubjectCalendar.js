'use client';

import { useEffect, useRef, useState } from 'react';

// The subject calendar page (Brandi Jo, Dec 27, 2026): a calendar grid on
// desktop, an agenda on phones, one subject a day. Subjects live in this
// site's calendar.json. The same component runs on all four calendar sites;
// colors come from the "theme" in that file, lettering from the site.
//
// "Email me this one" is the subscription list. Every site posts to the
// scottsdale project, which saves the reader and sends the emails.
const API = 'https://scottsdalegolflifestyle.com/api/calendar/subscribe';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const pad = (n) => String(n).padStart(2, '0');
const parts = (date) => date.split('-').map(Number);
const weekday = (date) => { const [y, m, d] = parts(date); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };
const longDate = (date) => { const [, m, d] = parts(date); return `${DAYS[weekday(date)]}, ${MONTHS[m - 1]} ${d}`; };

const CSS = `
.sc{color:var(--sc-navy);background:#fff;line-height:1.55;font-size:16px}
.sc *{box-sizing:border-box}
.sc h1,.sc h2,.sc h3,.sc p{margin:0}
.sc h1,.sc h2,.sc h3,.sc .sc-t{font-family:var(--sc-serif);font-weight:400;text-wrap:balance}
.sc button{font:inherit;color:inherit;cursor:pointer}
.sc :is(button,a,input,textarea):focus-visible{outline:3px solid var(--sc-gold);outline-offset:2px}
.sc-in{max-width:1184px;margin:0 auto}
.sc-pad{padding:clamp(28px,4vw,48px) clamp(20px,4vw,48px)}
.sc-hero{background:var(--sc-navy);color:#fff;border-bottom:8px solid var(--sc-gold);padding:clamp(44px,6vw,76px) clamp(20px,4vw,48px)}
.sc-hero .sc-in{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 60px}
.sc-hero h1{flex:1 1 520px;font-size:clamp(38px,5.4vw,68px);line-height:1.08;letter-spacing:-.02em;color:var(--sc-light)}
.sc-hero p{flex:0 1 400px;font-size:18px;color:#dce5ea}
.sc-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:22px}
.sc-month{display:flex;align-items:center;gap:12px}
.sc-month h2{font-size:clamp(26px,3vw,36px);min-width:7.8em;text-align:center}
.sc-arrow{width:46px;height:46px;border-radius:50%;border:2px solid var(--sc-gold);background:#fff;display:flex;align-items:center;justify-content:center}
.sc .sc-arrow:disabled{opacity:.35;cursor:default}
.sc-chips{display:flex;flex-wrap:wrap;gap:8px}
.sc-chip{min-height:44px;padding:0 16px;border-radius:22px;border:1px solid var(--sc-gold);background:#fff;font-weight:500;font-size:15px}
.sc-chip[aria-pressed=true]{background:var(--sc-gold)}
.sc-cal{border-top:4px solid var(--sc-gold);border-left:1px solid #c3ced4;display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}
.sc-wd{padding:10px 12px;border-right:1px solid #c3ced4;border-bottom:1px solid #c3ced4;font-size:14px;font-weight:600}
.sc-cell{position:relative;display:flex;min-height:132px;border-right:1px solid #c3ced4;border-bottom:1px solid #c3ced4}
.sc-cell.sc-none{background:#f4f6f7}
.sc-day{flex:1;min-width:0;padding:12px;text-align:left;display:flex;flex-direction:column;gap:6px;border:0;background:#fff}
.sc-day:hover{background:#f4f6f7}
.sc-num{font-family:var(--sc-serif);font-size:24px;line-height:1;color:var(--sc-dark)}
.sc-t{font-size:17px;line-height:1.28}
.sc-g{margin-top:auto;font-size:13px;color:#4b616e}
.sc-cell.sc-today .sc-num{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px;text-decoration-color:var(--sc-gold)}
.sc-dim{opacity:.22}
.sc [aria-expanded=true]{background:var(--sc-navy);color:#fff}
.sc [aria-expanded=true] .sc-num{color:var(--sc-light)}
.sc [aria-expanded=true] .sc-g{color:#dce5ea}
.sc-card{background:var(--sc-navy);color:#fff;padding:24px}
.sc-cell .sc-card{position:absolute;z-index:5;top:calc(100% - 1px);left:-1px;width:400px;box-shadow:0 18px 40px rgba(6,40,64,.28)}
.sc-cell.sc-right .sc-card{left:auto;right:-1px}
.sc-when{color:var(--sc-light);font-size:15px}
.sc-card h3{font-size:25px;line-height:1.22;margin:4px 0 8px}
.sc-card p+div,.sc-card h3+p{margin-bottom:18px;color:#dce5ea}
.sc-acts{display:flex;flex-wrap:wrap;gap:10px}
.sc .sc-btn{min-height:46px;padding:0 18px;border-radius:24px;border:1px solid var(--sc-gold);background:var(--sc-gold);color:var(--sc-navy);font-size:15px;font-weight:600;display:inline-flex;align-items:center;text-decoration:none}
.sc .sc-btn.sc-ghost{background:transparent;color:#fff}
.sc .sc-btn.sc-big{min-height:52px;padding:0 30px;border-radius:27px;font-size:17px}
.sc .sc-btn:disabled{opacity:.6}
.sc-list{display:none;border-top:4px solid var(--sc-gold);list-style:none;margin:0;padding:0}
.sc-list li{border-bottom:1px solid #c3ced4}
.sc-row{width:100%;min-height:62px;padding:10px 12px;text-align:left;display:flex;align-items:center;gap:14px;border:0;background:#fff}
.sc-row b{flex:none;width:54px;font-size:14px;font-weight:600;color:var(--sc-dark)}
.sc [aria-expanded=true] b{color:var(--sc-light)}
.sc-form{background:#f4f6f7;scroll-margin-top:104px;padding:clamp(44px,6vw,80px) clamp(20px,4vw,48px)}
.sc-form>.sc-in{display:flex;flex-wrap:wrap;gap:36px 80px}
.sc-lead{flex:1 1 320px}
.sc-lead h2,.sc-offer h2{font-size:clamp(30px,3.6vw,44px);line-height:1.15;margin-bottom:14px}
.sc-lead p{font-size:18px;max-width:40ch}
.sc-right-col{flex:1 1 480px;min-width:0}
.sc form{display:flex;flex-wrap:wrap;gap:18px}
.sc form label{flex:1 1 210px;display:flex;flex-direction:column;gap:6px;font-weight:500}
.sc form .sc-full{flex:1 1 100%}
.sc input,.sc textarea{width:100%;min-height:50px;padding:12px 14px;border:1px solid #7d919d;border-radius:6px;background:#fff;color:var(--sc-navy);font:inherit;font-weight:400;font-size:16px}
.sc-pick{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#fff;border:1px solid var(--sc-navy);border-radius:6px;padding:6px 6px 6px 16px}
.sc-x{width:44px;height:44px;border:0;background:transparent;display:flex;align-items:center;justify-content:center}
.sc-send{display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px}
.sc-send p{flex:1 1 260px;font-size:15px}
.sc-err{color:#a3261a;font-weight:600}
.sc-done{background:var(--sc-navy);color:#fff;border-radius:6px;padding:40px}
.sc-done h3{font-size:30px;margin-bottom:10px}
.sc-done p{margin-bottom:22px;font-size:17px;color:#dce5ea}
.sc [data-fold-host]{margin-top:32px}
.sc-trap{position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden}
.sc-offer{background:var(--sc-offer);color:#fff;border-top:8px solid var(--sc-gold);padding:clamp(44px,6vw,76px) clamp(20px,4vw,48px)}
.sc-offer .sc-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:28px 80px}
.sc-offer h2{color:var(--sc-light)}
.sc-offer p{font-size:18px;max-width:58ch}
.sc-offer .sc-in>div{flex:1 1 480px}
@media (min-width:768px){.sc-form{scroll-margin-top:130px}}
@media (max-width:899px){.sc-cal{display:none}.sc-list{display:block}.sc-list .sc-card{padding:8px 20px 24px}}
`;

function Arrow({ d }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={d} /></svg>;
}

export default function SubjectCalendar({ market, place, theme, entries, serif = 'var(--font-playfair), Georgia, serif' }) {
  const months = [...new Set(entries.map((e) => e.date.slice(0, 7)))].sort();
  const [m, setM] = useState(0);
  const [today, setToday] = useState('');
  const [open, setOpen] = useState('');
  const [group, setGroup] = useState('');
  const [pick, setPick] = useState(null); // { mode: 'subscribe' | 'idea', entry }
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const formRef = useRef(null);
  const trapRef = useRef(null);
  const openedAt = useRef(0);

  // Start on the current month, or the first month that has subjects.
  useEffect(() => {
    const now = new Date();
    const t = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    setToday(t);
    openedAt.current = Date.now();
    const i = months.indexOf(t.slice(0, 7));
    setM(i >= 0 ? i : (t > months[months.length - 1] ? months.length - 1 : 0));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(''); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const ym = months[m];
  const [y, mo] = parts(ym);
  const count = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const byDate = Object.fromEntries(entries.map((e) => [e.date, e]));
  const days = Array.from({ length: count }, (_, i) => { const date = `${ym}-${pad(i + 1)}`; return { date, entry: byDate[date] }; });
  const lead = weekday(`${ym}-01`);
  const tail = (7 - ((lead + count) % 7)) % 7;
  const groups = ['Home', 'Money', 'Real estate', 'Wellness', 'Drive and fly', 'Art and taste'].filter((g) => entries.some((e) => e.group === g));
  const subscribing = pick?.mode === 'subscribe';

  function go(mode, entry) {
    setPick({ mode, entry });
    setStatus('idle');
    setError('');
    setOpen('');
    // After the open card has closed and the form has changed shape.
    setTimeout(() => {
      formRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      formRef.current?.querySelector('input[name=name]')?.focus({ preventScroll: true });
    }, 50);
  }

  function step(n) { setM(m + n); setOpen(''); }

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus('sending');
    setError('');
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          market,
          mode: subscribing ? 'subscribe' : 'idea',
          subject: pick?.entry?.id || '',
          name: f.get('name'), email: f.get('email'), phone: f.get('phone') || '', business: f.get('business') || '', idea: f.get('idea') || '',
          ref_note: trapRef.current?.value || '',
          formElapsedMs: openedAt.current ? Date.now() - openedAt.current : null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || '');
      try { window.gtag?.('event', 'generate_lead', { lead_type: subscribing ? 'calendar_subscribe' : 'calendar_idea' }); } catch (_) { /* analytics only */ }
      setStatus('sent');
    } catch (err) {
      setError(err.message || 'That did not go through. Please try again.');
      setStatus('idle');
    }
  }

  const card = (entry) => (
    <div className="sc-card">
      <p className="sc-when">{longDate(entry.date)}</p>
      <h3>{entry.title}</h3>
      <p>{entry.line}</p>
      <div className="sc-acts">
        {entry.slug
          ? <a className="sc-btn" href={`/blog/${entry.slug}`}>Read the article</a>
          : <button type="button" className="sc-btn" onClick={() => go('subscribe', entry)}>Email me this one</button>}
        <button type="button" className="sc-btn sc-ghost" onClick={() => go('idea', entry)}>Share your expertise</button>
      </div>
    </div>
  );

  const vars = { '--sc-navy': theme.navy, '--sc-gold': theme.gold, '--sc-light': theme.light, '--sc-dark': theme.dark, '--sc-offer': theme.offer, '--sc-serif': serif };

  return (
    <div className="sc" style={vars}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <section className="sc-hero">
        <div className="sc-in">
          <h1>The Luxury Life, Day by Day</h1>
          <p>A new subject every day on living well in {place}. Choose a date to see more.</p>
        </div>
      </section>

      <section className="sc-pad" aria-label="Calendar">
        <div className="sc-in">
          {/* One block, so the Collaborator spots land around the calendar, never inside it. */}
          <div data-fold-skip>
          <div className="sc-bar">
            <div className="sc-month">
              <button type="button" className="sc-arrow" aria-label="Previous month" disabled={m === 0} onClick={() => step(-1)}><Arrow d="M11 3 5 9l6 6" /></button>
              <h2 aria-live="polite">{MONTHS[mo - 1]} {y}</h2>
              <button type="button" className="sc-arrow" aria-label="Next month" disabled={m === months.length - 1} onClick={() => step(1)}><Arrow d="m7 3 6 6-6 6" /></button>
            </div>
            <div className="sc-chips" role="group" aria-label="Show subjects about">
              {['', ...groups].map((g) => (
                <button key={g || 'all'} type="button" className="sc-chip" aria-pressed={group === g} onClick={() => { setGroup(g); setOpen(''); }}>{g || 'Everything'}</button>
              ))}
            </div>
          </div>

          <div className="sc-cal">
            {DAYS.map((d) => <div key={d} className="sc-wd">{d}</div>)}
            {Array.from({ length: lead }, (_, i) => <div key={`a${i}`} className="sc-cell sc-none" />)}
            {days.map(({ date, entry }, i) => (entry ? (
              <div key={date} className={`sc-cell${(lead + i) % 7 > 3 ? ' sc-right' : ''}${date === today ? ' sc-today' : ''}`}>
                <button type="button" className={`sc-day${group && entry.group !== group ? ' sc-dim' : ''}`} aria-expanded={open === date} onClick={() => setOpen(open === date ? '' : date)}>
                  <span className="sc-num">{i + 1}</span>
                  <span className="sc-t">{entry.title}</span>
                  <span className="sc-g">{entry.group}</span>
                </button>
                {open === date && card(entry)}
              </div>
            ) : <div key={date} className="sc-cell sc-none" />))}
            {Array.from({ length: tail }, (_, i) => <div key={`z${i}`} className="sc-cell sc-none" />)}
          </div>

          <ul className="sc-list">
            {days.filter(({ entry }) => entry && (!group || entry.group === group)).map(({ date, entry }) => (
              <li key={date}>
                <button type="button" className="sc-row" aria-expanded={open === date} onClick={() => setOpen(open === date ? '' : date)}>
                  <b>{DAYS[weekday(date)].slice(0, 3)} {parts(date)[2]}</b>
                  <span className="sc-t">{entry.title}</span>
                </button>
                {open === date && card(entry)}
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      <section className="sc-form" ref={formRef}>
        <div className="sc-in" data-fold-skip>
          <div className="sc-lead">
            <h2>{subscribing ? 'Get it the day it runs' : 'Share your expertise'}</h2>
            <p>{subscribing
              ? 'Your subject arrives by email the day we publish it. After that, one email a week with the subjects coming up.'
              : `We want to hear from the homeowners, private clubs and businesses who know ${place} best.`}</p>
          </div>
          <div className="sc-right-col">
            {status === 'sent' ? (
              <div className="sc-done" role="status">
                <h3>Thank you. We&rsquo;ll be in touch.</h3>
                <p>{subscribing ? 'Your article arrives by email the day it runs.' : 'Watch for our email about your idea and upcoming subjects.'}</p>
                <button type="button" className="sc-btn sc-ghost" onClick={() => { setStatus('idle'); setPick(null); }}>Back to the form</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                {pick?.entry && (
                  <div className="sc-pick sc-full">
                    <span><strong>{subscribing ? 'Email me about:' : 'My expertise on:'}</strong> {pick.entry.title}, {longDate(pick.entry.date).split(', ')[1]}</span>
                    <button type="button" className="sc-x" aria-label="Clear this subject" onClick={() => setPick(null)}><Arrow d="m4 4 10 10M14 4 4 14" /></button>
                  </div>
                )}
                <label>Name<input required name="name" autoComplete="name" maxLength={120} /></label>
                <label>Email<input required type="email" name="email" autoComplete="email" maxLength={200} /></label>
                {!subscribing && (
                  <>
                    <label>Phone (optional)<input type="tel" name="phone" autoComplete="tel" maxLength={40} /></label>
                    <label>Business or club (optional)<input name="business" autoComplete="organization" maxLength={160} /></label>
                    <label className="sc-full">Your idea<textarea required name="idea" rows={4} maxLength={3000} /></label>
                  </>
                )}
                <div className="sc-trap" aria-hidden="true"><label>Leave this field empty<input ref={trapRef} name="ref_note" tabIndex={-1} autoComplete="off" /></label></div>
                {error && <p className="sc-err sc-full" role="alert">{error}</p>}
                <div className="sc-send sc-full">
                  <button type="submit" className="sc-btn sc-big" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : subscribing ? 'Subscribe' : 'Submit'}</button>
                  <p>{subscribing
                    ? 'We share your contact information with our Collaborator in this category. Unsubscribe anytime.'
                    : 'We’ll email you about your idea and upcoming subjects. Unsubscribe anytime.'}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="sc-offer">
        <div className="sc-in">
          <div>
            <h2>Only one business per category</h2>
            <p>Become the Collaborator for yours. Your name and link go on every page and article in your category. Once a category is taken, it&rsquo;s taken.</p>
          </div>
          <a className="sc-btn sc-big" href="/join">See what&rsquo;s available</a>
        </div>
      </section>
    </div>
  );
}
