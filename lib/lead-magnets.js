// Registry of downloadable lead-magnet PDFs.
// One per La Quinta community. Files are produced by
//   node scripts/build-community-guides.js
// and live in /private/downloads/ (served only through /api/files/[slug]?lead=[id]).

export const LEAD_MAGNETS = {
  'community-guide-the-madison-club':      { label: 'The Madison Club Guide',        community: 'the-madison-club',      requirePhone: true, file: 'community-guide-the-madison-club.pdf' },
  'community-guide-the-hideaway':          { label: 'The Hideaway Guide',            community: 'the-hideaway',          requirePhone: true, file: 'community-guide-the-hideaway.pdf' },
  // PGA West magnet removed, PGA West is a separate city-site product.
  'community-guide-the-tradition-golf-club': { label: 'The Tradition Golf Club Guide', community: 'the-tradition-golf-club', requirePhone: true, file: 'community-guide-the-tradition-golf-club.pdf' },
  'community-guide-andalusia-country-club':  { label: 'Andalusia Country Club Guide',  community: 'andalusia-country-club',  requirePhone: true, file: 'community-guide-andalusia-country-club.pdf' },
  'community-guide-the-quarry-at-la-quinta': { label: 'The Quarry at La Quinta Guide', community: 'the-quarry-at-la-quinta', requirePhone: true, file: 'community-guide-the-quarry-at-la-quinta.pdf' },
  // Printable tour checklist offered on the Tradition article (Brandi Jo, Dec 19, 2026).
  'tradition-tour-checklist': { label: 'Tradition Golf Club Tour Checklist', community: 'the-tradition-golf-club', requirePhone: true, file: 'tradition-tour-checklist.pdf', description: 'A printable one-page checklist: the eight questions to ask the club and your agent before you buy at Tradition Golf Club, with room to write every answer.' },
  'community-guide-la-quinta-country-club':  { label: 'La Quinta Country Club Guide',  community: 'la-quinta-country-club',  requirePhone: true, file: 'community-guide-la-quinta-country-club.pdf' },
};

export function magnetForCommunity(slug) {
  return LEAD_MAGNETS[`community-guide-${slug}`] || null;
}
export function getMagnet(slug) { return LEAD_MAGNETS[slug] || null; }
export function listMagnets() {
  return Object.entries(LEAD_MAGNETS).map(([slug, m]) => ({ slug, ...m }));
}
