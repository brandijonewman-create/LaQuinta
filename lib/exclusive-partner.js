// Real Estate Collaborator spot, La Quinta (Dec 4, 2026 offer).
//
// One realtor per site, exclusive, $39 a month or $300 a year founding.
// The Real Estate Collaborator receives every buying and selling inquiry,
// instant leads and one article a week. No IDX on this site:
// "See Homes for Sale" links to the realtor's own IDX search.
//
// While the spot is OPEN, every inbound lead routes to OWNER_EMAIL only
// (see /app/lib/email.js). To sign: set status 'signed' and fill `signed`.

export const partner = {
  // Kathy Schowe, La Quinta's Real Estate Collaborator (complimentary seat,
  // Brandi Jo, Dec 11, 2026). Live on the home page since Dec 13, 2026.
  // Lead email and home search link from her onboard form, Dec 14, 2026.
  status: 'signed', // 'open' | 'signed'

  // Data used across the site when the slot is OPEN, no realtor's name,
  // photo or contact info anywhere. All "connect / tour / represent" CTAs
  // point at the universal contact form.
  displayName: 'La Quinta Golf Lifestyle',
  headline: 'Real Estate Collaborator spot \u00b7 open now',

  // When status === 'signed', these get populated. Left as `null` while open
  // so any accidental read surfaces a null and not a stale name.
  signed: {
    name: 'Kathy Schowe',
    brokerage: 'California Lifestyle Realty',
    license: 'CalDRE 01780607',
    office: '50905 Avenida Bermudas, La Quinta, CA 92253',
    agentPage: 'https://www.californialifestylerealty.com/KathySchowe',
    // From her golflifestyle.net/onboard form (Dec 14, 2026).
    website: 'https://schoweproperties.com',
    idxUrl: 'https://schoweproperties.com',
    // Every buying and selling contact goes here, instantly.
    leadEmail: 'schoweproperties@gmail.com',
    // Her own mobile, published on her ActiveRain profile (activerain.com/profile/kschowe),
    // checked Dec 18, 2026. Powers "Talk with Kathy now" in the Decision Brief.
    phone: '(760) 333-8886',
    // Her own headshot from her agent page (preview only; host it on our
    // site once Kathy approves its use).
    photo: 'https://californialifestylerealty.com/wp-content/uploads/2018/01/website-schowe.jpg',
    // Her own profile links (Dec 12, 2026): Instagram handle kschowe from
    // her ActiveRain profile; the rest from about.me/kathyschowe.
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/kschowe/' },
      { label: 'Facebook', href: 'https://www.facebook.com/kathy.schowe' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/pub/kathy-schowe/a/1a1/578' },
      { label: 'YouTube', href: 'https://www.youtube.com/user/kschowe' },
    ],
  },
};

// Invitation pitch used by the homepage "For Realtors" section and the
// /#become-our-partner anchor. Edit this file (and only this file) when
// the pitch changes.
export const partnerRecruitment = {
  eyebrow: 'For Realtors \u00b7 La Quinta',
  headline: 'Become the La Quinta Real Estate Collaborator.',
  subhead:
    'One realtor per site, exclusive. The Real Estate Collaborator receives every buying and selling inquiry from the site, instantly, one SEO and AEO article a week, built to rank on Google and show up in AI answers like ChatGPT and Claude, and a place as the local expert in our editorial articles. Founding rate: $39 a month or $300 a year, locked for life while you stay.',
  points: [
    {
      title: 'Every buying and selling inquiry.',
      body:
        'Every contact on the site about buying or selling a La Quinta home goes to one person, instantly. Yours.',
    },
    {
      title: 'One article a week about you.',
      body:
        'We write and publish one SEO and AEO article a week, built to rank on Google and show up in AI answers like ChatGPT and Claude, and quote you as the local expert in our editorial articles.',
    },
    {
      title: 'Your home search, one click away.',
      body:
        'Our "See Homes for Sale" buttons link straight to your own IDX search on your own website.',
    },
    {
      title: 'One realtor per site.',
      body:
        'The La Quinta site has one Real Estate Collaborator. It is not divided among competing agents or a franchise network.',
    },
    {
      title: 'Founding rate, locked for life.',
      body:
        '$39 a month or $300 a year while you stay. Monthly billing, cancel anytime.',
    },
  ],
  form: {
    subject: 'the La Quinta Real Estate Collaborator spot',
    intro:
      'Tell us about your practice: California DRE license, brokerage, and your La Quinta experience. Questions before you claim the spot? Ask here.',
    submitLabel: 'Claim the Realtor spot',
  },
  builderCTA: {
    eyebrow: 'Home builders & tier-one operators',
    headline: 'Building or operating in La Quinta?',
    body:
      'We welcome introductions to home builders, developers, private lenders and club operators who fit our buyer profile. Tell us the fit and we\u2019ll take it from there.',
    submitLabel: 'Introduce a builder or operator',
    subject: 'Home builder / tier-one operator introduction',
  },
};

// Helpers used by pages and emails.

export function partnerIsSigned() {
  return partner.status === 'signed';
}
