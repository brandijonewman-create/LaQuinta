'use client';

import { usePathname } from 'next/navigation';
import ContextualContactForm from './contextual-contact-form';
import { partner } from '@/lib/exclusive-partner';
import { communities, architects } from '@/lib/site-config';

// Pages that already contain their own primary form or would be inappropriate
// hosts for a contact form (legal pages, admin, downloads, API, etc.).
// The homepage ('/') carries the Real Estate Collaborator inquiry form as its single
// form, so the global buyer form is suppressed there.
const EXCLUDED_PATHS = [
  '/',
  '/community-quiz',
  '/home-valuation',
  '/privacy',
  '/terms',
  '/glossary',
  '/admin',
];
const EXCLUDED_PREFIXES = [
  '/api/',
  '/downloads/',
  '/collaborators',
  // The join page stays bare: profile and payment only (Brandi Jo, Dec 16, 2026).
  '/join',
  '/opengraph-image',
  '/og-image',
  '/robots',
  '/sitemap',
  // Gated detail pages carry their own LeadGate as the single form.
  '/guides/',
  '/market-reports/',
  // Articles carry their own inline Kathy form (Brandi Jo, Dec 19, 2026).
  '/blog/',
];

// True when this page shows the contact section above the footer.
export function hasContactSection(pathname) {
  const p = pathname || '/';
  return !EXCLUDED_PATHS.includes(p) && !EXCLUDED_PREFIXES.some((x) => p.startsWith(x));
}

// Where "Ask Kathy" goes: the form on this page, or the form on her profile
// page when this page has none (Brandi Jo, Dec 22, 2026: "I want everything
// that you click on to go somewhere").
export function contactHref(pathname) {
  const p = pathname || '/';
  if (p.startsWith('/blog/')) return '#ask-realtor-inline';
  return hasContactSection(p) ? '#contact' : '/kathy-schowe#contact';
}

// Given a pathname, produce a subject line for the contact form. The subject
// is what shows up on the page ("Interested in The Madison Club?") and in the
// welcome-package email.
function deriveSubject(pathname) {
  if (!pathname || pathname === '/') return 'La Quinta golf real estate';

  // /communities/[slug]
  const cm = pathname.match(/^\/communities\/([^/]+)/);
  if (cm) {
    const c = communities.find((x) => x.slug === cm[1]);
    return c ? c.name : 'La Quinta golf communities';
  }
  if (pathname === '/communities') return 'La Quinta golf communities';

  // /architects/[slug]
  const am = pathname.match(/^\/architects\/([^/]+)/);
  if (am) {
    const a = architects.find((x) => x.slug === am[1]);
    return a ? `${a.name}'s La Quinta courses` : 'La Quinta course architects';
  }
  if (pathname === '/architects') return 'La Quinta course architects';

  if (pathname.startsWith('/blog')) return 'La Quinta golf real estate';
  if (pathname.startsWith('/guides')) return 'the La Quinta buyer\u2019s guide';
  if (pathname.startsWith('/market-reports')) return 'La Quinta market context';
  if (pathname === '/homes-for-sale' || pathname.startsWith('/homes-for-sale/'))
    return 'La Quinta homes for sale';
  if (pathname === '/desert-lifestyle-map') return 'La Quinta lifestyle';
  if (pathname === '/compare') return 'comparing La Quinta clubs';
  if (pathname === '/golf-clubs') return 'La Quinta private clubs';
  if (pathname.startsWith('/property-spotlight')) return 'this property';
  if (pathname === '/about') return 'La Quinta golf real estate';

  return 'La Quinta golf real estate';
}

// Layout-level global contact section. Renders on every content page, hidden
// on excluded routes. The subject auto-derives from the pathname so buyers
// see contextual copy ("Interested in The Madison Club?") without any
// per-page wiring.
export default function GlobalContactSection() {
  const pathname = usePathname() || '/';

  if (!hasContactSection(pathname)) return null;

  const subject = deriveSubject(pathname);
  return (
    <div id="contact" className="scroll-mt-24">
      <ContextualContactForm subject={subject} realtor={partner.status === 'signed' ? partner.signed : undefined} />
    </div>
  );
}
