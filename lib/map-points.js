// Geo points for the La Quinta interactive lifestyle map.
// Club coordinates checked Dec 11, 2026 against each club's Google Maps
// listing at its street address (claude/decision-2026-12-11-community-map-every-site.md).
// Landmark and trail points are approximate.

export const LA_QUINTA_CENTER = { lon: -116.305, lat: 33.665, zoom: 12.3 };

export const mapPoints = [
  // Golf communities: pins at each club's address (Google Maps listing, checked Dec 11, 2026).
  { slug: 'pga-west',                        name: 'PGA West',                    access: 'Private and resort golf', type: 'club', lat: 33.6431, lon: -116.2665, href: '/communities/pga-west' },
  { slug: 'the-madison-club',                name: 'The Madison Club',            access: 'Private club',            type: 'club', lat: 33.6575, lon: -116.2367, href: '/communities/the-madison-club' },
  { slug: 'the-hideaway',                    name: 'The Hideaway',                access: 'Private club',            type: 'club', lat: 33.6668, lon: -116.2613, href: '/communities/the-hideaway' },
  { slug: 'the-tradition-golf-club',         name: 'The Tradition',               access: 'Private club',            type: 'club', lat: 33.6702, lon: -116.2950, href: '/communities/the-tradition-golf-club' },
  { slug: 'andalusia-country-club',          name: 'Andalusia',                   access: 'Private club',            type: 'club', lat: 33.6202, lon: -116.2425, href: '/communities/andalusia-country-club' },
  { slug: 'the-quarry-at-la-quinta',         name: 'The Quarry',                  access: 'Private club',            type: 'club', lat: 33.6239, lon: -116.2792, href: '/communities/the-quarry-at-la-quinta' },
  { slug: 'la-quinta-country-club',          name: 'La Quinta Country Club',      access: 'Private club',            type: 'club', lat: 33.6871, lon: -116.3069, href: '/communities/la-quinta-country-club' },
  { slug: 'rancho-la-quinta-country-club',   name: 'Rancho La Quinta',            access: 'Private club',            type: 'club', lat: 33.6954, lon: -116.2941, href: '/communities/rancho-la-quinta-country-club' },
  { slug: 'mountain-view-country-club',      name: 'Mountain View',               access: 'Golf community',          type: 'club', lat: 33.6785, lon: -116.2624, href: '/communities/mountain-view-country-club' },
  { slug: 'the-citrus-club',                 name: 'The Citrus Club',             access: 'Private club',            type: 'club', lat: 33.6784, lon: -116.2833, href: '/communities/the-citrus-club' },
  { slug: 'la-quinta-resort-club',           name: 'La Quinta Resort & Club',     access: 'Resort golf',             type: 'club', lat: 33.6880, lon: -116.3106, href: '/communities/la-quinta-resort-club' },
  { slug: 'trilogy-at-la-quinta',            name: 'Trilogy at La Quinta',        access: 'Active adult golf',       type: 'club', lat: 33.6053, lon: -116.2416, href: '/communities/trilogy-at-la-quinta' },
  // Landmarks and trails: approximate.
  { slug: 'old-town',                 name: 'Old Town La Quinta',       type: 'place',  lat: 33.6803, lon: -116.3009 },
  { slug: 'the-cove',                 name: 'The Cove',                 type: 'place',  lat: 33.667,  lon: -116.305 },
  { slug: 'bear-creek-trail',         name: 'Bear Creek Trailhead',     type: 'trail',  lat: 33.6585, lon: -116.3138 },
  { slug: 'cove-oasis-trail',         name: 'Cove Oasis Trailhead',     type: 'trail',  lat: 33.6605, lon: -116.3000 },
];
