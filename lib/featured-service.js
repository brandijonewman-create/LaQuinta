// Featured service spot on every article (Brandi Jo, Dec 13, 2026):
// "roll this out in every article for the featured service."
//
// Each article features one Collaborator category: the block sits after the
// TLDR and again at the bottom of the article. While the seat is open the
// block says so and links to /join; once a business holds the seat it shows
// that business. One Collaborator per category per site.
//
// How an article's category is chosen:
// 1. Frontmatter `featuredService: <key>` (a key below, or any directory
//    slug), or `featuredService: none` to hide the block.
// 2. Otherwise the first rule below whose pattern matches the article's
//    title.
// 3. Otherwise the Real Estate Collaborator (golf, club and community
//    articles: the realtor gets every buying, selling and renting contact).
//
// `key` matches the seat key the join API stores (slugify of the join form's
// category label), so a paid seat closes the open spot automatically.
// `noun` is the business named in the copy ("Featured Scottsdale Roofer"),
// `topic` fills "every [topic] article", `dir` is the directory slug.

export const SERVICES = [
  // Categories beyond the 25 core seats (Dec 11: every Collaborator category).
  { key: 'car-detailing-and-ceramic-coating', noun: 'Detailer', topic: 'car care', dir: 'car-detailing-and-ceramic-coating', match: /detailing|ceramic coating/ },
  { key: 'luxury-car-dealers', noun: 'Luxury Car Dealer', topic: 'luxury car', dir: 'luxury-car-dealers', match: /luxury car|car dealer/ },
  { key: 'jewelry-and-watches', noun: 'Jeweler', topic: 'jewelry and watch', dir: 'jewelry-and-watches', match: /jewel|watches/ },
  { key: 'golf-shops-and-apparel', noun: 'Golf Shop', topic: 'golf apparel', dir: 'golf-shops-and-apparel', match: /golf (apparel|shop|shoe)/ },
  { key: 'private-aviation', noun: 'Private Aviation Company', topic: 'private aviation', dir: 'private-aviation', match: /jet charter|private (jet|aviation)/ },
  { key: 'private-chefs', noun: 'Private Chef', topic: 'private chef', dir: 'private-chefs', match: /private chef/ },
  { key: 'smart-home-audio-and-home-theater', noun: 'Home Theater Company', topic: 'home theater', dir: 'smart-home-audio-and-home-theater', match: /home theater|smart home|home audio/ },
  { key: 'fine-dining', noun: 'Fine Dining Restaurant', topic: 'fine dining', dir: 'fine-dining', match: /fine dining/ },
  { key: 'wine-bars', noun: 'Wine Bar', topic: 'wine bar', dir: 'wine-bars', match: /wine bar/ },
  { key: 'golf-travel-and-vacation-rentals', noun: 'Golf Travel Company', topic: 'golf travel', dir: 'golf-travel-and-vacation-rentals', match: /golf (travel|trip)|cruise/ },
  { key: 'roofing-and-gutters', noun: 'Roofer', topic: 'roofing', dir: 'roofing-and-gutters', match: /\broof|gutter/ },
  { key: 'pool-builder', noun: 'Pool Builder', topic: 'pool building', dir: 'pool-builders-and-remodeling', match: /pool (build|remodel|cost|construction|design)|build(ing)? a pool|new pool/ },
  { key: 'pool-service', noun: 'Pool Service Company', topic: 'pool care', dir: 'pool-service', match: /\bpools?\b/ },
  { key: 'kitchen-and-bath-remodeling', noun: 'Kitchen and Bath Remodeler', topic: 'kitchen and bath', dir: 'kitchen-and-bath-remodeling', match: /kitchen|bath(room)? remodel|cabinet/ },
  { key: 'custom-home-builder', noun: 'Custom Home Builder', topic: 'home building', dir: 'custom-home-builders', match: /custom home|home builder|build(ing)? a (new )?home|new construction/ },
  { key: 'general-contractor-and-remodeler', noun: 'Remodeler', topic: 'remodeling', dir: 'general-contractors-and-remodelers', match: /remodel|renovat|contractor/ },
  { key: 'interior-designer', noun: 'Interior Designer', topic: 'interior design', dir: 'interior-designers', match: /interior design/ },
  { key: 'windows-and-doors', noun: 'Window and Door Company', topic: 'windows and doors', dir: 'windows-and-doors', match: /\bwindows?\b|\bdoors?\b/ },
  { key: 'landscaping', noun: 'Landscaper', topic: 'landscaping', dir: 'landscaping', match: /landscap|xeriscap|\blawn|\byard\b/ },
  { key: 'ac-and-heating', noun: 'AC and Heating Company', topic: 'AC and heating', dir: 'ac-and-heating', match: /\bhvac\b|air condition|\bac (repair|replacement|unit)|heating|cooling system/ },
  { key: 'plumber', noun: 'Plumber', topic: 'plumbing', dir: 'plumbers', match: /plumb|water heater/ },
  { key: 'electrician', noun: 'Electrician', topic: 'electrical', dir: 'electricians', match: /electrician|electrical/ },
  { key: 'pest-control', noun: 'Pest Control Company', topic: 'pest control', dir: 'pest-control', match: /\bpests?\b|scorpion|termite|mosquito|rodent/ },
  { key: 'home-inspector', noun: 'Home Inspector', topic: 'home inspection', dir: 'home-inspectors', match: /inspect/ },
  { key: 'title-and-escrow', noun: 'Title and Escrow Company', topic: 'title and escrow', dir: 'title-and-escrow', match: /escrow|title (insurance|company)/ },
  { key: 'real-estate-attorney', noun: 'Real Estate Attorney', topic: 'real estate law', dir: 'real-estate-attorneys', match: /real estate (attorney|lawyer)|closing attorney/ },
  { key: 'estate-planning-and-elder-law-attorney', noun: 'Estate Planning Attorney', topic: 'estate planning', dir: 'estate-planning-and-elder-law-attorneys', match: /estate planning|probate|elder law|living trust/ },
  { key: 'home-and-auto-insurance', noun: 'Insurance Agent', topic: 'insurance', dir: 'home-and-auto-insurance', match: /insur|homeowners policy/ },
  { key: 'golf-cart-dealers', noun: 'Golf Cart Dealer', topic: 'golf cart', dir: 'golf-cart-sales-and-service', match: /golf carts?\b|\blsvs?\b|low-speed vehicle|street-legal cart/ },
  { key: 'mortgage-lender', noun: 'Mortgage Lender', topic: 'mortgage', dir: 'mortgage-lenders', match: /mortgage|jumbo|\bloans?\b|financing|refinanc/ },
  { key: 'wealth-management', noun: 'Wealth Advisor', topic: 'wealth planning', dir: 'wealth-management', match: /financial (advisor|planning)|wealth|retirement/ },
  { key: 'cpa', noun: 'CPA', topic: 'tax', dir: 'cpas', match: /\bcpa\b|\btax(es)?\b|capital gains|1031/ },
  { key: 'property-management', noun: 'Property Manager', topic: 'property management', dir: 'property-management', match: /property manag|short-term rental|vacation rental|rental propert|manages and rents|rents? out your/ },
  { key: 'home-watch', noun: 'Home Watch Company', topic: 'home watch', dir: 'home-watch', match: /home watch|while you('re| are) away|close .*second home|second home for the summer/ },
  { key: 'movers', noun: 'Mover', topic: 'moving', dir: 'movers', match: /\bmovers?\b|moving company/ },
];

export const REAL_ESTATE = { key: 'real-estate-agent', noun: 'Realtor', topic: 'real estate', dir: 'realtors', realtor: true };

function titleCase(slug) {
  return slug.split('-').map((w) => (w === 'and' ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}

// The featured service for one article, or null when the article opts out.
export function featuredServiceFor(post) {
  const fm = (post.featuredService || '').trim().toLowerCase();
  if (fm === 'none') return null;
  if (fm) {
    if (fm === REAL_ESTATE.key || fm === 'realtors' || fm === 'realtor') return REAL_ESTATE;
    const known = SERVICES.find((s) => s.key === fm || s.dir === fm);
    if (known) return plain(known);
    // Any other directory category: label from its slug.
    const label = titleCase(fm);
    return { key: fm, noun: label, topic: label.toLowerCase(), dir: fm };
  }
  // Title only: keywords are broad (a club's renovation news is not a
  // remodeling article).
  const text = (post.title || '').toLowerCase();
  return plain(SERVICES.find((s) => s.match.test(text)) || REAL_ESTATE);
}

// Plain object (no RegExp) so it can be passed to the client component.
function plain({ match, ...rest }) {
  return rest;
}
