// Shared realtor contact data for the Decision Brief, the sliding desktop
// panel and the pinned phone bar (Brandi Jo, Dec 19, 2026).
// Realtors are free; no tracking. We never speak for the realtor: no reply
// times or promises, only their own published facts and contact.
import { partner } from '@/lib/exclusive-partner';
import { site } from '@/lib/site-config';

export function realtorContact(brief) {
  const r = partner.status === 'signed' ? partner.signed : null;
  if (!r) return null;
  const digits = (r.phone || '').replace(/[^\d]/g, '');
  const first = r.name.split(' ')[0];
  const topic = brief?.topic || 'homes in La Quinta';
  const question = brief?.ask || `I have a question about ${topic}.`;
  const body = `Hi ${first}, I found you on ${site.name}. ${question}`;
  return {
    name: r.name,
    first,
    brokerage: r.brokerage,
    license: r.license,
    phone: r.phone || null,
    sms: digits ? `sms:+1${digits.slice(-10)}?&body=${encodeURIComponent(body)}` : null,
    tel: digits ? `tel:+1${digits.slice(-10)}` : null,
    homes: r.idxUrl || r.website || null,
    // Hosted on our own site; the brokerage copy does not load reliably (Dec 19, 2026).
    photo: '/partner/kathy-schowe.jpg',
    topic,
  };
}
