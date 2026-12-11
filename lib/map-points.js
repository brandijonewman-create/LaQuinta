// Geo points for the La Quinta interactive lifestyle map.
// Club coordinates checked Dec 11, 2026 against each club's Google Maps
// listing at its street address (claude/decision-2026-12-11-community-map-every-site.md).
// Landmark and trail points are approximate.

export const LA_QUINTA_CENTER = { lon: -116.305, lat: 33.665, zoom: 12.3 };

export const mapPoints = [
  { slug: 'the-madison-club',         name: 'The Madison Club',         type: 'club',   lat: 33.6575,  lon: -116.2367, href: '/communities/the-madison-club' },
  { slug: 'the-hideaway',             name: 'The Hideaway',             type: 'club',   lat: 33.6668,  lon: -116.2613, href: '/communities/the-hideaway' },
  // PGA West removed, it is a separate city-site product with its own
  // dedicated site and Exclusive Market Partner.
  { slug: 'the-tradition-golf-club',  name: 'The Tradition Golf Club',  type: 'club',   lat: 33.6702,  lon: -116.2950, href: '/communities/the-tradition-golf-club' },
  { slug: 'andalusia-country-club',   name: 'Andalusia Country Club',   type: 'club',   lat: 33.6202,  lon: -116.2425, href: '/communities/andalusia-country-club' },
  { slug: 'the-quarry-at-la-quinta',  name: 'The Quarry at La Quinta',  type: 'club',   lat: 33.6239,  lon: -116.2792, href: '/communities/the-quarry-at-la-quinta' },
  { slug: 'la-quinta-country-club',   name: 'La Quinta Country Club',   type: 'club',   lat: 33.6871,  lon: -116.3069, href: '/communities/la-quinta-country-club' },
  { slug: 'old-town',                 name: 'Old Town La Quinta',       type: 'place',  lat: 33.6803, lon: -116.3009 },
  { slug: 'the-cove',                 name: 'The Cove',                 type: 'place',  lat: 33.667,  lon: -116.305 },
  { slug: 'la-quinta-resort',         name: 'La Quinta Resort & Club',  type: 'place',  lat: 33.6818, lon: -116.3032 },
  { slug: 'bear-creek-trail',         name: 'Bear Creek Trailhead',     type: 'trail',  lat: 33.6585, lon: -116.3138 },
  { slug: 'cove-oasis-trail',         name: 'Cove Oasis Trailhead',     type: 'trail',  lat: 33.6605, lon: -116.3000 },
];
