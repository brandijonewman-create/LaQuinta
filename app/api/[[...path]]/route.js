import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { readFile } from 'fs/promises';
import pathLib from 'path';
import { quizCollection, valuationCollection, leadCollection } from '@/lib/mongodb';
import { scoreQuiz, quizQuestions } from '@/lib/quiz-matcher';
import { getMagnet } from '@/lib/lead-magnets';
import { sendQuizLeadOwnerEmail, sendQuizLeadConfirmationEmail, sendCollaboratorApplicationEmail, sendContactWelcomeEmail, sendContactPartnerEmail, sendRealEstateLeadEmail } from '@/lib/email';
import { rateLimit, maybePrune } from '@/lib/rate-limit';
import { site } from '@/lib/site-config';

const SITE_URL = String(site.url || 'https://laquintagolflifestyle.com').replace(/\/$/, '');

const PASSPHRASE = process.env.LEADS_ACCESS_KEY || process.env.LEAD_RETRIEVAL_PASSPHRASE || '';
const CSV_KEY = process.env.LEADS_ACCESS_KEY || '';
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || '';

// Gated downloads: PDFs live in /private/downloads (never public) and are
// served only to a visitor holding the id of a lead saved for that file in
// the last 30 days (long enough for the emailed re-download link).
const DOWNLOAD_DIR = pathLib.join(process.cwd(), 'private', 'downloads');
const DOWNLOAD_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;
function gatedDownloadUrl(slug, leadId) {
  return `/api/files/${encodeURIComponent(slug)}?lead=${encodeURIComponent(leadId)}`;
}

const json = (body, init = {}) => NextResponse.json(body, init);
const err  = (msg, status = 400) => json({ ok: false, error: msg }, { status });

// Wrap rateLimit so a 429 short-circuits with a consistent shape and a
// Retry-After header the browser can act on.
function limit(request, opts) {
  maybePrune();
  const r = rateLimit(request, opts);
  if (r.ok) return null;
  return json(
    { ok: false, error: r.error },
    { status: 429, headers: { 'Retry-After': String(r.retryAfter) } }
  );
}

// Honeypot: real humans never fill this field. Bots that scrape and submit
// forms typically do. If it's populated we return a 200-OK-ish shape so the
// bot thinks it succeeded, but we never persist anything.
function isHoneypotTripped(body) {
  return Boolean(cleanString(body?.website) || cleanString(body?._hp));
}

function cleanString(v, max = 500) {
  if (typeof v !== 'string') return '';
  return v.trim().slice(0, max);
}
function isEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s || ''); }
async function readJson(request) { try { return await request.json(); } catch { return {}; } }
async function clientMeta(request) {
  return {
    ip:        request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
    userAgent: request.headers.get('user-agent') || null,
    referer:   request.headers.get('referer') || null,
  };
}

// ---- POST /api/leads/gate, universal per-asset lead gate ----
async function handleLeadsGate(request) {
  const rl = limit(request, { bucket: 'leads-gate', limit: 5, windowMs: 60 * 60 * 1000 });
  if (rl) return rl;

  const body = await readJson(request);
  if (isHoneypotTripped(body)) return json({ ok: true, honey: true });

  const name = cleanString(body?.name, 160);
  const email = cleanString(body?.email, 200);
  const phone = cleanString(body?.phone, 50);
  const assetSlug = cleanString(body?.assetSlug, 200);
  const assetTitle = cleanString(body?.assetTitle, 300);
  const downloadUrl = cleanString(body?.downloadUrl, 500);

  if (!name || !email || !phone) return err('Name, email, and phone are required.');
  if (!isEmail(email)) return err('Invalid email.');

  const doc = {
    id: randomUUID(),
    type: 'gated-asset',
    source: assetSlug || 'unknown',
    createdAt: new Date().toISOString(),
    payload: { name, email, phone, assetSlug, assetTitle, downloadUrl },
    meta: await clientMeta(request),
  };
  try { await (await leadCollection()).insertOne(doc); } catch { return err('Database error.', 500); }

  // Awaited: on Vercel, work left running after the response can be stopped.
  const sent = await sendRealEstateLeadEmail({ kind: 'download', name, email, phone, rows: [['Download', assetTitle || assetSlug]] }).catch((e) => ({ ok: false, error: e?.message }));
  console.log('[email/gate]', sent);

  // Market report PDFs are generated per ZIP and served only with this lead id.
  const report = /^market-report:(\d{5})-q3-2026$/.exec(assetSlug);
  if (report) {
    return json({ ok: true, id: doc.id, downloadUrl: `/api/market-report-pdf/${report[1]}?lead=${encodeURIComponent(doc.id)}` });
  }
  return json({ ok: true, id: doc.id });
}

// ---- POST /api/collaborate, realtor collaborator application ----
async function handleCollaborate(request) {
  const rl = limit(request, { bucket: 'collaborate', limit: 3, windowMs: 60 * 60 * 1000 });
  if (rl) return rl;

  const body = await readJson(request);
  // Honeypot: dedicated hidden field (never `website` here, that's a real
  // broker-site field on the collaborator form).
  if (cleanString(body?._hp)) return json({ ok: true, honey: true });

  const name = cleanString(body?.name, 160);
  const email = cleanString(body?.email, 200);
  const phone = cleanString(body?.phone, 50);
  const brokerage = cleanString(body?.brokerage, 200);
  const dreLicense = cleanString(body?.dreLicense, 60);
  const yearsActive = cleanString(body?.yearsActive, 30);
  const website = cleanString(body?.website, 300);
  const notes = cleanString(body?.notes, 4000);
  const specialties = Array.isArray(body?.specialties)
    ? body.specialties.filter((s) => typeof s === 'string').slice(0, 12).map((s) => cleanString(s, 80))
    : [];
  const agree = !!body?.agree;

  if (!name || !email || !brokerage || !dreLicense) return err('Name, email, brokerage, and DRE license number are required.');
  if (!isEmail(email)) return err('Invalid email.');
  if (!agree) return err('Please confirm California licensure.');

  const doc = {
    id: randomUUID(),
    type: 'collaborator',
    source: 'collaborate-page',
    createdAt: new Date().toISOString(),
    payload: { name, email, phone, brokerage, dreLicense, yearsActive, website, specialties, notes },
    meta: await clientMeta(request),
  };
  try { await (await leadCollection()).insertOne(doc); } catch { return err('Database error.', 500); }

  // Fire-and-forget owner notification (fails soft if Resend not configured)
  try {
    await sendCollaboratorApplicationEmail({
      name, email, phone, brokerage, dreLicense, yearsActive, website, specialties, notes,
    });
  } catch (_) { /* fail soft */ }

  return json({ ok: true, id: doc.id });
}

// ---- POST /api/quiz/gate, gate the quiz result behind a lead capture.
// Called from the community-quiz flow between "last question answered" and
// "result shown". Persists the lead into the leads collection so it lands
// in /admin/leads, then returns the score payload so the client can reveal
// the match.
async function handleQuizGate(request) {
  const rl = limit(request, { bucket: 'quiz-gate', limit: 5, windowMs: 60 * 60 * 1000 });
  if (rl) return rl;

  const body = await readJson(request);
  if (isHoneypotTripped(body)) {
    // Silently succeed but still score, so the honey caller doesn't infer
    // the gate exists.
    const answers = (body?.answers && typeof body.answers === 'object') ? body.answers : {};
    const result = scoreQuiz(answers);
    return json({ ok: true, honey: true, ...result });
  }

  // Dec 21, 2026 redesign: three questions, no phone (name, email, where
  // they are moving from). Older clients sent first and last name and a ZIP;
  // both shapes still work.
  const firstName = cleanString(body?.firstName, 120);
  const lastName  = cleanString(body?.lastName, 120);
  const fullName  = cleanString(body?.name, 200) || `${firstName} ${lastName}`.trim();
  const email     = cleanString(body?.email, 200);
  const phone     = cleanString(body?.phone, 60); // legacy only
  const zip       = cleanString(body?.zip, 15);   // legacy only
  const movingFrom = cleanString(body?.movingFrom, 200) || zip;
  const answers   = (body?.answers && typeof body.answers === 'object') ? body.answers : {};

  if (!fullName) return err('Please add your name.');
  if (!isEmail(email)) return err('Please add a valid email.');
  if (!movingFrom) return err('Please tell us where you are moving from.');

  // Score first (deterministic, safe to precompute) so we can attach the
  // top match to the lead doc for at-a-glance triage in the admin table.
  const result = scoreQuiz(answers);
  const answerText = quizQuestions
    .filter((q) => answers[q.id])
    .map((q) => [q.label, q.options.find((o) => o.value === answers[q.id])?.label || answers[q.id]]);

  const submission = {
    id: randomUUID(),
    type: 'quiz-gate',
    source: 'community-quiz',
    createdAt: new Date().toISOString(),
    // Top-level shorthand fields (what the admin table renders)
    name:  fullName,
    email,
    phone,
    subject: result?.top?.name || 'Community quiz',
    message: `Quiz: matched to ${result?.top?.name || '-'}. Runners-up: ${(result?.runnersUp || []).map((r) => r.name).join(', ') || '-'}. Moving from: ${movingFrom}.`,
    // Full structured record
    payload: {
      name: fullName, firstName, lastName, email, phone, movingFrom, zip,
      match:      result?.top || null,
      runnersUp:  result?.runnersUp || [],
      answers,
    },
    meta: await clientMeta(request),
  };

  try {
    await (await leadCollection()).insertOne(submission);
  } catch {
    return err('Database error.', 500);
  }

  // Straight to OWNER_EMAIL and the Real Estate Collaborator, awaited.
  const sent = await sendRealEstateLeadEmail({
    kind: 'community quiz', name: fullName, email, phone,
    rows: [
      ['Matched community', result?.top?.name],
      ['Runners-up', (result?.runnersUp || []).map((r) => r.name).join(', ')],
      ['Moving from', movingFrom],
      ...answerText,
    ],
  }).catch((e) => ({ ok: false, error: e?.message }));
  console.log('[email/quiz-gate]', sent);

  return json({ ok: true, id: submission.id, ...result });
}

// ---- POST /api/quiz/score, score-only, no persistence ----
async function handleQuizScore(request) {
  const rl = limit(request, { bucket: 'quiz-score', limit: 30, windowMs: 60 * 60 * 1000 });
  if (rl) return rl;

  const body = await readJson(request);
  const answers = body?.answers || {};
  const result = scoreQuiz(answers);
  return json({ ok: true, ...result });
}

// ---- POST /api/quiz, legacy persistence (kept for back-compat) ----
async function handleQuiz(request) {
  const rl = limit(request, { bucket: 'quiz', limit: 10, windowMs: 60 * 60 * 1000 });
  if (rl) return rl;

  const body = await readJson(request);
  const answers = body?.answers || {};
  if (typeof answers !== 'object' || Array.isArray(answers)) return err('Invalid answers payload.');
  const result = scoreQuiz(answers);
  const submission = {
    id: randomUUID(),
    type: 'quiz',
    createdAt: new Date().toISOString(),
    answers,
    results: [result.top, ...result.runnersUp],
    email: cleanString(body?.email, 200) || null,
    name: cleanString(body?.name, 120) || null,
    meta: await clientMeta(request),
  };
  if (submission.email && !isEmail(submission.email)) return err('Invalid email.');
  try { await (await quizCollection()).insertOne(submission); } catch { return err('Database error.', 500); }
  // A quiz with an email is a lead: alert the Publisher and the Real Estate
  // Collaborator (Dec 20, 2026). Before this it was saved with no alert.
  if (submission.email) {
    const sent = await sendRealEstateLeadEmail({
      kind: 'quiz', name: submission.name, email: submission.email,
      rows: [['Top match', String(result.top?.name || result.top || '')]],
    }).catch((e) => ({ ok: false, error: e?.message }));
    console.log('[email/quiz]', sent);
  }
  return json({ ok: true, id: submission.id, results: submission.results });
}

// ---- POST /api/valuation ----
async function handleValuation(request) {
  const body = await readJson(request);
  for (const f of ['address', 'email', 'name']) if (!cleanString(body?.[f])) return err(`Missing field: ${f}`);
  const email = cleanString(body.email, 200);
  if (!isEmail(email)) return err('Invalid email.');
  const submission = {
    id: randomUUID(), type: 'valuation', createdAt: new Date().toISOString(),
    address: cleanString(body.address, 500), name: cleanString(body.name, 120), email,
    phone: cleanString(body.phone, 60), community: cleanString(body.community, 120),
    sqft: cleanString(body.sqft, 30), beds: cleanString(body.beds, 30), baths: cleanString(body.baths, 30),
    notes: cleanString(body.notes, 2000), meta: await clientMeta(request),
  };
  try { await (await valuationCollection()).insertOne(submission); } catch { return err('Database error.', 500); }
  const sent = await sendRealEstateLeadEmail({
    kind: 'home valuation', name: submission.name, email, phone: submission.phone,
    rows: [['Address', submission.address], ['Community', submission.community], ['Square feet', submission.sqft], ['Beds', submission.beds], ['Baths', submission.baths], ['Notes', submission.notes]],
  }).catch((e) => ({ ok: false, error: e?.message }));
  console.log('[email/valuation]', sent);
  return json({ ok: true, id: submission.id });
}

// ---- POST /api/leads, legacy generic lead capture ----
async function handleLeadCapture(request) {
  const body = await readJson(request);
  const email = cleanString(body?.email, 200);
  const name  = cleanString(body?.name, 120);
  const magnet = cleanString(body?.magnet, 120);
  if (!isEmail(email)) return err('Invalid email.');
  if (!magnet) return err('Missing magnet slug.');
  const submission = { id: randomUUID(), type: 'lead_magnet', createdAt: new Date().toISOString(), magnet, email, name, meta: await clientMeta(request) };
  try { await (await leadCollection()).insertOne(submission); } catch { return err('Database error.', 500); }
  // Alert the Publisher and the Real Estate Collaborator (Dec 20, 2026).
  const sent = await sendRealEstateLeadEmail({ kind: 'guide download', name, email, rows: [['Download', magnet]] })
    .catch((e) => ({ ok: false, error: e?.message }));
  console.log('[email/lead_magnet]', sent);
  return json({ ok: true, id: submission.id });
}

// ---- POST /api/leads/magnet, NEW quiz-magnet funnel ----
async function handleLeadsMagnet(request) {
  const rl = limit(request, { bucket: 'leads-magnet', limit: 5, windowMs: 60 * 60 * 1000 });
  if (rl) return rl;

  const body = await readJson(request);
  if (isHoneypotTripped(body)) return json({ ok: true, honey: true });

  const slug    = cleanString(body?.slug, 120);
  const name    = cleanString(body?.name, 120);
  const email   = cleanString(body?.email, 200);
  const phone   = cleanString(body?.phone, 60);
  const community = cleanString(body?.community, 200);
  const source = cleanString(body?.source, 60) || 'community-quiz';
  const quizAnswers = (body?.quizAnswers && typeof body.quizAnswers === 'object') ? body.quizAnswers : {};
  const runnersUp = Array.isArray(body?.runnersUp) ? body.runnersUp.map((s) => cleanString(s, 200)) : [];

  if (!slug)          return err('Missing slug.');
  const magnet = getMagnet(slug);
  if (!magnet)        return err('Unknown magnet.');
  if (!name)          return err('Missing name.');
  if (!isEmail(email))return err('Invalid email.');
  if (!phone) return err('Missing phone.');

  const submission = {
    id: randomUUID(),
    type: 'quiz-magnet',
    createdAt: new Date().toISOString(),
    slug, source,
    payload: { name, email, phone, community, quizAnswers, runnersUp },
    meta: await clientMeta(request),
  };
  try { await (await leadCollection()).insertOne(submission); } catch { return err('Database error.', 500); }

  const downloadUrl = gatedDownloadUrl(slug, submission.id);

  // Awaited: on Vercel, work left running after the response can be stopped.
  await Promise.allSettled([
    sendQuizLeadOwnerEmail({ name, email, phone, matchedCommunity: community, runnersUp, quizAnswers }),
    sendQuizLeadConfirmationEmail({ name, email, matchedCommunity: community, downloadUrl, baseUrl: BASE_URL }),
  ]).then((res) => {
    res.forEach((r, i) => {
      const which = i === 0 ? 'owner' : 'confirmation';
      if (r.status === 'fulfilled') console.log(`[email/${which}]`, r.value);
      else                          console.log(`[email/${which}] rejected`, r.reason);
    });
  });

  return json({ ok: true, downloadUrl });
}

// ---- POST /api/contact, universal contextual contact form ---------------
// Fields:  name (req), email (req), phone (opt), message (opt),
//          subject (req, page context, e.g. "The Madison Club"),
//          page   (opt, pathname the buyer was on)
//          website (honeypot; MUST be empty)
// Behavior:
//   1) validate + honeypot
//   2) insert `type: 'contact'` document into `leads` collection
//   3) fire-and-forget welcome email to the buyer + notification to OWNER_EMAIL
async function handleContact(request) {
  const rl = limit(request, { bucket: 'contact', limit: 5, windowMs: 60 * 60 * 1000 });
  if (rl) return rl;

  const body = await readJson(request);
  // Honeypot: real humans never fill this field.
  if (isHoneypotTripped(body)) return json({ ok: true, honey: true });

  const name    = cleanString(body?.name, 120);
  const email   = cleanString(body?.email, 200);
  const phone   = cleanString(body?.phone, 60);
  const message = cleanString(body?.message, 4000);
  const subject = cleanString(body?.subject, 200) || 'La Quinta golf real estate';
  const page    = cleanString(body?.page, 500);

  if (!name)  return err('Please add your name.');
  if (!isEmail(email)) return err('Please add a valid email.');

  const submission = {
    id: randomUUID(),
    type: 'contact',
    createdAt: new Date().toISOString(),
    name, email, phone, message, subject, page,
    meta: await clientMeta(request),
  };
  try { await (await leadCollection()).insertOne(submission); }
  catch { return err('Database error.', 500); }

  await Promise.allSettled([
    sendContactWelcomeEmail({ name, email, subject, message, baseUrl: BASE_URL }),
    sendContactPartnerEmail({ name, email, phone, subject, message, page, baseUrl: BASE_URL }),
  ]).then((res) => {
    res.forEach((r, i) => {
      const which = i === 0 ? 'contact/welcome' : 'contact/partner';
      if (r.status === 'fulfilled') console.log(`[email/${which}]`, r.value);
      else                          console.log(`[email/${which}] rejected`, r.reason);
    });
  });

  return json({ ok: true, id: submission.id });
}


function isDottedGmailBot(email) {
  const [local, domain] = String(email || '').toLowerCase().split('@');
  if (domain !== 'gmail.com' && domain !== 'googlemail.com') return false;
  return (local.match(/\./g) || []).length >= 4;
}

// ---- POST /api/listings-alert, new golf homes alert (Dec 20, 2026) ----
// One email box on every page. Saves the buyer to the leads collection
// (type 'listings-alert', the La Quinta buyers list) and sends the request to
// OWNER_EMAIL plus the signed Real Estate Collaborator.
async function handleListingsAlert(request) {
  const rl = limit(request, { bucket: 'listings-alert', limit: 5, windowMs: 60 * 60 * 1000 });
  if (rl) return rl;

  const body = await readJson(request);
  if (isHoneypotTripped(body)) return json({ ok: true, honey: true });

  const name = cleanString(body?.name, 200);
  const email = cleanString(body?.email, 200);
  const movingFrom = cleanString(body?.movingFrom, 200);
  const community = cleanString(body?.community, 200);
  const page = cleanString(body?.page, 500);
  if (!isEmail(email)) return err('Please add a valid email.');
  // Bot filter (Dec 22, 2026): spam bots sign up with Gmail addresses broken
  // up by dots (a.xa.g.a.ga.ge@gmail.com). Gmail ignores the dots, so bots use
  // them to make one inbox look like many. Four or more dots in a Gmail name
  // is a bot: answer like a success, save nothing, send nothing.
  if (isDottedGmailBot(email)) return json({ ok: true });

  const place = community || 'La Quinta (any golf community)';
  const doc = {
    id: randomUUID(),
    type: 'listings-alert',
    source: page || 'unknown',
    createdAt: new Date().toISOString(),
    name,
    email,
    subject: `New golf homes: ${place}`,
    payload: { name, email, movingFrom, community, page },
    meta: await clientMeta(request),
  };
  try { await (await leadCollection()).insertOne(doc); } catch { return err('Database error.', 500); }

  const pageUrl = `${SITE_URL}${page && page.startsWith('/') ? page : '/'}`;
  const signedUpOn = !page || page === '/' ? `Home page (${pageUrl})` : pageUrl;
  const sent = await sendRealEstateLeadEmail({
    kind: 'golf homes alert', name, email, phone: '',
    intro: `${name || 'A buyer'} wants new golf home listings at ${place}. Reply to this email to reach them directly.`,
    estimate: false,
    rows: [['Wants new golf homes at', place], ['Moving from', movingFrom], ['Signed up on', signedUpOn]],
  }).catch((e) => ({ ok: false, error: e?.message }));
  console.log('[email/listings-alert]', sent);

  return json({ ok: true, id: doc.id });
}

// ---- GET /api/leads, admin retrieval (legacy passphrase) ----
async function handleLeadRetrieval(request) {
  const url = new URL(request.url);
  const key = url.searchParams.get('key') || '';
  if (!PASSPHRASE || key !== PASSPHRASE) return err('Unauthorized.', 401);
  try {
    const limit = Math.min(parseInt(url.searchParams.get('limit') || '500', 10), 2000);
    const [quiz, valuation, leads] = await Promise.all([
      (await quizCollection()).find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(limit).toArray(),
      (await valuationCollection()).find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(limit).toArray(),
      (await leadCollection()).find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(limit).toArray(),
    ]);
    return json({ ok: true, counts: { quiz: quiz.length, valuation: valuation.length, leadMagnet: leads.length }, quiz, valuation, leadMagnet: leads });
  } catch { return err('Database error.', 500); }
}

// ---- GET /api/leads/export.csv, LEADS_ACCESS_KEY-gated CSV export ----
async function handleLeadsExportCsv(request) {
  const url = new URL(request.url);
  const key = url.searchParams.get('key') || '';
  if (!CSV_KEY || key !== CSV_KEY) return new Response('Unauthorized', { status: 401 });
  try {
    const docs = await (await leadCollection()).find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(5000).toArray();
    const cols = ['createdAt','type','source','slug','name','email','phone','community','runnersUp','quizAnswers','ip','userAgent','referer'];
    const esc = (v) => {
      if (v == null) return '';
      const s = typeof v === 'object' ? JSON.stringify(v) : String(v);
      return '"' + s.replace(/"/g, '""') + '"';
    };
    const rows = [cols.join(',')];
    for (const d of docs) {
      const p = d.payload || {};
      const m = d.meta || {};
      rows.push([
        d.createdAt, d.type, d.source || '', d.slug || d.magnet || '',
        p.name || d.name || '', p.email || d.email || '', p.phone || '',
        p.community || '',
        Array.isArray(p.runnersUp) ? p.runnersUp.join(' | ') : '',
        p.quizAnswers || d.answers || '',
        m.ip || '', m.userAgent || '', m.referer || '',
      ].map(esc).join(','));
    }
    return new Response(rows.join('\n'), {
      status: 200,
      headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="leads.csv"' },
    });
  } catch { return new Response('Database error', { status: 500 }); }
}

// ---- GET /api/files/<slug>?lead=<id>, gated lead magnet PDF ----
async function handleGatedFile(request, slug) {
  const magnet = getMagnet(slug);
  const back = new URL(magnet ? `/downloads/${slug}` : '/downloads', request.url);
  if (!magnet) return NextResponse.redirect(back, 302);
  const leadId = cleanString(new URL(request.url).searchParams.get('lead'), 100);
  if (!leadId) return NextResponse.redirect(back, 302);
  const since = new Date(Date.now() - DOWNLOAD_WINDOW_MS).toISOString();
  let lead = null;
  try {
    lead = await (await leadCollection()).findOne({ id: leadId, type: 'quiz-magnet', slug, createdAt: { $gte: since } });
  } catch { return new Response('Database error', { status: 500 }); }
  if (!lead) return NextResponse.redirect(back, 302);
  let file;
  try { file = await readFile(pathLib.join(DOWNLOAD_DIR, pathLib.basename(magnet.file))); }
  catch { return new Response('File not found', { status: 404 }); }
  return new Response(file, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${pathLib.basename(magnet.file)}"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

// ---- Router ----
export async function GET(request, { params }) {
  const path = (params?.path || []).join('/');
  if (path === '')                  return json({ ok: true, service: 'La Quinta Golf Lifestyle API', endpoints: ['POST /api/contact','POST /api/quiz/score','POST /api/quiz','POST /api/valuation','POST /api/leads','POST /api/leads/magnet','POST /api/leads/gate','POST /api/collaborate','GET /api/leads?key=...','GET /api/leads/export.csv?key=...'] });
  if (path === 'leads')             return handleLeadRetrieval(request);
  if (path === 'leads/export.csv')  return handleLeadsExportCsv(request);
  if (path.startsWith('files/'))    return handleGatedFile(request, path.slice('files/'.length));
  return err('Not found.', 404);
}
export async function POST(request, { params }) {
  const path = (params?.path || []).join('/');
  switch (path) {
    case 'quiz/score':    return handleQuizScore(request);
    case 'quiz/gate':     return handleQuizGate(request);
    case 'quiz':          return handleQuiz(request);
    case 'valuation':     return handleValuation(request);
    case 'leads':         return handleLeadCapture(request);
    case 'leads/magnet':  return handleLeadsMagnet(request);
    case 'leads/gate':    return handleLeadsGate(request);
    case 'collaborate':   return handleCollaborate(request);
    case 'contact':       return handleContact(request);
    case 'listings-alert': return handleListingsAlert(request);
    default:              return err(`POST /api/${path} not implemented.`, 404);
  }
}
