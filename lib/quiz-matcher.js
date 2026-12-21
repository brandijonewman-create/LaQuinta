// La Quinta community quiz across all 28 communities.
//
// Dec 21, 2026 redesign: six questions a golf buyer enjoys answering (how
// often they play, club life, membership style, home style, budget range,
// full time or seasonal). Each option carries an image (a community photo
// we already host, every one AI-generated and credited) or an icon name.
// Scoring reads only the attribute matrix below, which comes from what the
// community pages already publish. Price tiers are set only where a
// community page publishes one (priceContext.bandTier); the rest stay
// neutral on the budget question.

const IMG = (slug) => `/images/communities/${slug}.jpg`;

export const quizQuestions = [
  {
    id: 'play',
    eyebrow: 'Your game',
    label: 'How often do you plan to play?',
    options: [
      { value: 'most-days', label: 'Most days', detail: 'Golf is the reason for the move.', icon: 'flag' },
      { value: 'few-week', label: 'A few rounds a week', detail: 'Golf plus a full life around it.', icon: 'calendar' },
      { value: 'weekends', label: 'Weekends and with guests', detail: 'A great course when friends come to town.', icon: 'users' },
      { value: 'lifestyle', label: 'The views matter more than the scorecard', detail: 'Fairway frontage, mountains, quiet streets.', icon: 'mountain' },
    ],
  },
  {
    id: 'clubLife',
    eyebrow: 'Club life',
    label: 'What club life do you picture?',
    options: [
      { value: 'quiet', label: 'Quiet and private', detail: 'A small membership and an easy tee sheet.', image: IMG('the-madison-club') },
      { value: 'social', label: 'A full social calendar', detail: 'Dinners, events, tennis and pickleball.', image: IMG('andalusia-country-club') },
      { value: 'competitive', label: 'Tournament golf', detail: 'Famous courses and a competitive culture.', image: IMG('pga-west') },
      { value: 'walk-old-town', label: 'Walk to Old Town for dinner', detail: 'Mature streets near the Cove.', image: IMG('the-cove-at-la-quinta') },
    ],
  },
  {
    id: 'membership',
    eyebrow: 'Membership',
    label: 'Which membership style fits you?',
    options: [
      { value: 'equity', label: 'Equity private club', detail: 'Own a share of a members-only club.', image: IMG('the-hideaway') },
      { value: 'flexible', label: 'Semi-private or flexible tiers', detail: 'Broader access, more ways in.', image: IMG('mountain-view-country-club') },
      { value: 'resort', label: 'Resort access', detail: 'Resort golf and amenities, no club to join.', image: IMG('la-quinta-resort-club') },
      { value: 'none', label: 'No membership needed', detail: 'A gated home first, golf on my terms.', image: IMG('griffin-ranch') },
    ],
  },
  {
    id: 'home',
    eyebrow: 'Your home',
    label: 'Which home style pulls you in?',
    options: [
      { value: 'estate', label: 'Custom estate', detail: 'A large lot and a home built to your taste.', image: IMG('enclave-mountain-estates') },
      { value: 'single-family', label: 'Single-family on the course', detail: 'A home with fairway or mountain views.', image: IMG('la-quinta-fairways') },
      { value: 'villa', label: 'Villa or casita', detail: 'Lock and leave, smaller footprint.', image: IMG('legacy-villas') },
      { value: 'classic', label: 'Classic La Quinta character', detail: 'The original club and mid-century streets.', image: IMG('la-quinta-country-club') },
    ],
  },
  {
    id: 'budget',
    eyebrow: 'Budget',
    label: 'Where does your budget sit?',
    note: 'Ranges, not prices. Your realtor confirms today\u2019s numbers.',
    options: [
      { value: 'entry', label: 'The most accessible way in', detail: 'Entry points to La Quinta golf living.', icon: 'key' },
      { value: 'mid', label: 'Mid-range', detail: 'Established clubs and neighborhoods.', icon: 'home' },
      { value: 'high', label: 'Upper tier', detail: 'Newer private clubs and estate homes.', icon: 'gem' },
      { value: 'flagship', label: 'The top of the market', detail: 'Flagship clubs and estate parcels.', icon: 'crown' },
    ],
  },
  {
    id: 'season',
    eyebrow: 'Your year',
    label: 'Full time or seasonal?',
    options: [
      { value: 'primary', label: 'Full time', detail: 'La Quinta becomes home, all year.', icon: 'sun' },
      { value: 'snowbird', label: 'Seasonal', detail: 'Here for the season, home base elsewhere.', icon: 'snowflake' },
      { value: 'investor', label: 'Part time with rentals', detail: 'Occasional use, rented the rest.', icon: 'plane' },
    ],
  },
];

// Short words for the "why it fits" line on the result.
export const ANSWER_WORDS = {
  play: { 'most-days': 'golf most days', 'few-week': 'a few rounds a week', weekends: 'weekend golf with guests', lifestyle: 'the views and the setting' },
  clubLife: { quiet: 'a quiet, private club', social: 'a full social calendar', competitive: 'tournament golf', 'walk-old-town': 'walking to Old Town' },
  membership: { equity: 'an equity private club', flexible: 'flexible membership', resort: 'resort access', none: 'no membership required' },
  home: { estate: 'a custom estate', 'single-family': 'a single-family home', villa: 'a villa or casita', classic: 'classic La Quinta character' },
  budget: { entry: 'an accessible way in', mid: 'a mid-range budget', high: 'an upper-tier budget', flagship: 'the top of the market' },
  season: { primary: 'full-time living', snowbird: 'seasonal living', investor: 'part-time use with rentals' },
};

// Attribute matrix for all 28 La Quinta communities. `archetype` gates the
// eligible pool; the remaining fields feed the weighted scoring for
// tiebreaks within the pool. Fields we can't verify are omitted rather
// than fabricated.
export const communityAttrs = {
  // ---- Flagship private clubs (7) ----
  'the-madison-club': {
    price: ['flagship'], // community page priceContext.bandTier
    name: 'The Madison Club', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'estate',
    fit: ['snowbird', 'primary'],
    why: 'Fazio routing inside a tightly design-coded, low-key private community.',
  },
  'the-hideaway': {
    price: ['high'], // community page priceContext.bandTier
    name: 'The Hideaway', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'private-south', era: 'bold-visual', character: 'quiet-equity', footprint: 'estate',
    fit: ['snowbird', 'primary'],
    why: '36 holes behind one gate, Dye + Clark, mid-scale, privacy-first.',
  },
  'pga-west': {
    price: ['entry', 'mid', 'high', 'flagship'], // community page priceContext.bandTier
    name: 'PGA West', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'resort-scale', era: 'bold-visual', character: 'tour-adjacent', footprint: 'mixed',
    fit: ['snowbird', 'primary', 'investor'],
    why: 'Six courses, four architects, the broadest price range and most flexible membership tiers in the city.',
  },
  'the-tradition-golf-club': {
    price: ['mid', 'high'], // community page priceContext.bandTier
    name: 'The Tradition Golf Club', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'classic-foothill', era: 'player-architect', character: 'quiet-equity', footprint: 'estate',
    fit: ['snowbird', 'primary'],
    why: 'Arnold Palmer\u2019s walkable design, mature and member-friendly.',
  },
  'andalusia-country-club': {
    price: ['mid', 'high'], // community page priceContext.bandTier
    name: 'Andalusia Country Club', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'private-south', era: 'modern-strategic', character: 'social-campus', footprint: 'estate',
    fit: ['primary', 'snowbird'],
    why: 'Rees Jones design with modern Spanish architecture and active family programming.',
  },
  'the-quarry-at-la-quinta': {
    price: ['high'], // community page priceContext.bandTier
    name: 'The Quarry at La Quinta', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'estate',
    fit: ['snowbird'],
    why: 'Intimate Fazio routing on a former rock quarry, dramatic topography, very tight membership.',
  },
  'la-quinta-country-club': {
    price: ['entry', 'mid'], // community page priceContext.bandTier
    name: 'La Quinta Country Club', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'cove-walkable', era: 'golden-age-classic', character: 'social-campus', footprint: 'mixed',
    fit: ['primary', 'snowbird'],
    why: 'The original La Quinta club (1959), walking distance to the Cove and Old Town.',
  },

  // ---- Additional private / semi-private (3) ----
  'rancho-la-quinta-country-club': {
    name: 'Rancho La Quinta Country Club', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'classic-foothill', era: 'player-architect', character: 'social-campus', footprint: 'mixed',
    fit: ['primary', 'snowbird'],
    why: 'Two private 18s (Jones + Pate) behind a Trans West gate, a full-service country-club lifestyle.',
  },
  'the-citrus-club': {
    name: 'The Citrus Club', city: 'La Quinta',
    archetype: 'private-club',
    setting: 'classic-foothill', era: 'bold-visual', character: 'quiet-equity', footprint: 'estate',
    fit: ['snowbird', 'primary'],
    why: 'A quieter Pete Dye routing on former grove land, tree-lined corridors, long-tenure membership.',
  },
  'mountain-view-country-club': {
    name: 'Mountain View Country Club', city: 'La Quinta',
    archetype: 'semi-private',
    setting: 'private-south', era: 'player-architect', character: 'social-campus', footprint: 'estate',
    fit: ['primary', 'snowbird'],
    why: 'Arnold Palmer Signature course behind a Toll Brothers-developed semi-private gate.',
  },

  // ---- Resort residences (3) ----
  'la-quinta-resort-club': {
    name: 'La Quinta Resort & Club', city: 'La Quinta',
    archetype: 'resort-residence',
    setting: 'resort-scale', era: 'bold-visual', character: 'social-campus', footprint: 'golf-only-no-house',
    fit: ['snowbird', 'investor'],
    why: 'Casitas and condos inside the historic 1926 resort footprint, the walk-to-Old-Town resort lifestyle.',
  },
  'legacy-villas': {
    name: 'Legacy Villas at La Quinta', city: 'La Quinta',
    archetype: 'resort-residence',
    setting: 'resort-scale', era: 'modern-strategic', character: 'social-campus', footprint: 'golf-only-no-house',
    fit: ['snowbird', 'investor'],
    why: 'Resort-adjacent 2000s villa product with strong seasonal-rental character.',
  },
  'santa-rosa-cove': {
    name: 'Santa Rosa Cove', city: 'La Quinta',
    archetype: 'resort-residence',
    setting: 'resort-scale', era: 'golden-age-classic', character: 'social-campus', footprint: 'mixed',
    fit: ['snowbird', 'primary', 'investor'],
    why: 'Guard-gated 1980s HOA on the resort side of La Quinta, walkable to Old Town.',
  },

  // ---- Active-adult 55+ (1) ----
  'trilogy-at-la-quinta': {
    name: 'Trilogy at La Quinta', city: 'La Quinta',
    archetype: 'active-adult',
    setting: 'private-south', era: 'player-architect', character: 'social-campus', footprint: 'mixed',
    fit: ['snowbird', 'primary'],
    why: 'Shea Homes 55+ master-planned community with a Gary Panks course and full social programming.',
  },

  // ---- Gated residential (13) ----
  'duna-la-quinta': {
    name: 'Duna La Quinta', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'resort-scale', era: 'bold-visual', character: 'quiet-equity', footprint: 'golf-only-no-house',
    fit: ['snowbird', 'investor'],
    why: 'Guard-gated 1980s condos and casitas along the historic Dunes Course frontage.',
  },
  'coral-mountain-club': {
    name: 'Coral Mountain', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'estate',
    fit: ['snowbird', 'primary'],
    why: 'Small residential enclave at the base of the Coral Reef Mountains in south La Quinta.',
  },
  'griffin-ranch': {
    name: 'Griffin Ranch', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'estate',
    fit: ['primary', 'snowbird'],
    why: 'A non-golf gated luxury estate community on historic Griffin ranch land.',
  },
  'codorniz': {
    name: 'Codorniz', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'classic-foothill', era: 'modern-strategic', character: 'quiet-equity', footprint: 'golf-only-no-house',
    fit: ['snowbird', 'primary'],
    why: 'Small Mediterranean-style gated casitas, village-scaled, lock-and-leave.',
  },
  'enclave-mountain-estates': {
    name: 'Enclave Mountain Estates', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'estate',
    fit: ['primary', 'snowbird'],
    why: 'Custom-lot estate enclave with direct Santa Rosa Mountain exposure.',
  },
  'painted-cove': {
    name: 'Painted Cove', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'classic-foothill', era: 'modern-strategic', character: 'quiet-equity', footprint: 'mixed',
    fit: ['snowbird', 'primary'],
    why: 'Small Mediterranean gated HOA, low-profile with thin resale inventory.',
  },
  'la-quinta-fairways': {
    name: 'La Quinta Fairways', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'resort-scale', era: 'golden-age-classic', character: 'quiet-equity', footprint: 'mixed',
    fit: ['snowbird', 'primary'],
    why: 'Guard-gated single-family homes along a fairway edge on the resort side of La Quinta.',
  },
  'estancia-la-quinta': {
    name: 'Estancia La Quinta', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'mixed',
    fit: ['snowbird', 'primary'],
    why: 'A contemporary Mediterranean gated HOA, detached plans, gate, exterior-managed maintenance.',
  },
  'palmilla': {
    name: 'Palmilla', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'estate',
    fit: ['snowbird', 'primary'],
    why: 'Gated Mediterranean estate community, plan-and-custom mix on generous lots.',
  },
  'haciendas-at-la-quinta': {
    name: 'Haciendas at La Quinta', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'classic-foothill', era: 'golden-age-classic', character: 'quiet-equity', footprint: 'mixed',
    fit: ['snowbird', 'primary'],
    why: 'Hacienda / Spanish-Colonial gated HOA, traditional Coachella Valley material palette.',
  },
  'piazza-serena': {
    name: 'Piazza Serena', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'mixed',
    fit: ['snowbird', 'primary'],
    why: 'Small gated Mediterranean HOA, quieter internal streetscape, thin resale inventory.',
  },
  'watercolors-at-la-quinta': {
    name: 'Watercolors at La Quinta', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'private-south', era: 'modern-strategic', character: 'social-campus', footprint: 'mixed',
    fit: ['snowbird', 'primary'],
    why: 'Contemporary desert-Mediterranean gated HOA with detached single-family plans.',
  },
  'bella-vista': {
    name: 'Bella Vista at La Quinta', city: 'La Quinta',
    archetype: 'gated-residential',
    setting: 'private-south', era: 'modern-strategic', character: 'quiet-equity', footprint: 'mixed',
    fit: ['snowbird', 'primary'],
    why: 'Mediterranean gated HOA with mountain-framed view corridors on most streets.',
  },

  // ---- Historic non-gated (1) ----
  'the-cove-at-la-quinta': {
    name: 'The Cove at La Quinta', city: 'La Quinta',
    archetype: 'historic-non-gated',
    setting: 'cove-walkable', era: 'golden-age-classic', character: 'quiet-equity', footprint: 'mixed',
    fit: ['primary', 'snowbird'],
    why: 'Historic non-gated hillside neighborhood south of Old Town, walkable, character-forward.',
  },
};

// Points per answer. Each question is worth up to 3.
function pts(q, v, c) {
  const a = c.archetype;
  switch (q) {
    case 'play':
      return ({
        'most-days': { 'private-club': 3, 'semi-private': 2, 'active-adult': 1 },
        'few-week': { 'private-club': 2, 'semi-private': 3, 'active-adult': 2, 'resort-residence': 1 },
        weekends: { 'semi-private': 2, 'resort-residence': 3, 'active-adult': 2, 'private-club': 1 },
        lifestyle: { 'gated-residential': 3, 'historic-non-gated': 3, 'resort-residence': 1 },
      }[v] || {})[a] || 0;
    case 'clubLife':
      if (v === 'quiet') return c.character === 'quiet-equity' ? 3 : 0;
      if (v === 'social') return c.character === 'social-campus' ? 3 : 0;
      if (v === 'competitive') return c.character === 'tour-adjacent' ? 3 : (c.era === 'bold-visual' ? 1 : 0);
      if (v === 'walk-old-town') return c.setting === 'cove-walkable' ? 3 : (c.setting === 'resort-scale' ? 1 : 0);
      return 0;
    case 'membership':
      return ({
        equity: { 'private-club': 3 },
        flexible: { 'semi-private': 3, 'private-club': 1, 'active-adult': 1 },
        resort: { 'resort-residence': 3, 'semi-private': 1 },
        none: { 'gated-residential': 3, 'historic-non-gated': 3, 'active-adult': 2 },
      }[v] || {})[a] || 0;
    case 'home':
      if (v === 'estate') return c.footprint === 'estate' ? 3 : 0;
      if (v === 'single-family') return c.footprint === 'mixed' ? 3 : (c.footprint === 'estate' ? 1 : 0);
      if (v === 'villa') return c.footprint === 'golf-only-no-house' ? 3 : (c.footprint === 'mixed' ? 1 : 0);
      if (v === 'classic') return (c.setting === 'cove-walkable' || c.era === 'golden-age-classic') ? 3 : 0;
      return 0;
    case 'budget':
      if (!Array.isArray(c.price)) return 1; // no published tier: neutral
      return c.price.includes(v) ? 3 : 0;
    case 'season':
      return Array.isArray(c.fit) && c.fit.includes(v) ? 3 : 0;
    default:
      return 0;
  }
}

export const MAX_SCORE = quizQuestions.length * 3;

export function scoreQuiz(answers = {}) {
  const results = Object.entries(communityAttrs).map(([slug, c]) => {
    let score = 0;
    const reasons = [];
    for (const q of quizQuestions) {
      const v = answers[q.id];
      if (!v) continue;
      const p = pts(q.id, v, c);
      score += p;
      if (p >= 3 && ANSWER_WORDS[q.id]?.[v]) reasons.push(ANSWER_WORDS[q.id][v]);
    }
    return { slug, name: c.name, city: c.city, why: c.why, score, max: MAX_SCORE, reasons };
  });
  results.sort((a, b) => (b.score - a.score) || a.name.localeCompare(b.name));
  return { top: results[0] || null, runnersUp: results.slice(1, 3), all: results };
}
