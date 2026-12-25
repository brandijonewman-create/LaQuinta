// Directory category -> Collaborator seat on /join (Dec 21, 2026). La Quinta
// directory slugs. Labels match components/join/JoinForm.js exactly, so the
// card's button opens /join with the category chosen. A category with no seat
// gets the general card.
const SEATS = {
  'mortgage-lenders': 'Mortgage lender',
  'title-and-escrow': 'Title and escrow',
  'home-and-auto-insurance': 'Home and auto insurance',
  'home-inspector': 'Home inspector',
  'real-estate-attorney': 'Real estate attorney',
  'estate-planning-attorneys': 'Estate planning and elder law attorney',
  'wealth-management': 'Wealth management',
  'cpa': 'CPA',
  'medicare-insurance': 'Medicare insurance',
  'custom-home-builders': 'Custom home builder',
  'general-contractors-and-remodelers': 'General contractor and remodeler',
  'kitchen-and-bath-remodeling': 'Kitchen and bath remodeling',
  'interior-designers': 'Interior designer',
  'roofing-and-gutters': 'Roofing and gutters',
  'windows-and-doors': 'Windows and doors',
  'pool-builders-and-remodeling': 'Pool builder',
  'pool-service': 'Pool service',
  'landscaping': 'Landscaping',
  'ac-and-heating': 'AC and heating',
  'plumber': 'Plumber',
  'electrician': 'Electrician',
  'pest-control': 'Pest control',
  'movers': 'Movers',
  'property-management': 'Property management',
  'home-watch': 'Home watch',
  'golf-cart-sales-and-service': 'Golf cart dealers',
  'concierge-and-primary-care': 'Concierge medicine',
  'club-fitting': 'Club fitting and golf instruction',
  'golf-lessons': 'Club fitting and golf instruction',
  'golf-fitness': 'Golf fitness',
  'home-security': 'Home automation and security',
  'home-theater-and-smart-home': 'Home automation and security',
  'private-chef': 'Private chefs',
  'architects': 'Architects and structural engineers',
  'painting-and-wall-finishes': 'Painting and wall finishes',
  'window-coverings-shades-and-tint': 'Window coverings, shades and tint',
  'art-gallery': 'Art galleries',
  'furniture-rugs-and-antiques': 'Furniture, rugs and antiques',
  'garage-doors': 'Garage doors',
  'cabinetry-and-built-ins': 'Cabinetry and built-ins',
  'house-cleaning': 'House cleaning',
  'demolition-and-excavation': 'Demolition and excavation',
  'jewelry-and-watches': 'Jewelry and watches',
  'luxury-appliances-and-repair': 'Luxury appliances and repair',
  'artificial-turf': 'Artificial turf',
  'in-home-care-and-home-health': 'In-home care and home health',
  'tree-and-palm-trimming': 'Tree service',
};

// Buying, selling and renting pages belong to the Real Estate Collaborator.
const REALTOR = new Set(['realtor', 'golf-communities', 'new-home-communities', '55-communities', 'condos-and-townhomes', 'lots-and-land', 'luxury-rentals']);

export const isRealtorCategory = (slug) => REALTOR.has(slug);

export function seatSlug(label) {
  return String(label || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// { label, slug } for a directory category, or null when /join has no seat for it.
export function seatFor(categorySlug) {
  const label = SEATS[categorySlug];
  return label ? { label, slug: seatSlug(label) } : null;
}
