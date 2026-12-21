// Collaborator profile pages (Brandi Jo, Dec 21, 2026: "we're here to make
// sure that Kathy is promoted"). One page per Collaborator at the site root,
// the name in hyphens: /kathy-schowe, /cactus-ridge-insurance.
//
// To add a Collaborator: append one entry to PROFILES. That creates the page,
// adds it to the sitemap, links the name in every article that names them,
// lists those articles on the page and redirects /collaborators/[slug].
//
// Facts only from what the Collaborator gave us or from their own website.
// We never speak for them: no promises or reply times on their behalf.
// Phones on this site belong to Collaborators only.
// Ridgemont stays out: no page, no link.
//
// Fields:
//   slug        root path, checked against every top-level route at build
//   type        'realtor' (Person schema) or 'business' (LocalBusiness schema)
//   name        full name or business name, as it appears in articles
//   firstName   used in "See homes with [first name]" (realtor)
//   business    brokerage or business name
//   category    Collaborator category shown on the page
//   seat        business only: Collaborator category key from lib/featured-service.js
//               (pest-control, pool-service ...), for the fold spots
//   photo       hosted on our site, with permission
//   phone       their own phone (call and text buttons)
//   website     their own website
//   homeSearch  realtor only: their own home search
//   bio         paragraphs, from their facts only
//   facts       short label and value pairs
//   sameAs      their own profiles (schema and links)
//   updated     ISO date of the last change to this entry (sitemap)

import { partner } from '@/lib/exclusive-partner';
import { site } from '@/lib/site-config';

const k = partner.status === 'signed' ? partner.signed : null;

const KATHY = k && {
  slug: 'kathy-schowe',
  type: 'realtor',
  name: k.name,
  firstName: 'Kathy',
  business: k.brokerage,
  category: 'Real Estate Collaborator',
  market: 'La Quinta',
  photo: k.photo,
  phone: k.phone,
  website: k.website,
  homeSearch: k.idxUrl,
  license: k.license,
  address: { street: '50905 Avenida Bermudas', city: 'La Quinta', region: 'CA', postalCode: '92253' },
  // Facts from lib/exclusive-partner.js and her agent page
  // (californialifestylerealty.com/KathySchowe, checked Dec 21, 2026).
  // Realtor first (Brandi Jo, Dec 16, 2026).
  headline: 'La Quinta realtor for golf properties',
  bio: [
    'Kathy Schowe is a realtor with California Lifestyle Realty in La Quinta. She has worked with buyers and sellers in La Quinta since 2007, and her focus is La Quinta golf properties.',
    'She has been a member at La Quinta Country Club since 2000 and lives in La Quinta full time. Her agent page lists more than 67 homes sold from 2020 to 2024.',
  ],
  facts: [
    { label: 'Selling La Quinta', value: 'Since 2007' },
    { label: 'Homes sold, 2020 to 2024', value: 'More than 67' },
    { label: 'Home club', value: 'La Quinta Country Club, member since 2000' },
    { label: 'Focus', value: 'La Quinta golf properties' },
  ],
  sameAs: [k.agentPage, k.website, ...(k.socials || []).map((s) => s.href)].filter(Boolean),
  socials: k.socials || [],
  updated: '2026-12-21',
};

export const PROFILES = [KATHY].filter(Boolean);

export function getProfile(slug) {
  return PROFILES.find((p) => p.slug === slug) || null;
}

export function profilePath(p) {
  return `/${p.slug}`;
}

export function profileUrl(p) {
  return `${site.url}/${p.slug}`;
}

// Phone as digits for tel: and sms: links.
export function phoneHref(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (!d) return null;
  return d.length === 10 ? `+1${d}` : `+${d}`;
}

// Link a Collaborator's name to their page the first time it appears in an
// article body. A link already on that first mention is pointed at the page.
// Headings, JSX and import lines are left alone.
export function linkCollaborators(markdown) {
  let md = markdown || '';
  for (const p of PROFILES) {
    if (md.includes(`](/${p.slug})`)) continue;
    const lines = md.split('\n');
    let done = false;
    let inFence = false;
    for (let i = 0; i < lines.length && !done; i++) {
      const line = lines[i];
      if (/^\s*```/.test(line)) { inFence = !inFence; continue; }
      if (inFence || /^\s*(#|<|import |export )/.test(line)) continue;
      let from = 0;
      while (!done) {
        const at = line.indexOf(p.name, from);
        if (at === -1) break;
        // Inside a markdown link's text?
        const open = line.lastIndexOf('[', at);
        const close = line.indexOf(']', at);
        const inLinkText = open !== -1 && close !== -1 && line.lastIndexOf(']', at) < open && line[close + 1] === '(';
        if (inLinkText) {
          if (line.slice(open + 1, close) === p.name) {
            const end = line.indexOf(')', close);
            lines[i] = `${line.slice(0, close + 2)}/${p.slug}${line.slice(end)}`;
            done = true;
          } else {
            from = close + 1;
          }
          continue;
        }
        // Inside an inline code span or a bare URL?
        const ticks = (line.slice(0, at).match(/`/g) || []).length;
        if (ticks % 2 === 1) { from = at + p.name.length; continue; }
        lines[i] = `${line.slice(0, at)}[${p.name}](/${p.slug})${line.slice(at + p.name.length)}`;
        done = true;
      }
    }
    md = lines.join('\n');
  }
  return md;
}

// Every article and guide on the site whose body, title or summary names the
// Collaborator, newest first.
export function articlesNaming(p, { posts = [], guides = [] } = {}) {
  const names = (doc) => [doc.content, doc.frontmatter?.title, doc.frontmatter?.excerpt, ...(doc.frontmatter?.tldr || [])]
    .filter(Boolean).some((t) => String(t).includes(p.name));
  return [
    ...posts.filter(names).map((d) => ({ href: `/blog/${d.slug}`, title: d.frontmatter.title, date: d.frontmatter.date })),
    ...guides.filter(names).map((d) => ({ href: `/guides/${d.slug}`, title: d.frontmatter.title, date: d.frontmatter.date })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Schema: Person for a realtor, LocalBusiness for a business.
export function profileSchema(p) {
  const url = profileUrl(p);
  const image = p.photo ? (p.photo.startsWith('http') ? p.photo : `${site.url}${p.photo}`) : undefined;
  const address = p.address && {
    '@type': 'PostalAddress',
    streetAddress: p.address.street,
    addressLocality: p.address.city,
    addressRegion: p.address.region,
    postalCode: p.address.postalCode,
    addressCountry: 'US',
  };
  if (p.type === 'realtor') {
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${url}#person`,
      name: p.name,
      url,
      image,
      jobTitle: 'Realtor',
      description: p.bio.join(' '),
      telephone: p.phone,
      worksFor: { '@type': 'RealEstateAgent', name: p.business, address },
      areaServed: { '@type': 'City', name: p.market },
      sameAs: p.sameAs,
    };
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${url}#business`,
    name: p.name,
    url,
    image,
    description: p.bio.join(' '),
    telephone: p.phone,
    address,
    areaServed: { '@type': 'City', name: p.market },
    sameAs: p.sameAs,
  };
}
