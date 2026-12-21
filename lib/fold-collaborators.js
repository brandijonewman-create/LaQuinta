// What the fold Collaborator spots show on La Quinta (Brandi Jo, Dec 21, 2026:
// a Collaborator in every fold of every page). Read by app/layout.js.
// Kathy's facts come from lib/exclusive-partner.js and her agent page; her
// quotes are her own words from the Dec 21 realtor article
// (content/blog/how-to-find-a-realtor-who-knows-la-quinta-golf-course-homes.mdx).

import { partner } from '@/lib/exclusive-partner';
import { PROFILES } from '@/lib/collaborator-profiles';
import { SERVICES } from '@/lib/featured-service';

const k = partner.status === 'signed' ? partner.signed : null;

const realtor = k && {
  slug: 'kathy-schowe',
  name: k.name,
  firstName: 'Kathy',
  business: k.brokerage,
  category: 'realtor',
  label: 'La Quinta Real Estate Collaborator',
  eyebrow: 'Your La Quinta realtor',
  photo: k.photo,
  phone: k.phone,
  homeSearch: k.idxUrl || k.website,
  fact: 'La Quinta Country Club member since 2000. Selling La Quinta golf homes since 2007.',
  lines: [
    ['Touring La Quinta golf communities? ', ', our La Quinta Real Estate Collaborator, has worked with buyers and sellers here since 2007.'],
    ['', ' of California Lifestyle Realty has been a La Quinta Country Club member since 2000, and her focus is La Quinta golf properties.'],
    ['Comparing clubs, HOAs and homes? Talk it through with ', ', who lives in La Quinta full time.'],
    ['', '\u2019s agent page lists more than 67 La Quinta homes sold from 2020 to 2024.'],
  ],
  quotes: [
    'Buyers who work with a realtor who knows La Quinta\u2019s golf communities gain inside knowledge on not only the golf courses, but the culture of each club.',
    'I have played most all of the courses in the valley, experienced guest days and parties. I am able to share the inside scoop!',
    'La Quinta Country Club has over 10 HOAs within its borders, each with their own amenities, both the good and the bad!',
  ],
};

// Business Collaborators with a profile page, by Collaborator category key.
const holders = PROFILES.filter((p) => p.type === 'business' && p.seat).map((p) => ({
  key: p.seat, slug: p.slug, name: p.name, business: p.business, label: `La Quinta ${p.category} Collaborator`,
  eyebrow: `La Quinta ${p.category}`, photo: p.photo || null, phone: p.phone || null, fact: p.headline || null, category: p.seat,
}));

export const foldData = {
  place: 'La Quinta',
  realtor,
  realtorJoin: '/join/realtor',
  holders,
  profileSlugs: PROFILES.map((p) => p.slug),
  services: SERVICES.map(({ key, noun, topic, dir }) => ({ key, noun, topic, dir })),
};
