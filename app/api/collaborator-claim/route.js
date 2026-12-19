// POST /api/collaborator-claim: Founding Collaborator category claim
// (network offer, Dec 5, 2026). Saves the claim to the leads collection as
// type 'collaborator-claim' and emails OWNER_EMAIL. Nothing is charged here:
// the category is confirmed open by hand, then the checkout link is emailed.
// Portable across market repos: needs MONGO_URL (or MONGODB_URI) and DB_NAME,
// plus RESEND_API_KEY, RESEND_FROM and OWNER_EMAIL for the alert.

import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { Resend } from 'resend';

export const dynamic = 'force-dynamic';

const URI = process.env.MONGO_URL || process.env.MONGO_MONGODB_URI || process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME;
let clientPromise = null;
async function leads() {
  if (!clientPromise) clientPromise = new MongoClient(URI).connect();
  return (await clientPromise).db(DB_NAME).collection('leads');
}

const clean = (v, n = 300) => (v == null ? '' : String(v)).trim().slice(0, n);
const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export async function POST(request) {
  let body = {};
  try { body = await request.json(); } catch { return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 }); }
  if (clean(body._hp)) return NextResponse.json({ ok: true });

  const claim = {
    name: clean(body.name, 160),
    businessName: clean(body.businessName, 200),
    category: clean(body.category, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 50),
    website: clean(body.website, 300),
    plan: body.plan === 'annual' ? 'annual' : 'monthly',
    notes: clean(body.notes, 3000),
    sourcePath: clean(body.sourcePath, 300),
  };
  if (!claim.name || !claim.businessName || !claim.category || !claim.email) {
    return NextResponse.json({ ok: false, error: 'Please add your name, business name, category and email.' }, { status: 400 });
  }
  if (!isEmail(claim.email)) return NextResponse.json({ ok: false, error: 'Please check your email address.' }, { status: 400 });

  const host = request.headers.get('host') || '';
  try {
    await (await leads()).insertOne({
      type: 'collaborator-claim',
      status: 'pending',
      payload: claim,
      meta: { host, ip: request.headers.get('x-forwarded-for') || '', userAgent: request.headers.get('user-agent') || '' },
      createdAt: new Date(),
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'We could not save your claim. Please try again.' }, { status: 500 });
  }

  const key = process.env.RESEND_API_KEY, from = process.env.RESEND_FROM, owner = process.env.OWNER_EMAIL;
  if (key && from && owner) {
    const rows = [['Business', claim.businessName], ['Category', claim.category], ['Plan', claim.plan === 'annual' ? '$1,990 a year' : '$199 a month'], ['Email', claim.email], ['Phone', claim.phone], ['Website', claim.website], ['Site', host], ['Notes', claim.notes]]
      .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#777;vertical-align:top">${k}</td><td style="padding:6px 0">${esc(v)}</td></tr>`).join('');
    try {
      await new Resend(key).emails.send({
        from, to: [owner], reply_to: claim.email,
        subject: `Category claim: ${claim.category}, ${claim.businessName} (${host})`,
        html: `<div style="font-family:Arial,sans-serif;font-size:14px"><p><strong>${esc(claim.name)}</strong> claimed a Founding Collaborator category. Confirm the category is open, then email the checkout link.</p><table>${rows}</table></div>`,
      });
    } catch { /* the claim is saved; the alert fails soft */ }
  }
  return NextResponse.json({ ok: true });
}
