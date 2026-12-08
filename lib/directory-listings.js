// La Quinta business directory: free listings.
// Source: Google Business Profiles pulled through DataForSEO, Dec 5 to Dec 8, 2026; every master category pulled Dec 8
// (center 33.6634,-116.3100, 15 km, address city La Quinta).
// Rules: address in La Quinta, Google primary category matches the directory
// category (or the business's Google services list that category's work, per
// the Directory crew Pull rule). Left out: lead-generation shells, empty or
// closed profiles, duplicates. No rating cutoff.
// Also listed (Brandi Jo, Dec 7, 2026): a firm based outside La Quinta whose own
// website shows built work inside a La Quinta golf community. Marked "manual".
// Free Listing = name, short description and website. Raw pulls are logged in
// the hub market folder (claude/la-quinta/directory-listings-YYYY-MM-DD.csv).
// Never overwrite a listing marked "manual": true.

export const DIRECTORY_UPDATED = '2026-12-08';

export const directoryCategories = [
  {
    "slug": "custom-home-builders",
    "name": "Custom home builders"
  },
  {
    "slug": "architects",
    "name": "Architects and structural engineers"
  },
  {
    "slug": "interior-designers",
    "name": "Interior designers"
  },
  {
    "slug": "general-contractors-and-remodelers",
    "name": "General contractors and remodelers"
  },
  {
    "slug": "pool-builders-and-remodeling",
    "name": "Pool builders and remodeling"
  },
  {
    "slug": "outdoor-kitchens-and-grills",
    "name": "Outdoor kitchens and grills"
  },
  {
    "slug": "home-theater-and-smart-home",
    "name": "Home theater and smart home"
  },
  {
    "slug": "wealth-management",
    "name": "Wealth management and financial planning"
  },
  {
    "slug": "estate-planning-attorneys",
    "name": "Estate planning and elder law attorneys"
  },
  {
    "slug": "banks",
    "name": "Banking"
  },
  {
    "slug": "mortgage-lenders",
    "name": "Mortgage lenders"
  },
  {
    "slug": "home-watch",
    "name": "Home watch"
  },
  {
    "slug": "private-security",
    "name": "Private security and executive protection"
  },
  {
    "slug": "med-spas",
    "name": "Med spas"
  },
  {
    "slug": "plastic-surgeons",
    "name": "Plastic surgeons"
  },
  {
    "slug": "longevity-and-functional-medicine",
    "name": "Longevity and functional medicine"
  },
  {
    "slug": "concierge-and-primary-care",
    "name": "Concierge and primary care"
  },
  {
    "slug": "ac-and-heating",
    "name": "AC and heating"
  },
  {
    "slug": "plumber",
    "name": "Plumber"
  },
  {
    "slug": "pest-control",
    "name": "Pest control"
  },
  {
    "slug": "electrician",
    "name": "Electrician"
  },
  {
    "slug": "solar-and-batteries",
    "name": "Solar and batteries"
  },
  {
    "slug": "roofing-and-gutters",
    "name": "Roofing and gutters"
  },
  {
    "slug": "house-cleaning",
    "name": "House cleaning"
  },
  {
    "slug": "handyman",
    "name": "Handyman"
  },
  {
    "slug": "water-treatment",
    "name": "Water treatment"
  },
  {
    "slug": "mold-and-water-damage-restoration",
    "name": "Mold and water damage restoration"
  },
  {
    "slug": "window-cleaning",
    "name": "Window cleaning"
  },
  {
    "slug": "carpet-tile-and-grout-cleaning",
    "name": "Carpet, tile and grout cleaning"
  },
  {
    "slug": "air-duct-dryer-vent-and-air-quality",
    "name": "Air duct, dryer vent and air quality"
  },
  {
    "slug": "pressure-washing",
    "name": "Pressure washing"
  },
  {
    "slug": "junk-removal",
    "name": "Junk removal"
  },
  {
    "slug": "movers",
    "name": "Movers"
  },
  {
    "slug": "storage",
    "name": "Storage"
  },
  {
    "slug": "locksmith",
    "name": "Locksmith"
  },
  {
    "slug": "garage-doors",
    "name": "Garage doors"
  },
  {
    "slug": "well-septic-and-water-hauling",
    "name": "Well, septic and water hauling"
  },
  {
    "slug": "property-management",
    "name": "Property management"
  },
  {
    "slug": "short-term-rental-services",
    "name": "Short-term rental services"
  },
  {
    "slug": "dry-cleaning-and-laundry",
    "name": "Dry cleaning and laundry"
  },
  {
    "slug": "mobile-notary",
    "name": "Mobile notary"
  },
  {
    "slug": "shredding",
    "name": "Shredding"
  },
  {
    "slug": "realtor",
    "name": "Realtor"
  },
  {
    "slug": "golf-communities",
    "name": "Golf communities"
  },
  {
    "slug": "new-home-communities",
    "name": "New home communities"
  },
  {
    "slug": "55-communities",
    "name": "55+ communities"
  },
  {
    "slug": "condos-and-townhomes",
    "name": "Condos and townhomes"
  },
  {
    "slug": "luxury-rentals",
    "name": "Luxury rentals"
  },
  {
    "slug": "lots-and-land",
    "name": "Lots and land"
  },
  {
    "slug": "commercial-and-investment-real-estate",
    "name": "Commercial and investment real estate"
  },
  {
    "slug": "1031-exchange",
    "name": "1031 exchange"
  },
  {
    "slug": "title-and-escrow",
    "name": "Title and escrow"
  },
  {
    "slug": "home-inspector",
    "name": "Home inspector"
  },
  {
    "slug": "appraiser",
    "name": "Appraiser"
  },
  {
    "slug": "land-surveyor",
    "name": "Land surveyor"
  },
  {
    "slug": "real-estate-photographer",
    "name": "Real estate photographer"
  },
  {
    "slug": "home-stager",
    "name": "Home stager"
  },
  {
    "slug": "home-and-auto-insurance",
    "name": "Home and auto insurance"
  },
  {
    "slug": "life-and-long-term-care-insurance",
    "name": "Life and long-term care insurance"
  },
  {
    "slug": "medicare-insurance",
    "name": "Medicare insurance"
  },
  {
    "slug": "trust-company",
    "name": "Trust company"
  },
  {
    "slug": "cpa",
    "name": "CPA"
  },
  {
    "slug": "real-estate-attorney",
    "name": "Real estate attorney"
  },
  {
    "slug": "business-attorney",
    "name": "Business attorney"
  },
  {
    "slug": "personal-injury-attorney",
    "name": "Personal injury attorney"
  },
  {
    "slug": "pool-service",
    "name": "Pool service"
  },
  {
    "slug": "landscaping",
    "name": "Landscaping"
  },
  {
    "slug": "hardscape-pavers-and-driveways",
    "name": "Hardscape, pavers and driveways"
  },
  {
    "slug": "artificial-turf",
    "name": "Artificial turf"
  },
  {
    "slug": "irrigation-and-rainwater",
    "name": "Irrigation and rainwater"
  },
  {
    "slug": "tree-and-palm-trimming",
    "name": "Tree and palm trimming"
  },
  {
    "slug": "plant-nursery-and-plant-service",
    "name": "Plant nursery and plant service"
  },
  {
    "slug": "pergolas-awnings-and-shade",
    "name": "Pergolas, awnings and shade"
  },
  {
    "slug": "outdoor-lighting",
    "name": "Outdoor lighting"
  },
  {
    "slug": "outdoor-furniture",
    "name": "Outdoor furniture"
  },
  {
    "slug": "kitchen-and-bath-remodeling",
    "name": "Kitchen and bath remodeling"
  },
  {
    "slug": "flooring",
    "name": "Flooring"
  },
  {
    "slug": "cabinetry-and-built-ins",
    "name": "Cabinetry and built-ins"
  },
  {
    "slug": "countertops",
    "name": "Countertops"
  },
  {
    "slug": "tile-and-stone",
    "name": "Tile and stone"
  },
  {
    "slug": "painting-and-wall-finishes",
    "name": "Painting and wall finishes"
  },
  {
    "slug": "stucco",
    "name": "Stucco"
  },
  {
    "slug": "windows-and-doors",
    "name": "Windows and doors"
  },
  {
    "slug": "window-coverings-shades-and-tint",
    "name": "Window coverings, shades and tint"
  },
  {
    "slug": "glass-mirrors-and-shower-doors",
    "name": "Glass, mirrors and shower doors"
  },
  {
    "slug": "garage-closet-and-home-organization",
    "name": "Garage, closet and home organization"
  },
  {
    "slug": "home-security",
    "name": "Home security"
  },
  {
    "slug": "insulation",
    "name": "Insulation"
  },
  {
    "slug": "concrete-and-foundation-repair",
    "name": "Concrete and foundation repair"
  },
  {
    "slug": "demolition-and-excavation",
    "name": "Demolition and excavation"
  },
  {
    "slug": "furniture-rugs-and-antiques",
    "name": "Furniture, rugs and antiques"
  },
  {
    "slug": "mattresses",
    "name": "Mattresses"
  },
  {
    "slug": "lighting-showroom",
    "name": "Lighting showroom"
  },
  {
    "slug": "plumbing-fixture-showroom",
    "name": "Plumbing fixture showroom"
  },
  {
    "slug": "luxury-appliances-and-repair",
    "name": "Luxury appliances and repair"
  },
  {
    "slug": "home-gym-installation",
    "name": "Home gym installation"
  },
  {
    "slug": "dermatologist",
    "name": "Dermatologist"
  },
  {
    "slug": "dentist",
    "name": "Dentist"
  },
  {
    "slug": "pediatric-dentist-and-orthodontist",
    "name": "Pediatric dentist and orthodontist"
  },
  {
    "slug": "hormone-therapy-and-mens-health",
    "name": "Hormone therapy and men's health"
  },
  {
    "slug": "womens-health-and-fertility",
    "name": "Women's health and fertility"
  },
  {
    "slug": "weight-loss-clinic",
    "name": "Weight loss clinic"
  },
  {
    "slug": "hair-restoration",
    "name": "Hair restoration"
  },
  {
    "slug": "iv-therapy",
    "name": "IV therapy"
  },
  {
    "slug": "urgent-care",
    "name": "Urgent care"
  },
  {
    "slug": "pediatrician",
    "name": "Pediatrician"
  },
  {
    "slug": "cardiologist",
    "name": "Cardiologist"
  },
  {
    "slug": "orthopedics-and-sports-medicine",
    "name": "Orthopedics and sports medicine"
  },
  {
    "slug": "chiropractor",
    "name": "Chiropractor"
  },
  {
    "slug": "podiatrist",
    "name": "Podiatrist"
  },
  {
    "slug": "ent-allergy-and-hearing",
    "name": "ENT, allergy and hearing"
  },
  {
    "slug": "sleep-clinic",
    "name": "Sleep clinic"
  },
  {
    "slug": "vein-clinic",
    "name": "Vein clinic"
  },
  {
    "slug": "eye-care-and-lasik",
    "name": "Eye care and LASIK"
  },
  {
    "slug": "therapy-and-counseling",
    "name": "Therapy and counseling"
  },
  {
    "slug": "executive-and-life-coach",
    "name": "Executive and life coach"
  },
  {
    "slug": "spa",
    "name": "Spa"
  },
  {
    "slug": "massage",
    "name": "Massage"
  },
  {
    "slug": "acupuncture",
    "name": "Acupuncture"
  },
  {
    "slug": "recovery-studio",
    "name": "Recovery studio"
  },
  {
    "slug": "hair-salon-and-blowout-bar",
    "name": "Hair salon and blowout bar"
  },
  {
    "slug": "barber-and-mens-grooming",
    "name": "Barber and men's grooming"
  },
  {
    "slug": "nail-salon",
    "name": "Nail salon"
  },
  {
    "slug": "lash-and-brow",
    "name": "Lash and brow"
  },
  {
    "slug": "spray-tan",
    "name": "Spray tan"
  },
  {
    "slug": "makeup-artist",
    "name": "Makeup artist"
  },
  {
    "slug": "personal-trainer",
    "name": "Personal trainer"
  },
  {
    "slug": "health-club",
    "name": "Health club"
  },
  {
    "slug": "pilates",
    "name": "Pilates"
  },
  {
    "slug": "yoga",
    "name": "Yoga"
  },
  {
    "slug": "boxing-and-crossfit",
    "name": "Boxing and CrossFit"
  },
  {
    "slug": "nutritionist",
    "name": "Nutritionist"
  },
  {
    "slug": "tennis-and-pickleball-club",
    "name": "Tennis and pickleball club"
  },
  {
    "slug": "steakhouse",
    "name": "Steakhouse"
  },
  {
    "slug": "fine-dining",
    "name": "Fine dining"
  },
  {
    "slug": "italian",
    "name": "Italian"
  },
  {
    "slug": "sushi",
    "name": "Sushi"
  },
  {
    "slug": "mexican",
    "name": "Mexican"
  },
  {
    "slug": "seafood",
    "name": "Seafood"
  },
  {
    "slug": "mediterranean",
    "name": "Mediterranean"
  },
  {
    "slug": "french",
    "name": "French"
  },
  {
    "slug": "pizza",
    "name": "Pizza"
  },
  {
    "slug": "bbq",
    "name": "BBQ"
  },
  {
    "slug": "farm-to-table",
    "name": "Farm to table"
  },
  {
    "slug": "plant-based",
    "name": "Plant-based"
  },
  {
    "slug": "brunch",
    "name": "Brunch"
  },
  {
    "slug": "cocktail-and-rooftop-bars",
    "name": "Cocktail and rooftop bars"
  },
  {
    "slug": "wine-bar",
    "name": "Wine bar"
  },
  {
    "slug": "sports-bar",
    "name": "Sports bar"
  },
  {
    "slug": "coffee-shop",
    "name": "Coffee shop"
  },
  {
    "slug": "bakery-and-cake-designer",
    "name": "Bakery and cake designer"
  },
  {
    "slug": "juice-bar",
    "name": "Juice bar"
  },
  {
    "slug": "ice-cream-and-chocolatier",
    "name": "Ice cream and chocolatier"
  },
  {
    "slug": "private-chef",
    "name": "Private chef"
  },
  {
    "slug": "caterer",
    "name": "Caterer"
  },
  {
    "slug": "meal-prep-and-grocery-delivery",
    "name": "Meal prep and grocery delivery"
  },
  {
    "slug": "butcher-and-gourmet-market",
    "name": "Butcher and gourmet market"
  },
  {
    "slug": "wine-and-spirits",
    "name": "Wine and spirits"
  },
  {
    "slug": "event-planner",
    "name": "Event planner"
  },
  {
    "slug": "wedding-planner",
    "name": "Wedding planner"
  },
  {
    "slug": "event-venue",
    "name": "Event venue"
  },
  {
    "slug": "photographer",
    "name": "Photographer"
  },
  {
    "slug": "videographer",
    "name": "Videographer"
  },
  {
    "slug": "dj-and-live-music",
    "name": "DJ and live music"
  },
  {
    "slug": "party-rentals-and-decor",
    "name": "Party rentals and decor"
  },
  {
    "slug": "bartending-service",
    "name": "Bartending service"
  },
  {
    "slug": "invitations-and-stationery",
    "name": "Invitations and stationery"
  },
  {
    "slug": "luxury-car-dealer",
    "name": "Luxury car dealer"
  },
  {
    "slug": "car-detailing-and-ceramic-coating",
    "name": "Car detailing and ceramic coating"
  },
  {
    "slug": "window-tint-ppf-and-wraps",
    "name": "Window tint, PPF and wraps"
  },
  {
    "slug": "auto-repair-and-tires",
    "name": "Auto repair and tires"
  },
  {
    "slug": "chauffeur-and-limousine",
    "name": "Chauffeur and limousine"
  },
  {
    "slug": "car-storage-and-garage-condos",
    "name": "Car storage and garage condos"
  },
  {
    "slug": "rv-dealer-and-storage",
    "name": "RV dealer and storage"
  },
  {
    "slug": "boat-dealer-and-storage",
    "name": "Boat dealer and storage"
  },
  {
    "slug": "luxury-travel-advisor",
    "name": "Luxury travel advisor"
  },
  {
    "slug": "resort-and-hotel",
    "name": "Resort and hotel"
  },
  {
    "slug": "passport-and-visa-service",
    "name": "Passport and visa service"
  },
  {
    "slug": "bike-and-e-bike-shop",
    "name": "Bike and e-bike shop"
  },
  {
    "slug": "senior-living-and-memory-care",
    "name": "Senior living and memory care"
  },
  {
    "slug": "in-home-care-and-home-health",
    "name": "In-home care and home health"
  },
  {
    "slug": "private-school-and-preschool",
    "name": "Private school and preschool"
  },
  {
    "slug": "tutoring-and-test-prep",
    "name": "Tutoring and test prep"
  },
  {
    "slug": "nanny-and-childcare",
    "name": "Nanny and childcare"
  },
  {
    "slug": "summer-camps",
    "name": "Summer camps"
  },
  {
    "slug": "music-lessons",
    "name": "Music lessons"
  },
  {
    "slug": "art-classes",
    "name": "Art classes"
  },
  {
    "slug": "dance-studio",
    "name": "Dance studio"
  },
  {
    "slug": "martial-arts",
    "name": "Martial arts"
  },
  {
    "slug": "youth-sports-club",
    "name": "Youth sports club"
  },
  {
    "slug": "swim-school",
    "name": "Swim school"
  },
  {
    "slug": "speech-and-occupational-therapy",
    "name": "Speech and occupational therapy"
  },
  {
    "slug": "kids-parties",
    "name": "Kids parties"
  },
  {
    "slug": "veterinarian",
    "name": "Veterinarian"
  },
  {
    "slug": "pet-grooming",
    "name": "Pet grooming"
  },
  {
    "slug": "pet-boarding-and-daycare",
    "name": "Pet boarding and daycare"
  },
  {
    "slug": "pet-sitter-and-dog-walker",
    "name": "Pet sitter and dog walker"
  },
  {
    "slug": "dog-trainer",
    "name": "Dog trainer"
  },
  {
    "slug": "pet-supply-store",
    "name": "Pet supply store"
  },
  {
    "slug": "pet-insurance",
    "name": "Pet insurance"
  },
  {
    "slug": "jewelry-and-watches",
    "name": "Jewelry and watches"
  },
  {
    "slug": "mens-clothier-and-formalwear",
    "name": "Men's clothier and formalwear"
  },
  {
    "slug": "womens-boutique",
    "name": "Women's boutique"
  },
  {
    "slug": "shoes-and-handbags",
    "name": "Shoes and handbags"
  },
  {
    "slug": "eyewear",
    "name": "Eyewear"
  },
  {
    "slug": "luxury-consignment",
    "name": "Luxury consignment"
  },
  {
    "slug": "perfume-and-home-fragrance",
    "name": "Perfume and home fragrance"
  },
  {
    "slug": "art-gallery",
    "name": "Art gallery"
  },
  {
    "slug": "florist",
    "name": "Florist"
  },
  {
    "slug": "marketing-and-web-design",
    "name": "Marketing and web design"
  },
  {
    "slug": "coworking-and-private-office",
    "name": "Coworking and private office"
  },
  {
    "slug": "private-country-club",
    "name": "Private country club"
  },
  {
    "slug": "public-and-resort-golf",
    "name": "Public and resort golf"
  },
  {
    "slug": "golf-lessons",
    "name": "Golf lessons"
  },
  {
    "slug": "indoor-golf-and-simulators",
    "name": "Indoor golf and simulators"
  },
  {
    "slug": "club-fitting",
    "name": "Club fitting"
  },
  {
    "slug": "golf-club-repair-and-regripping",
    "name": "Golf club repair and regripping"
  },
  {
    "slug": "golf-fitness",
    "name": "Golf fitness"
  },
  {
    "slug": "golf-mental-coach",
    "name": "Golf mental coach"
  },
  {
    "slug": "golf-shop-and-apparel",
    "name": "Golf shop and apparel"
  },
  {
    "slug": "launch-monitors-and-golf-tech",
    "name": "Launch monitors and golf tech"
  },
  {
    "slug": "golf-cart-sales-and-service",
    "name": "Golf cart sales and service"
  },
  {
    "slug": "golf-travel-and-vacation-rentals",
    "name": "Golf travel and vacation rentals"
  },
  {
    "slug": "golf-leagues-and-tournaments",
    "name": "Golf leagues and tournaments"
  },
  {
    "slug": "golf-photographer",
    "name": "Golf photographer"
  },
  {
    "slug": "golf-art-and-memorabilia",
    "name": "Golf art and memorabilia"
  },
  {
    "slug": "golf-course-architect",
    "name": "Golf course architect"
  }
];

export const directoryListings = [
  {
    "name": "Delaney Construction Co., Inc.",
    "category": "custom-home-builders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46686 Bradshaw Trail",
    "description": "Construction company in La Quinta, California.",
    "cid": "11884588693057625697"
  },
  {
    "name": "Sun Vista Construction",
    "category": "custom-home-builders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51625 Desert Club Dr #205",
    "website": "https://sunvistaconstruction.com/",
    "description": "Construction company in La Quinta, California.",
    "cid": "7848108860792430611"
  },
  {
    "name": "Troy Pro",
    "category": "custom-home-builders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 200",
    "website": "https://troypro.com/",
    "description": "Construction company in La Quinta, California.",
    "cid": "485637914550506486"
  },
  {
    "name": "Vance Builders",
    "category": "custom-home-builders",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Construction company in La Quinta, California.",
    "cid": "11114521780756024505"
  },
  {
    "name": "Rilington Group",
    "category": "custom-home-builders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado #205",
    "website": "http://www.rilingtongroup.com/contact_us.html",
    "description": "Construction company in La Quinta, California.",
    "cid": "7028728569635024879"
  },
  {
    "name": "Stewart Woodard, AIA",
    "category": "architects",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80880 Vista Bonita Trail",
    "description": "Architect in La Quinta, California.",
    "cid": "9326535281159440366"
  },
  {
    "name": "South West Concepts Inc., Architect",
    "category": "architects",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado #106",
    "website": "http://www.swconcepts.com/",
    "description": "Architect in La Quinta, California.",
    "cid": "9379349636898958146"
  },
  {
    "name": "Hudgins Design Group, Inc.",
    "category": "architects",
    "city": "Dana Point",
    "zip": "92629",
    "street": "34163 Pacific Coast Highway, Suite 200",
    "website": "https://www.hudginsdesign.com/",
    "description": "Architecture firm with homes at The Madison Club and The Quarry in La Quinta. Offices in Dana Point, California and Austin, Texas.",
    "manual": true
  },
  {
    "name": "Castle Comforts",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://castle-comforts.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "10469307660187196502"
  },
  {
    "name": "Designs by Kaveh",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://thedbkgroup.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "13581490775291814746"
  },
  {
    "name": "Medical Interior Design",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-405 CA-111",
    "description": "Interior designer in La Quinta, California.",
    "cid": "14670484838301021888"
  },
  {
    "name": "Duende Design",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 #9-259",
    "website": "http://duendedesign.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "2072837917241826041"
  },
  {
    "name": "The Haus of Design",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79095 Arbola Cir",
    "description": "Interior designer in La Quinta, California.",
    "cid": "3310428976115521122"
  },
  {
    "name": "Caldi Caldi",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St",
    "description": "Interior designer in La Quinta, California.",
    "cid": "4002197671309722717"
  },
  {
    "name": "Richard Read Interiors",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 104",
    "website": "http://www.richardreadinteriors.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "5275594201659164606"
  },
  {
    "name": "Jen Adair Interiors",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79818 Viento Dr",
    "website": "https://jenadairinteriors.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "5609010876552578965"
  },
  {
    "name": "Emmons Carol",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80560 Weiskopf",
    "description": "Interior designer in La Quinta, California.",
    "cid": "6941372320005206148"
  },
  {
    "name": "Fitzwell Interiors, Inc.",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 206",
    "website": "http://www.fitzwellinteriors.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "725028673826775534"
  },
  {
    "name": "Architerior Interior Design",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "52045 Avenida Carranza",
    "website": "http://www.architeriordesign.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "7409559336070947573"
  },
  {
    "name": "Willetts Design & Associates",
    "category": "interior-designers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr",
    "website": "https://willettsdesign.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "8445483023219969174"
  },
  {
    "name": "Tub & Tile Doctor",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54280 Avenida Juarez",
    "description": "General contractor in La Quinta, California.",
    "cid": "10101870491134628392"
  },
  {
    "name": "Stonefield Estates",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46600 Washington St Suite #4",
    "description": "General contractor in La Quinta, California.",
    "cid": "10729420817594457714"
  },
  {
    "name": "Galati Enterprises",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78050 Cll Cadiz",
    "description": "General contractor in La Quinta, California.",
    "cid": "11040523820936261452"
  },
  {
    "name": "Dreamwork Development Corp",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78895 Wakefield Cir",
    "website": "http://dreamworkcorp.mobi/",
    "description": "General contractor in La Quinta, California.",
    "cid": "16956324840339195295"
  },
  {
    "name": "Statewide Services, Inc.",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St Ste 4101",
    "website": "https://www.statewideservices.com/",
    "description": "General contractor in La Quinta, California.",
    "cid": "4287562758113825574"
  },
  {
    "name": "Coachella Valley Remod",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "description": "Remodeler in La Quinta, California.",
    "cid": "4434469893207648276"
  },
  {
    "name": "Pacific Palms Construction",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51460 Cll Iloilo",
    "description": "General contractor in La Quinta, California.",
    "cid": "5302867790922339211"
  },
  {
    "name": "L&R Remodeling & construction",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79770 Viento Dr",
    "website": "http://lrremodeling.com/",
    "description": "General contractor in La Quinta, California.",
    "cid": "5583527339577669660"
  },
  {
    "name": "Westco Development",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55575 Medalist Dr",
    "website": "http://westcodevelopment.com/contact.php",
    "description": "General contractor in La Quinta, California.",
    "cid": "7786216149882035977"
  },
  {
    "name": "Full Service General Contracting",
    "category": "general-contractors-and-remodelers",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St",
    "description": "General contractor in La Quinta, California.",
    "cid": "9367790703468073952"
  },
  {
    "name": "Roadrunner Pool Services",
    "category": "pool-builders-and-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78600 CA-111",
    "website": "https://www.roadrunnerpools.com/",
    "description": "Swimming pool contractor in La Quinta, California.",
    "cid": "5610879041250389300"
  },
  {
    "name": "Innovative Pool Management LLC",
    "category": "pool-builders-and-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 Ste 9 #248",
    "website": "http://www.innovativepoolmanagement.com/",
    "description": "Swimming pool contractor in La Quinta, California.",
    "cid": "7346549655689819422"
  },
  {
    "name": "Ojeda Pool & Spa",
    "category": "pool-builders-and-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://ojedapools.com/",
    "description": "Swimming pool contractor in La Quinta, California.",
    "cid": "9337245659770014999"
  },
  {
    "name": "California Patio",
    "category": "outdoor-kitchens-and-grills",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79305 CA-111",
    "website": "https://californiapatio.com/la-quinta-design-center/",
    "description": "Outdoor furniture store in La Quinta, California.",
    "cid": "7042898743998914913"
  },
  {
    "name": "SMG Audio Video",
    "category": "home-theater-and-smart-home",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79774 Ambassador Cir",
    "website": "https://www.smgaudiovideo.com/",
    "description": "Home theater store in La Quinta, California.",
    "cid": "11143523492084155731"
  },
  {
    "name": "Integration Techs",
    "category": "home-theater-and-smart-home",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78740 CA-111",
    "website": "https://integrationtechs.com/",
    "description": "Home automation company in La Quinta, California.",
    "cid": "17433701943257792998"
  },
  {
    "name": "Pro Circuit A.V.,Inc.",
    "category": "home-theater-and-smart-home",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78474 CA-111 Ste b",
    "website": "http://procircuitav.com/",
    "description": "Audio visual consultant in La Quinta, California.",
    "cid": "13892732319866277232"
  },
  {
    "name": "Intelligent Technology Solutions",
    "category": "home-theater-and-smart-home",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78105 Cll Estado Ste B",
    "website": "http://intelltechsolutions.com/",
    "description": "Audio visual consultant in La Quinta, California.",
    "cid": "15218379333439217064"
  },
  {
    "name": "Grindhouse Audio / Video",
    "category": "home-theater-and-smart-home",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51321 Avenida Bermudas #1125",
    "website": "http://www.grindhouseav.com/",
    "description": "Audio visual equipment supplier in La Quinta, California.",
    "cid": "5938539464748475869"
  },
  {
    "name": "L3 Pro Sound Lighting Video",
    "category": "home-theater-and-smart-home",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 201",
    "website": "http://www.l3lightingdesign.com/",
    "description": "Audiovisual equipment rental service in La Quinta, California.",
    "cid": "13137033504407895780"
  },
  {
    "name": "Michael Raji - Thrivent",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79088 Acacia Wy",
    "website": "https://connect.thrivent.com/michael-raji",
    "description": "Financial planner in La Quinta, California.",
    "cid": "10508408483445255359"
  },
  {
    "name": "Northwestern Mutual",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #200f",
    "website": "https://www.northwesternmutual.com/financial-professionals/",
    "description": "Financial planner in La Quinta, California.",
    "cid": "12884368135268780238"
  },
  {
    "name": "U.S. Bancorp Advisors - Financial Advisors: La Quinta",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78435 CA-111",
    "website": "https://www.usbank.com/wealth-management/find-an-advisor/ca/la-quinta/",
    "description": "Financial planner in La Quinta, California.",
    "cid": "13223253695455780284"
  },
  {
    "name": "U.S. Bancorp Advisors - Financial Advisors: Victor Hernandez",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78435 CA-111",
    "website": "https://www.usbank.com/wealth-management/find-an-advisor/ca/la-quinta/victor-hernandez-3/",
    "description": "Financial planner in La Quinta, California.",
    "cid": "16533310910592290593"
  },
  {
    "name": "Mike Murrell - Thrivent",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44875 Via Marabel",
    "website": "https://connect.thrivent.com/michael-murrell",
    "description": "Financial planner in La Quinta, California.",
    "cid": "15766451975174566318"
  },
  {
    "name": "Raymond James Financial Services",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81-225 Golf View Dr #1",
    "website": "http://www.raymondjames.com/",
    "description": "Investment service in La Quinta, California.",
    "cid": "15980705968432092380"
  },
  {
    "name": "Rinker Financial",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 201",
    "website": "http://www.rinkerfinancial.com/",
    "description": "Financial planner in La Quinta, California.",
    "cid": "3097823569259741423"
  },
  {
    "name": "Olympic Investment Group",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54821 Inverness Way",
    "description": "Investment service in La Quinta, California.",
    "cid": "3726212667434940256"
  },
  {
    "name": "Pension Portfolios",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Coyote Creek",
    "website": "http://www.penportonline.com/",
    "description": "Financial planner in La Quinta, California.",
    "cid": "7908473276828668765"
  },
  {
    "name": "Solis Wealth Management Inc",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78075 Main St #204",
    "website": "https://soliswealth.com/",
    "description": "Financial consultant in La Quinta, California.",
    "cid": "8551070451028492077"
  },
  {
    "name": "Nich Capital Partners",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48530 San Pedro St",
    "website": "http://nichcapitalpartners.com/",
    "description": "Financial consultant in La Quinta, California.",
    "cid": "974959783269836868"
  },
  {
    "name": "Prosolace Insurance Solutions for Professionals",
    "category": "wealth-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78109 Lago Dr",
    "website": "http://www.trglife.net/",
    "description": "Business to business service in La Quinta, California.",
    "cid": "12036195915540045664"
  },
  {
    "name": "Hudson Martin PC La Quinta",
    "category": "estate-planning-attorneys",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-100 Main St Ste 201",
    "website": "https://www.hudsonmartin.com/",
    "description": "Law firm in La Quinta, California.",
    "cid": "1266177009623110659"
  },
  {
    "name": "Gartland Law Firm",
    "category": "estate-planning-attorneys",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78900 Avenue 47 #112",
    "website": "http://gartlandlaw.com/",
    "description": "Tax attorney in La Quinta, California.",
    "cid": "1546101241514919781"
  },
  {
    "name": "Barton Law Firm",
    "category": "estate-planning-attorneys",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 110",
    "description": "Estate planning attorney in La Quinta, California.",
    "cid": "6208949574163561337"
  },
  {
    "name": "Shoup Legal - Estate Planning, Probate, Trust Administration (La Quinta Office)",
    "category": "estate-planning-attorneys",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado Ste 15",
    "website": "http://www.shouplegal.com/",
    "description": "Estate planning attorney in La Quinta, California.",
    "cid": "980566992567108890"
  },
  {
    "name": "California Bank of Commerce",
    "category": "banks",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47000 Washington St",
    "website": "http://www.banksocal.com/",
    "description": "Bank in La Quinta, California.",
    "cid": "12640045649429877015"
  },
  {
    "name": "U.S. Bank Branch",
    "category": "banks",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78435 CA-111",
    "website": "https://www.usbank.com/locations/california/la-quinta/78435-highway-111-bank-atm/",
    "description": "Bank in La Quinta, California.",
    "cid": "14637356520776508333"
  },
  {
    "name": "Wells Fargo Bank",
    "category": "banks",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79234 CA-111",
    "website": "https://locations.wellsfargo.com/ca/la-quinta/79234-highway-111",
    "description": "Bank in La Quinta, California.",
    "cid": "15353467450373387748"
  },
  {
    "name": "Balboa Thrift and Loan",
    "category": "banks",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr",
    "website": "http://www.balboathrift.com/",
    "description": "Bank in La Quinta, California.",
    "cid": "6483699724642057231"
  },
  {
    "name": "Bank of America (with Drive-thru ATM)",
    "category": "banks",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-400 CA-111",
    "website": "https://locators.bankofamerica.com/ca/laquinta/financial-centers-la-quinta-12957.html",
    "description": "Bank in La Quinta, California.",
    "cid": "7536225760472939838"
  },
  {
    "name": "Chase Bank",
    "category": "banks",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78805 CA-111",
    "website": "https://www.chase.com/locator/banking/us/ca/la-quinta/78805-highway-111",
    "description": "Bank in La Quinta, California.",
    "cid": "8453437417368013831"
  },
  {
    "name": "Karen Schenone at CrossCountry Mortgage",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr Ste 200",
    "website": "https://www.ccm.com/karen-schenone",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "10665153000031740889"
  },
  {
    "name": "Alpine Mortgage Planning",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St #4202",
    "website": "http://www.alpinemc.com/",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "10823865890972306636"
  },
  {
    "name": "American Financial Network, Inc.",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St",
    "website": "http://www.afncorp.com/",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "12327944961379735611"
  },
  {
    "name": "Vernon Etter at CrossCountry Mortgage",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr Ste 200",
    "website": "https://www.ccm.com/vernon-etter/",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "13749818196819745189"
  },
  {
    "name": "Dave Warth Mortgage Broker",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111",
    "website": "http://www.davewarth.net/contactus.php",
    "description": "Mortgage broker in La Quinta, California.",
    "cid": "14438698610471771754"
  },
  {
    "name": "Diversified Capital Funding",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "15034796888609617220"
  },
  {
    "name": "Carla Mullins at CrossCountry Mortgage",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr Ste 200",
    "website": "https://www.ccm.com/carla-mullins",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "16355158959788211429"
  },
  {
    "name": "Founders Alliance Mortgage and Investments, Inc",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Ste 200J",
    "website": "https://www.foundersalliancemtg.com/",
    "description": "Mortgage broker in La Quinta, California.",
    "cid": "17386591936748765711"
  },
  {
    "name": "Barbara Cadman at CrossCountry Mortgage",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr Ste 200",
    "website": "https://www.ccm.com/barbara-cadman",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "18381201769888713950"
  },
  {
    "name": "Mountain West Financial",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47 050 Washington Street Suite 4202",
    "website": "https://www.laquinta.mwfinc.com/",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "2653303250570856940"
  },
  {
    "name": "Envoy Mortgage",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47110 Washington St #101",
    "website": "https://www.envoymortgage.com/branch/la-quinta-ca-810/",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "3961668548127716300"
  },
  {
    "name": "Chase Mortgage",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78805 CA-111",
    "website": "https://www.chase.com/",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "4771920111771736817"
  },
  {
    "name": "Provident Bank Mortgage",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51105 Avenida Villa #1",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "573572111633689806"
  },
  {
    "name": "Hacienda Home Loans, Inc.",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico #202",
    "website": "https://www.haciendahomeloansinc.com/",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "813988427705003191"
  },
  {
    "name": "Oscar Amezcua - Chase Home Lending Advisor - NMLS ID 1182111",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78805 CA-111",
    "website": "https://homelendingadvisor.chase.com/ca/la-quinta/78805-highway-111",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "8654846495897412395"
  },
  {
    "name": "Amanda Stacy at CrossCountry Mortgage",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr Ste 200",
    "website": "https://www.ccm.com/amanda-stacy",
    "description": "Mortgage lender in La Quinta, California.",
    "cid": "9174114104379776129"
  },
  {
    "name": "Golden Properties",
    "category": "home-watch",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 202-A",
    "website": "https://www.goldenprop.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "11831712515342067411"
  },
  {
    "name": "Real Estate and Mortgage Loan Expert Michael Charles",
    "category": "mortgage-lenders",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43845 Milan Ct",
    "website": "https://charlesdesertrealestate.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "2020049834652397146"
  },
  {
    "name": "B. B. Legacy Protection",
    "category": "private-security",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr STE 104",
    "website": "https://blegacyprotect.com/",
    "description": "Security guard service in La Quinta, California.",
    "cid": "15437076091429316682"
  },
  {
    "name": "Serna & Associates",
    "category": "private-security",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78401 CA-111 Ste a",
    "website": "http://www.joinsernasecurity.net/",
    "description": "Security guard service in La Quinta, California.",
    "cid": "4106396729182286333"
  },
  {
    "name": "Desert Guard Inc",
    "category": "private-security",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado Ste 203",
    "website": "http://www.joindgi.com/",
    "description": "Security guard service in La Quinta, California.",
    "cid": "59585253188588924"
  },
  {
    "name": "Mirage Medical Spa",
    "category": "med-spas",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47020 Washington St",
    "website": "https://miragemedicalspa.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "10849399849981278148"
  },
  {
    "name": "CARE Esthetics of La Quinta",
    "category": "med-spas",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78138 Calle Tampico",
    "website": "https://care-estheticslaquinta.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "11490447942723410886"
  },
  {
    "name": "Skinceptional Medi Spa",
    "category": "med-spas",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 #160",
    "website": "https://skinceptionalspa.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "14598027619795427397"
  },
  {
    "name": "La Quinta Medspa",
    "category": "med-spas",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-350 Washington St STE 103",
    "website": "http://www.laquintamedspa.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "15200313001523546960"
  },
  {
    "name": "Wellness By Aesthetica Medical Spa",
    "category": "med-spas",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Amigo Ste 104",
    "website": "http://wellnessbyaesthetica.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "15362250837570557323"
  },
  {
    "name": "Beauty Health and Wellness",
    "category": "med-spas",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico #103",
    "website": "http://www.beautyhw.org/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "5835135088152073798"
  },
  {
    "name": "About Face Medical Asthestics",
    "category": "med-spas",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 105",
    "website": "http://www.ezveins.com/",
    "description": "Skin care clinic in La Quinta, California.",
    "cid": "10835204647862593018"
  },
  {
    "name": "Contour Dermatology and Cosmetic Surgery Center - La Quinta",
    "category": "med-spas",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46080 Jefferson St",
    "website": "https://contourderm.com/la-quinta-clinic/",
    "description": "Skin care clinic in La Quinta, California.",
    "cid": "9095565859582240101"
  },
  {
    "name": "Timothy Jochen, MD",
    "category": "plastic-surgeons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46080 Jefferson St",
    "website": "https://contourderm.com/la-quinta-clinic/",
    "description": "Dermatologist in La Quinta, California.",
    "cid": "1608575129361435962"
  },
  {
    "name": "Thrive Functional Wellness Center",
    "category": "longevity-and-functional-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 285",
    "website": "https://thrivefunctionalwellness.com/",
    "description": "Wellness center in La Quinta, California.",
    "cid": "18412733603226146386"
  },
  {
    "name": "Live Well Clinic",
    "category": "longevity-and-functional-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78900 Avenue 47 #102",
    "website": "https://www.livewellclinic.org/",
    "description": "Alternative medicine practitioner in La Quinta, California.",
    "cid": "10902018349752590003"
  },
  {
    "name": "One Life Naturopathic",
    "category": "longevity-and-functional-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado #4",
    "website": "https://onelifenaturopathic.org/",
    "description": "Medical office in La Quinta, California.",
    "cid": "2367505431955270277"
  },
  {
    "name": "Dalip Tibb, M.D., A.P.C.",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 #101",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "10692140624007926146"
  },
  {
    "name": "Dr. Andrew Nguyen",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "10858160223790100491"
  },
  {
    "name": "Dr. Derek C. Mortimer-Lamb, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78822 CA-111",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "1105187193534258227"
  },
  {
    "name": "Dr. Murthy V. Andavolu, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay #200",
    "description": "Internist in La Quinta, California.",
    "cid": "11370712116263563876"
  },
  {
    "name": "Dr. Maureen P. Strohm, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "11482188071112180590"
  },
  {
    "name": "Dr. Vanessa Ho",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "11532205121027102324"
  },
  {
    "name": "Tiffany Bell Davlantes, FNP",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr 3rd floor",
    "website": "https://eisenhowerhealth.org/services/primarycare/e365/providers/",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "12029902316343269250"
  },
  {
    "name": "Dr. Grace Huang",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay #210",
    "description": "Internist in La Quinta, California.",
    "cid": "12328729485230737502"
  },
  {
    "name": "Dr. Edith Gonzalez, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78467 CA-111",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "12480889393580408504"
  },
  {
    "name": "Julia L. Martin, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr Fl 3",
    "website": "https://eisenhowerhealth.org/find-a-doctor/?action=detail&template=basic&drNo=30348",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "13039438919503771145"
  },
  {
    "name": "Krista L Burris, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Internist in La Quinta, California.",
    "cid": "13183066059480536814"
  },
  {
    "name": "Russell J. Grant, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "website": "https://www.emc.org/find-a-doctor/?action=detail&drNo=3207",
    "description": "Internist in La Quinta, California.",
    "cid": "13197865371182640353"
  },
  {
    "name": "Dr. David E. Hjerpe, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "13500612013154686247"
  },
  {
    "name": "Gregory A. Pecchia, DO",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "website": "https://www.eisenhowerhealth.org/find-a-doctor/?action=detail&drNo=6867",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "13547629129999660099"
  },
  {
    "name": "Dr. Perry Schall",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr Fl 3",
    "website": "https://eisenhowerhealth.org/provider/?cache=on&action=detail&dataRef=284&template=print",
    "description": "Internist in La Quinta, California.",
    "cid": "14076276606163798669"
  },
  {
    "name": "Werner Gonzalez Family Practice",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St STE A",
    "website": "https://www.wernergonzalezfamilypractice.com/",
    "description": "Medical clinic in La Quinta, California.",
    "cid": "14232184861021129495"
  },
  {
    "name": "Dr. Jenna Grindle",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr Fl 2",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "14338243205864382254"
  },
  {
    "name": "Anna Maria Kayaloglou MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "42580 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "15105612113620538424"
  },
  {
    "name": "Homan Zadeh md",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd #109",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "15271547352673174711"
  },
  {
    "name": "Dr. Sacho Kondovski",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 110",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "15397427860030222962"
  },
  {
    "name": "Dulce Oandasan",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr Fl 2",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "15688293592198737406"
  },
  {
    "name": "Steele Stephen R DO",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "16384629522153364580"
  },
  {
    "name": "Kadile Peter M DO",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 207",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "1797199219642116741"
  },
  {
    "name": "Empire Physicians Medical Group",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico",
    "description": "Medical clinic in La Quinta, California.",
    "cid": "2008252950028379630"
  },
  {
    "name": "Curnock Amanda L MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Internist in La Quinta, California.",
    "cid": "2179077909002787370"
  },
  {
    "name": "Benjamin Mahdi",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr Fl 2",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "2470110184680490368"
  },
  {
    "name": "Prime Health 360, Family Medicine, Nina K. Maw Maw",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd Ste 107",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "2645317341242188963"
  },
  {
    "name": "T K Loan Pham Inc",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 117",
    "description": "Medical clinic in La Quinta, California.",
    "cid": "2762736958477182279"
  },
  {
    "name": "Reema Khurram",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Internist in La Quinta, California.",
    "cid": "3045424727438378466"
  },
  {
    "name": "Enrique Seamanduras-Navarro, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay Unit 140",
    "website": "https://www.mydohc.com/find-a-doctor/profile/?id=84",
    "description": "Internist in La Quinta, California.",
    "cid": "3124183103327840440"
  },
  {
    "name": "Rajdeep Brar",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr Fl 2",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "3689657746626099508"
  },
  {
    "name": "Andre De Leon",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "4443704123764661152"
  },
  {
    "name": "Dr. Randy Cohen",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "514234286320434606"
  },
  {
    "name": "Dennis Long",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr Fl 3",
    "description": "Medical clinic in La Quinta, California.",
    "cid": "5656868821999906384"
  },
  {
    "name": "United Medical Doctors",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79180 Corporate Centre Dr",
    "website": "https://unitedmd.com/",
    "description": "Medical clinic in La Quinta, California.",
    "cid": "6095264822177799014"
  },
  {
    "name": "Catherine Bianchi, MD, MBA",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Ste 100",
    "website": "https://www.bbfamilymedicine.com/about-our-medical-doctors",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "6287777610578478206"
  },
  {
    "name": "Dr. Anthony D. Streutker, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78822 CA-111",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "7062346645800449128"
  },
  {
    "name": "Shirley Ivy Uy",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "7775517566272741023"
  },
  {
    "name": "Dr. Arpee Yeretzian",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "website": "https://eisenhowerhealth.org/provider/?cache=on&action=detail&dataRef=381&template=print",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "8248802580269737347"
  },
  {
    "name": "Seyed Hamid Hemmati",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Internist in La Quinta, California.",
    "cid": "8357990582182810720"
  },
  {
    "name": "Dr. Kulwinder K. Fayssoux, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "8721155211333664781"
  },
  {
    "name": "Dr. Kenneth D. Thrasher, DO",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "9271563467187271332"
  },
  {
    "name": "Dr. Erica M. Ruiz, MD",
    "category": "concierge-and-primary-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47110 Washington St Ste 203",
    "website": "https://www.ruizmds.com/",
    "description": "Family practice physician in La Quinta, California.",
    "cid": "9952508026519278126"
  },
  {
    "name": "(PGTAA) Professional Golf Teachers Association of America",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92247",
    "street": "51321 Avenida Bermudas #912",
    "website": "http://www.pgtaa.com/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "3135832086720550693"
  },
  {
    "name": "#1 Rated Vacation Rental in the Desert - CASA PACIFICO 5 Star Luxury",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55935 Pinehurst",
    "website": "https://smartervacation.rentals/property/casa-pacifico/#?g=2&ad=2&path=%2Fproperty%2F",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "10274381320364020621"
  },
  {
    "name": "#1 Rated Vacation Rental in the Desert - CASA SANTIAGO",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56840 Jack Nicklaus Blvd",
    "website": "https://smartervacation.rentals/property/casa-santiago/#?g=2&ad=2&path=/property/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "11478507860341540440"
  },
  {
    "name": "#one day at a time handyman service",
    "category": "handyman",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79435 Horizon Palms Cir",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "6129207962477910845"
  },
  {
    "name": "1/2sies Co.",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50921 Washington St Ste C-1",
    "website": "https://www.12siesco.com/",
    "description": "Ice cream shop in La Quinta, California.",
    "cid": "124527103189810230"
  },
  {
    "name": "111 U Spa",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78474 CA-111 Ste b",
    "description": "Massage spa in La Quinta, California.",
    "cid": "4543624023495614482"
  },
  {
    "name": "111 U Spa",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78474 CA-111 Ste b",
    "description": "Massage spa in La Quinta, California.",
    "cid": "4543624023495614482"
  },
  {
    "name": "24H Mold Inspection of La Quinta",
    "category": "home-inspector",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #205a",
    "website": "https://24hmoldinspection.com/locations/ca/24h-mold-inspection-of-la-quinta",
    "description": "Environmental consultant in La Quinta, California.",
    "cid": "10871500870083534766"
  },
  {
    "name": "5th Town Music",
    "category": "dj-and-live-music",
    "city": "La Quinta",
    "zip": "92253",
    "street": "52560 Avenida Vallejo",
    "website": "https://djfathom.com/",
    "description": "DJ service in La Quinta, California.",
    "cid": "16650356696451713881"
  },
  {
    "name": "913 PRODUCTIONS",
    "category": "real-estate-photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "website": "https://www.913productions.com/contact-us",
    "description": "Photographer in La Quinta, California.",
    "cid": "828609430662273617"
  },
  {
    "name": "913 PRODUCTIONS",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "website": "https://www.913productions.com/contact-us",
    "description": "Photographer in La Quinta, California.",
    "cid": "828609430662273617"
  },
  {
    "name": "913 PRODUCTIONS",
    "category": "videographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "website": "https://www.913productions.com/contact-us",
    "description": "Photographer in La Quinta, California.",
    "cid": "828609430662273617"
  },
  {
    "name": "A-List Make-Up Studio",
    "category": "makeup-artist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79 CA-111 #405",
    "description": "Cosmetics store in La Quinta, California.",
    "cid": "15970578682304025003"
  },
  {
    "name": "AAA La Quinta Insurance and Member Services",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46050 Washington St",
    "website": "https://www.ace.aaa.com/locations/La_Quinta-92253-34",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "16478625458326272373"
  },
  {
    "name": "AAA La Quinta Insurance and Member Services",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46050 Washington St",
    "website": "https://www.ace.aaa.com/locations/La_Quinta-92253-34",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "16478625458326272373"
  },
  {
    "name": "About Face Medical Asthestics",
    "category": "hormone-therapy-and-mens-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 105",
    "website": "http://www.ezveins.com/",
    "description": "Skin care clinic in La Quinta, California.",
    "cid": "10835204647862593018"
  },
  {
    "name": "ACE Carpet Cleaning",
    "category": "carpet-tile-and-grout-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44065 Tiara Pl",
    "website": "http://acecarpetlq.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "2364021788767817200"
  },
  {
    "name": "Acostas Cleaning Services",
    "category": "house-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45585 Deerbrook Cir",
    "description": "House cleaning service in La Quinta, California.",
    "cid": "11047550668258682189"
  },
  {
    "name": "Acostas Cleaning Services",
    "category": "carpet-tile-and-grout-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45585 Deerbrook Cir",
    "description": "House cleaning service in La Quinta, California.",
    "cid": "11047550668258682189"
  },
  {
    "name": "Acostas Cleaning Services",
    "category": "short-term-rental-services",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45585 Deerbrook Cir",
    "description": "House cleaning service in La Quinta, California.",
    "cid": "11047550668258682189"
  },
  {
    "name": "Acuity Eye Group - La Quinta",
    "category": "eyewear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "website": "https://www.acuityeyegroup.com/locations/detail/37/acuity-eye-group-la-quinta",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "5820658474163588419"
  },
  {
    "name": "Acuity Eye Group - La Quinta",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "website": "https://www.acuityeyegroup.com/locations/detail/37/acuity-eye-group-la-quinta",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "5820658474163588419"
  },
  {
    "name": "Acuity Eye Specialist Suite 103",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "4003229161743485127"
  },
  {
    "name": "ACW Group LLC SoCal",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78401 CA-111 Ste S",
    "website": "http://www.acwsocal.com/",
    "description": "Insurance broker in La Quinta, California.",
    "cid": "5740873917314836111"
  },
  {
    "name": "ACW Group LLC SoCal",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78401 CA-111 Ste S",
    "website": "http://www.acwsocal.com/",
    "description": "Insurance broker in La Quinta, California.",
    "cid": "5740873917314836111"
  },
  {
    "name": "Adame Aaron D OD",
    "category": "eyewear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico",
    "website": "http://www.adameeyecare.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "6357535560935970688"
  },
  {
    "name": "Adame Aaron D OD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico",
    "website": "http://www.adameeyecare.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "6357535560935970688"
  },
  {
    "name": "Adobe Grill",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49-499 Eisenhower Dr",
    "website": "https://laquintaresort.com/restaurant/adobe-grill/?SEO_id=GMB--1-R-PSPLQQQ-1",
    "description": "Restaurant in La Quinta, California.",
    "cid": "15670564730538445020"
  },
  {
    "name": "Advanced Dermatology & Skin Cancer Specialists La Quinta",
    "category": "dermatologist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay Ste Suite 120",
    "website": "https://advanceddermspecialists.com/",
    "description": "Dermatologist in La Quinta, California.",
    "cid": "11220121242115830838"
  },
  {
    "name": "Advanced Foot & Ankle Specialist",
    "category": "podiatrist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78437 CA-111",
    "description": "Medical clinic in La Quinta, California.",
    "cid": "16096408200004183045"
  },
  {
    "name": "Alankara Aveda Salon",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 105",
    "website": "http://www.alankarasalon.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "12637051358399924714"
  },
  {
    "name": "Alankara Aveda Salon",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 105",
    "website": "http://www.alankarasalon.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "12637051358399924714"
  },
  {
    "name": "Alankara Aveda Salon",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 105",
    "website": "http://www.alankarasalon.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "12637051358399924714"
  },
  {
    "name": "Alankara Aveda Salon",
    "category": "makeup-artist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 105",
    "website": "http://www.alankarasalon.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "12637051358399924714"
  },
  {
    "name": "Alexandrite Active & Golf Wear",
    "category": "golf-shop-and-apparel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St #103",
    "website": "http://www.shopalexandrite.com/",
    "description": "Clothing store in La Quinta, California.",
    "cid": "1251760286016955132"
  },
  {
    "name": "Alexandrite Men's",
    "category": "mens-clothier-and-formalwear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 103",
    "website": "http://shopalexandrite.com/",
    "description": "Men's clothing store in La Quinta, California.",
    "cid": "16635918902214876152"
  },
  {
    "name": "Alexandrite Men's",
    "category": "golf-shop-and-apparel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 103",
    "website": "http://shopalexandrite.com/",
    "description": "Men's clothing store in La Quinta, California.",
    "cid": "16635918902214876152"
  },
  {
    "name": "All in One Realty & Mortgage",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111",
    "website": "http://www.allinonerealtymortgage.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "2695832172296521580"
  },
  {
    "name": "All Seasons Tree Specialists",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111 #203",
    "website": "https://allseasonstreespecialists.com/",
    "description": "Arborist service in La Quinta, California.",
    "cid": "15409625405336772171"
  },
  {
    "name": "All Seasons Tree Specialists",
    "category": "tree-and-palm-trimming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111 #203",
    "website": "https://allseasonstreespecialists.com/",
    "description": "Arborist service in La Quinta, California.",
    "cid": "15409625405336772171"
  },
  {
    "name": "Almond Tree Tours",
    "category": "luxury-travel-advisor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78455 Cll Felipe",
    "website": "http://www.almondtreetours.com/",
    "description": "Travel agency in La Quinta, California.",
    "cid": "5576770150117878251"
  },
  {
    "name": "Almond Tree Tours",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78455 Cll Felipe",
    "website": "http://www.almondtreetours.com/",
    "description": "Travel agency in La Quinta, California.",
    "cid": "5576770150117878251"
  },
  {
    "name": "Aloha Touch & Healing by Jackie Rose",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 101",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "13010434389576492898"
  },
  {
    "name": "Alt9 Design",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78620 Sanita Dr",
    "website": "https://alt9design.com/about-2/",
    "description": "Website designer in La Quinta, California.",
    "cid": "12614439112231369598"
  },
  {
    "name": "American Tire Depot",
    "category": "auto-repair-and-tires",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-762 CA-111",
    "website": "https://www.americantiredepot.com/locations/la-quinta-ca?store_number=1138&utm_source=organic&utm_medium=gbp&utm_campaign=1138",
    "description": "Tire shop in La Quinta, California.",
    "cid": "12079538618804048430"
  },
  {
    "name": "Andalusia Country Club",
    "category": "golf-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "59195 Marbella",
    "website": "http://www.andalusiacc.com/",
    "description": "Golf course in La Quinta, California.",
    "cid": "7225987460169098347"
  },
  {
    "name": "Andalusia Country Club",
    "category": "new-home-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "59195 Marbella",
    "website": "http://www.andalusiacc.com/",
    "description": "Golf course in La Quinta, California.",
    "cid": "7225987460169098347"
  },
  {
    "name": "Andalusia Country Club",
    "category": "tennis-and-pickleball-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "59195 Marbella",
    "website": "http://www.andalusiacc.com/",
    "description": "Golf course in La Quinta, California.",
    "cid": "7225987460169098347"
  },
  {
    "name": "Andalusia Country Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "59195 Marbella",
    "website": "http://www.andalusiacc.com/",
    "description": "Golf course in La Quinta, California.",
    "cid": "7225987460169098347"
  },
  {
    "name": "Angel View Resale Store - La Quinta Old Town",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77975 Calle Tampico",
    "website": "http://www.angelview.org/",
    "description": "Thrift store in La Quinta, California.",
    "cid": "13543956906567886598"
  },
  {
    "name": "animal supplies",
    "category": "pet-supply-store",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79275 La Quinta Dr",
    "description": "Pet supply store in La Quinta, California.",
    "cid": "1531573757912892128"
  },
  {
    "name": "Aperitivo Design",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51025 Avenida Mendoza Ste 101",
    "website": "https://aperitivodesign.com/",
    "description": "Flower designer in La Quinta, California.",
    "cid": "14240812410692914794"
  },
  {
    "name": "Aperitivo Design",
    "category": "wedding-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51025 Avenida Mendoza Ste 101",
    "website": "https://aperitivodesign.com/",
    "description": "Flower designer in La Quinta, California.",
    "cid": "14240812410692914794"
  },
  {
    "name": "Aperitivo Design",
    "category": "florist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51025 Avenida Mendoza Ste 101",
    "website": "https://aperitivodesign.com/",
    "description": "Flower designer in La Quinta, California.",
    "cid": "14240812410692914794"
  },
  {
    "name": "Applebee's Grill + Bar",
    "category": "steakhouse",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45305 Seeley Dr",
    "website": "https://restaurants.applebees.com/en-us/ca/la-quinta/45305-seeley-drive-76029?utm_source=google&utm_medium=organic&utm_campaign=google_my_business&utm_term=76029&utm_content=website",
    "description": "Restaurant in La Quinta, California.",
    "cid": "10468316569555916924"
  },
  {
    "name": "Aquapaws",
    "category": "veterinarian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51230 Eisenhower Dr",
    "website": "http://www.villageparkanimalhospital.com/",
    "description": "Veterinarian in La Quinta, California.",
    "cid": "8733745214110935759"
  },
  {
    "name": "Aquasafe",
    "category": "swim-school",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://aquasafeswimming.com/",
    "description": "Swimming school in La Quinta, California.",
    "cid": "7057817577712456347"
  },
  {
    "name": "Aquatic Technicians",
    "category": "pool-service",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://www.aquatic-technicians.com/",
    "description": "Swimming pool repair service in La Quinta, California.",
    "cid": "7386460162880992008"
  },
  {
    "name": "Ara Pilates + Movement - La Quinta",
    "category": "pilates",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78134 Calle Tampico Ste 140",
    "website": "https://www.arapilates.com/",
    "description": "Pilates studio in La Quinta, California.",
    "cid": "10509925583318689988"
  },
  {
    "name": "Ari Regar M.A., LMFT",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50620 Eisenhower Dr Ste 102",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "16073023666299596200"
  },
  {
    "name": "Arnold Palmer's Restaurant",
    "category": "steakhouse",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78164 52nd Ave",
    "website": "https://www.arnoldpalmersrestaurant.com/",
    "description": "Steak house in La Quinta, California.",
    "cid": "779266981680405028"
  },
  {
    "name": "Arris Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111 Ste. 220",
    "website": "http://www.arrisproperties.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "14738634651569831673"
  },
  {
    "name": "Art Major Studio",
    "category": "art-classes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78309 CA-111",
    "website": "http://www.artmajorstudio.com/",
    "description": "Art studio in La Quinta, California.",
    "cid": "8695640653935556166"
  },
  {
    "name": "Art Major Studio",
    "category": "summer-camps",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78309 CA-111",
    "website": "http://www.artmajorstudio.com/",
    "description": "Art studio in La Quinta, California.",
    "cid": "8695640653935556166"
  },
  {
    "name": "Art Major Studio",
    "category": "kids-parties",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78309 CA-111",
    "website": "http://www.artmajorstudio.com/",
    "description": "Art studio in La Quinta, California.",
    "cid": "8695640653935556166"
  },
  {
    "name": "Art of Care of the Desert Chiropractic and Wellness",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Ste 210",
    "description": "Chiropractor in La Quinta, California.",
    "cid": "16484803308186120124"
  },
  {
    "name": "As Time Goes By",
    "category": "jewelry-and-watches",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78134 Calle Tampico Ste 110",
    "description": "Clock and watch maker in La Quinta, California.",
    "cid": "7224403713682446994"
  },
  {
    "name": "Asadero Los Corrales",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Spc 106",
    "website": "http://asaderoloscorrales.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "11598714135227463666"
  },
  {
    "name": "Ascendyn Advertising",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico Ste 101",
    "website": "https://ascendyn.com/",
    "description": "Advertising agency in La Quinta, California.",
    "cid": "1210471439168462840"
  },
  {
    "name": "Aspen Mills Bread Co.",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-520 Washington St",
    "website": "http://www.aspenmillsbakery.com/",
    "description": "Bakery in La Quinta, California.",
    "cid": "14120368217949589107"
  },
  {
    "name": "Attractive Home Photography",
    "category": "real-estate-photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79840 Olympia Fields",
    "website": "https://tours.attractivehomephotography.com/public/vtour/display/1772816#!/contact",
    "description": "Photographer in La Quinta, California.",
    "cid": "6981290539558025892"
  },
  {
    "name": "Attractive Home Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79840 Olympia Fields",
    "website": "https://tours.attractivehomephotography.com/public/vtour/display/1772816#!/contact",
    "description": "Photographer in La Quinta, California.",
    "cid": "6981290539558025892"
  },
  {
    "name": "Aurora Wellness",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 #105",
    "website": "http://irmacarrascorodriguez.glossgenius.com/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "7269921311170394942"
  },
  {
    "name": "Aurora Wellness",
    "category": "recovery-studio",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 #105",
    "website": "http://irmacarrascorodriguez.glossgenius.com/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "7269921311170394942"
  },
  {
    "name": "Auto Detail Vip",
    "category": "car-detailing-and-ceramic-coating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79795 CA-111",
    "description": "Car detailing service in La Quinta, California.",
    "cid": "17307589548827554818"
  },
  {
    "name": "Avail Property Management",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51350 Desert Club Dr",
    "website": "https://www.availhoa.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "18267238427482894199"
  },
  {
    "name": "Aventine Apartment Homes",
    "category": "luxury-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47750 Adams St",
    "website": "https://www.aventinelaquinta.com/",
    "description": "Apartment rental agency in La Quinta, California.",
    "cid": "12702886910422519066"
  },
  {
    "name": "Balanced Beauty Bar",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #103",
    "website": "https://www.balancedbeautybar.net/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "472981766717449446"
  },
  {
    "name": "Bally's cleaners",
    "category": "dry-cleaning-and-laundry",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-949 Washington St Ste 1 c",
    "description": "Dry cleaner in La Quinta, California.",
    "cid": "2642839854494494669"
  },
  {
    "name": "Barber Shop",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50620 Eisenhower Dr",
    "description": "Barber shop in La Quinta, California.",
    "cid": "9324877355151729435"
  },
  {
    "name": "Baskin-Robbins",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78520 CA-111",
    "website": "https://locations.baskinrobbins.com/ca/la-quinta/78520-highway-111?utm_source=google&utm_medium=organic&utm_campaign=Yext",
    "description": "Ice cream shop in La Quinta, California.",
    "cid": "16298805919199150200"
  },
  {
    "name": "Baumstark Jennifer",
    "category": "womens-health-and-fertility",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79180 Corporate Centre Dr #1",
    "website": "http://www.advancedwomenshealth.com/",
    "description": "Obstetrician-gynecologist in La Quinta, California.",
    "cid": "448930854552722700"
  },
  {
    "name": "BeaconWeb",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53251 Avenida Velasco",
    "website": "https://beaconweb.co/",
    "description": "Website designer in La Quinta, California.",
    "cid": "11090872005250661815"
  },
  {
    "name": "Beautiful Day",
    "category": "farm-to-table",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50949 Washington St Ste 1A",
    "website": "https://www.itsabeautifulday.love/",
    "description": "Brunch restaurant in La Quinta, California.",
    "cid": "1048673469810257263"
  },
  {
    "name": "Beautiful Day",
    "category": "plant-based",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50949 Washington St Ste 1A",
    "website": "https://www.itsabeautifulday.love/",
    "description": "Brunch restaurant in La Quinta, California.",
    "cid": "1048673469810257263"
  },
  {
    "name": "Beautiful Day",
    "category": "brunch",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50949 Washington St Ste 1A",
    "website": "https://www.itsabeautifulday.love/",
    "description": "Brunch restaurant in La Quinta, California.",
    "cid": "1048673469810257263"
  },
  {
    "name": "Beauty Bar By Iris",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-650 Adams St Unit 101, # 123",
    "website": "http://beautybarbyiris.glossgenius.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "5896345665928098923"
  },
  {
    "name": "Beauty Bar By Iris",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-650 Adams St Unit 101, # 123",
    "website": "http://beautybarbyiris.glossgenius.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "5896345665928098923"
  },
  {
    "name": "Beauty Health and Wellness",
    "category": "weight-loss-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico #103",
    "website": "http://www.beautyhw.org/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "5835135088152073798"
  },
  {
    "name": "Beauty Health and Wellness",
    "category": "iv-therapy",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico #103",
    "website": "http://www.beautyhw.org/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "5835135088152073798"
  },
  {
    "name": "Beehive Beauty",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "13367446972815129426"
  },
  {
    "name": "Bella Nails",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 #180",
    "website": "https://bellanailslaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "13423399994606437221"
  },
  {
    "name": "Bella Nails",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 #180",
    "website": "https://bellanailslaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "13423399994606437221"
  },
  {
    "name": "Bella Smiles",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78640 CA-111",
    "website": "http://www.bellasmilesdds.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "13925724385288120666"
  },
  {
    "name": "Bella Smiles",
    "category": "pediatric-dentist-and-orthodontist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78640 CA-111",
    "website": "http://www.bellasmilesdds.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "13925724385288120666"
  },
  {
    "name": "Benefit Cosmetics BrowBar",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Ulta Beauty, 78825 CA-111",
    "website": "https://browbars.benefitcosmetics.com/us/ca/la-quinta/78825-highway-111?y_source=1_MTk5MjAxMjYtNzE1LWxvY2F0aW9uLndlYnNpdGU%3D",
    "description": "Eyebrow bar in La Quinta, California.",
    "cid": "13757060629768446469"
  },
  {
    "name": "Benefit Cosmetics BrowBar",
    "category": "makeup-artist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Ulta Beauty, 78825 CA-111",
    "website": "https://browbars.benefitcosmetics.com/us/ca/la-quinta/78825-highway-111?y_source=1_MTk5MjAxMjYtNzE1LWxvY2F0aW9uLndlYnNpdGU%3D",
    "description": "Eyebrow bar in La Quinta, California.",
    "cid": "13757060629768446469"
  },
  {
    "name": "Bennion Deville Homes La Quinta",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-350 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "12826193643237002584"
  },
  {
    "name": "Bennion Deville Homes Trilogy at La Quinta Onsite Sales",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60-750 Trilogy Pkwy",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5469829067839657959"
  },
  {
    "name": "Best Buy",
    "category": "luxury-appliances-and-repair",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79220 CA-111",
    "website": "https://stores.bestbuy.com/ca/la-quinta/79220-hwy-111-1020.html/?ref=NS&loc=ns100",
    "description": "Electronics store in La Quinta, California.",
    "cid": "16370248523358782886"
  },
  {
    "name": "Betsy Justice",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5201",
    "website": "https://www.yourresorthome.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "11413296037221343800"
  },
  {
    "name": "Betsy Justice",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5201",
    "website": "https://www.yourresorthome.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "11413296037221343800"
  },
  {
    "name": "BevMo!",
    "category": "wine-and-spirits",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79715 CA-111",
    "website": "https://www.bevmo.com/",
    "description": "Wine store in La Quinta, California.",
    "cid": "492560520120439620"
  },
  {
    "name": "Big Rig Media LLC",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78138 Calle Tampico Ste 130",
    "website": "https://www.getindio.com/",
    "description": "Internet marketing service in La Quinta, California.",
    "cid": "15097463033789942093"
  },
  {
    "name": "Bill and Amy Albers - DoubleEagle Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78505 52nd Ave",
    "website": "http://countryclubinfo-laquinta.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "6738747552991253631"
  },
  {
    "name": "Black Level - Luxury Real Estate Photography",
    "category": "real-estate-photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78815 Sanita Dr",
    "website": "http://blacklevelstudio.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "17734322426568541420"
  },
  {
    "name": "Black Level - Luxury Real Estate Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78815 Sanita Dr",
    "website": "http://blacklevelstudio.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "17734322426568541420"
  },
  {
    "name": "Black Level - Luxury Real Estate Photography",
    "category": "videographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78815 Sanita Dr",
    "website": "http://blacklevelstudio.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "17734322426568541420"
  },
  {
    "name": "Blake Lashgari: Allstate Insurance",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr Ste 103",
    "website": "https://agents.allstate.com/blake-lashgari-la-quinta-ca.html?utm_source=GMB&utm_medium=Website",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "10750200982556228850"
  },
  {
    "name": "Blake Lashgari: Allstate Insurance",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr Ste 103",
    "website": "https://agents.allstate.com/blake-lashgari-la-quinta-ca.html?utm_source=GMB&utm_medium=Website",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "10750200982556228850"
  },
  {
    "name": "Blalock Dye Law, LLP",
    "category": "business-attorney",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 200",
    "website": "https://www.mydesertlaw.com/",
    "description": "Law firm in La Quinta, California.",
    "cid": "2603645443447898824"
  },
  {
    "name": "Bliss Dentistry",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Avenida La Fonda",
    "website": "http://www.bliss-dentistry.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "11223912582274446678"
  },
  {
    "name": "Blonde Alibi",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 #185",
    "description": "Hair salon in La Quinta, California.",
    "cid": "10844216838312363704"
  },
  {
    "name": "Blown Away Salon",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado #104",
    "website": "http://www.blownawaysalonlaquinta.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "10770569371126690984"
  },
  {
    "name": "Blu Oasis Dental",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79845 CA-111 Ste 101",
    "website": "http://www.bluoasisdental.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "9070041069008265376"
  },
  {
    "name": "Bobs Classic Golf Cart Repair",
    "category": "golf-cart-sales-and-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St Ste 2c",
    "description": "Golf cart dealer in La Quinta, California.",
    "cid": "6271737395993307477"
  },
  {
    "name": "Bodywork & Esthetics Wellness Center",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Executive Suite 207-C",
    "website": "https://bodyworkestheticscenter.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "8013837180466871119"
  },
  {
    "name": "Bodywork & Esthetics Wellness Center",
    "category": "recovery-studio",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Executive Suite 207-C",
    "website": "https://bodyworkestheticscenter.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "8013837180466871119"
  },
  {
    "name": "Bodywork & Esthetics Wellness Center",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Executive Suite 207-C",
    "website": "https://bodyworkestheticscenter.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "8013837180466871119"
  },
  {
    "name": "Boudoir by Sarah Mich",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado #208",
    "website": "http://www.boudoirbysarahmich.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "13083172908707202422"
  },
  {
    "name": "Brad Schmett Real Estate Group",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 207",
    "website": "https://www.bradschmett.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "10664378854446268415"
  },
  {
    "name": "Braslow Jonathan MD",
    "category": "orthopedics-and-sports-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay #200",
    "description": "Orthopedic surgeon in La Quinta, California.",
    "cid": "13026250606741013010"
  },
  {
    "name": "Breaking Bugs Inc.",
    "category": "pest-control",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St",
    "website": "http://www.breakingbugspestcontrol.com/",
    "description": "Pest control service in La Quinta, California.",
    "cid": "6527254824455420831"
  },
  {
    "name": "BREVAMI",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Sola Salons, 79430 CA-111 Studio 106",
    "website": "http://www.brevami.com/",
    "description": "Eyebrow bar in La Quinta, California.",
    "cid": "1120658316057929123"
  },
  {
    "name": "BREVAMI",
    "category": "makeup-artist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Sola Salons, 79430 CA-111 Studio 106",
    "website": "http://www.brevami.com/",
    "description": "Eyebrow bar in La Quinta, California.",
    "cid": "1120658316057929123"
  },
  {
    "name": "Brittany De Jager Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45545 Desert Eagle Ct",
    "website": "http://www.brittanydejager.com/",
    "description": "Wedding photographer in La Quinta, California.",
    "cid": "15031793812662687083"
  },
  {
    "name": "Broken Yolk Cafe",
    "category": "brunch",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78430 CA-111",
    "website": "https://www.thebrokenyolkcafe.com/location/broken-yolk-cafe-la-quinta",
    "description": "Breakfast restaurant in La Quinta, California.",
    "cid": "536314216304190978"
  },
  {
    "name": "Brothers Nails & Lashes",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78982 CA-111 #1b",
    "description": "Nail salon in La Quinta, California.",
    "cid": "14255894681620164694"
  },
  {
    "name": "Brow Arc - Old Town La Quinta",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 109",
    "website": "https://www.browarc.com/la-quinta",
    "description": "Hair salon in La Quinta, California.",
    "cid": "7809178863794900632"
  },
  {
    "name": "Brows By Lupita",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111",
    "website": "https://browsbylupita.as.me/",
    "description": "Hair removal service in La Quinta, California.",
    "cid": "17883773007900206098"
  },
  {
    "name": "Bryanna Michelle’s/ The Lash Lab",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://www.bryannamichelle.com/",
    "description": "Eyelash salon in La Quinta, California.",
    "cid": "10658234602477389164"
  },
  {
    "name": "Budget Blinds of Coachella Valley",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-370 CA-111 Ste 145",
    "website": "https://www.budgetblinds.com/coachella_valley_palm_springs/",
    "description": "Window treatment store in La Quinta, California.",
    "cid": "12056910494401528765"
  },
  {
    "name": "Byrd Watch Property Management, LLC",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43500 Calle Espada",
    "website": "http://byrdwatch.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "407605707661279327"
  },
  {
    "name": "Caddyshack Golf Cars (La Quinta and Rancho Mirage)",
    "category": "golf-cart-sales-and-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78130 Calle Tampico",
    "website": "http://www.drivecaddyshack.com/",
    "description": "Golf cart dealer in La Quinta, California.",
    "cid": "12624552464918494393"
  },
  {
    "name": "Cailin McLennan, The McLennan Team - Desert Sotheby's International Realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 101",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8953349579689280854"
  },
  {
    "name": "Caleo Bay",
    "category": "senior-living-and-memory-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47805 Caleo Bay",
    "website": "https://caleobaysl.com/",
    "description": "Assisted living facility in La Quinta, California.",
    "cid": "1757245270412593713"
  },
  {
    "name": "Caleo Bay Orthodontics",
    "category": "pediatric-dentist-and-orthodontist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47875 Caleo Bay A101",
    "website": "https://www.caleobayortho.com/",
    "description": "Orthodontist in La Quinta, California.",
    "cid": "12475699635247775038"
  },
  {
    "name": "California Dream Spa",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-660 Washington St Unit 7",
    "website": "https://www.californiadreamspa.com/",
    "description": "Massage spa in La Quinta, California.",
    "cid": "16574591979921475170"
  },
  {
    "name": "California Dream Spa",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-660 Washington St Unit 7",
    "website": "https://www.californiadreamspa.com/",
    "description": "Massage spa in La Quinta, California.",
    "cid": "16574591979921475170"
  },
  {
    "name": "California Lifestyle Realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50200 Avenida Vista Bonita",
    "website": "https://californialifestylerealty.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "10971555721668842366"
  },
  {
    "name": "California Lifestyle Realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50905 Avenida Bermudas",
    "website": "https://www.californialifestylerealty.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "11792690997927463933"
  },
  {
    "name": "California Lifestyle Realty",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50905 Avenida Bermudas",
    "website": "https://www.californialifestylerealty.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "11792690997927463933"
  },
  {
    "name": "California Patio",
    "category": "outdoor-furniture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79305 CA-111",
    "website": "https://californiapatio.com/la-quinta-design-center/",
    "description": "Outdoor furniture store in La Quinta, California.",
    "cid": "7042898743998914913"
  },
  {
    "name": "California Patio",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79305 CA-111",
    "website": "https://californiapatio.com/la-quinta-design-center/",
    "description": "Outdoor furniture store in La Quinta, California.",
    "cid": "7042898743998914913"
  },
  {
    "name": "California Vacation Villas",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50620 Eisenhower Dr G-101",
    "website": "https://www.californiavacationvillas.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "12652830379577794739"
  },
  {
    "name": "Call the Desert Home",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "http://www.callthedeserthome.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "5952099533004358057"
  },
  {
    "name": "Cameo Palms",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado #208",
    "website": "http://www.cameopalms.com/",
    "description": "Wellness center in La Quinta, California.",
    "cid": "13227941455243825378"
  },
  {
    "name": "Cameo Palms",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado #208",
    "website": "http://www.cameopalms.com/",
    "description": "Wellness center in La Quinta, California.",
    "cid": "13227941455243825378"
  },
  {
    "name": "Candyl Golf Group, Inc.",
    "category": "golf-course-architect",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-752 Morris Ave",
    "website": "http://candylgolf.com/",
    "description": "Golf course builder in La Quinta, California.",
    "cid": "14748666442043038103"
  },
  {
    "name": "Cannabis Real Estate, a Division of DPP LLC",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 206",
    "website": "https://www.calcannabisrealtors.com/",
    "description": "Commercial real estate agency in La Quinta, California.",
    "cid": "17605423448810296641"
  },
  {
    "name": "Canton Bistro",
    "category": "seafood",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 #5",
    "website": "https://eatcanton.com/?utm_source=google",
    "description": "Chinese restaurant in La Quinta, California.",
    "cid": "18394891637819865147"
  },
  {
    "name": "Canton Bistro",
    "category": "cocktail-and-rooftop-bars",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 #5",
    "website": "https://eatcanton.com/?utm_source=google",
    "description": "Chinese restaurant in La Quinta, California.",
    "cid": "18394891637819865147"
  },
  {
    "name": "Capital Realty Analysts",
    "category": "appraiser",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 207",
    "website": "http://www.realtyadvisor.com/",
    "description": "Real estate appraiser in La Quinta, California.",
    "cid": "3862187656717707990"
  },
  {
    "name": "Capstone Fitness",
    "category": "personal-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44025 Jefferson St Suite 104",
    "website": "https://www.capstonefitness.com/",
    "description": "Personal trainer in La Quinta, California.",
    "cid": "13920497846259220902"
  },
  {
    "name": "Capstone Fitness",
    "category": "health-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44025 Jefferson St Suite 104",
    "website": "https://www.capstonefitness.com/",
    "description": "Personal trainer in La Quinta, California.",
    "cid": "13920497846259220902"
  },
  {
    "name": "Capstone Fitness",
    "category": "nutritionist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44025 Jefferson St Suite 104",
    "website": "https://www.capstonefitness.com/",
    "description": "Personal trainer in La Quinta, California.",
    "cid": "13920497846259220902"
  },
  {
    "name": "Capstone Fitness",
    "category": "golf-fitness",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44025 Jefferson St Suite 104",
    "website": "https://www.capstonefitness.com/",
    "description": "Personal trainer in La Quinta, California.",
    "cid": "13920497846259220902"
  },
  {
    "name": "Carbon Health Urgent Care La Quinta",
    "category": "urgent-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-965 CA-111",
    "website": "https://carbonhealth.com/locations/la-quinta-ca",
    "description": "Urgent care center in La Quinta, California.",
    "cid": "1820712300466010548"
  },
  {
    "name": "CARE Esthetics of La Quinta",
    "category": "hormone-therapy-and-mens-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78138 Calle Tampico",
    "website": "https://care-estheticslaquinta.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "11490447942723410886"
  },
  {
    "name": "CARE Esthetics of La Quinta",
    "category": "weight-loss-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78138 Calle Tampico",
    "website": "https://care-estheticslaquinta.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "11490447942723410886"
  },
  {
    "name": "CARE Esthetics of La Quinta",
    "category": "hair-restoration",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78138 Calle Tampico",
    "website": "https://care-estheticslaquinta.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "11490447942723410886"
  },
  {
    "name": "CARE Esthetics of La Quinta",
    "category": "iv-therapy",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78138 Calle Tampico",
    "website": "https://care-estheticslaquinta.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "11490447942723410886"
  },
  {
    "name": "Care Package Auto Detailing",
    "category": "car-detailing-and-ceramic-coating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "52nd Avenue &, Madison St",
    "description": "Car detailing service in La Quinta, California.",
    "cid": "11261030630477472462"
  },
  {
    "name": "Caring for Women",
    "category": "womens-health-and-fertility",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 CA-111 Ste 105",
    "website": "http://www.caringforwomenlq.com/",
    "description": "Obstetrician-gynecologist in La Quinta, California.",
    "cid": "6299444192471783186"
  },
  {
    "name": "carla lehman carla lehman",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-115 Cll Estado",
    "website": "http://www.carlalehman.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "14411690631022378636"
  },
  {
    "name": "Carmen a Boutique Salon",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78045 Cll Cadiz",
    "description": "Nail salon in La Quinta, California.",
    "cid": "4991902972382815796"
  },
  {
    "name": "Carmen a Boutique Salon",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78045 Cll Cadiz",
    "description": "Nail salon in La Quinta, California.",
    "cid": "4991902972382815796"
  },
  {
    "name": "Carmen a Boutique Salon",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78045 Cll Cadiz",
    "website": "http://www.blownawaysalonlaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "4991902972382815796"
  },
  {
    "name": "Carol-Lynne Mittelbusher",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50200 Avenida Vista Bonita",
    "website": "http://www.lqhomz.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "13596779416307217309"
  },
  {
    "name": "Cartel Jewelry",
    "category": "jewelry-and-watches",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78371 CA-111",
    "description": "Jeweler in La Quinta, California.",
    "cid": "16081603936089961384"
  },
  {
    "name": "CartMart.com",
    "category": "golf-cart-sales-and-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-525 CA-111 Ste 200",
    "website": "https://cartmart.com/collections/cart-mart-la-quinta-ca",
    "description": "Golf cart dealer in La Quinta, California.",
    "cid": "8560692840275913317"
  },
  {
    "name": "Casa De Vista",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55430 Laurel Valley",
    "website": "https://smartervacation.rentals/property/casa-de-vista/#?g=2&ad=2&path=/property/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "8523208865779059639"
  },
  {
    "name": "Casa Leon",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55390 Tanglewood",
    "website": "https://smartervacation.rentals/property/casa-leon/#?g=2&ad=2&path=/property/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "2209894259502906057"
  },
  {
    "name": "Casa Mendoza",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78110 Cll Estado",
    "website": "https://casamendozarestaurants.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "15164830766570527446"
  },
  {
    "name": "Casamoré Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79179 Ahmanson Ln",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "9576662428927979909"
  },
  {
    "name": "Casitas Las Rosas",
    "category": "condos-and-townhomes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-690 Santa Rosa Plz",
    "description": "Condominium complex in La Quinta, California.",
    "cid": "2848074300056016315"
  },
  {
    "name": "CBD Marketing Pro",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111",
    "website": "https://cbdmarketingpro.com/lets-talk/",
    "description": "Advertising agency in La Quinta, California.",
    "cid": "16510766698612773196"
  },
  {
    "name": "Celebrity Extensions & Celebrity Life Coach",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St #204",
    "website": "https://www.celebrityextensions.com/",
    "description": "Hair extension technician in La Quinta, California.",
    "cid": "9567797720599284338"
  },
  {
    "name": "Celebrity Extensions & Celebrity Life Coach",
    "category": "executive-and-life-coach",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St #204",
    "website": "https://www.celebrityextensions.com/",
    "description": "Hair extension technician in La Quinta, California.",
    "cid": "9567797720599284338"
  },
  {
    "name": "Century Carpet & Upholstery Care",
    "category": "carpet-tile-and-grout-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado #3",
    "website": "http://www.centurycarpetcv.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "12709571699693087767"
  },
  {
    "name": "Century Carpet & Upholstery Care",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado #3",
    "website": "http://www.centurycarpetcv.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "12709571699693087767"
  },
  {
    "name": "Chambers Stephen D",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Family counselor in La Quinta, California.",
    "cid": "6656055090970461385"
  },
  {
    "name": "Charlotte Tilbury Ulta LaQuinta",
    "category": "makeup-artist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-825 CA-111",
    "website": "https://stores.charlottetilbury.com/us/ca/laquinta/78-825-hwy-111-laquinta-ca-92253?y_source=1_MTAyOTUwMzAyMi03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Cosmetics store in La Quinta, California.",
    "cid": "18398831265431258593"
  },
  {
    "name": "Charlotte Tilbury Ulta LaQuinta",
    "category": "perfume-and-home-fragrance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-825 CA-111",
    "website": "https://stores.charlottetilbury.com/us/ca/laquinta/78-825-hwy-111-laquinta-ca-92253",
    "description": "Cosmetics store in La Quinta, California.",
    "cid": "18398831265431258593"
  },
  {
    "name": "Charming Smiles of La Quinta",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78995 CA-111 #3",
    "website": "https://laquinta-dentist.com/",
    "description": "Cosmetic dentist in La Quinta, California.",
    "cid": "9666229382453210233"
  },
  {
    "name": "Charming Smiles of La Quinta",
    "category": "pediatric-dentist-and-orthodontist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78995 CA-111 #3",
    "website": "https://laquinta-dentist.com/",
    "description": "Cosmetic dentist in La Quinta, California.",
    "cid": "9666229382453210233"
  },
  {
    "name": "Chef Mort Personal Chef",
    "category": "private-chef",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://www.chefmortpersonalchef.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "5542510096003651585"
  },
  {
    "name": "Chef Mort Personal Chef",
    "category": "caterer",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://www.chefmortpersonalchef.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "5542510096003651585"
  },
  {
    "name": "Chipotle Mexican Grill",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79174 CA-111 Ste 101",
    "website": "https://locations.chipotle.com/ca/la-quinta/79174-highway-111?utm_source=google&utm_medium=yext&utm_campaign=yext_listings?restaurant=1094",
    "description": "Fast food restaurant in La Quinta, California.",
    "cid": "17365607558785483239"
  },
  {
    "name": "Christina's Family Daycare",
    "category": "nanny-and-childcare",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://christinasfamilydaycare.net/",
    "description": "Day care center in La Quinta, California.",
    "cid": "1248631018854896139"
  },
  {
    "name": "CHURCHILL IN FAIRWAY",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48800 Avenida Fernando",
    "website": "http://www.shopatchurchill.com/",
    "description": "Jewelry store in La Quinta, California.",
    "cid": "12021638115531644696"
  },
  {
    "name": "CHURCHILL IN FAIRWAY",
    "category": "jewelry-and-watches",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48800 Avenida Fernando",
    "website": "http://www.shopatchurchill.com/",
    "description": "Jewelry store in La Quinta, California.",
    "cid": "12021638115531644696"
  },
  {
    "name": "CHURCHILL IN FAIRWAY",
    "category": "art-gallery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48800 Avenida Fernando",
    "website": "http://www.shopatchurchill.com/",
    "description": "Jewelry store in La Quinta, California.",
    "cid": "12021638115531644696"
  },
  {
    "name": "Cindy Rice REALTOR - Signe Inc Keller Williams Luxury Homes",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://cindyrice.kw.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "8563390742082626741"
  },
  {
    "name": "Cindy Rice REALTOR - Signe Inc Keller Williams Luxury Homes",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://cindyrice.kw.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "8563390742082626741"
  },
  {
    "name": "Cindy Rice REALTOR - Signe Inc Keller Williams Luxury Homes",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://cindyrice.kw.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "8563390742082626741"
  },
  {
    "name": "Citrine - A Pop Up Kitchen",
    "category": "caterer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Cooking with Class, Pick up is located at, 47875 Caleo Bay #A107",
    "description": "Caterer in La Quinta, California.",
    "cid": "12335633421269410777"
  },
  {
    "name": "City Nails & Spa",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78445 CA-111",
    "website": "https://citynailsspalaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "16753951935280883609"
  },
  {
    "name": "CIYA PET GROOMING",
    "category": "pet-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51105 Avenida Villa #102",
    "website": "https://ciyapet.com/pages/grooming",
    "description": "Pet groomer in La Quinta, California.",
    "cid": "2281446641483830892"
  },
  {
    "name": "Classic Mobile Detailing",
    "category": "car-detailing-and-ceramic-coating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Forbes cir",
    "description": "Car detailing service in La Quinta, California.",
    "cid": "4654439313013675556"
  },
  {
    "name": "Claudia talks hair",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St #113",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "16306166355365719841"
  },
  {
    "name": "CleanExcel",
    "category": "house-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44570 Pala Cir",
    "website": "http://www.gocleanexcel.com/",
    "description": "Janitorial service in La Quinta, California.",
    "cid": "1826463540870566476"
  },
  {
    "name": "CleanExcel",
    "category": "window-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44570 Pala Cir",
    "website": "http://www.gocleanexcel.com/",
    "description": "Janitorial service in La Quinta, California.",
    "cid": "1826463540870566476"
  },
  {
    "name": "CleanExcel",
    "category": "carpet-tile-and-grout-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44570 Pala Cir",
    "website": "http://www.gocleanexcel.com/",
    "description": "Janitorial service in La Quinta, California.",
    "cid": "1826463540870566476"
  },
  {
    "name": "CleanExcel",
    "category": "pressure-washing",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44570 Pala Cir",
    "website": "http://www.gocleanexcel.com/",
    "description": "Janitorial service in La Quinta, California.",
    "cid": "1826463540870566476"
  },
  {
    "name": "Club Pilates",
    "category": "pilates",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78437 CA-111",
    "description": "Pilates studio in La Quinta, California.",
    "cid": "5882639358552609892"
  },
  {
    "name": "CN Nails",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79660 CA-111",
    "description": "Nail salon in La Quinta, California.",
    "cid": "4590874117346805570"
  },
  {
    "name": "Coachella Valley Carpet & Tile Cleaning",
    "category": "carpet-tile-and-grout-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 Ste 9",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "7518554121803959092"
  },
  {
    "name": "Coachella Valley Catering",
    "category": "caterer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "57000 Palms Dr",
    "website": "http://coachellavalleycatering.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "8806417118662925721"
  },
  {
    "name": "Coachella Valley Lighthouse: Learning. Behavior. Development.",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51290 Avenida Bermudas",
    "website": "https://www.cvlighthouse.com/",
    "description": "Educational testing service in La Quinta, California.",
    "cid": "1276538564583162802"
  },
  {
    "name": "Coachella Valley Mobile Solutions",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49455 Coachella Dr",
    "description": "Internet marketing service in La Quinta, California.",
    "cid": "8078481033953428891"
  },
  {
    "name": "Coachella Valley Property Management",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78 Calle Tampico Ste 200A",
    "website": "https://laquintapropertymanagement.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "6546471489591588930"
  },
  {
    "name": "Coachella Valley Real Estate - Homes For Sale by Kim Kelly",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 108",
    "website": "https://www.desertluxuryproperties.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "656119503169811722"
  },
  {
    "name": "Coachella Valley Real Estate - Homes For Sale by Kim Kelly",
    "category": "appraiser",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 108",
    "website": "https://www.desertluxuryproperties.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "656119503169811722"
  },
  {
    "name": "Coachella Valley Remod",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "description": "Remodeler in La Quinta, California.",
    "cid": "4434469893207648276"
  },
  {
    "name": "Coastal Clear Pools",
    "category": "pool-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50995 Calle Quito",
    "description": "Pool cleaning service in La Quinta, California.",
    "cid": "5736272504681886840"
  },
  {
    "name": "Coco Rose Beach & Resort Wear - LA QUINTA",
    "category": "womens-boutique",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 102",
    "website": "http://www.cocorose.com/",
    "description": "Boutique in La Quinta, California.",
    "cid": "2939698907441001975"
  },
  {
    "name": "Codorniz",
    "category": "new-home-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "52250 Rosewood Ln",
    "website": "http://www.codorniz.net/",
    "description": "Real estate developer in La Quinta, California.",
    "cid": "10450550116610516466"
  },
  {
    "name": "COJ Events",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50991 Washington St Ste A330",
    "website": "http://www.cojevents.com/",
    "description": "Wedding planner in La Quinta, California.",
    "cid": "17314241002393511162"
  },
  {
    "name": "COJ Events",
    "category": "wedding-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50991 Washington St Ste A330",
    "website": "http://www.cojevents.com/",
    "description": "Wedding planner in La Quinta, California.",
    "cid": "17314241002393511162"
  },
  {
    "name": "Cold Stone Creamery",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78380 CA-111 Ste 190",
    "website": "https://www.coldstonecreamery.com/stores/20746?utm_source=gmb&utm_medium=gmb&utm_campaign=gmb&utm_id=gmb",
    "description": "Ice cream shop in La Quinta, California.",
    "cid": "6893288318577437316"
  },
  {
    "name": "Coldwell Banker Realty - La Quinta",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "6328363929655337225"
  },
  {
    "name": "Coldwell Banker Realty - La Quinta",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "6328363929655337225"
  },
  {
    "name": "Coldwell Banker Realty - La Quinta",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "6328363929655337225"
  },
  {
    "name": "Complete Home Inspections",
    "category": "home-inspector",
    "city": "La Quinta",
    "zip": "92253",
    "website": "http://www.completehomeinspections.net/",
    "description": "Home inspector in La Quinta, California.",
    "cid": "16694830972232620070"
  },
  {
    "name": "Composure Events",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 59",
    "website": "https://composureevents.com/",
    "description": "Event planner in La Quinta, California.",
    "cid": "14889530421345377631"
  },
  {
    "name": "Composure Events",
    "category": "wedding-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 59",
    "website": "https://composureevents.com/",
    "description": "Event planner in La Quinta, California.",
    "cid": "14889530421345377631"
  },
  {
    "name": "Consigliere Social",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46280 Jefferson St",
    "description": "Marketing consultant in La Quinta, California.",
    "cid": "17504051763077990727"
  },
  {
    "name": "Contour Dermatology and Cosmetic Surgery Center - La Quinta",
    "category": "dermatologist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46080 Jefferson St",
    "website": "https://contourderm.com/la-quinta-clinic/",
    "description": "Skin care clinic in La Quinta, California.",
    "cid": "9095565859582240101"
  },
  {
    "name": "Contour Dermatology and Cosmetic Surgery Center - La Quinta",
    "category": "weight-loss-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46080 Jefferson St",
    "website": "https://contourderm.com/la-quinta-clinic/",
    "description": "Skin care clinic in La Quinta, California.",
    "cid": "9095565859582240101"
  },
  {
    "name": "Contour Dermatology and Cosmetic Surgery Center - La Quinta",
    "category": "hair-restoration",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46080 Jefferson St",
    "website": "https://contourderm.com/la-quinta-clinic/",
    "description": "Skin care clinic in La Quinta, California.",
    "cid": "9095565859582240101"
  },
  {
    "name": "Copple Concierge Services LLC",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44240 E Sundown Crest Dr",
    "website": "https://coppleservices.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "4324053297806230442"
  },
  {
    "name": "Coral Mountain Dentistry",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46660 Washington St #10",
    "description": "Dentist in La Quinta, California.",
    "cid": "12378100070618092093"
  },
  {
    "name": "Coral Spa",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60750 Trilogy Pkwy",
    "website": "http://www.trilogycoralspa.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "8315430211019198469"
  },
  {
    "name": "Coral Spa",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60750 Trilogy Pkwy",
    "website": "http://www.trilogycoralspa.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "8315430211019198469"
  },
  {
    "name": "Costco Bakery",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79795 CA-111",
    "website": "https://www.costco.com/w/-/ca/la-quinta/638",
    "description": "Bakery in La Quinta, California.",
    "cid": "10824085513141405084"
  },
  {
    "name": "Costco hearing aid store",
    "category": "ent-allergy-and-hearing",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79795 CA-111",
    "website": "https://www.costco.com/hearing-aid-center.html",
    "description": "Hearing aid store in La Quinta, California.",
    "cid": "6446456452162007446"
  },
  {
    "name": "Costco Optical Department",
    "category": "eyewear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-795 CA-111",
    "website": "https://www.costco.com/warehouse-locations/la-quinta-ca-638.html",
    "description": "Optician in La Quinta, California.",
    "cid": "14433182330263925271"
  },
  {
    "name": "Costco Optical Department",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-795 CA-111",
    "website": "https://www.costco.com/warehouse-locations/la-quinta-ca-638.html",
    "description": "Optician in La Quinta, California.",
    "cid": "14433182330263925271"
  },
  {
    "name": "Costco Tire Service Center",
    "category": "auto-repair-and-tires",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-795 CA-111",
    "website": "https://www.costco.com/warehouse-locations/la-quinta-ca-638.html",
    "description": "Tire shop in La Quinta, California.",
    "cid": "15033200501640963931"
  },
  {
    "name": "Crafted Kravings",
    "category": "private-chef",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://chefmattymcfleen.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "8170696235214470349"
  },
  {
    "name": "Crafted Kravings",
    "category": "caterer",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://chefmattymcfleen.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "8170696235214470349"
  },
  {
    "name": "Crafted Kravings",
    "category": "meal-prep-and-grocery-delivery",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://chefmattymcfleen.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "8170696235214470349"
  },
  {
    "name": "Crafted Kravings",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://chefmattymcfleen.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "8170696235214470349"
  },
  {
    "name": "Crafted Kravings",
    "category": "bartending-service",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://chefmattymcfleen.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "8170696235214470349"
  },
  {
    "name": "Crumbl Cookies",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46480 Washington St Ste 2",
    "website": "https://crumblcookies.com/",
    "description": "Cookie shop in La Quinta, California.",
    "cid": "2849892520734527521"
  },
  {
    "name": "Cruz Language Academy",
    "category": "tutoring-and-test-prep",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51400 Avenida Ramirez",
    "website": "http://www.cruzlanguageacademy.com/",
    "description": "Language school in La Quinta, California.",
    "cid": "10690448769400978188"
  },
  {
    "name": "CTC Electric",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78610 Forbes Cir",
    "website": "https://ctcelectricservice.com/",
    "description": "Electrician in La Quinta, California.",
    "cid": "8729661180325053043"
  },
  {
    "name": "CTC Electric",
    "category": "outdoor-lighting",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78610 Forbes Cir",
    "website": "https://ctcelectricservice.com/",
    "description": "Electrician in La Quinta, California.",
    "cid": "8729661180325053043"
  },
  {
    "name": "Custom Stained Glass",
    "category": "windows-and-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111 #322",
    "website": "https://www.customstainedglassbybarbara.com/",
    "description": "Graphic designer in La Quinta, California.",
    "cid": "7042424909533469873"
  },
  {
    "name": "Custom Stained Glass",
    "category": "glass-mirrors-and-shower-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111 #322",
    "website": "https://www.customstainedglassbybarbara.com/",
    "description": "Graphic designer in La Quinta, California.",
    "cid": "7042424909533469873"
  },
  {
    "name": "CV Escrow - La Quinta",
    "category": "1031-exchange",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Washington St STE 102",
    "website": "http://www.cvescrow.com/",
    "description": "Escrow service in La Quinta, California.",
    "cid": "15420073024188800755"
  },
  {
    "name": "CV Escrow - La Quinta",
    "category": "title-and-escrow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Washington St STE 102",
    "website": "http://www.cvescrow.com/",
    "description": "Escrow service in La Quinta, California.",
    "cid": "15420073024188800755"
  },
  {
    "name": "CVS Photo",
    "category": "passport-and-visa-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44-075 Jefferson St",
    "website": "https://www.cvs.com/store-locator/la-quinta-ca-pharmacies/44-075-jefferson-st-la-quinta-ca-92253/storeid=3341?WT.mc_id=LS_GOOGLE_PHOTO_PT3341",
    "description": "Passport photo processor in La Quinta, California.",
    "cid": "427003054127753615"
  },
  {
    "name": "D. Yanez Demolition & Hardscape",
    "category": "junk-removal",
    "city": "La Quinta",
    "zip": "92248",
    "street": "Corporate Centre Dr",
    "website": "http://www.dyanezconstruction.com/",
    "description": "Demolition contractor in La Quinta, California.",
    "cid": "5289765778921956060"
  },
  {
    "name": "D. Yanez Demolition & Hardscape",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92248",
    "street": "Corporate Centre Dr",
    "website": "http://www.dyanezconstruction.com/",
    "description": "Demolition contractor in La Quinta, California.",
    "cid": "5289765778921956060"
  },
  {
    "name": "D. Yanez Demolition & Hardscape",
    "category": "hardscape-pavers-and-driveways",
    "city": "La Quinta",
    "zip": "92248",
    "street": "Corporate Centre Dr",
    "website": "http://www.dyanezconstruction.com/",
    "description": "Demolition contractor in La Quinta, California.",
    "cid": "5289765778921956060"
  },
  {
    "name": "D. Yanez Demolition & Hardscape",
    "category": "artificial-turf",
    "city": "La Quinta",
    "zip": "92248",
    "street": "Corporate Centre Dr",
    "website": "http://www.dyanezconstruction.com/",
    "description": "Demolition contractor in La Quinta, California.",
    "cid": "5289765778921956060"
  },
  {
    "name": "D. Yanez Demolition & Hardscape",
    "category": "concrete-and-foundation-repair",
    "city": "La Quinta",
    "zip": "92248",
    "street": "Corporate Centre Dr",
    "website": "http://www.dyanezconstruction.com/",
    "description": "Demolition contractor in La Quinta, California.",
    "cid": "5289765778921956060"
  },
  {
    "name": "D. Yanez Demolition & Hardscape",
    "category": "demolition-and-excavation",
    "city": "La Quinta",
    "zip": "92248",
    "street": "Corporate Centre Dr",
    "website": "http://www.dyanezconstruction.com/",
    "description": "Demolition contractor in La Quinta, California.",
    "cid": "5289765778921956060"
  },
  {
    "name": "Daisy's Brows and Lashes",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Ste 121",
    "website": "http://daisybrowslashes.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "11924039375138907770"
  },
  {
    "name": "Daisy's Brows and Lashes",
    "category": "makeup-artist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Ste 121",
    "website": "http://daisybrowslashes.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "11924039375138907770"
  },
  {
    "name": "Dance Dimensions La Quinta / Indio",
    "category": "dance-studio",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44155 Jefferson St #103",
    "website": "https://dancedimensionspd.com/location/la-quinta-ca/",
    "description": "Dance school in La Quinta, California.",
    "cid": "6564975535805365769"
  },
  {
    "name": "Dance Dimensions La Quinta / Indio",
    "category": "summer-camps",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44155 Jefferson St #103",
    "website": "https://dancedimensionspd.com/location/la-quinta-ca/",
    "description": "Dance school in La Quinta, California.",
    "cid": "6564975535805365769"
  },
  {
    "name": "Dance Dimensions La Quinta / Indio",
    "category": "kids-parties",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44155 Jefferson St #103",
    "website": "https://dancedimensionspd.com/location/la-quinta-ca/",
    "description": "Dance school in La Quinta, California.",
    "cid": "6564975535805365769"
  },
  {
    "name": "Darby Estates",
    "category": "new-home-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43335 Croisette Ct",
    "description": "Home builder in La Quinta, California.",
    "cid": "15076943418755813960"
  },
  {
    "name": "Dark Tresses",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St 101 Suite 107",
    "website": "https://amandagiron.glossgenius.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "9647591949263840094"
  },
  {
    "name": "Darrell Phillips, Director - KW Commercial",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://darrell-phillips1.kw.com/",
    "description": "Commercial real estate agency in La Quinta, California.",
    "cid": "4653819782717948623"
  },
  {
    "name": "David W. Doran - Notary / Loan Signing Agent",
    "category": "mobile-notary",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45945 La Flor Ln",
    "description": "Notary public in La Quinta, California.",
    "cid": "9951553907258394192"
  },
  {
    "name": "Dawn Jonker - Broker Associate- RE/MAX Consultants | Real Estate Agent",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47170 Washington St",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "1561484922831295156"
  },
  {
    "name": "Dawn Jonker - Broker Associate- RE/MAX Consultants | Real Estate Agent",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47170 Washington St",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "1561484922831295156"
  },
  {
    "name": "Dawn Jonker - Broker Associate- RE/MAX Consultants | Real Estate Agent",
    "category": "appraiser",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47170 Washington St",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "1561484922831295156"
  },
  {
    "name": "DE LOS REYES GROUP",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "7060 Washington St # 5101",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "14235311894566771803"
  },
  {
    "name": "Debbie Behlman Realtor, La Quinta, California DRE #01473940",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5101",
    "website": "http://www.debbiebehlman.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "18039761942164806421"
  },
  {
    "name": "deidre braun",
    "category": "acupuncture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47875 Caleo Bay Drive",
    "description": "Acupuncturist in La Quinta, California.",
    "cid": "18147760245834143540"
  },
  {
    "name": "Del Taco",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78468 CA-111",
    "website": "https://locations.deltaco.com/us/ca/la-quinta/78468-state-highway-111?utm_source=G&utm_medium=local&utm_campaign=google-local",
    "description": "Fast food restaurant in La Quinta, California.",
    "cid": "16619781935650395862"
  },
  {
    "name": "Delaney Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46686 Bradshaw Trail",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "17739044036415521648"
  },
  {
    "name": "Desert Buzz Liquor",
    "category": "wine-and-spirits",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-474 CA-111 Unit C",
    "description": "Liquor store in La Quinta, California.",
    "cid": "3456941594011139532"
  },
  {
    "name": "Desert Children's Urgent Care",
    "category": "urgent-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St STE A",
    "website": "http://www.desertchildrensurgentcare.com/",
    "description": "Urgent care center in La Quinta, California.",
    "cid": "3528854359384980336"
  },
  {
    "name": "Desert Children's Urgent Care",
    "category": "pediatrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St STE A",
    "website": "http://www.desertchildrensurgentcare.com/",
    "description": "Urgent care center in La Quinta, California.",
    "cid": "3528854359384980336"
  },
  {
    "name": "Desert Cities Allergy & Otolaryngology",
    "category": "ent-allergy-and-hearing",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47170 Washington St Unit 120",
    "website": "https://www.majidtorabimd.com/",
    "description": "Otolaryngology clinic in La Quinta, California.",
    "cid": "2406097143713789295"
  },
  {
    "name": "Desert Cities Relationship Counseling",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado #201",
    "website": "https://www.desertcitiesrelationshipcounseling.com/",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "6035739358959572106"
  },
  {
    "name": "Desert Coast Properties, powered by Keller Williams Luxury",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "http://desertcoastpropertygroup.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "9394482154269287052"
  },
  {
    "name": "Desert Dental Care",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47875 Caleo Bay A102",
    "website": "http://laquintadentalcare.com/",
    "description": "Dental clinic in La Quinta, California.",
    "cid": "17369071590595245326"
  },
  {
    "name": "Desert Discount Cleaners",
    "category": "dry-cleaning-and-laundry",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-134 Calle Tampico #120",
    "website": "http://www.desertdiscountcleaners.com/",
    "description": "Dry cleaner in La Quinta, California.",
    "cid": "7779802148853076588"
  },
  {
    "name": "Desert Dreams Come True",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St",
    "website": "https://www.desertdreamscometrue.com/about-us",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "16118093533716688558"
  },
  {
    "name": "Desert First Real Estate Corporation",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78435 CA-111",
    "website": "https://desertfirstre.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "10122820519214937941"
  },
  {
    "name": "Desert First Real Estate Corporation",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78435 CA-111",
    "website": "https://desertfirstre.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "10122820519214937941"
  },
  {
    "name": "Desert First Real Estate Corporation",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78435 CA-111",
    "website": "https://desertfirstre.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "10122820519214937941"
  },
  {
    "name": "Desert First Real Estate Corporation",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78435 CA-111",
    "website": "https://desertfirstre.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "10122820519214937941"
  },
  {
    "name": "Desert glow beauty bar",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111",
    "website": "https://desertglowbeauty.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "15924581670247424339"
  },
  {
    "name": "Desert Home Check",
    "category": "home-inspector",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "description": "Home inspector in La Quinta, California.",
    "cid": "6097468706160625961"
  },
  {
    "name": "Desert Jewelers",
    "category": "jewelry-and-watches",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-775 CA-111 Ste 101",
    "website": "https://desert-jewelers.com/",
    "description": "Jewelry store in La Quinta, California.",
    "cid": "3058319096287787928"
  },
  {
    "name": "Desert Medical Care & Wellness - Weight Loss",
    "category": "weight-loss-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47020 Washington St #102",
    "website": "https://www.desertmedicalcare.com/weight-loss/",
    "description": "Weight loss service in La Quinta, California.",
    "cid": "14682007182839482463"
  },
  {
    "name": "Desert Neurology & Sleep",
    "category": "sleep-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46100 Washington St",
    "website": "https://www.desertsleepandneurology.com/",
    "description": "Medical clinic in La Quinta, California.",
    "cid": "2745620150052060259"
  },
  {
    "name": "Desert Oasis Insurance and Services",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado",
    "website": "http://www.desertoasisins.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "1971745339585397386"
  },
  {
    "name": "Desert Oasis Insurance and Services",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado",
    "website": "http://www.desertoasisins.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "1971745339585397386"
  },
  {
    "name": "Desert Pacific Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 206",
    "website": "https://desertpacificproperties.com/",
    "description": "Commercial real estate agency in La Quinta, California.",
    "cid": "10205162131086494697"
  },
  {
    "name": "Desert Pacific Properties",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 206",
    "website": "https://desertpacificproperties.com/",
    "description": "Commercial real estate agency in La Quinta, California.",
    "cid": "10205162131086494697"
  },
  {
    "name": "Desert Pacific Properties",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 206",
    "website": "https://desertpacificproperties.com/",
    "description": "Commercial real estate agency in La Quinta, California.",
    "cid": "10205162131086494697"
  },
  {
    "name": "Desert Pediatrics",
    "category": "pediatrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79180 Corporate Centre Dr",
    "description": "Pediatrician in La Quinta, California.",
    "cid": "2043258718135463393"
  },
  {
    "name": "Desert Quality Heating and Air Conditioning",
    "category": "ac-and-heating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51480 Cll Iloilo",
    "website": "https://dqhvac.com/",
    "description": "HVAC contractor in La Quinta, California.",
    "cid": "6545036513821575628"
  },
  {
    "name": "Desert Recreation District",
    "category": "yoga",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77865 Avenida Montezuma",
    "website": "https://www.myrecreationdistrict.com/",
    "description": "Fitness center in La Quinta, California.",
    "cid": "13291087848443028628"
  },
  {
    "name": "Desert Residential Sales, Land and Vacation Rentals",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St",
    "website": "https://www.deserthomesaleslandandvacationrentals.com/contact/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "3055270088199014592"
  },
  {
    "name": "Desert Residential Sales, Land and Vacation Rentals",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St",
    "website": "https://www.deserthomesaleslandandvacationrentals.com/contact/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "3055270088199014592"
  },
  {
    "name": "Desert Rock Oasis",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79310 Desert Rock Ct",
    "website": "https://www.desertrockoasis.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "7552777758643173338"
  },
  {
    "name": "Desert Roofing Solutions Inc",
    "category": "roofing-and-gutters",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79125 Corporate Centre Dr #7314",
    "description": "Roofing contractor in La Quinta, California.",
    "cid": "11780664386668052614"
  },
  {
    "name": "Desert Shades",
    "category": "pergolas-awnings-and-shade",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78474 CA-111 Ste b",
    "website": "https://www.desertshadescv.com/",
    "description": "Patio enclosure supplier in La Quinta, California.",
    "cid": "18275810253767341920"
  },
  {
    "name": "Desert Shades",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78474 CA-111 Ste b",
    "website": "https://www.desertshadescv.com/",
    "description": "Patio enclosure supplier in La Quinta, California.",
    "cid": "18275810253767341920"
  },
  {
    "name": "Desert Skin Glow",
    "category": "dermatologist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St",
    "website": "https://desertskinglow.com/",
    "description": "Facial spa in La Quinta, California.",
    "cid": "10599578502850885891"
  },
  {
    "name": "Desert Skin Glow",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St",
    "website": "https://desertskinglow.com/",
    "description": "Facial spa in La Quinta, California.",
    "cid": "10599578502850885891"
  },
  {
    "name": "Desert Soleil Counseling Center",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111",
    "website": "http://www.desertsoleil.com/",
    "description": "Mental health service in La Quinta, California.",
    "cid": "7943166546543865885"
  },
  {
    "name": "Desert Valley Staffing",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr STE 104",
    "description": "Event management company in La Quinta, California.",
    "cid": "16058028800015236947"
  },
  {
    "name": "Desert Wine Shop on 111 La Quinta",
    "category": "wine-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78446 CA-111",
    "website": "http://www.desertwineshop.com/",
    "description": "Wine store in La Quinta, California.",
    "cid": "8314280422545229077"
  },
  {
    "name": "Desert Wine Shop on 111 La Quinta",
    "category": "wine-and-spirits",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78446 CA-111",
    "website": "http://www.desertwineshop.com/",
    "description": "Wine store in La Quinta, California.",
    "cid": "8314280422545229077"
  },
  {
    "name": "Devin Carrillo, Realtor",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50200 Avenida Vista Bonita",
    "website": "https://thelaquintalife.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "1474932931319152033"
  },
  {
    "name": "Devin Carrillo, Realtor",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50200 Avenida Vista Bonita",
    "website": "https://thelaquintalife.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "1474932931319152033"
  },
  {
    "name": "Diana Lazalde Salon",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr Ste 204",
    "website": "http://www.dianalazaldesalon.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "8150748740512857468"
  },
  {
    "name": "Diane Kelly, RN",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-365 CA-111 Unit 140",
    "description": "Mediation service in La Quinta, California.",
    "cid": "10122873179272294834"
  },
  {
    "name": "Dierker Realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 #9500",
    "website": "http://dierkerrealty.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "2770131695615460945"
  },
  {
    "name": "Dirty Birdy Window Cleaning",
    "category": "window-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81877 Alegre",
    "website": "https://dirtybirdywindowcleaning.com/",
    "description": "Window cleaning service in La Quinta, California.",
    "cid": "15908039839670793418"
  },
  {
    "name": "Dirty Birdy Window Cleaning",
    "category": "pressure-washing",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81877 Alegre",
    "website": "https://dirtybirdywindowcleaning.com/",
    "description": "Window cleaning service in La Quinta, California.",
    "cid": "15908039839670793418"
  },
  {
    "name": "Dirty Birdy Window Cleaning",
    "category": "solar-and-batteries",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81877 Alegre",
    "website": "https://dirtybirdywindowcleaning.com/",
    "description": "Window cleaning service in La Quinta, California.",
    "cid": "15908039839670793418"
  },
  {
    "name": "Discount Plumbing",
    "category": "ac-and-heating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-365 CA-111 #229",
    "website": "http://www.discountplumbing24hr.com/",
    "description": "Plumber in La Quinta, California.",
    "cid": "4901953663022979291"
  },
  {
    "name": "Discount Plumbing",
    "category": "plumber",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-365 CA-111 #229",
    "website": "http://www.discountplumbing24hr.com/",
    "description": "Plumber in La Quinta, California.",
    "cid": "4901953663022979291"
  },
  {
    "name": "Discount Plumbing",
    "category": "well-septic-and-water-hauling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-365 CA-111 #229",
    "website": "http://www.discountplumbing24hr.com/",
    "description": "Plumber in La Quinta, California.",
    "cid": "4901953663022979291"
  },
  {
    "name": "Diseño Web Empresarial",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49488 Avenida Obregon",
    "description": "Website designer in La Quinta, California.",
    "cid": "15631776534011910962"
  },
  {
    "name": "Dot's Cakes",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-701 Washington St",
    "description": "Bakery in La Quinta, California.",
    "cid": "4249282704217472035"
  },
  {
    "name": "DR Crough",
    "category": "podiatrist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay",
    "website": "https://croughpodiatry.com/",
    "description": "Podiatrist in La Quinta, California.",
    "cid": "1918308242111153756"
  },
  {
    "name": "Dr. Abel Rodriguez",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78353 CA-111",
    "website": "https://www.drabelrodriguez.com/",
    "description": "Chiropractor in La Quinta, California.",
    "cid": "7388787730222615963"
  },
  {
    "name": "Dr. Alvaro Torres",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "description": "Optometrist in La Quinta, California.",
    "cid": "7570435046305706117"
  },
  {
    "name": "Dr. Andrea C. Randall Shih, MD",
    "category": "womens-health-and-fertility",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Obstetrician-gynecologist in La Quinta, California.",
    "cid": "158505621248154889"
  },
  {
    "name": "Dr. Bart P. Ketover, MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "website": "http://milauskas-eye.com/",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "17378788015629918219"
  },
  {
    "name": "Dr. Brandon Luu",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "description": "Optometrist in La Quinta, California.",
    "cid": "15861301300287969700"
  },
  {
    "name": "Dr. Brian Schneekloth",
    "category": "podiatrist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr STE 104",
    "description": "Podiatrist in La Quinta, California.",
    "cid": "18190879890381160350"
  },
  {
    "name": "Dr. Dezireh Sevanesian, DDS",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79719 Parkway Esplanade S",
    "description": "Dentist in La Quinta, California.",
    "cid": "1926211497766581218"
  },
  {
    "name": "Dr. Forrest P. Murphy, MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "10289005545307706208"
  },
  {
    "name": "Dr. Karen H. Donley, MD",
    "category": "womens-health-and-fertility",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Obstetrician-gynecologist in La Quinta, California.",
    "cid": "8000269932518994075"
  },
  {
    "name": "Dr. Kathleen Phan",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 101",
    "description": "Optometrist in La Quinta, California.",
    "cid": "3781357000634892031"
  },
  {
    "name": "Dr. Kristen Bohnet",
    "category": "acupuncture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47875 Caleo Bay Ste A104",
    "description": "Acupuncturist in La Quinta, California.",
    "cid": "1684649755297986362"
  },
  {
    "name": "Dr. Kristen Bohnet",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47875 Caleo Bay Ste A104",
    "description": "Acupuncturist in La Quinta, California.",
    "cid": "1684649755297986362"
  },
  {
    "name": "Dr. Lara Hasan",
    "category": "womens-health-and-fertility",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr Suite 201",
    "description": "Obstetrician-gynecologist in La Quinta, California.",
    "cid": "13323277215708578037"
  },
  {
    "name": "Dr. Lilia M. Pacini, F.A.C.O.G.",
    "category": "womens-health-and-fertility",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr Suite 201",
    "website": "http://advancedwomenshealth.com/",
    "description": "Obstetrician-gynecologist in La Quinta, California.",
    "cid": "9113104367684551162"
  },
  {
    "name": "Dr. Ruth E. Vanderplas, MD",
    "category": "dermatologist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay Ste 250",
    "description": "Dermatologist in La Quinta, California.",
    "cid": "1364514564453643367"
  },
  {
    "name": "Dr. Sally Diane, LMFT",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-370 CA-111 #245",
    "website": "http://www.drsallydiane.com/",
    "description": "Family counselor in La Quinta, California.",
    "cid": "11335375228183595005"
  },
  {
    "name": "Dr. Scott Neff Chiropractic Orthopedist",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Ste 210",
    "description": "Chiropractor in La Quinta, California.",
    "cid": "9071592141954921056"
  },
  {
    "name": "Dr. Stefie Ribeiro, OD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46660 Washington St #3",
    "website": "http://perspective-optometry.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "4541134550197476815"
  },
  {
    "name": "Dr. Stephanie Asis",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "description": "Optometrist in La Quinta, California.",
    "cid": "6937822125551804804"
  },
  {
    "name": "Dr. Steven A. Schmidt, MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "11109255005046909167"
  },
  {
    "name": "Dr. Tom S. Chang, MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "15163217052780227531"
  },
  {
    "name": "Dr. Toni Long",
    "category": "womens-health-and-fertility",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr",
    "description": "Obstetrician-gynecologist in La Quinta, California.",
    "cid": "13383182487216782806"
  },
  {
    "name": "Dr. Xu Shao Huang, OD, FAAO",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 101",
    "website": "http://www.deaeyes.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "8515649026143504989"
  },
  {
    "name": "Dr. Xuan Le-Nguyen, MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 101",
    "website": "http://www.deaeyes.com/",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "15120221157407544131"
  },
  {
    "name": "Dr.William Moffat DVM",
    "category": "veterinarian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78267 CA-111",
    "website": "http://www.vcahospitals.com/all-creatures-ca",
    "description": "Veterinarian in La Quinta, California.",
    "cid": "5911919475764707921"
  },
  {
    "name": "Dreamwork Development Corp",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78895 Wakefield Cir",
    "website": "http://dreamworkcorp.mobi/",
    "description": "General contractor in La Quinta, California.",
    "cid": "16956324840339195295"
  },
  {
    "name": "Dreamwork Development Corp",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78895 Wakefield Cir",
    "website": "http://dreamworkcorp.mobi/",
    "description": "General contractor in La Quinta, California.",
    "cid": "16956324840339195295"
  },
  {
    "name": "Drip Wash",
    "category": "car-detailing-and-ceramic-coating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44760 Liberty Ave",
    "description": "Car detailing service in La Quinta, California.",
    "cid": "6245875519813757862"
  },
  {
    "name": "DSW Designer Shoe Warehouse",
    "category": "shoes-and-handbags",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79150 CA-111",
    "website": "https://stores.dsw.com/usa/ca/laquinta/dsw-designer-shoe-warehouse-pavilion-at-la-quinta.html",
    "description": "Shoe store in La Quinta, California.",
    "cid": "7422065341372613669"
  },
  {
    "name": "Dudek",
    "category": "land-surveyor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78075 Main St Ste G-203",
    "website": "https://dudek.com/",
    "description": "Environmental consultant in La Quinta, California.",
    "cid": "15304433870611257829"
  },
  {
    "name": "Duende Design",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 #9-259",
    "website": "http://duendedesign.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "2072837917241826041"
  },
  {
    "name": "Duna La Quinta Vacation Rental (not the HOA Company)",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78224 Cll Las Ramblas",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "9998692741538439563"
  },
  {
    "name": "Dunkin'",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79670 CA-111",
    "website": "https://www.dunkindonuts.com/locations/us/ca/la-quinta/79670-california-111/store-365315/?utm_source=google&utm_medium=local&utm_campaign=localmaps&utm_content=365315&y_source=1_MTA5MDQ2ODU1NS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "6212091730252531221"
  },
  {
    "name": "Dutch Bros Coffee",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44175 Jefferson St",
    "website": "https://www.dutchbros.com/locations/ca/la-quinta/44175-jefferson-st?y_source=1_MTkwNTc1MDQtNzE1LWxvY2F0aW9uLndlYnNpdGU%3D",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "6514877232401539955"
  },
  {
    "name": "E & H Toso Home Remodel Inc.",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111 #204",
    "description": "Construction company in La Quinta, California.",
    "cid": "15061815448816477484"
  },
  {
    "name": "E Norese Experience",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Unit 101, Suite #118",
    "description": "Nail salon in La Quinta, California.",
    "cid": "3920720425975216557"
  },
  {
    "name": "Eclipse Dentistry",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44025 Jefferson St Ste 105",
    "website": "http://www.eclipsedentistry.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "14803505653530364180"
  },
  {
    "name": "EcoPet Supply Company",
    "category": "pet-supply-store",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79438 Calle Palmeto",
    "description": "Pet supply store in La Quinta, California.",
    "cid": "7300186280400202973"
  },
  {
    "name": "Edward Baum Law Offices",
    "category": "personal-injury-attorney",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado Ste 22",
    "website": "https://palmdesertaccident.com/",
    "description": "Personal injury attorney in La Quinta, California.",
    "cid": "8358487789107520939"
  },
  {
    "name": "Eisenhower Desert Orthopedic Center - La Quinta",
    "category": "orthopedics-and-sports-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr 2nd floor",
    "website": "https://eisenhowerhealth.org/locations/",
    "description": "Orthopedic clinic in La Quinta, California.",
    "cid": "9420758576610206959"
  },
  {
    "name": "Eisenhower Physical and Occupational Therapy - La Quinta",
    "category": "speech-and-occupational-therapy",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78822 CA-111",
    "website": "https://eisenhowerhealth.org/locations/?cache=on&action=detail&dataRef=46",
    "description": "Physical therapy clinic in La Quinta, California.",
    "cid": "7183924356333374273"
  },
  {
    "name": "Eisenhower Urgent Care - La Quinta",
    "category": "urgent-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45280 Seeley Dr First Floor",
    "website": "https://eisenhowerhealth.org/locations/",
    "description": "Urgent care center in La Quinta, California.",
    "cid": "8368491964934059968"
  },
  {
    "name": "El Patio La Quinta",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111",
    "website": "http://elpatiolaquinta.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "16227476936605645921"
  },
  {
    "name": "El Pollo Loco",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78621 CA-111",
    "website": "https://restaurants.elpolloloco.com/ca/la-quinta/78621-highway-111?utm_source=gmb&utm_medium=yext",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "15006919797734729337"
  },
  {
    "name": "El Ranchito Restaurant",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78039 Cll Estado",
    "website": "https://www.elranchitolq.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "2015000648356311038"
  },
  {
    "name": "El Ranchito Taco Shop",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78540 CA-111 a13",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "14028824103037534143"
  },
  {
    "name": "Elder Caring",
    "category": "in-home-care-and-home-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78401 CA-111 v",
    "description": "Hospice in La Quinta, California.",
    "cid": "2780924869805528758"
  },
  {
    "name": "Eliezer Rabelo Ballet Academy",
    "category": "dance-studio",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 203",
    "description": "Dance school in La Quinta, California.",
    "cid": "11939753508292511117"
  },
  {
    "name": "Elizabeth & Prince",
    "category": "womens-boutique",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78075 Main St #101",
    "website": "http://www.elizabethandprince.com/",
    "description": "Women's clothing store in La Quinta, California.",
    "cid": "14568946478670960624"
  },
  {
    "name": "Elizabeth & Prince",
    "category": "shoes-and-handbags",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78075 Main St #101",
    "website": "http://www.elizabethandprince.com/",
    "description": "Women's clothing store in La Quinta, California.",
    "cid": "14568946478670960624"
  },
  {
    "name": "Elizabeth Vanegas, M.A., LMFT",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "14123931472869899033"
  },
  {
    "name": "Ellen Miller Insurance",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79280 N Sunset Ridge Dr",
    "website": "https://www.ellenmillerinsurance.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "14153533106371969399"
  },
  {
    "name": "Ellen Miller Insurance",
    "category": "medicare-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79280 N Sunset Ridge Dr",
    "website": "https://www.ellenmillerinsurance.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "14153533106371969399"
  },
  {
    "name": "Ellen Miller Insurance",
    "category": "pet-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79280 N Sunset Ridge Dr",
    "website": "https://www.ellenmillerinsurance.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "14153533106371969399"
  },
  {
    "name": "EM Media Group",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43 Washington St Ste 201",
    "website": "http://www.emmediagroup.com/",
    "description": "Media company in La Quinta, California.",
    "cid": "10298375237661683770"
  },
  {
    "name": "Embassy Suites by Hilton La Quinta Hotel & Spa",
    "category": "resort-and-hotel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-777 Santa Rosa Plz",
    "website": "https://www.hilton.com/en/hotels/laqcaes-embassy-suites-la-quinta-hotel-and-spa/",
    "description": "Hotel in La Quinta, California.",
    "cid": "16678607703651845390"
  },
  {
    "name": "Emerald Valley Land LLC",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56163 Pebble Beach",
    "website": "https://www.man4land.com/",
    "description": "Commercial real estate agency in La Quinta, California.",
    "cid": "6548530476447722016"
  },
  {
    "name": "Emmons Carol",
    "category": "home-stager",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80560 Weiskopf",
    "description": "Interior designer in La Quinta, California.",
    "cid": "6941372320005206148"
  },
  {
    "name": "Emmons Carol",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80560 Weiskopf",
    "description": "Interior designer in La Quinta, California.",
    "cid": "6941372320005206148"
  },
  {
    "name": "Empire Vein and Vascular Specialists",
    "category": "vein-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 119",
    "website": "https://empirevein.com/en/locations/la-quinta/",
    "description": "Vascular surgeon in La Quinta, California.",
    "cid": "8143085123680627335"
  },
  {
    "name": "Encore",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://www.encoreglobal.com/locations/ca/la-quinta-resort--club?utm_medium=organic&utm_source=gmb&utm_campaign=3761-site",
    "description": "Event technology service in La Quinta, California.",
    "cid": "13935495207210146596"
  },
  {
    "name": "Encore",
    "category": "party-rentals-and-decor",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://www.encoreglobal.com/locations/ca/la-quinta-resort--club?utm_medium=organic&utm_source=gmb&utm_campaign=3761-site",
    "description": "Event technology service in La Quinta, California.",
    "cid": "13935495207210146596"
  },
  {
    "name": "Encycloweb® • Mark D Brady, Photographer",
    "category": "real-estate-photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-365 CA-111 Ste 375",
    "website": "http://www.encycloweb.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "3957120557683759202"
  },
  {
    "name": "Encycloweb® • Mark D Brady, Photographer",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-365 CA-111 Ste 375",
    "website": "http://www.encycloweb.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "3957120557683759202"
  },
  {
    "name": "Enzo's Bistro and Bar",
    "category": "italian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78121 Avenida La Fonda",
    "website": "https://www.enzosbistroandbarlaquinta.com/",
    "description": "Italian restaurant in La Quinta, California.",
    "cid": "1568793079379509994"
  },
  {
    "name": "EP&A Envirotac, Inc.",
    "category": "concrete-and-foundation-repair",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-140 Calle Tampico Ste 105",
    "website": "https://envirotacinc.com/",
    "description": "Environmental consultant in La Quinta, California.",
    "cid": "14456959020018844908"
  },
  {
    "name": "EP&A Envirotac, Inc.",
    "category": "demolition-and-excavation",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-140 Calle Tampico Ste 105",
    "website": "https://envirotacinc.com/",
    "description": "Environmental consultant in La Quinta, California.",
    "cid": "14456959020018844908"
  },
  {
    "name": "Equity Union La Quinta",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5101",
    "website": "https://equityunion.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "17735603421589961327"
  },
  {
    "name": "Equity Union La Quinta",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5101",
    "website": "https://equityunion.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "17735603421589961327"
  },
  {
    "name": "Equity Union La Quinta",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5101",
    "website": "https://equityunion.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "17735603421589961327"
  },
  {
    "name": "Equity Union, Art Andrade, Realtor",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5201",
    "website": "https://artandrade.equityunion.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "11441683656755227245"
  },
  {
    "name": "Eric Davenport, DC",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78575 CA-111 Ste 300",
    "website": "http://fxn4life.com/",
    "description": "Chiropractor in La Quinta, California.",
    "cid": "2736583837956317245"
  },
  {
    "name": "Essence Arts",
    "category": "art-gallery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51370 Avenida Bermudas",
    "website": "https://www.essencearts.org/",
    "description": "Art gallery in La Quinta, California.",
    "cid": "7646712676103669764"
  },
  {
    "name": "Essex Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48523 Via Amistad",
    "website": "https://www.essex.realestate/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8484744808177236086"
  },
  {
    "name": "Essex Real Estate",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48523 Via Amistad",
    "website": "https://www.essex.realestate/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8484744808177236086"
  },
  {
    "name": "European Wax Center",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-441 Highway 111 Plaza",
    "website": "https://locations.waxcenter.com/ca/laquinta/la-quinta-0263.html?utm_source=google&utm_medium=search&utm_content=local-listing&utm_campaign=gmb-listing&utm_term=ewc-gmb",
    "description": "Waxing hair removal service in La Quinta, California.",
    "cid": "17375864554702059363"
  },
  {
    "name": "European Wax Center",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-441 Highway 111 Plaza",
    "website": "https://locations.waxcenter.com/ca/laquinta/la-quinta-0263.html",
    "description": "Waxing hair removal service in La Quinta, California.",
    "cid": "17375864554702059363"
  },
  {
    "name": "Everyday Luxury Vacation Rentals",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St Ste 2c",
    "website": "http://www.everydayluxury.net/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "12720195446442950255"
  },
  {
    "name": "Everyday Luxury Vacation Rentals",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St Ste 2c",
    "website": "http://www.everydayluxury.net/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "12720195446442950255"
  },
  {
    "name": "Everyday Sterling and Gold",
    "category": "jewelry-and-watches",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 106",
    "website": "http://everydaysterlingandgold.com/",
    "description": "Jewelry store in La Quinta, California.",
    "cid": "5037079806922655650"
  },
  {
    "name": "Exclusive Adventures",
    "category": "luxury-travel-advisor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "description": "Travel agency in La Quinta, California.",
    "cid": "2713469452329323769"
  },
  {
    "name": "Exclusive Adventures",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "description": "Travel agency in La Quinta, California.",
    "cid": "2713469452329323769"
  },
  {
    "name": "Executive One Escrow, Inc",
    "category": "title-and-escrow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 201",
    "website": "https://www.executiveoneescrowinc.com/",
    "description": "Escrow service in La Quinta, California.",
    "cid": "18307459132715725052"
  },
  {
    "name": "Express Cleaners",
    "category": "dry-cleaning-and-laundry",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 Ste 105",
    "website": "http://www.expresscleanerspickup.com/",
    "description": "Dry cleaner in La Quinta, California.",
    "cid": "10493592308518538056"
  },
  {
    "name": "Extra Space Storage",
    "category": "storage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46600 Adams St",
    "website": "https://www.extraspace.com/storage/facilities/us/california/la_quinta/1000000322/",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "610016085458955565"
  },
  {
    "name": "Extra Space Storage",
    "category": "car-storage-and-garage-condos",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46600 Adams St",
    "website": "https://www.extraspace.com/storage/facilities/us/california/la_quinta/1000000322/?cid=org::maps&utm_source=google&utm_medium=organic&utm_campaign=org::maps",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "610016085458955565"
  },
  {
    "name": "Extra Space Storage",
    "category": "rv-dealer-and-storage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46600 Adams St",
    "website": "https://www.extraspace.com/storage/facilities/us/california/la_quinta/1000000322/?cid=org::maps&utm_source=google&utm_medium=organic&utm_campaign=org::maps",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "610016085458955565"
  },
  {
    "name": "Extra Space Storage",
    "category": "boat-dealer-and-storage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46600 Adams St",
    "website": "https://www.extraspace.com/storage/facilities/us/california/la_quinta/1000000322/?cid=org::maps&utm_source=google&utm_medium=organic&utm_campaign=org::maps",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "610016085458955565"
  },
  {
    "name": "EYE CARE",
    "category": "eyewear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "CA-111",
    "description": "Optician in La Quinta, California.",
    "cid": "1776503120183174898"
  },
  {
    "name": "Eziony Construction",
    "category": "carpet-tile-and-grout-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79727 Morning Glory Ct",
    "website": "https://www.ezionyconstruction.com/contact/",
    "description": "Contractor in La Quinta, California.",
    "cid": "5201600751619062886"
  },
  {
    "name": "Eziony Construction",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79727 Morning Glory Ct",
    "website": "https://www.ezionyconstruction.com/contact/",
    "description": "Contractor in La Quinta, California.",
    "cid": "5201600751619062886"
  },
  {
    "name": "Eziony Construction",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79727 Morning Glory Ct",
    "website": "https://www.ezionyconstruction.com/contact/",
    "description": "Contractor in La Quinta, California.",
    "cid": "5201600751619062886"
  },
  {
    "name": "Eziony Construction",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79727 Morning Glory Ct",
    "website": "https://www.ezionyconstruction.com/contact/",
    "description": "Contractor in La Quinta, California.",
    "cid": "5201600751619062886"
  },
  {
    "name": "Eziony Construction",
    "category": "tile-and-stone",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79727 Morning Glory Ct",
    "website": "https://www.ezionyconstruction.com/contact/",
    "description": "Contractor in La Quinta, California.",
    "cid": "5201600751619062886"
  },
  {
    "name": "Eziony Construction",
    "category": "windows-and-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79727 Morning Glory Ct",
    "website": "https://www.ezionyconstruction.com/contact/",
    "description": "Contractor in La Quinta, California.",
    "cid": "5201600751619062886"
  },
  {
    "name": "F45 Training - La Quinta 111",
    "category": "personal-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111",
    "website": "https://f45training.com/LaQuinta111/",
    "description": "Gym in La Quinta, California.",
    "cid": "3389317956572153945"
  },
  {
    "name": "F45 Training - La Quinta 111",
    "category": "health-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111",
    "website": "https://f45training.com/LaQuinta111/",
    "description": "Gym in La Quinta, California.",
    "cid": "3389317956572153945"
  },
  {
    "name": "face40 design",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79925 Fiesta Dr",
    "description": "Graphic designer in La Quinta, California.",
    "cid": "3548123297509468284"
  },
  {
    "name": "FADE UNION STUDIO",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 Ste 15",
    "description": "Barber shop in La Quinta, California.",
    "cid": "451178624203752932"
  },
  {
    "name": "Family Ymca of the Desert",
    "category": "private-school-and-preschool",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49955 Moon River Dr",
    "website": "http://www.ymcaofthedesert.org/",
    "description": "Preschool in La Quinta, California.",
    "cid": "15465666175702154029"
  },
  {
    "name": "Fancy Nails",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79800 CA-111 #110",
    "description": "Nail salon in La Quinta, California.",
    "cid": "14161917853672670055"
  },
  {
    "name": "Fancy Nails",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79800 CA-111 #110",
    "description": "Nail salon in La Quinta, California.",
    "cid": "14161917853672670055"
  },
  {
    "name": "Fans Plus Blinds",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78450 CA-111 Ste 1",
    "website": "http://fansplusblinds.com/",
    "description": "Store in La Quinta, California.",
    "cid": "15081874725462883298"
  },
  {
    "name": "Fans Plus Blinds",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78450 CA-111 Ste 1",
    "website": "http://fansplusblinds.com/",
    "description": "Store in La Quinta, California.",
    "cid": "15081874725462883298"
  },
  {
    "name": "Farmers Insurance",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado",
    "website": "https://agents.farmers.com/ca/la-quinta/robert-stowe/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "13535270716701949971"
  },
  {
    "name": "Farmers Insurance",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado",
    "website": "https://agents.farmers.com/ca/la-quinta/robert-stowe/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "13535270716701949971"
  },
  {
    "name": "Farmers Insurance",
    "category": "pet-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado",
    "website": "https://agents.farmers.com/ca/la-quinta/robert-stowe/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "13535270716701949971"
  },
  {
    "name": "Farmers Insurance - Derek Anderson",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 205-A",
    "website": "https://agents.farmers.com/ca/poway/derek-anderson?SourceID=AMPALFGMAG&utm_source=GMB&utm_medium=Local&y_source=1_MTU0OTI5My03MTUtbG9jYXRpb24ud2Vic2l0ZQ==",
    "description": "Insurance agent in La Quinta, California.",
    "cid": "12819633242807071976"
  },
  {
    "name": "Farmers Insurance - Derek Anderson",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 205-A",
    "website": "https://agents.farmers.com/ca/poway/derek-anderson?SourceID=AMPALFGMAG&utm_source=GMB&utm_medium=Local&y_source=1_MTU0OTI5My03MTUtbG9jYXRpb24ud2Vic2l0ZQ==",
    "description": "Insurance agent in La Quinta, California.",
    "cid": "12819633242807071976"
  },
  {
    "name": "Farmers Insurance - Javier Reyes",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-120 Cll Estado Ste 207",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "9139247936295294312"
  },
  {
    "name": "Farmers Insurance - Javier Reyes",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-120 Cll Estado Ste 207",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "9139247936295294312"
  },
  {
    "name": "Farmers Insurance: Han Voqui",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5202",
    "website": "http://www.farmers.com/?_ga=1.28934584.508349437.1407159133",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "1094503760966584252"
  },
  {
    "name": "Farmers Insurance: Han Voqui",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5202",
    "website": "http://www.farmers.com/?_ga=1.28934584.508349437.1407159133",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "1094503760966584252"
  },
  {
    "name": "Fast Response",
    "category": "mold-and-water-damage-restoration",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Water damage restoration service in La Quinta, California.",
    "cid": "2297881216632496385"
  },
  {
    "name": "FedEx Office Print & Ship Center",
    "category": "shredding",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79174 CA-111 Ste 102",
    "website": "https://local.fedex.com/en-us/ca/la-quinta/office-2028",
    "description": "Shipping and mailing service in La Quinta, California.",
    "cid": "10146422713650672626"
  },
  {
    "name": "FedEx Office Print & Ship Center",
    "category": "passport-and-visa-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79174 CA-111 Ste 102",
    "website": "https://local.fedex.com/en-us/ca/la-quinta/office-2028",
    "description": "Shipping and mailing service in La Quinta, California.",
    "cid": "10146422713650672626"
  },
  {
    "name": "First Class Cleaning Service",
    "category": "house-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St #205",
    "website": "http://firstclasscleaningservice.com/services/",
    "description": "Cleaners in La Quinta, California.",
    "cid": "6169681675027625610"
  },
  {
    "name": "First School - La Quinta",
    "category": "private-school-and-preschool",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44996 Adams St",
    "website": "https://www.firstschool.net/",
    "description": "Day care center in La Quinta, California.",
    "cid": "13371542758258155402"
  },
  {
    "name": "First School - La Quinta",
    "category": "nanny-and-childcare",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44996 Adams St",
    "website": "https://www.firstschool.net/",
    "description": "Day care center in La Quinta, California.",
    "cid": "13371542758258155402"
  },
  {
    "name": "FirstSight Vision Services, Inc.",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 CA-111",
    "description": "Optometrist in La Quinta, California.",
    "cid": "15506304161953255118"
  },
  {
    "name": "FirstTeam® Real Estate - La Quinta",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 206",
    "website": "https://firstteam.com/office/la-quinta",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8001136333562082374"
  },
  {
    "name": "FirstTeam® Real Estate - La Quinta",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 206",
    "website": "https://firstteam.com/office/la-quinta",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8001136333562082374"
  },
  {
    "name": "FirstTeam® Real Estate - La Quinta",
    "category": "1031-exchange",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 206",
    "website": "https://firstteam.com/office/la-quinta",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8001136333562082374"
  },
  {
    "name": "Fisherman's Market & Grill",
    "category": "seafood",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78575 CA-111 #100",
    "website": "https://fishermans.com/la-quinta?utm_source=google",
    "description": "Seafood restaurant in La Quinta, California.",
    "cid": "4804971085934167236"
  },
  {
    "name": "Fit in 42 Personal Training Studio La Quinta",
    "category": "personal-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 #112",
    "website": "https://fitin42.com/locations/personal-training-gym-la-quinta/",
    "description": "Gym in La Quinta, California.",
    "cid": "5573914415739385400"
  },
  {
    "name": "Fit in 42 Personal Training Studio La Quinta",
    "category": "health-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 #112",
    "website": "https://fitin42.com/locations/personal-training-gym-la-quinta/",
    "description": "Gym in La Quinta, California.",
    "cid": "5573914415739385400"
  },
  {
    "name": "Fit in 42 Personal Training Studio La Quinta",
    "category": "boxing-and-crossfit",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 #112",
    "website": "https://fitin42.com/locations/personal-training-gym-la-quinta/",
    "description": "Gym in La Quinta, California.",
    "cid": "5573914415739385400"
  },
  {
    "name": "Fitzwell Interiors, Inc.",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 206",
    "website": "http://www.fitzwellinteriors.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "725028673826775534"
  },
  {
    "name": "Fitzwell Interiors, Inc.",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 206",
    "website": "http://www.fitzwellinteriors.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "725028673826775534"
  },
  {
    "name": "Fitzwell Interiors, Inc.",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 206",
    "website": "http://www.fitzwellinteriors.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "725028673826775534"
  },
  {
    "name": "Fitzwell Interiors, Inc.",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 206",
    "website": "http://www.fitzwellinteriors.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "725028673826775534"
  },
  {
    "name": "FixIt Garage Door Service",
    "category": "garage-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-060 Cll Estado Ste 22",
    "website": "http://fixitgaragedoorservice.com/",
    "description": "Garage door supplier in La Quinta, California.",
    "cid": "15187985605618641754"
  },
  {
    "name": "Floor & Decor",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79315 CA-111",
    "website": "https://www.flooranddecor.com/store/laquinta/CA/92253/227?utm_source=gmb&utm_medium=organic&utm_campaign=dsg_laquinta",
    "description": "Flooring store in La Quinta, California.",
    "cid": "10858335160464963947"
  },
  {
    "name": "Floor & Decor",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79315 CA-111",
    "website": "https://www.flooranddecor.com/store/laquinta/CA/92253/227?utm_source=gmb&utm_medium=organic&utm_campaign=dsg_laquinta",
    "description": "Flooring store in La Quinta, California.",
    "cid": "10858335160464963947"
  },
  {
    "name": "Floor & Decor",
    "category": "countertops",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79315 CA-111",
    "website": "https://www.flooranddecor.com/store/laquinta/CA/92253/227?utm_source=gmb&utm_medium=organic&utm_campaign=dsg_laquinta",
    "description": "Flooring store in La Quinta, California.",
    "cid": "10858335160464963947"
  },
  {
    "name": "Floor & Decor",
    "category": "tile-and-stone",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79315 CA-111",
    "website": "https://www.flooranddecor.com/store/laquinta/CA/92253/227?utm_source=gmb&utm_medium=organic&utm_campaign=dsg_laquinta",
    "description": "Flooring store in La Quinta, California.",
    "cid": "10858335160464963947"
  },
  {
    "name": "Floorever",
    "category": "carpet-tile-and-grout-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44185 Sweet Bush Ln",
    "website": "https://floorever.net/",
    "description": "Floor refinishing service in La Quinta, California.",
    "cid": "5493239373921424735"
  },
  {
    "name": "Floorever",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44185 Sweet Bush Ln",
    "website": "https://floorever.net/",
    "description": "Floor refinishing service in La Quinta, California.",
    "cid": "5493239373921424735"
  },
  {
    "name": "Flor Hair Salon",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 101",
    "description": "Hair salon in La Quinta, California.",
    "cid": "6138385365028600475"
  },
  {
    "name": "Foot Relax",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 #155",
    "website": "http://www.footrelaxations.com/",
    "description": "Massage spa in La Quinta, California.",
    "cid": "2461504665435830105"
  },
  {
    "name": "Foot Relax",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 #155",
    "website": "http://www.footrelaxations.com/",
    "description": "Massage spa in La Quinta, California.",
    "cid": "2461504665435830105"
  },
  {
    "name": "Footloose Reflexology",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79630 CA-111 ste 101",
    "website": "http://www.footloosereflexology.com/",
    "description": "Massage spa in La Quinta, California.",
    "cid": "18157885237537486589"
  },
  {
    "name": "Footloose Reflexology",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79630 CA-111 ste 101",
    "website": "http://www.footloosereflexology.com/",
    "description": "Massage spa in La Quinta, California.",
    "cid": "18157885237537486589"
  },
  {
    "name": "Forever Natural @ Sola Suites",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111",
    "website": "http://www.beautybyswan.com/",
    "description": "Permanent make-up clinic in La Quinta, California.",
    "cid": "12019463248529121568"
  },
  {
    "name": "Foulds Health Insurance Agency",
    "category": "medicare-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St #208",
    "website": "http://fhi65.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "13629005000189781685"
  },
  {
    "name": "Founder's Alliance Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Ste 200J",
    "website": "https://www.foundersalliancemtg.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "9241499964398175109"
  },
  {
    "name": "Four Seasons Escrow",
    "category": "title-and-escrow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78070 Cll Cadiz",
    "website": "https://www.4seasonsescrow.com/",
    "description": "Escrow service in La Quinta, California.",
    "cid": "15246094508246701156"
  },
  {
    "name": "Frank Panaro Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "52865 Avenida Navarro",
    "website": "http://www.frankpanarophotography.com/",
    "description": "Wedding photographer in La Quinta, California.",
    "cid": "9020264665448853127"
  },
  {
    "name": "Frank Panaro Photography",
    "category": "videographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "52865 Avenida Navarro",
    "website": "http://www.frankpanarophotography.com/",
    "description": "Wedding photographer in La Quinta, California.",
    "cid": "9020264665448853127"
  },
  {
    "name": "Franky's Whole Grain",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Via Palamino",
    "website": "http://www.frankyswholegrain.com/",
    "description": "Bakery in La Quinta, California.",
    "cid": "13069314665600050877"
  },
  {
    "name": "Fred Loya Insurance",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 CA-111 Ste 230",
    "website": "https://www.fredloya.com/",
    "description": "Auto insurance agency in La Quinta, California.",
    "cid": "16669245589873914505"
  },
  {
    "name": "Fresair",
    "category": "solar-and-batteries",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44560 Via Terra Nova",
    "website": "https://fresair.com/support/contact/",
    "description": "Contractor in La Quinta, California.",
    "cid": "9178617602488279189"
  },
  {
    "name": "Fresh Juice Bar La Quinta",
    "category": "juice-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46480 Washington St Ste 1",
    "website": "http://freshjuicebar.com/",
    "description": "Juice shop in La Quinta, California.",
    "cid": "12651389582512668939"
  },
  {
    "name": "Frosty Marketing Team, Keller Williams La Quinta",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "5738746204339646841"
  },
  {
    "name": "Frosty Marketing Team, Keller Williams La Quinta",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "5738746204339646841"
  },
  {
    "name": "Frosty Marketing Team, Keller Williams La Quinta",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "5738746204339646841"
  },
  {
    "name": "Full Dental",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 103",
    "website": "https://www.full-dental.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "7874293991255213160"
  },
  {
    "name": "Full Dental",
    "category": "pediatric-dentist-and-orthodontist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 103",
    "website": "https://www.full-dental.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "7874293991255213160"
  },
  {
    "name": "Galati Enterprises",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78050 Cll Cadiz",
    "description": "General contractor in La Quinta, California.",
    "cid": "11040523820936261452"
  },
  {
    "name": "Galati Enterprises",
    "category": "countertops",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78050 Cll Cadiz",
    "description": "General contractor in La Quinta, California.",
    "cid": "11040523820936261452"
  },
  {
    "name": "Galati Enterprises",
    "category": "tile-and-stone",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78050 Cll Cadiz",
    "description": "General contractor in La Quinta, California.",
    "cid": "11040523820936261452"
  },
  {
    "name": "Gallaudet Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 108",
    "website": "http://www.gallaudet.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "11476386633007725700"
  },
  {
    "name": "Garage Living",
    "category": "garage-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78595 CA-111 Ste 100",
    "website": "https://www.garageliving.com/palmsprings",
    "description": "Garage builder in La Quinta, California.",
    "cid": "6063339650215863313"
  },
  {
    "name": "Garage Living",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78595 CA-111 Ste 100",
    "website": "https://www.garageliving.com/palmsprings?utm_campaign=gbp&utm_source=google&utm_medium=organic",
    "description": "Garage builder in La Quinta, California.",
    "cid": "6063339650215863313"
  },
  {
    "name": "Garage Living",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78595 CA-111 Ste 100",
    "website": "https://www.garageliving.com/palmsprings?utm_campaign=gbp&utm_source=google&utm_medium=organic",
    "description": "Garage builder in La Quinta, California.",
    "cid": "6063339650215863313"
  },
  {
    "name": "Garage Living",
    "category": "garage-closet-and-home-organization",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78595 CA-111 Ste 100",
    "website": "https://www.garageliving.com/palmsprings",
    "description": "Garage builder in La Quinta, California.",
    "cid": "6063339650215863313"
  },
  {
    "name": "Garage Living",
    "category": "home-gym-installation",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78595 CA-111 Ste 100",
    "website": "https://www.garageliving.com/palmsprings?utm_campaign=gbp&utm_source=google&utm_medium=organic",
    "description": "Garage builder in La Quinta, California.",
    "cid": "6063339650215863313"
  },
  {
    "name": "Garden Center at The Home Depot",
    "category": "plant-nursery-and-plant-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/garden-center?emt=GCGoogleMaps",
    "description": "Garden center in La Quinta, California.",
    "cid": "18057118223340571590"
  },
  {
    "name": "Garden Center at The Home Depot",
    "category": "outdoor-furniture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/garden-center?emt=GCGoogleMaps",
    "description": "Garden center in La Quinta, California.",
    "cid": "18057118223340571590"
  },
  {
    "name": "Garden Center at The Home Depot",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/garden-center?emt=GCGoogleMaps",
    "description": "Garden center in La Quinta, California.",
    "cid": "18057118223340571590"
  },
  {
    "name": "GATHER Yoga & Wellness Studio",
    "category": "personal-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St",
    "website": "http://www.gatherlaquinta.com/",
    "description": "Yoga studio in La Quinta, California.",
    "cid": "12694087567885582167"
  },
  {
    "name": "GATHER Yoga & Wellness Studio",
    "category": "pilates",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St",
    "website": "http://www.gatherlaquinta.com/",
    "description": "Yoga studio in La Quinta, California.",
    "cid": "12694087567885582167"
  },
  {
    "name": "GATHER Yoga & Wellness Studio",
    "category": "yoga",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St",
    "website": "http://www.gatherlaquinta.com/",
    "description": "Yoga studio in La Quinta, California.",
    "cid": "12694087567885582167"
  },
  {
    "name": "Gavin Pereira, MD",
    "category": "orthopedics-and-sports-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-647 Caleo Bay #210",
    "website": "https://www.desertcarenetwork.com/provider/1699070508",
    "description": "Orthopedic surgeon in La Quinta, California.",
    "cid": "13992064654434427713"
  },
  {
    "name": "Genesis of La Quinta",
    "category": "luxury-car-dealer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79025 CA-111",
    "website": "https://www.genesisoflaquinta.com/?utm_source=localiq&utm_medium=organic&utm_campaign=gmb&utm_content=website_link",
    "description": "Genesis dealer in La Quinta, California.",
    "cid": "16289739363077109450"
  },
  {
    "name": "George and Patty Prunty Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "14806815350304077908"
  },
  {
    "name": "Gerald Schultz, MD | Ophthalmologist",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "website": "https://www.acuityeyegroup.com/meet-our-doctors/detail/136/gerald-schultz",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "13952718481564021129"
  },
  {
    "name": "Gianni’s Blinds",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico #204",
    "description": "Blinds shop in La Quinta, California.",
    "cid": "7843486506285307698"
  },
  {
    "name": "Gina and the Bean",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 100",
    "website": "http://www.ginaandthebean.com/",
    "description": "Cake shop in La Quinta, California.",
    "cid": "3934271735402601183"
  },
  {
    "name": "Gizmo Beach",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49835 Lago Dr",
    "website": "http://www.gizmobeach.com/contactus",
    "description": "Website designer in La Quinta, California.",
    "cid": "17906149915793205391"
  },
  {
    "name": "Glass & Mirror Pros Inc",
    "category": "windows-and-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado Ste 26",
    "website": "https://glassnmirrorpros.com/",
    "description": "Glass & mirror shop in La Quinta, California.",
    "cid": "9988916168773943912"
  },
  {
    "name": "Glass & Mirror Pros Inc",
    "category": "glass-mirrors-and-shower-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado Ste 26",
    "website": "https://glassnmirrorpros.com/",
    "description": "Glass & mirror shop in La Quinta, California.",
    "cid": "9988916168773943912"
  },
  {
    "name": "Global Water Farms, Inc.",
    "category": "water-treatment",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 205",
    "website": "http://globalwaterfarms.com/",
    "description": "Water purification company in La Quinta, California.",
    "cid": "17179582136392794522"
  },
  {
    "name": "Go Go Green Golf Carts",
    "category": "golf-cart-sales-and-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48415 Stillwater Dr",
    "website": "https://gogogreengolfcarts.com/about-us/",
    "description": "Golf cart dealer in La Quinta, California.",
    "cid": "17385208668405092900"
  },
  {
    "name": "Golden Angel In Home Healthcare",
    "category": "in-home-care-and-home-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79616 Dandelion Dr",
    "website": "https://www.yourgoldenangel.com/",
    "description": "Home health care service in La Quinta, California.",
    "cid": "3738200059954025706"
  },
  {
    "name": "Golden Properties",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 202-A",
    "website": "https://www.goldenprop.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "11831712515342067411"
  },
  {
    "name": "Golf Social Indoor Golf",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 103",
    "website": "https://golfsociallaquinta.com/",
    "description": "Indoor golf course in La Quinta, California.",
    "cid": "15273529649224634571"
  },
  {
    "name": "Golf Social Indoor Golf",
    "category": "indoor-golf-and-simulators",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 103",
    "website": "https://golfsociallaquinta.com/",
    "description": "Indoor golf course in La Quinta, California.",
    "cid": "15273529649224634571"
  },
  {
    "name": "Golf Social Indoor Golf",
    "category": "launch-monitors-and-golf-tech",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 103",
    "website": "https://golfsociallaquinta.com/",
    "description": "Indoor golf course in La Quinta, California.",
    "cid": "15273529649224634571"
  },
  {
    "name": "Gonda CPA",
    "category": "cpa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51625 Desert Club Dr #101",
    "website": "https://www.gondacpa.com/",
    "description": "Accounting firm in La Quinta, California.",
    "cid": "7370451964448214520"
  },
  {
    "name": "Gone South Vacation Rentals",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48601 Classic Dr",
    "website": "https://www.gonesouthvacationrentals.com/en/871063/contact-us",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "2688190910295736559"
  },
  {
    "name": "Goodwill Southern California Retail Store & Donation Center",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79640 CA-111",
    "website": "https://www.goodwillsocal.org/",
    "description": "Thrift store in La Quinta, California.",
    "cid": "17063414811454531411"
  },
  {
    "name": "Gourmet Passions Catering",
    "category": "caterer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46274 Roadrunner Ln",
    "website": "http://gourmetpassionscatering.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "4038703810629701747"
  },
  {
    "name": "Great Clips",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50949 Washington St Ste 1D",
    "website": "https://salons.greatclips.com/us/ca/la-quinta/50949-washington-st?utm_source=google&utm_medium=organic&utm_campaign=gmb",
    "description": "Hair salon in La Quinta, California.",
    "cid": "15443376656248305620"
  },
  {
    "name": "Great Safaris LLC",
    "category": "luxury-travel-advisor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado Ste 7",
    "website": "https://greatsafaris.com/",
    "description": "Wholesaler in La Quinta, California.",
    "cid": "1477329960438770698"
  },
  {
    "name": "Greg Da Costa",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-100 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "3912224710943123400"
  },
  {
    "name": "Greg Da Costa",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-100 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "3912224710943123400"
  },
  {
    "name": "Gregory Manns, Realtor",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 220",
    "website": "http://www.gregorymanns.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "4500435899141875699"
  },
  {
    "name": "Gregory Manns, Realtor",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 220",
    "website": "http://www.gregorymanns.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "4500435899141875699"
  },
  {
    "name": "Guy Grimes",
    "category": "appraiser",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111 #223",
    "description": "Real estate appraiser in La Quinta, California.",
    "cid": "1503724289967760201"
  },
  {
    "name": "Hacienda Agency Inc",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico",
    "website": "https://haciendaagencyinc.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5024694447103936172"
  },
  {
    "name": "Hacienda Agency Inc",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico",
    "website": "https://haciendaagencyinc.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5024694447103936172"
  },
  {
    "name": "Hacienda Agency Inc",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico",
    "website": "https://haciendaagencyinc.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5024694447103936172"
  },
  {
    "name": "Haines Packing La Quinta",
    "category": "butcher-and-gourmet-market",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-775 CA-111 f103",
    "website": "https://hainespacking.com/laquinta",
    "description": "Seafood market in La Quinta, California.",
    "cid": "15597175941880361244"
  },
  {
    "name": "Hair by Kellye",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St #102",
    "website": "http://hairbykellye.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "3999613984777910064"
  },
  {
    "name": "Hair Culture",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111",
    "description": "Hair salon in La Quinta, California.",
    "cid": "8308163268572049707"
  },
  {
    "name": "Hairapy with Tisha",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St #116",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "4654359032309934094"
  },
  {
    "name": "HairbyMstar",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Suite 136",
    "description": "Hair salon in La Quinta, California.",
    "cid": "1104052108139451997"
  },
  {
    "name": "Handel's Homemade Ice Cream La Quinta",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-630 CA-111 Ste 100",
    "website": "https://handelsicecream.com/store/la-quinta/",
    "description": "Ice cream shop in La Quinta, California.",
    "cid": "1065347823044153269"
  },
  {
    "name": "Handyman hensley",
    "category": "handyman",
    "city": "La Quinta",
    "zip": "92253",
    "street": "52865 Avenida Villa",
    "website": "http://www.handymanhensley.com/",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "168468738544419963"
  },
  {
    "name": "Happiness Nail",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78995 CA-111",
    "description": "Nail salon in La Quinta, California.",
    "cid": "11107393321308521172"
  },
  {
    "name": "Happy Tea Cafe - La Quinta",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78742 CA-111 Ste C",
    "website": "https://happyteacafelaquinta.com/?utm_source=google",
    "description": "Bubble tea store in La Quinta, California.",
    "cid": "13879594889885356845"
  },
  {
    "name": "happyhomesinthedesert",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47170 Washington St",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "1117890773587422810"
  },
  {
    "name": "Harmony Design",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111",
    "website": "http://www.harmonydesign.com/",
    "description": "Website designer in La Quinta, California.",
    "cid": "3001572814215013130"
  },
  {
    "name": "Hartung William Cva CPA",
    "category": "cpa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St",
    "description": "Accountant in La Quinta, California.",
    "cid": "6272318872577057155"
  },
  {
    "name": "Hartzler Janet MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "2285737368402812047"
  },
  {
    "name": "Haven Wellness Therapy",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado #201",
    "website": "https://www.havenwellnesscv.com/",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "7898949637592915161"
  },
  {
    "name": "Healing Well Therapy",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-060 Cll Estado #3",
    "website": "https://healingwelltherapy.clientsecure.me/",
    "description": "Mental health service in La Quinta, California.",
    "cid": "13489739380464094481"
  },
  {
    "name": "Healthy Massage",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #104",
    "website": "https://nbgad2022.wixsite.com/health-massge-78150",
    "description": "Massage spa in La Quinta, California.",
    "cid": "12505527749542324659"
  },
  {
    "name": "Healthy Massage",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #104",
    "website": "https://nbgad2022.wixsite.com/health-massge-78150",
    "description": "Massage spa in La Quinta, California.",
    "cid": "12505527749542324659"
  },
  {
    "name": "Healthy Self Clinic",
    "category": "weight-loss-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79255 CA-111 suite 2",
    "website": "http://healthyself.com/",
    "description": "Weight loss service in La Quinta, California.",
    "cid": "1592406397104276840"
  },
  {
    "name": "Heavenly Travel Agency",
    "category": "luxury-travel-advisor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45435 Deerbrook Cir",
    "website": "https://www.evotravelagent.com/davidalex",
    "description": "Travel agency in La Quinta, California.",
    "cid": "13797768368194496652"
  },
  {
    "name": "Herrick Robert MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay #110",
    "description": "Optometrist in La Quinta, California.",
    "cid": "11933257030844715258"
  },
  {
    "name": "Hetal R. Bhakta, MD/Desert Heart Rhythm Consultants",
    "category": "cardiologist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-900 Avenue 47 #202",
    "website": "https://bhaktaheart.com/",
    "description": "Cardiologist in La Quinta, California.",
    "cid": "11142171823896817301"
  },
  {
    "name": "Hideaway Golf Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80440 Hideaway Club Dr",
    "website": "http://www.hideawaygolfclub.com/",
    "description": "Golf club in La Quinta, California.",
    "cid": "16974332463398462320"
  },
  {
    "name": "Hideaway Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://www.hideawaygolfclub.com/listings",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5776686187320223530"
  },
  {
    "name": "Ho Halley MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "8759411153627458916"
  },
  {
    "name": "Hobbs4homes",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado #7",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8553471630655476861"
  },
  {
    "name": "Home Care",
    "category": "in-home-care-and-home-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Cll Estado",
    "website": "https://www.amorehomecare.net/contact",
    "description": "Home health care service in La Quinta, California.",
    "cid": "4619992957623214675"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "ac-and-heating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "plumber",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "water-treatment",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "air-duct-dryer-vent-and-air-quality",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "garage-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "countertops",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "tile-and-stone",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "windows-and-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "glass-mirrors-and-shower-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "garage-closet-and-home-organization",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "Home Services at The Home Depot",
    "category": "insulation",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/services?emt=HSGoogleMaps",
    "description": "General contractor in La Quinta, California.",
    "cid": "16264970525332542055"
  },
  {
    "name": "HomeSmart Professionals",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 220",
    "website": "https://homesmart.com/real-estate-office/rhode-island/warwick/33-homesmart-professionals-real-estate",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "219594401530049569"
  },
  {
    "name": "Homewood Suites by Hilton La Quinta",
    "category": "resort-and-hotel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45-200 Washington St",
    "website": "https://www.hilton.com/en/hotels/laqhwhw-homewood-suites-la-quinta/",
    "description": "Extended stay hotel in La Quinta, California.",
    "cid": "17777271078897849320"
  },
  {
    "name": "Horace Mann Insurance Co",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 200-E",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "16733188201712827563"
  },
  {
    "name": "Horace Mann Insurance Co",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 200-E",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "16733188201712827563"
  },
  {
    "name": "Howells Eletric",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79355 Desert Crest Dr",
    "description": "Electrician in La Quinta, California.",
    "cid": "11435058609684939587"
  },
  {
    "name": "Hudson Martin PC La Quinta",
    "category": "business-attorney",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-100 Main St Ste 201",
    "website": "https://www.hudsonmartin.com/",
    "description": "Law firm in La Quinta, California.",
    "cid": "1266177009623110659"
  },
  {
    "name": "Hypnosis Motivation Counseling and Education Company",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54200 Affirmed Ct",
    "website": "http://www.hypnosismotivation.com/",
    "description": "Hypnotherapy service in La Quinta, California.",
    "cid": "16371343117695975624"
  },
  {
    "name": "Hyundai Of La Quinta",
    "category": "auto-repair-and-tires",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79025 CA-111",
    "website": "https://www.hyundaioflaquinta.com/?#utm_source=google&utm_medium=organic&utm_campaign=google_my_business&utm_content=websitebutton",
    "description": "Hyundai dealer in La Quinta, California.",
    "cid": "1143118875934103570"
  },
  {
    "name": "Icon Golf Cars of La Quinta",
    "category": "golf-cart-sales-and-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-785 CA-111 Ste E101",
    "website": "https://icongolfcartsusa.com/location/california/la-quinta/",
    "description": "Golf cart dealer in La Quinta, California.",
    "cid": "10189446130498359277"
  },
  {
    "name": "Imagine Imagery Photography",
    "category": "real-estate-photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78495 Vía Sevilla",
    "website": "http://www.imagineimagery.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "1799816759527827618"
  },
  {
    "name": "Imagine Imagery Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78495 Vía Sevilla",
    "website": "http://www.imagineimagery.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "1799816759527827618"
  },
  {
    "name": "Imagine Imagery Photography",
    "category": "videographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78495 Vía Sevilla",
    "website": "http://www.imagineimagery.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "1799816759527827618"
  },
  {
    "name": "Imagine Imagery Photography",
    "category": "golf-photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78495 Vía Sevilla",
    "website": "http://www.imagineimagery.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "1799816759527827618"
  },
  {
    "name": "Impress Realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45725 Camino Vista",
    "website": "https://www.impressrealty.com/Contact",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "3560299039902649056"
  },
  {
    "name": "Indian Wells Condoshare Associates",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78335 CA-111",
    "description": "Property management company in La Quinta, California.",
    "cid": "7765740213042435211"
  },
  {
    "name": "Infinity Hair Design",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78347 CA-111",
    "description": "Hair salon in La Quinta, California.",
    "cid": "11166925827704598707"
  },
  {
    "name": "Infusion for Health - La Quinta",
    "category": "iv-therapy",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 101",
    "website": "https://infusionforhealth.com/locations/la-quinta/",
    "description": "Medical clinic in La Quinta, California.",
    "cid": "7922970285687770611"
  },
  {
    "name": "Inknition",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79125 Corporate Centre Dr #6884",
    "description": "Website designer in La Quinta, California.",
    "cid": "14729379341988798362"
  },
  {
    "name": "Innovative Pool Management LLC",
    "category": "pool-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 Ste 9 #248",
    "website": "http://www.innovativepoolmanagement.com/",
    "description": "Swimming pool contractor in La Quinta, California.",
    "cid": "7346549655689819422"
  },
  {
    "name": "Installation Services",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-865 CA-111",
    "website": "https://www.lowes.com/l/lowes-home-services.html",
    "description": "Contractor in La Quinta, California.",
    "cid": "8955503877013980098"
  },
  {
    "name": "Integration Techs",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78740 CA-111",
    "website": "https://integrationtechs.com/",
    "description": "Home automation company in La Quinta, California.",
    "cid": "17433701943257792998"
  },
  {
    "name": "Integration Techs",
    "category": "home-security",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78740 CA-111",
    "website": "https://integrationtechs.com/",
    "description": "Home automation company in La Quinta, California.",
    "cid": "17433701943257792998"
  },
  {
    "name": "Integrity Agents Insurance Services Inc",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr Ste 350",
    "website": "https://www.integrityagentsins.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "7449873349452971135"
  },
  {
    "name": "Integrity Agents Insurance Services Inc",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr Ste 350",
    "website": "https://www.integrityagentsins.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "7449873349452971135"
  },
  {
    "name": "Integrity Agents Insurance Services Inc",
    "category": "pet-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr Ste 350",
    "website": "https://www.integrityagentsins.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "7449873349452971135"
  },
  {
    "name": "Isaacson Chiropractic",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77955 Calle Tampico",
    "description": "Chiropractor in La Quinta, California.",
    "cid": "13305213239001509046"
  },
  {
    "name": "Ivan's Blinds and More",
    "category": "pergolas-awnings-and-shade",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 #11",
    "website": "https://www.4ivan.com/",
    "description": "Window treatment store in La Quinta, California.",
    "cid": "5087445234728640627"
  },
  {
    "name": "Ivan's Blinds and More",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 #11",
    "website": "https://www.4ivan.com/?utm_source=google&utm_medium=gpb&utm_campaign=listing",
    "description": "Window treatment store in La Quinta, California.",
    "cid": "5087445234728640627"
  },
  {
    "name": "J & B Gardening",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "La Quinta, CA 92253",
    "description": "Landscaper in La Quinta, California.",
    "cid": "12524926473001762167"
  },
  {
    "name": "Jackie Oh Real Estate, Inc.",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50200 Avenida Vista Bonita",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "14319160101771524254"
  },
  {
    "name": "Jadabug's Elite Repeat",
    "category": "luxury-consignment",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78421 CA-111",
    "website": "https://jadabugseliterepeat.com/",
    "description": "Consignment shop in La Quinta, California.",
    "cid": "3925459480315273379"
  },
  {
    "name": "Jamba",
    "category": "juice-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79070-B CA-111 Ste 102",
    "website": "https://locations.jamba.com/ca/la-quinta/79070-b-hwy-111?utm_source=google&utm_medium=organic&utm_campaign=locations_partner",
    "description": "Juice shop in La Quinta, California.",
    "cid": "1020854092712101020"
  },
  {
    "name": "James Donovan",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "922532067",
    "street": "78560 CA-111",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "4842721632046429215"
  },
  {
    "name": "Janelle Beauty",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111",
    "description": "Hair salon in La Quinta, California.",
    "cid": "14610921568229837046"
  },
  {
    "name": "JBC Air Conditioning and Heating",
    "category": "ac-and-heating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-405 CA-111",
    "description": "HVAC contractor in La Quinta, California.",
    "cid": "7682122616746668814"
  },
  {
    "name": "Jean DeeRenée Fine Art",
    "category": "art-gallery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 Ste 9-450",
    "description": "Art gallery in La Quinta, California.",
    "cid": "14247299884808667533"
  },
  {
    "name": "Jefferson Dental",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79800 CA-111 #109",
    "website": "https://www.jefferson-dental.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "9069926432790607026"
  },
  {
    "name": "Jeffrey Bloom, DO | Ophthalmologist",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "website": "https://www.acuityeyegroup.com/meet-our-doctors/detail/182/jeffrey-bloom",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "14329897855107997185"
  },
  {
    "name": "Jeffrey Mazer, D.D.S., INC",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St",
    "description": "Dentist in La Quinta, California.",
    "cid": "11548602608015458560"
  },
  {
    "name": "Jeffrey Seip, MD",
    "category": "orthopedics-and-sports-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-647 Caleo Bay #210",
    "website": "https://www.desertcaredocs.com/find-a-doctor/detail/jeffrey-seip-1275649782",
    "description": "Orthopedic surgeon in La Quinta, California.",
    "cid": "15188082215131224585"
  },
  {
    "name": "Jennie Moyes Real Estate Windermere Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78 100 Main Street Ste 108",
    "website": "http://www.jennierobinson.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "18445653835705693648"
  },
  {
    "name": "Jiffy Lube Oil Change",
    "category": "auto-repair-and-tires",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78988 CA-111",
    "website": "https://www.jiffylube.com/locations/ca/la-quinta/2824",
    "description": "Oil change service in La Quinta, California.",
    "cid": "4670436081510451536"
  },
  {
    "name": "JLT Nail Lounge",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 Ste 102",
    "website": "https://jltnailloungelaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "11751657773337827801"
  },
  {
    "name": "JNWindowTint",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51150 Avenida Carranza",
    "website": "https://jnwindowtinting.com/",
    "description": "Window tinting service in La Quinta, California.",
    "cid": "13825198578252333780"
  },
  {
    "name": "JNWindowTint",
    "category": "window-tint-ppf-and-wraps",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51150 Avenida Carranza",
    "website": "https://jnwindowtinting.com/",
    "description": "Window tinting service in La Quinta, California.",
    "cid": "13825198578252333780"
  },
  {
    "name": "Joanne's Personal Services/Housekeeping",
    "category": "house-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79222 Crocus Pl",
    "description": "House cleaning service in La Quinta, California.",
    "cid": "15454168935715201820"
  },
  {
    "name": "Joel Solano",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "website": "https://www.acuityeyegroup.com/meet-our-doctors/detail/21/joel-solano",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "17107067331399086903"
  },
  {
    "name": "John J. Lis, OD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 CA-111",
    "description": "Optometrist in La Quinta, California.",
    "cid": "14465216736436904513"
  },
  {
    "name": "John Sloan Real Estate Group - Keller Williams Luxury Homes",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St Ste 101",
    "website": "http://www.johnsloanrealestategroup.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "14218789297624267423"
  },
  {
    "name": "John Sloan Real Estate Group - Keller Williams Luxury Homes",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St Ste 101",
    "website": "http://www.johnsloanrealestategroup.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "14218789297624267423"
  },
  {
    "name": "John Sloan Real Estate Group - Keller Williams Luxury Homes",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St Ste 101",
    "website": "http://www.johnsloanrealestategroup.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "14218789297624267423"
  },
  {
    "name": "John Sloan Real Estate Group - Keller Williams Luxury Homes",
    "category": "appraiser",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St Ste 101",
    "website": "http://www.johnsloanrealestategroup.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "14218789297624267423"
  },
  {
    "name": "John Young Real Estate Broker",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5101",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "5306360487634126407"
  },
  {
    "name": "Jon D. Emberland, OD",
    "category": "eyewear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "description": "Optometrist in La Quinta, California.",
    "cid": "7340380812226473193"
  },
  {
    "name": "Jon D. Emberland, OD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "description": "Optometrist in La Quinta, California.",
    "cid": "7340380812226473193"
  },
  {
    "name": "Jonathan's Cleaners",
    "category": "dry-cleaning-and-laundry",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-660 Washington St #1",
    "website": "http://www.jonathansdrycleaners.com/",
    "description": "Dry cleaner in La Quinta, California.",
    "cid": "7125712716657474381"
  },
  {
    "name": "Jonathan's Cleaners",
    "category": "mens-clothier-and-formalwear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-660 Washington St #1",
    "website": "http://www.jonathansdrycleaners.com/",
    "description": "Dry cleaner in La Quinta, California.",
    "cid": "7125712716657474381"
  },
  {
    "name": "Jondra Pennington LMFT",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado #201",
    "description": "Psychotherapist in La Quinta, California.",
    "cid": "9327101647608661121"
  },
  {
    "name": "Jordan's Catering",
    "category": "caterer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-259 Indigo Dr",
    "description": "Caterer in La Quinta, California.",
    "cid": "10405786579043502744"
  },
  {
    "name": "Jordan's Catering",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-259 Indigo Dr",
    "description": "Caterer in La Quinta, California.",
    "cid": "10405786579043502744"
  },
  {
    "name": "Jordan's Catering",
    "category": "event-venue",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-259 Indigo Dr",
    "description": "Caterer in La Quinta, California.",
    "cid": "10405786579043502744"
  },
  {
    "name": "Josh Devane REALTOR | Equity Union",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5101",
    "website": "https://www.joshdevane.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "8871572400021328774"
  },
  {
    "name": "Judy and Nelson Horn, Berkshire Hathaway Home Services California Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "http://www.suncitywebsite.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "40329151164576365"
  },
  {
    "name": "Judy Woodard Realtor",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78411 CA-111",
    "website": "http://www.judywoodard.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "9583645650585665978"
  },
  {
    "name": "Judy Woodard Realtor",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78411 CA-111",
    "website": "http://www.judywoodard.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "9583645650585665978"
  },
  {
    "name": "Juice It Up!",
    "category": "juice-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79775 CA-111 #102",
    "website": "https://juiceitup.com/location/la-quinta-komar-desert-center/",
    "description": "Juice shop in La Quinta, California.",
    "cid": "18338741197853672006"
  },
  {
    "name": "Juicitini Bar",
    "category": "juice-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St",
    "website": "https://juicitinibar.com/",
    "description": "Juice shop in La Quinta, California.",
    "cid": "18206359772549452699"
  },
  {
    "name": "Julie Warner",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "1437521398866542681"
  },
  {
    "name": "Julie Warner",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "1437521398866542681"
  },
  {
    "name": "Justin & Sarye Smith, REALTORS | Equity Union",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-060 Washington St Ste 5201",
    "website": "https://justinsmith.equityunion.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "18339673498127932246"
  },
  {
    "name": "Justin & Sarye Smith, REALTORS | Equity Union",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-060 Washington St Ste 5201",
    "website": "https://justinsmith.equityunion.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "18339673498127932246"
  },
  {
    "name": "Katherine Deal, LCSW",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78900 Avenue 47 #102",
    "description": "Mental health service in La Quinta, California.",
    "cid": "3283194665886530845"
  },
  {
    "name": "KBR Investment",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51321 Avenida Bermudas #1651",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "17419690776945778146"
  },
  {
    "name": "Keke's Breakfast Cafe",
    "category": "brunch",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79892 CA-111",
    "website": "https://www.kekes.com/locations/kekes-la-quinta?utm_source=gbp&utm_medium=organic&utm_campaign=KKB_La_Quinta_gbp_organic_evergreen",
    "description": "Breakfast restaurant in La Quinta, California.",
    "cid": "6592664909654318488"
  },
  {
    "name": "Keller Williams La Quinta Market Center",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://kellerwilliamshg.com/office/la-quinta/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "4775538079835714715"
  },
  {
    "name": "Kennedy's on Monroe",
    "category": "wine-and-spirits",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56400 Monroe St",
    "description": "Convenience store in La Quinta, California.",
    "cid": "13623898241192238571"
  },
  {
    "name": "Kids Health First Pediatrics",
    "category": "pediatrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd suite 115",
    "website": "https://www.mydohc.com/find-a-doctor/profile/patricia-cruzreyes/",
    "description": "Pediatrician in La Quinta, California.",
    "cid": "748455263469783432"
  },
  {
    "name": "Kiki's Dining & Drinks",
    "category": "fine-dining",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46660 Washington St #8",
    "website": "http://kikislaquinta.com/",
    "description": "Restaurant in La Quinta, California.",
    "cid": "7072563557742591974"
  },
  {
    "name": "Kiki's Dining & Drinks",
    "category": "italian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46660 Washington St #8",
    "website": "http://kikislaquinta.com/",
    "description": "Restaurant in La Quinta, California.",
    "cid": "7072563557742591974"
  },
  {
    "name": "Kinetic Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "14185241524756806784"
  },
  {
    "name": "Kitchen & Bath Design Remodel",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://kitchenbathdesignremodel.com/",
    "description": "Contractor in La Quinta, California.",
    "cid": "12326667690166615611"
  },
  {
    "name": "Kitchen & Bath Design Remodel",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://kitchenbathdesignremodel.com/",
    "description": "Contractor in La Quinta, California.",
    "cid": "12326667690166615611"
  },
  {
    "name": "Kitchen & Bath Design Remodel",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://kitchenbathdesignremodel.com/",
    "description": "Contractor in La Quinta, California.",
    "cid": "12326667690166615611"
  },
  {
    "name": "Kitchen Idea Custom Cabinetry",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Amigo Ste 104",
    "website": "https://kitchenidea.com/",
    "description": "Cabinet maker in La Quinta, California.",
    "cid": "16324188625743273886"
  },
  {
    "name": "Kitchen Idea Custom Cabinetry",
    "category": "garage-closet-and-home-organization",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Amigo Ste 104",
    "website": "https://kitchenidea.com/",
    "description": "Cabinet maker in La Quinta, California.",
    "cid": "16324188625743273886"
  },
  {
    "name": "L&R Remodeling & construction",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79770 Viento Dr",
    "website": "http://lrremodeling.com/",
    "description": "General contractor in La Quinta, California.",
    "cid": "5583527339577669660"
  },
  {
    "name": "L&R Remodeling & construction",
    "category": "concrete-and-foundation-repair",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79770 Viento Dr",
    "website": "http://lrremodeling.com/",
    "description": "General contractor in La Quinta, California.",
    "cid": "5583527339577669660"
  },
  {
    "name": "L3 Pro Sound Lighting Video",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 201",
    "website": "http://www.l3lightingdesign.com/",
    "description": "Audiovisual equipment rental service in La Quinta, California.",
    "cid": "13137033504407895780"
  },
  {
    "name": "L3 Pro Sound Lighting Video",
    "category": "wedding-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 201",
    "website": "http://www.l3lightingdesign.com/",
    "description": "Audiovisual equipment rental service in La Quinta, California.",
    "cid": "13137033504407895780"
  },
  {
    "name": "L3 Pro Sound Lighting Video",
    "category": "party-rentals-and-decor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 201",
    "website": "http://www.l3lightingdesign.com/",
    "description": "Audiovisual equipment rental service in La Quinta, California.",
    "cid": "13137033504407895780"
  },
  {
    "name": "L3 Pro Sound Lighting Video",
    "category": "kids-parties",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 201",
    "website": "http://www.l3lightingdesign.com/",
    "description": "Audiovisual equipment rental service in La Quinta, California.",
    "cid": "13137033504407895780"
  },
  {
    "name": "La Brasserie Bistro & Bar",
    "category": "fine-dining",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78477 CA-111",
    "website": "https://labrasserielaquinta.com/",
    "description": "French restaurant in La Quinta, California.",
    "cid": "10247115296161248229"
  },
  {
    "name": "La Brasserie Bistro & Bar",
    "category": "french",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78477 CA-111",
    "website": "https://labrasserielaquinta.com/",
    "description": "French restaurant in La Quinta, California.",
    "cid": "10247115296161248229"
  },
  {
    "name": "La Brasserie Bistro & Bar",
    "category": "cocktail-and-rooftop-bars",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78477 CA-111",
    "website": "https://labrasserielaquinta.com/",
    "description": "French restaurant in La Quinta, California.",
    "cid": "10247115296161248229"
  },
  {
    "name": "La Casa Del Mariachi",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79305 CA-111 Ste 1",
    "website": "https://lacasadelmariachirestaurantca.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "15800920464950197887"
  },
  {
    "name": "La Casita Restaurants",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78790 CA-111",
    "website": "https://www.lacasitagrill.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "5780534837991436047"
  },
  {
    "name": "La Petite Salon Deux",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 105",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "16325541955675607700"
  },
  {
    "name": "La Petite Salon Deux",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 105",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "16325541955675607700"
  },
  {
    "name": "La Quinta Alice Spa Massage",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78696 CA-111",
    "description": "Massage spa in La Quinta, California.",
    "cid": "11117550671314871051"
  },
  {
    "name": "La Quinta Alice Spa Massage",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78696 CA-111",
    "description": "Massage spa in La Quinta, California.",
    "cid": "11117550671314871051"
  },
  {
    "name": "La Quinta AYSO",
    "category": "youth-sports-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79120 Blackhawk Way",
    "website": "http://www.laquintasoccer.com/",
    "description": "Soccer club in La Quinta, California.",
    "cid": "9683222203221001164"
  },
  {
    "name": "La Quinta Bakery Panaderia",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78105 Cll Estado # A",
    "description": "Bakery in La Quinta, California.",
    "cid": "14046855493470596420"
  },
  {
    "name": "La Quinta Baking Company",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78395 CA-111",
    "website": "http://www.laquintabaking.com/",
    "description": "Restaurant in La Quinta, California.",
    "cid": "7644836469788934321"
  },
  {
    "name": "La Quinta Barber Shop",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78105 Cll Estado F",
    "description": "Barber shop in La Quinta, California.",
    "cid": "1472885292505912204"
  },
  {
    "name": "La Quinta Cadillac",
    "category": "luxury-car-dealer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79225 CA-111",
    "website": "http://www.laquintacadillac.com/?utm_source=GMB&utm_medium=Organic",
    "description": "Cadillac dealer in La Quinta, California.",
    "cid": "12401386689411095158"
  },
  {
    "name": "La Quinta Carpet & Tile",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Ste 101",
    "description": "Flooring store in La Quinta, California.",
    "cid": "8848204321653839522"
  },
  {
    "name": "La Quinta Center for Cosmetic Dentistry",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78138 Calle Tampico #100",
    "website": "https://www.laquintadentistry.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "7229940432525471281"
  },
  {
    "name": "La Quinta Chevy Cady Service",
    "category": "auto-repair-and-tires",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79225 CA-111",
    "website": "https://www.laquintachevrolet.com/service",
    "description": "Auto repair shop in La Quinta, California.",
    "cid": "14905498083902758073"
  },
  {
    "name": "La Quinta Cleaners",
    "category": "dry-cleaning-and-laundry",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78311 CA-111",
    "description": "Dry cleaner in La Quinta, California.",
    "cid": "11840504472468374924"
  },
  {
    "name": "La Quinta Cliffhouse",
    "category": "steakhouse",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78250 CA-111",
    "website": "http://www.laquintacliffhouse.com/",
    "description": "New American restaurant in La Quinta, California.",
    "cid": "1751206064140093893"
  },
  {
    "name": "La Quinta Cliffhouse",
    "category": "seafood",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78250 CA-111",
    "website": "http://www.laquintacliffhouse.com/",
    "description": "New American restaurant in La Quinta, California.",
    "cid": "1751206064140093893"
  },
  {
    "name": "La Quinta Community Fitness Center",
    "category": "health-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77865 Avenida Montezuma",
    "website": "https://www.myrecreationdistrict.com/center/la-quinta-community-fitness-center",
    "description": "Gym in La Quinta, California.",
    "cid": "9864088013272672619"
  },
  {
    "name": "La Quinta Dental Group and Orthodontics",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-595 CA-111 Ste 300",
    "website": "https://www.laquintadental.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "12118921193980978441"
  },
  {
    "name": "La Quinta Dental Group and Orthodontics",
    "category": "pediatric-dentist-and-orthodontist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-595 CA-111 Ste 300",
    "website": "https://www.laquintadental.com/",
    "description": "Dentist in La Quinta, California.",
    "cid": "12118921193980978441"
  },
  {
    "name": "La Quinta Desert Villas",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45245 Seeley Dr",
    "website": "http://www.laquintadesertvillas.info/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "6428248461932835242"
  },
  {
    "name": "La Quinta Desert Villas",
    "category": "condos-and-townhomes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45245 Seeley Dr",
    "website": "http://www.laquintadesertvillas.info/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "6428248461932835242"
  },
  {
    "name": "La Quinta Desert Villas",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45245 Seeley Dr",
    "website": "http://www.laquintadesertvillas.info/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "6428248461932835242"
  },
  {
    "name": "La Quinta Golf Lessons by Smooth Swing Solutions",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St",
    "website": "https://socalgolflessons.com/locations/la-quinta/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "6003988548766796525"
  },
  {
    "name": "La Quinta Golf Lessons by Smooth Swing Solutions",
    "category": "indoor-golf-and-simulators",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St",
    "website": "https://socalgolflessons.com/locations/la-quinta/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "6003988548766796525"
  },
  {
    "name": "La Quinta Golf Lessons by Smooth Swing Solutions",
    "category": "club-fitting",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St",
    "website": "https://socalgolflessons.com/locations/la-quinta/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "6003988548766796525"
  },
  {
    "name": "La Quinta Golf Lessons by Smooth Swing Solutions",
    "category": "golf-fitness",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St",
    "website": "https://socalgolflessons.com/locations/la-quinta/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "6003988548766796525"
  },
  {
    "name": "La Quinta Golf Lessons by Smooth Swing Solutions",
    "category": "golf-mental-coach",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St",
    "website": "https://socalgolflessons.com/locations/la-quinta/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "6003988548766796525"
  },
  {
    "name": "La Quinta Golf Lessons by Smooth Swing Solutions",
    "category": "golf-leagues-and-tournaments",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47250 Washington St",
    "website": "https://socalgolflessons.com/locations/la-quinta/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "6003988548766796525"
  },
  {
    "name": "La Quinta Hair Salon & Day Spa",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St",
    "website": "https://laquintasalon.glossgenius.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "1513816792056845381"
  },
  {
    "name": "La Quinta Hair Salon & Day Spa",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St",
    "website": "https://laquintasalon.glossgenius.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "1513816792056845381"
  },
  {
    "name": "La Quinta Jewelers",
    "category": "jewelry-and-watches",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-405 CA-111 Ste 2",
    "website": "https://www.laquintajeweler.com/",
    "description": "Jewelry store in La Quinta, California.",
    "cid": "14057124956094570477"
  },
  {
    "name": "La Quinta Limo Service",
    "category": "chauffeur-and-limousine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80096 Ironbark Way",
    "website": "https://laquintalimoservice.com/",
    "description": "Limousine service in La Quinta, California.",
    "cid": "971475463812626893"
  },
  {
    "name": "La Quinta Liquor",
    "category": "wine-and-spirits",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78025 Avenida La Fonda #2923",
    "description": "Liquor store in La Quinta, California.",
    "cid": "6974323519820010903"
  },
  {
    "name": "La Quinta Music Lessons",
    "category": "music-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47875 Vía Nice",
    "website": "http://laquintamusiclessons.com/",
    "description": "Music instructor in La Quinta, California.",
    "cid": "9285874209180301773"
  },
  {
    "name": "La Quinta Nail Bar",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79070 CA-111",
    "website": "https://laquintanailbar.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "8743944658795605574"
  },
  {
    "name": "La Quinta Palms Condominiums",
    "category": "condos-and-townhomes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79255 Horizon Palms Cir",
    "description": "Housing complex in La Quinta, California.",
    "cid": "12483989901883236797"
  },
  {
    "name": "La Quinta Palms Realty / JC Desert Rentals",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50991 Washington St Ste A177",
    "website": "https://www.laquintapalmsrealty.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "13123207568120913640"
  },
  {
    "name": "La Quinta Pilates",
    "category": "pilates",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 203",
    "website": "http://www.laquintapilates.com/",
    "description": "Pilates studio in La Quinta, California.",
    "cid": "4199905724888997068"
  },
  {
    "name": "La Quinta Pilates",
    "category": "dance-studio",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 203",
    "website": "http://www.laquintapilates.com/",
    "description": "Pilates studio in La Quinta, California.",
    "cid": "4199905724888997068"
  },
  {
    "name": "La Quinta psychic and gifts",
    "category": "executive-and-life-coach",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 250",
    "website": "https://laquintapsychic.com/",
    "description": "Psychic in La Quinta, California.",
    "cid": "2301168023844026962"
  },
  {
    "name": "La Quinta Resort & Club Pickleball Courts",
    "category": "tennis-and-pickleball-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49401 Avenida Obregon",
    "website": "https://www.laquintaresort.com/health-and-fitness/tennis/",
    "description": "Sports club in La Quinta, California.",
    "cid": "12992351246789437297"
  },
  {
    "name": "La Quinta Resort Leasing",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50200 Avenida Vista Bonita",
    "website": "https://www.laquintaresortleasing.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "13317753269600581406"
  },
  {
    "name": "La Quinta Resort Leasing",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50200 Avenida Vista Bonita",
    "website": "https://www.laquintaresortleasing.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "13317753269600581406"
  },
  {
    "name": "La Quinta Sports & Youth Center",
    "category": "youth-sports-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78900 Moon River Dr",
    "website": "https://www.laquintaysa.com/",
    "description": "Youth organization in La Quinta, California.",
    "cid": "9434247339586966920"
  },
  {
    "name": "La Quinta Tennis Villas",
    "category": "condos-and-townhomes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "76976 Calle Mazatlan",
    "website": "http://www.laquintatennisvillas.com/",
    "description": "Condominium complex in La Quinta, California.",
    "cid": "12236475655815937791"
  },
  {
    "name": "La Quinta Vacation Rentals",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48604 Legacy Dr",
    "website": "http://www.vacationrentallaquinta.com/contact.html",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "124447231352457965"
  },
  {
    "name": "Lady Ashley Party Planning",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd Ste 77",
    "website": "http://ladyashleypartyplanning.com/",
    "description": "Party planner in La Quinta, California.",
    "cid": "18090784473517756910"
  },
  {
    "name": "Lady Ashley Party Planning",
    "category": "party-rentals-and-decor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd Ste 77",
    "website": "http://ladyashleypartyplanning.com/",
    "description": "Party planner in La Quinta, California.",
    "cid": "18090784473517756910"
  },
  {
    "name": "Lady Ashley Party Planning",
    "category": "kids-parties",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd Ste 77",
    "website": "http://ladyashleypartyplanning.com/",
    "description": "Party planner in La Quinta, California.",
    "cid": "18090784473517756910"
  },
  {
    "name": "Land Concepts",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St",
    "website": "http://www.landconceptsonsite.com/",
    "description": "Landscape designer in La Quinta, California.",
    "cid": "18232089244377004629"
  },
  {
    "name": "Land Concepts",
    "category": "outdoor-lighting",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St",
    "website": "http://www.landconceptsonsite.com/",
    "description": "Landscape designer in La Quinta, California.",
    "cid": "18232089244377004629"
  },
  {
    "name": "Larry Goodman, LMFT",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78022 Red Hawk Ln",
    "website": "http://www.larrygoodmanpsychotherapy.com/",
    "description": "Psychotherapist in La Quinta, California.",
    "cid": "18223097122407953661"
  },
  {
    "name": "Laulima 760 (Massage/Facials)",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 Hwy 111 inside Sola Salon #105 studio 101",
    "website": "https://www.laulima760.com/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "7170908544522624737"
  },
  {
    "name": "Laulima 760 (Massage/Facials)",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 Hwy 111 inside Sola Salon #105 studio 101",
    "website": "https://www.laulima760.com/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "7170908544522624737"
  },
  {
    "name": "Laurie McLennan - Desert Sotheby's International Realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 101",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "14227150027245546680"
  },
  {
    "name": "Lavender Bistro",
    "category": "fine-dining",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78073 Cll Barcelona",
    "website": "http://www.lavenderbistro.com/",
    "description": "New American restaurant in La Quinta, California.",
    "cid": "7981299578030180375"
  },
  {
    "name": "LAW OFFICE OF MARK E RUBKE",
    "category": "real-estate-attorney",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado",
    "website": "http://www.markrubke.com/",
    "description": "Real estate attorney in La Quinta, California.",
    "cid": "17539954958971627461"
  },
  {
    "name": "Law Office of Matt H. Morris",
    "category": "real-estate-attorney",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47040 Washington St Ste 3201",
    "description": "Real estate attorney in La Quinta, California.",
    "cid": "7772474123584293482"
  },
  {
    "name": "Law Office of Matt H. Morris",
    "category": "business-attorney",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47040 Washington St Ste 3201",
    "description": "Real estate attorney in La Quinta, California.",
    "cid": "7772474123584293482"
  },
  {
    "name": "Lawyers Title",
    "category": "title-and-escrow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47040 Washington St #3101",
    "website": "https://lawyersie.com/Meet-the-Staff/Team-and-Bio-Pages/Lawyers-LQ-Escrow",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "7562617558064944610"
  },
  {
    "name": "Legacy Villas",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48871 Legacy Dr",
    "website": "http://www.legacyvillas.com/?utm_campaign=gmb",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "17414976056579326790"
  },
  {
    "name": "Legacy Villas",
    "category": "luxury-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48871 Legacy Dr",
    "website": "http://www.legacyvillas.com/?utm_campaign=gmb",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "17414976056579326790"
  },
  {
    "name": "Legacy Villas",
    "category": "event-venue",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48871 Legacy Dr",
    "website": "http://www.legacyvillas.com/?utm_campaign=gmb",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "17414976056579326790"
  },
  {
    "name": "Legacy Villas",
    "category": "resort-and-hotel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48871 Legacy Dr",
    "website": "http://www.legacyvillas.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "17414976056579326790"
  },
  {
    "name": "Leslie's Pool Supplies",
    "category": "pool-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78315 CA-111",
    "website": "https://lesliespool.com/location/la-quinta-california-la-quinta-468.html",
    "description": "Swimming pool supply store in La Quinta, California.",
    "cid": "14198936881858994195"
  },
  {
    "name": "Let's Communicate Inc",
    "category": "speech-and-occupational-therapy",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr #113",
    "description": "Speech pathologist in La Quinta, California.",
    "cid": "9444619201069553959"
  },
  {
    "name": "Let's Play Music Heather",
    "category": "music-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Fred Waring Dr",
    "website": "https://enrollment.letsplaymusicsite.com/teachers/01GD8832J1Z2MYQ6RR2N9CCQM1",
    "description": "Music school in La Quinta, California.",
    "cid": "10000489603300476165"
  },
  {
    "name": "LG's Prime Steakhouse",
    "category": "steakhouse",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78525 CA-111 Ste 100",
    "website": "http://www.lgsprimesteakhouse.com/",
    "description": "Steak house in La Quinta, California.",
    "cid": "12288519750579420920"
  },
  {
    "name": "Li's Massage",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-680 CA-111 #104",
    "website": "http://lismassage.mase.cloud/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "10584323090498659148"
  },
  {
    "name": "Lifetime Blinds of La Quinta",
    "category": "pergolas-awnings-and-shade",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr #100",
    "website": "https://www.lifetimeblinds.com/",
    "description": "Window treatment store in La Quinta, California.",
    "cid": "3295645200074894384"
  },
  {
    "name": "Lifetime Blinds of La Quinta",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr #100",
    "website": "https://www.lifetimeblinds.com/",
    "description": "Window treatment store in La Quinta, California.",
    "cid": "3295645200074894384"
  },
  {
    "name": "Limit Your Growth LLC",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79324 Rose Dawn",
    "description": "Lawn care service in La Quinta, California.",
    "cid": "11566134427336376708"
  },
  {
    "name": "Lion Golf Academy - La Quinta",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 Ste 103",
    "website": "https://www.liongolfacademy.com/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "9917442863143260108"
  },
  {
    "name": "Lisa Fein Blodgett Realtor",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "8235108629284845123"
  },
  {
    "name": "Lisa Fein Blodgett Realtor",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "8235108629284845123"
  },
  {
    "name": "Lisandro Rivera Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44295 Camino Lavanda",
    "website": "http://www.leeriveraphotography.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "18376293767862124768"
  },
  {
    "name": "Live Life Home Health LLC",
    "category": "in-home-care-and-home-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 107",
    "description": "Home health care service in La Quinta, California.",
    "cid": "4851789306822029105"
  },
  {
    "name": "Live Well Clinic",
    "category": "iv-therapy",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78900 Avenue 47 #102",
    "website": "https://www.livewellclinic.org/",
    "description": "Alternative medicine practitioner in La Quinta, California.",
    "cid": "10902018349752590003"
  },
  {
    "name": "Lizbeth Chenik",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78401 CA-111",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "9859450743875987602"
  },
  {
    "name": "Lola's At The Cove Restaurant and Bar",
    "category": "cocktail-and-rooftop-bars",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 109",
    "website": "https://lolasatthecove.com/",
    "description": "Restaurant in La Quinta, California.",
    "cid": "4048507405540803722"
  },
  {
    "name": "LongHorn Steakhouse",
    "category": "steakhouse",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79705 CA-111",
    "website": "https://www.longhornsteakhouse.com/locations/ca/la-quinta/la-quinta/5663?cmpid=br:lh_ag:ie_ch:loc_ca:LHGMB_sn:gmb_gt:la-quinta-ca-5663_pl:locurl_rd:1575",
    "description": "Steak house in La Quinta, California.",
    "cid": "2853824535028094221"
  },
  {
    "name": "LongHorn Steakhouse",
    "category": "bbq",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79705 CA-111",
    "website": "https://www.longhornsteakhouse.com/locations/ca/la-quinta/la-quinta/5663?cmpid=br:lh_ag:ie_ch:loc_ca:LHGMB_sn:gmb_gt:la-quinta-ca-5663_pl:locurl_rd:1575",
    "description": "Steak house in La Quinta, California.",
    "cid": "2853824535028094221"
  },
  {
    "name": "Looking",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48267 Stillwater Dr",
    "website": "https://looking.la/contact/",
    "description": "Graphic designer in La Quinta, California.",
    "cid": "7128729448890387919"
  },
  {
    "name": "Los Arcos Mexican Restaurant",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St Ste 2I",
    "website": "http://losarcosmexicanrestaurants.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "17703401677111320103"
  },
  {
    "name": "Louis guilbault. Bath and plumbing emergency",
    "category": "tile-and-stone",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53501 Avenida Diaz",
    "description": "Tile contractor in La Quinta, California.",
    "cid": "15851110100544936123"
  },
  {
    "name": "Love Brows",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-650 Adams Street suite 101",
    "description": "Permanent make-up clinic in La Quinta, California.",
    "cid": "4440743691365892849"
  },
  {
    "name": "Lovers of Love Wedding Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48630 Santa Ursula St",
    "website": "http://loversoflove.com/",
    "description": "Wedding photographer in La Quinta, California.",
    "cid": "12753453350249156551"
  },
  {
    "name": "Loving Touch Pet Sitting",
    "category": "pet-boarding-and-daycare",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51321 Avenida Bermudas #626",
    "description": "Pet sitter in La Quinta, California.",
    "cid": "7689076358619219560"
  },
  {
    "name": "Loving Touch Pet Sitting",
    "category": "pet-sitter-and-dog-walker",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51321 Avenida Bermudas #626",
    "description": "Pet sitter in La Quinta, California.",
    "cid": "7689076358619219560"
  },
  {
    "name": "Loving Touch Pet Sitting",
    "category": "dog-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51321 Avenida Bermudas #626",
    "description": "Pet sitter in La Quinta, California.",
    "cid": "7689076358619219560"
  },
  {
    "name": "Lowe's Garden Center",
    "category": "plant-nursery-and-plant-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-865 CA-111",
    "website": "https://www.lowes.com/l/gardencenter.html",
    "description": "Garden center in La Quinta, California.",
    "cid": "9977376141118151349"
  },
  {
    "name": "Lowe's Home Improvement",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-865 CA-111",
    "website": "https://www.lowes.com/store/CA-La-Quinta/0208?cm_mmc=lod-_-c-_-lcl-_-awr-_-yxt-_-go-_-208-_-na-_-0-_-0&y_source=1_MTE4Mzk3OS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "287561441592203711"
  },
  {
    "name": "Lowe's Home Improvement",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-865 CA-111",
    "website": "https://www.lowes.com/store/CA-La-Quinta/0208?cm_mmc=lod-_-c-_-lcl-_-awr-_-yxt-_-go-_-208-_-na-_-0-_-0&y_source=1_MTE4Mzk3OS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "287561441592203711"
  },
  {
    "name": "Lowe's Home Improvement",
    "category": "windows-and-doors",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-865 CA-111",
    "website": "https://www.lowes.com/store/CA-La-Quinta/0208?cm_mmc=lod-_-c-_-lcl-_-awr-_-yxt-_-go-_-208-_-na-_-0-_-0&y_source=1_MTE4Mzk3OS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "287561441592203711"
  },
  {
    "name": "Lowe's Home Improvement",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-865 CA-111",
    "website": "https://www.lowes.com/store/CA-La-Quinta/0208?cm_mmc=lod-_-c-_-lcl-_-awr-_-yxt-_-go-_-208-_-na-_-0-_-0&y_source=1_MTE4Mzk3OS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "287561441592203711"
  },
  {
    "name": "Lowe's Home Improvement",
    "category": "luxury-appliances-and-repair",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-865 CA-111",
    "website": "https://www.lowes.com/store/CA-La-Quinta/0208?cm_mmc=lod-_-c-_-lcl-_-awr-_-yxt-_-go-_-208-_-na-_-0-_-0&y_source=1_MTE4Mzk3OS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "287561441592203711"
  },
  {
    "name": "LQ Executive Suites",
    "category": "coworking-and-private-office",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47170 Washington St",
    "website": "https://lqexecutivesuites.com/",
    "description": "Office space rental agency in La Quinta, California.",
    "cid": "17933104467423642859"
  },
  {
    "name": "Lucas Electrical Service",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54000 Monroe St",
    "description": "Electrician in La Quinta, California.",
    "cid": "14546675650920406091"
  },
  {
    "name": "Lucas Electrical Service",
    "category": "solar-and-batteries",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54000 Monroe St",
    "description": "Electrician in La Quinta, California.",
    "cid": "14546675650920406091"
  },
  {
    "name": "Lucas Electrical Service",
    "category": "outdoor-lighting",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54000 Monroe St",
    "description": "Electrician in La Quinta, California.",
    "cid": "14546675650920406091"
  },
  {
    "name": "Lulepina Gardening & Maintenance",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77600 Calle Temecula",
    "description": "Gardener in La Quinta, California.",
    "cid": "9626593666419410619"
  },
  {
    "name": "Lulu’s Krib",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80000 Ave 48",
    "description": "Barber shop in La Quinta, California.",
    "cid": "14758736522326617554"
  },
  {
    "name": "Lulu's La Quinta",
    "category": "womens-boutique",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78075 Main St",
    "website": "http://lulusoflaquinta.com/",
    "description": "Women's clothing store in La Quinta, California.",
    "cid": "1383595115383950713"
  },
  {
    "name": "Luna Azul Properties with Windermere",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 108",
    "website": "https://lunaazulproperties.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "4474753178657019769"
  },
  {
    "name": "Luna Grill La Quinta",
    "category": "mediterranean",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79124 CA-111 Ste 101",
    "website": "https://order.lunagrill.com/?y_source=1_MTA0NTUxNTI1OS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Mediterranean restaurant in La Quinta, California.",
    "cid": "4113825131076280326"
  },
  {
    "name": "luscious lashes and pore decisions",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #103",
    "website": "http://lusciouslashesandporedecisions.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "9379602750237978280"
  },
  {
    "name": "luscious lashes and pore decisions",
    "category": "makeup-artist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #103",
    "website": "http://lusciouslashesandporedecisions.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "9379602750237978280"
  },
  {
    "name": "Luxe Electric Cars",
    "category": "golf-cart-sales-and-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50921 Washington St",
    "website": "https://luxeelectriccar.com/",
    "description": "Golf cart dealer in La Quinta, California.",
    "cid": "3288272265720403343"
  },
  {
    "name": "LUXE Timber & Tinsel, Inc.",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Cabinet maker in La Quinta, California.",
    "cid": "14159750268938752997"
  },
  {
    "name": "Luxury Desert Homes",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-115 Cll Estado Ste 203",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5572927477221149940"
  },
  {
    "name": "Luxury Desert Homes",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-115 Cll Estado Ste 203",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5572927477221149940"
  },
  {
    "name": "Luxury Leasing Inc.",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50949 Washington St STE 1E",
    "website": "https://www.luxuryleasinginc.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "8880858393021393619"
  },
  {
    "name": "Luxury Leasing Inc.",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50949 Washington St STE 1E",
    "website": "https://www.luxuryleasinginc.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "8880858393021393619"
  },
  {
    "name": "Lynn's Massage Therapy in Old Town La Quinta",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-120 Cll Estado #206",
    "website": "https://massageinlaquinta.com/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "8489690147105415991"
  },
  {
    "name": "Mabel R. Ribas, M.A., LMFT",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-060 Cll Estado",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "8973741060033083635"
  },
  {
    "name": "MACHINAS Heating & Air Conditioning",
    "category": "ac-and-heating",
    "city": "La Quinta",
    "zip": "92253",
    "description": "HVAC contractor in La Quinta, California.",
    "cid": "16534439684578589883"
  },
  {
    "name": "MACHINAS Heating & Air Conditioning",
    "category": "luxury-appliances-and-repair",
    "city": "La Quinta",
    "zip": "92253",
    "description": "HVAC contractor in La Quinta, California.",
    "cid": "16534439684578589883"
  },
  {
    "name": "Maids by American Rose",
    "category": "house-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49100 Balada Ct",
    "description": "House cleaning service in La Quinta, California.",
    "cid": "5539031670397791802"
  },
  {
    "name": "Main Street Coffee",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 102",
    "website": "https://www.mainstreetcoffeelq.com/",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "5981307085054995882"
  },
  {
    "name": "Majestic Residential Care",
    "category": "senior-living-and-memory-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79790 Barcelona Dr",
    "description": "Assisted living facility in La Quinta, California.",
    "cid": "16581729719512432911"
  },
  {
    "name": "Majid Torabi MD FACS",
    "category": "ent-allergy-and-hearing",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47170 Washington St",
    "website": "http://majidtorabimd.com/",
    "description": "Otolaryngologist in La Quinta, California.",
    "cid": "5830650314194802236"
  },
  {
    "name": "Mama Clark Beauty",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Ste 200j",
    "website": "https://www.mamaclarkbeauty.com/",
    "description": "Eyelash salon in La Quinta, California.",
    "cid": "11369778133718256296"
  },
  {
    "name": "Mariachi La Quinta",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78995 CA-111 STE 9",
    "website": "https://www.mariachilaquinta.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "12390842721897783894"
  },
  {
    "name": "Marjorie Cohn, Ph.D.",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51321 Avenida Bermudas",
    "website": "http://www.marjoriecohnphd.com/",
    "description": "Psychologist in La Quinta, California.",
    "cid": "6083534041593521875"
  },
  {
    "name": "MaryLisa Currie, Real Estate Agent, Royale Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Estado Ste 102",
    "website": "https://www.marylisa.royalere.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8045953300277652067"
  },
  {
    "name": "MaryLisa Currie, Real Estate Agent, Royale Real Estate",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Estado Ste 102",
    "website": "https://www.marylisa.royalere.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "8045953300277652067"
  },
  {
    "name": "Massage by Annie Arnold",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #200b",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "1838568457760630597"
  },
  {
    "name": "Massage Envy",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 9",
    "website": "https://locations.massageenvy.com/california/la-quinta/79485-highway-111.html?utm_source=GMB&utm_medium=useractions&utm_campaign=website",
    "description": "Massage spa in La Quinta, California.",
    "cid": "14124041626611138057"
  },
  {
    "name": "Massage Envy",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 9",
    "website": "https://locations.massageenvy.com/california/la-quinta/79485-highway-111.html",
    "description": "Massage spa in La Quinta, California.",
    "cid": "14124041626611138057"
  },
  {
    "name": "Mathnasium",
    "category": "tutoring-and-test-prep",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-660 Washington St Ste 6",
    "website": "https://www.mathnasium.com/math-centers/laquinta",
    "description": "Tutoring service in La Quinta, California.",
    "cid": "18304204776508778953"
  },
  {
    "name": "Matthew Merced | Clinical Psychologist",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado #201",
    "website": "http://www.matthewmerced.com/",
    "description": "Psychologist in La Quinta, California.",
    "cid": "4974974704495056493"
  },
  {
    "name": "Mattress Firm La Quinta Center",
    "category": "mattresses",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78982 CA-111 Ste 2 and 3",
    "website": "https://www.mattressfirm.com/en-us/stores/ca/la-quinta/503058",
    "description": "Mattress store in La Quinta, California.",
    "cid": "15371506160891201316"
  },
  {
    "name": "Mattress Showroom La Quinta",
    "category": "mattresses",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79800 CA-111 #107",
    "website": "http://mattressshowroom.net/",
    "description": "Mattress store in La Quinta, California.",
    "cid": "7261146556057513109"
  },
  {
    "name": "MBG Beauty",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Suite 220",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "5195516829782093237"
  },
  {
    "name": "Mc art gallery",
    "category": "art-gallery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "52280 Avenida Herrera",
    "website": "https://www.markcanepa.art/",
    "description": "Art gallery in La Quinta, California.",
    "cid": "11306305791484578870"
  },
  {
    "name": "McGowan Concrete Inc.",
    "category": "hardscape-pavers-and-driveways",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43472 Bordeaux Dr",
    "website": "https://www.mcgowanconcrete.net/",
    "description": "Concrete contractor in La Quinta, California.",
    "cid": "14785963492357861288"
  },
  {
    "name": "McGowan Concrete Inc.",
    "category": "concrete-and-foundation-repair",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43472 Bordeaux Dr",
    "website": "https://www.mcgowanconcrete.net/",
    "description": "Concrete contractor in La Quinta, California.",
    "cid": "14785963492357861288"
  },
  {
    "name": "ME Realty2",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Washington St ste 101",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "15756590171270520569"
  },
  {
    "name": "Medrano Landscaping",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53970 Avenida Mendoza",
    "description": "Landscaper in La Quinta, California.",
    "cid": "2700359426775074413"
  },
  {
    "name": "Mélange",
    "category": "steakhouse",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Caleo Bay Drive",
    "website": "https://thechateau.com/dining.html",
    "description": "Fine dining restaurant in La Quinta, California.",
    "cid": "1625038595036222239"
  },
  {
    "name": "Mélange",
    "category": "fine-dining",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Caleo Bay Drive",
    "website": "https://thechateau.com/dining.html",
    "description": "Fine dining restaurant in La Quinta, California.",
    "cid": "1625038595036222239"
  },
  {
    "name": "Mélange",
    "category": "seafood",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78120 Caleo Bay Drive",
    "website": "https://thechateau.com/dining.html",
    "description": "Fine dining restaurant in La Quinta, California.",
    "cid": "1625038595036222239"
  },
  {
    "name": "Memoria Films",
    "category": "videographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Estado #201",
    "website": "https://memoriafilms.com/",
    "description": "Video production service in La Quinta, California.",
    "cid": "5318876655612648457"
  },
  {
    "name": "Merv Griffin Estate",
    "category": "event-venue",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81345 Avenue 54",
    "website": "https://experiencemge.com/",
    "description": "Wedding venue in La Quinta, California.",
    "cid": "13193804975047227637"
  },
  {
    "name": "Merv Griffin Estate",
    "category": "resort-and-hotel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81345 Avenue 54",
    "website": "https://experiencemge.com/",
    "description": "Wedding venue in La Quinta, California.",
    "cid": "13193804975047227637"
  },
  {
    "name": "Mexpeditions",
    "category": "luxury-travel-advisor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60415 Living Stone Dr",
    "website": "http://mexpeditions.travel/",
    "description": "Travel agency in La Quinta, California.",
    "cid": "1813945541987294680"
  },
  {
    "name": "Mi Bella Nursery LLC",
    "category": "plant-nursery-and-plant-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80420 52nd Ave",
    "description": "Plant nursery in La Quinta, California.",
    "cid": "4411659325620404926"
  },
  {
    "name": "Michael Bruchet",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "website": "http://www.michaelbruchetgolf.com/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "7811698066611608275"
  },
  {
    "name": "Michael Bruchet",
    "category": "club-fitting",
    "city": "La Quinta",
    "zip": "92253",
    "website": "http://www.michaelbruchetgolf.com/",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "7811698066611608275"
  },
  {
    "name": "Michael J. Frawley Photography",
    "category": "real-estate-photographer",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://michaeljfrawley.com/",
    "description": "Commercial photographer in La Quinta, California.",
    "cid": "1432751571339377088"
  },
  {
    "name": "Michael J. Frawley Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://michaeljfrawley.com/",
    "description": "Commercial photographer in La Quinta, California.",
    "cid": "1432751571339377088"
  },
  {
    "name": "Michael Samuel, MD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "website": "https://www.acuityeyegroup.com/meet-our-doctors/detail/22/michael-samuel",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "6950002188550793630"
  },
  {
    "name": "Michelle's Swim and Denim",
    "category": "womens-boutique",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-600 Washington St Ste 3",
    "website": "http://michellesswimwear.com/",
    "description": "Swimwear store in La Quinta, California.",
    "cid": "13076929908266975012"
  },
  {
    "name": "Michelle's Swim and Denim",
    "category": "shoes-and-handbags",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46-600 Washington St Ste 3",
    "website": "http://michellesswimwear.com/",
    "description": "Swimwear store in La Quinta, California.",
    "cid": "13076929908266975012"
  },
  {
    "name": "Milauskas Eye Institute - La Quinta",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "website": "https://www.milauskas-eye.com/locations/la-quinta/",
    "description": "Ophthalmologist in La Quinta, California.",
    "cid": "14330504070732435418"
  },
  {
    "name": "Milauskas Eye Institute: Roth Michael OD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "website": "https://www.milauskas-eye.com/locations/la-quinta/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "6877334730989264383"
  },
  {
    "name": "Mimi & Rae",
    "category": "womens-boutique",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 101",
    "website": "https://www.mimiandrae.com/",
    "description": "Women's clothing store in La Quinta, California.",
    "cid": "16803402343344737492"
  },
  {
    "name": "Mimi's Cafe",
    "category": "french",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79765 CA-111",
    "website": "https://www.mimiscafe.com/locations/la-quinta/",
    "description": "Bistro in La Quinta, California.",
    "cid": "4832141323221454585"
  },
  {
    "name": "Mimi's Cafe",
    "category": "brunch",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79765 CA-111",
    "website": "https://www.mimiscafe.com/locations/la-quinta/",
    "description": "Bistro in La Quinta, California.",
    "cid": "4832141323221454585"
  },
  {
    "name": "Mimi's Cafe",
    "category": "wine-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79765 CA-111",
    "website": "https://www.mimiscafe.com/locations/la-quinta/",
    "description": "Bistro in La Quinta, California.",
    "cid": "4832141323221454585"
  },
  {
    "name": "Minute Key",
    "category": "locksmith",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-865 CA-111",
    "website": "https://www.minutekey.com/key-services/california/la-quinta/locksmith-key-copy-duplication-78-865-highway-111/161/",
    "description": "Key duplication service in La Quinta, California.",
    "cid": "5516187335767585310"
  },
  {
    "name": "Minute Key",
    "category": "locksmith",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.minutekey.com/key-services/california/la-quinta/locksmith-key-copy-duplication-79900-highway-111/37242/",
    "description": "Key duplication service in La Quinta, California.",
    "cid": "8342099793182382556"
  },
  {
    "name": "Misaki Sushi & Grill",
    "category": "sushi",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46600 Washington St #1",
    "website": "http://www.misakisushiandgrill.com/",
    "description": "Japanese restaurant in La Quinta, California.",
    "cid": "2495344976040693482"
  },
  {
    "name": "Mista fix it",
    "category": "handyman",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45245 Desert Air St",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "7069919436764427585"
  },
  {
    "name": "MKO Photography",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78955 Skyward Way",
    "website": "http://mkophotography.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "3801039672118685767"
  },
  {
    "name": "MOHAMAD BELAL SHARIF",
    "category": "podiatrist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-200 Corporate Centre Dr Suite 201",
    "description": "Podiatrist in La Quinta, California.",
    "cid": "8406858835584979205"
  },
  {
    "name": "Montero Estates",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48475 Cll Felipe",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "9117646575805510477"
  },
  {
    "name": "Mountain View Country Club",
    "category": "golf-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80375 Pomelo",
    "website": "http://www.mountainviewatlaquinta.com/",
    "description": "Country club in La Quinta, California.",
    "cid": "4288470194320017178"
  },
  {
    "name": "Mountain View Country Club",
    "category": "condos-and-townhomes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80375 Pomelo",
    "website": "http://www.mountainviewatlaquinta.com/",
    "description": "Country club in La Quinta, California.",
    "cid": "4288470194320017178"
  },
  {
    "name": "Mountain View Country Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80375 Pomelo",
    "website": "http://www.mountainviewatlaquinta.com/",
    "description": "Country club in La Quinta, California.",
    "cid": "4288470194320017178"
  },
  {
    "name": "Mountain View Tire & Auto Service",
    "category": "auto-repair-and-tires",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79265 CA-111",
    "website": "https://locations.mountainviewtire.com/ca/la-quinta/79265-highway-111?&utm_source=google&utm_medium=organic&utm_campaign=gbp-listing-store_1722",
    "description": "Tire shop in La Quinta, California.",
    "cid": "14357159202216102295"
  },
  {
    "name": "Mountainside Dental Group - La Quinta",
    "category": "dentist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78461 CA-111",
    "website": "https://mountainside-dental.com/la-quinta/",
    "description": "Dentist in La Quinta, California.",
    "cid": "6816204978430680498"
  },
  {
    "name": "Mountainside Dental Group - La Quinta",
    "category": "pediatric-dentist-and-orthodontist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78461 CA-111",
    "website": "https://mountainside-dental.com/la-quinta/",
    "description": "Dentist in La Quinta, California.",
    "cid": "6816204978430680498"
  },
  {
    "name": "Moving Mountains Wellness and Therapy",
    "category": "speech-and-occupational-therapy",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Estado Ste 101",
    "website": "https://www.ptworksinc.com/home-mountains-wellness-and-therapy",
    "description": "Pediatric clinic in La Quinta, California.",
    "cid": "3678160947682345915"
  },
  {
    "name": "Nail Studio",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Located between Stater Bro and Staples, 78-670 CA-111",
    "website": "https://nailstudiolaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "13569853400307699656"
  },
  {
    "name": "Nail Therapy",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 Rm 12",
    "website": "https://nail-therapy-107631.square.site/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "3228636750271397954"
  },
  {
    "name": "Nailin N' Style Salon Suite",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-150 Calle Tampico Ste 102B",
    "description": "Nail salon in La Quinta, California.",
    "cid": "2134596015254365072"
  },
  {
    "name": "Nails World",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78742 CA-111",
    "website": "http://nailsworldlaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "1244699287640488736"
  },
  {
    "name": "Nancy Eisenhower",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Ste 101",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "17280273096072759872"
  },
  {
    "name": "NATIVA Silver & Crystals",
    "category": "jewelry-and-watches",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78335 CA-111",
    "description": "Gift shop in La Quinta, California.",
    "cid": "14880576520657318259"
  },
  {
    "name": "Natural Rest House",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79100 Ocotillo Dr",
    "website": "http://naturalresthouserecovery.com/",
    "description": "Mental health clinic in La Quinta, California.",
    "cid": "2564383701200581471"
  },
  {
    "name": "NavSav Insurance - Private Client",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51625 Desert Club Dr #202",
    "website": "https://navsav.com/private-client-laquinta/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "10684097025543881876"
  },
  {
    "name": "NavSav Insurance - Private Client",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51625 Desert Club Dr #202",
    "website": "https://navsav.com/private-client-laquinta/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "10684097025543881876"
  },
  {
    "name": "NewOfferings",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St #201",
    "website": "https://www.newofferings.com/",
    "description": "Internet marketing service in La Quinta, California.",
    "cid": "8055338671126024894"
  },
  {
    "name": "Next Level Coaching",
    "category": "executive-and-life-coach",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51310 Cll Guatemala",
    "description": "Life coach in La Quinta, California.",
    "cid": "14844196509082041887"
  },
  {
    "name": "Niki Rhodes Photo",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Fred Waring Dr",
    "website": "https://www.nikirhodesphoto.com/",
    "description": "Photographer in La Quinta, California.",
    "cid": "12325139797006831109"
  },
  {
    "name": "Nitroinfusions",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 108",
    "website": "http://www.nitroinfusions.com/",
    "description": "Ice cream shop in La Quinta, California.",
    "cid": "15647335689818753123"
  },
  {
    "name": "Nora C. Hashimoto, DC",
    "category": "acupuncture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-440 Corporate Centre Dr",
    "description": "Acupuncture clinic in La Quinta, California.",
    "cid": "10493190193346884721"
  },
  {
    "name": "Norma’s Italian Kitchen La Quinta",
    "category": "italian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78395 CA-111",
    "website": "http://normasitaliankitchen.com/",
    "description": "Restaurant in La Quinta, California.",
    "cid": "14428857628960023252"
  },
  {
    "name": "Northwestern Mutual",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #200f",
    "website": "https://www.northwesternmutual.com/financial-professionals/?distance=1&cmpid=LL-Lo3-Search&page=1&lat=33.678153&lng=-116.300667",
    "description": "Financial planner in La Quinta, California.",
    "cid": "12884368135268780238"
  },
  {
    "name": "Notary Services by Anywhere Liz",
    "category": "mobile-notary",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54940 Avenida Alvarado",
    "description": "Notary public in La Quinta, California.",
    "cid": "14395087897329749000"
  },
  {
    "name": "Nothing Bundt Cakes",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46660 Washington St",
    "website": "https://www.nothingbundtcakes.com/find-a-bakery/ca/laquinta/bakery-397.html?utm_source=gbplisting&utm_medium=organic&utm_campaign=397_website_link",
    "description": "Cake shop in La Quinta, California.",
    "cid": "184088952554184065"
  },
  {
    "name": "Oasis by CrestWood Communities",
    "category": "new-home-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80900 Avenue 60",
    "website": "https://www.crestwoodcommunities.com/communities/la-quinta/oasis-by-crestwood-communities",
    "description": "Real estate developer in La Quinta, California.",
    "cid": "13523818899556277959"
  },
  {
    "name": "OfficeMax Print & Copy Services",
    "category": "invitations-and-stationery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79 - 190 CA-111",
    "website": "https://www.officedepot.com/storelocator/ca/la-quinta/officemax-6753/print-services/?utm_source=google&utm_medium=organic&utm_campaign=gmb_6753_website_print",
    "description": "Copy shop in La Quinta, California.",
    "cid": "3494746754433996572"
  },
  {
    "name": "OfficeMax Tech Services",
    "category": "shredding",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79 - 190 CA-111",
    "website": "https://www.officedepot.com/storelocator/ca/la-quinta/officemax-6753/tech-services/?utm_source=google&utm_medium=organic&utm_campaign=gmb_6753_website_tech",
    "description": "Computer support and services in La Quinta, California.",
    "cid": "5675353524011497106"
  },
  {
    "name": "Ojeda Pool & Spa",
    "category": "pool-service",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://ojedapools.com/",
    "description": "Swimming pool contractor in La Quinta, California.",
    "cid": "9337245659770014999"
  },
  {
    "name": "Okura Robata Grill & Sushi Bar",
    "category": "sushi",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78480 CA-111",
    "website": "https://okurasushi.com/",
    "description": "Japanese restaurant in La Quinta, California.",
    "cid": "6480713945135974726"
  },
  {
    "name": "Old Fashion Barber Shop",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47875 Caleo Bay",
    "description": "Barber shop in La Quinta, California.",
    "cid": "15006648854358266671"
  },
  {
    "name": "Old Fashion Barber Shop",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79835 CA-111",
    "description": "Barber shop in La Quinta, California.",
    "cid": "7464076676089748497"
  },
  {
    "name": "Old Town Artisan Studios",
    "category": "art-classes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78046 Cll Barcelona",
    "website": "http://oldtownartisanstudios.org/",
    "description": "Art center in La Quinta, California.",
    "cid": "3092147600767447552"
  },
  {
    "name": "Old Town Massage",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St #208",
    "website": "https://oldtownlaquinta.com/old-town-massage/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "8830134698841563529"
  },
  {
    "name": "Old Town Nails & Spa",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 105",
    "website": "http://oldtownnailspalaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "18344154826382315604"
  },
  {
    "name": "On Pebble Beach @ PGA West, huge private pool and spa Private Pool/Spa on the course with privacy",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56348 Pebble Beach",
    "website": "https://www.everydaylux.net/property/553582",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "8165262674575331212"
  },
  {
    "name": "One Point Media Group",
    "category": "real-estate-photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78495 Vía Sevilla",
    "website": "https://www.onepointmediagroup.com/contact/",
    "description": "Photographer in La Quinta, California.",
    "cid": "7540540348108298799"
  },
  {
    "name": "One Point Media Group",
    "category": "photographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78495 Vía Sevilla",
    "website": "https://www.onepointmediagroup.com/contact/",
    "description": "Photographer in La Quinta, California.",
    "cid": "7540540348108298799"
  },
  {
    "name": "One Point Media Group",
    "category": "videographer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78495 Vía Sevilla",
    "website": "https://www.onepointmediagroup.com/contact/",
    "description": "Photographer in La Quinta, California.",
    "cid": "7540540348108298799"
  },
  {
    "name": "One-Stop Barbershop",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370a CA-111",
    "description": "Barber shop in La Quinta, California.",
    "cid": "15811038410365923968"
  },
  {
    "name": "Osborne Rincon CPA",
    "category": "cpa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79245 Corporate Centre Dr",
    "website": "http://www.osbornerincon.com/",
    "description": "Certified public accountant in La Quinta, California.",
    "cid": "14426980575893325596"
  },
  {
    "name": "Oshita Counseling",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78401 CA-111 v",
    "website": "https://oshitacounseling.com/",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "216261657203061503"
  },
  {
    "name": "Osvaldo Beltran Realtor - Keller Williams Realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://beltranrealtygroup.kw.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "16504447304826715658"
  },
  {
    "name": "Osvaldo Beltran Realtor - Keller Williams Realty",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://beltranrealtygroup.kw.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "16504447304826715658"
  },
  {
    "name": "OvoControl",
    "category": "pest-control",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48701 San Pedro St",
    "website": "https://www.ovocontrol.com/",
    "description": "Bird control service in La Quinta, California.",
    "cid": "2975450105503369787"
  },
  {
    "name": "Oza realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 203",
    "website": "http://ozarealty.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "15083509391788333869"
  },
  {
    "name": "Oza realty",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 203",
    "website": "http://ozarealty.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "15083509391788333869"
  },
  {
    "name": "Oza realty",
    "category": "appraiser",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado Ste 203",
    "website": "http://ozarealty.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "15083509391788333869"
  },
  {
    "name": "Painted Mountain Retreat",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79380 Canterbury",
    "website": "https://paintedmountainretreat.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "16804755713404564352"
  },
  {
    "name": "palm desert relators- remax - jim and joanne vance",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78411 CA-111",
    "description": "Golf course in La Quinta, California.",
    "cid": "11800734380922136370"
  },
  {
    "name": "palm desert relators- remax - jim and joanne vance",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78411 CA-111",
    "description": "Golf course in La Quinta, California.",
    "cid": "11800734380922136370"
  },
  {
    "name": "Palm Desert Tax",
    "category": "cpa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79220 Corporate Centre Dr STE 101",
    "website": "http://pdtax.com/",
    "description": "Accountant in La Quinta, California.",
    "cid": "16313174415218066689"
  },
  {
    "name": "Palm Nails",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Jefferson Square, 44025 Jefferson St #103",
    "description": "Nail salon in La Quinta, California.",
    "cid": "7914484099665248281"
  },
  {
    "name": "Palm Royale Country Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78259 Indigo Dr",
    "website": "http://palmroyalecc.com/",
    "description": "Country club in La Quinta, California.",
    "cid": "167974098933192006"
  },
  {
    "name": "Palm Valley Insurance Services",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77777 Calle Tampico",
    "website": "http://www.palmvalleyinsurance.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "2364996711480792084"
  },
  {
    "name": "Palm Valley Insurance Services",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77777 Calle Tampico",
    "website": "http://www.palmvalleyinsurance.com/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "2364996711480792084"
  },
  {
    "name": "Panera Bread",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78902 CA-111",
    "website": "https://www.panerabread.com/en-us/cafe/locations/ca/la-quinta/78902-highway-111?utm_medium=local&utm_source=google&utm_campaign=dpm-dist&utm_term=601254&utm_content=main",
    "description": "Cafe in La Quinta, California.",
    "cid": "17757199329747673622"
  },
  {
    "name": "PaperArtistry Experts",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51650 Avenida Bermudas",
    "website": "https://paperartistryexperts.com/",
    "description": "Wallpaper installer in La Quinta, California.",
    "cid": "5605882198200716444"
  },
  {
    "name": "Patrice Lopez-Dowrey, LMFT",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico Ste 200 L",
    "website": "https://vedacounseling.com/",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "9698989742294096000"
  },
  {
    "name": "Paul J. Yoh O.D.",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "website": "https://www.milauskas-eye.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "18430773048395821115"
  },
  {
    "name": "Paws & Reflect",
    "category": "veterinarian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51230 Eisenhower Dr",
    "description": "Animal hospital in La Quinta, California.",
    "cid": "5131357523908503208"
  },
  {
    "name": "Peakes collection",
    "category": "art-gallery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81580 Rancho Santana Dr",
    "description": "Art gallery in La Quinta, California.",
    "cid": "12283704707967728583"
  },
  {
    "name": "Pedego Electric Bikes La Quinta",
    "category": "bike-and-e-bike-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78134 Calle Tampico #130",
    "website": "https://dealers.pedegoelectricbikes.com/pages/dealers/la-quinta",
    "description": "Bicycle Shop in La Quinta, California.",
    "cid": "13376012571166935232"
  },
  {
    "name": "Perry Personal Injury Lawyers",
    "category": "personal-injury-attorney",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 200B",
    "website": "https://www.perrypi.com/",
    "description": "Law firm in La Quinta, California.",
    "cid": "1499148321094316001"
  },
  {
    "name": "Personalized Property Management",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd #105",
    "website": "http://hoappm.com/",
    "description": "Property management company in La Quinta, California.",
    "cid": "8474919499479663017"
  },
  {
    "name": "Perspective Optometry",
    "category": "eyewear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Washington Park Shopping Center, 46660 Washington St #3",
    "website": "http://www.perspective-optometry.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "13913427531118751668"
  },
  {
    "name": "Perspective Optometry",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Washington Park Shopping Center, 46660 Washington St #3",
    "website": "http://www.perspective-optometry.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "13913427531118751668"
  },
  {
    "name": "Petco",
    "category": "pet-supply-store",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78720 CA-111",
    "website": "https://stores.petco.com/ca/la-quinta/pet-supplies-laquinta-ca-1152.html",
    "description": "Pet store in La Quinta, California.",
    "cid": "10688803845741183099"
  },
  {
    "name": "Petco Dog Training",
    "category": "dog-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78720 CA-111",
    "website": "https://stores.petco.com/ca/la-quinta/dog-training-laquinta-ca-1152.html",
    "description": "Dog trainer in La Quinta, California.",
    "cid": "8623746213732957307"
  },
  {
    "name": "Petco Grooming",
    "category": "pet-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78720 CA-111",
    "website": "https://stores.petco.com/ca/la-quinta/full-service-grooming-laquinta-ca-1152.html",
    "description": "Pet groomer in La Quinta, California.",
    "cid": "7459387023668455967"
  },
  {
    "name": "Pete Anderson Plumbing",
    "category": "plumber",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Plumber in La Quinta, California.",
    "cid": "3985010482634143077"
  },
  {
    "name": "PetSmart",
    "category": "pet-supply-store",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79375 CA-111",
    "website": "https://www.petsmart.com/stores/us/ca/la-quinta-store1230.html",
    "description": "Pet supply store in La Quinta, California.",
    "cid": "9309663392737588152"
  },
  {
    "name": "PetSmart Dog Training",
    "category": "dog-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79375 CA-111",
    "website": "https://stores.petsmart.com/ca/la-quinta/la-quinta/dog-training",
    "description": "Dog trainer in La Quinta, California.",
    "cid": "5888752713112666157"
  },
  {
    "name": "PetSmart Grooming",
    "category": "pet-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79375 CA-111",
    "website": "https://stores.petsmart.com/ca/la-quinta/la-quinta/grooming",
    "description": "Pet groomer in La Quinta, California.",
    "cid": "5867042677611798183"
  },
  {
    "name": "PGA TOUR Superstore La Quinta",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79110 CA-111",
    "website": "https://www.pgatoursuperstore.com/stores/detail?StoreID=1253",
    "description": "Golf shop in La Quinta, California.",
    "cid": "1490082609780222361"
  },
  {
    "name": "PGA TOUR Superstore La Quinta",
    "category": "indoor-golf-and-simulators",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79110 CA-111",
    "website": "https://www.pgatoursuperstore.com/stores/detail?StoreID=1253",
    "description": "Golf shop in La Quinta, California.",
    "cid": "1490082609780222361"
  },
  {
    "name": "PGA TOUR Superstore La Quinta",
    "category": "club-fitting",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79110 CA-111",
    "website": "https://www.pgatoursuperstore.com/stores/detail?StoreID=1253",
    "description": "Golf shop in La Quinta, California.",
    "cid": "1490082609780222361"
  },
  {
    "name": "PGA TOUR Superstore La Quinta",
    "category": "golf-club-repair-and-regripping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79110 CA-111",
    "website": "https://www.pgatoursuperstore.com/stores/detail?StoreID=1253",
    "description": "Golf shop in La Quinta, California.",
    "cid": "1490082609780222361"
  },
  {
    "name": "PGA TOUR Superstore La Quinta",
    "category": "golf-shop-and-apparel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79110 CA-111",
    "website": "https://www.pgatoursuperstore.com/stores/detail?StoreID=1253",
    "description": "Golf shop in La Quinta, California.",
    "cid": "1490082609780222361"
  },
  {
    "name": "PGA West",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55121 Summer Lynn Ct",
    "website": "http://pgawestvilla.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "3676769650386092277"
  },
  {
    "name": "PGA West",
    "category": "golf-communities",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Gated community in La Quinta, California.",
    "cid": "12448248230125020915"
  },
  {
    "name": "PGA West",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55825 Turnberry Way",
    "website": "https://pgawestgolfhome.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "5501225709752499197"
  },
  {
    "name": "PGA West",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "57535 Seminole Dr",
    "website": "https://www.everydaylux.net/property/449426",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "6640856664996872233"
  },
  {
    "name": "PGA WEST Golf Academy",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56150 Pga Blvd",
    "website": "https://www.pgawest.com/golf-academy",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "978738857845054990"
  },
  {
    "name": "PGA WEST Golf Academy",
    "category": "indoor-golf-and-simulators",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56150 Pga Blvd",
    "website": "https://www.pgawest.com/golf-academy",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "978738857845054990"
  },
  {
    "name": "PGA WEST Golf Academy",
    "category": "club-fitting",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56150 Pga Blvd",
    "website": "https://www.pgawest.com/golf-academy",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "978738857845054990"
  },
  {
    "name": "PGA WEST Golf Academy",
    "category": "launch-monitors-and-golf-tech",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56150 Pga Blvd",
    "website": "https://www.pgawest.com/golf-academy",
    "description": "Golf instructor in La Quinta, California.",
    "cid": "978738857845054990"
  },
  {
    "name": "PGA WEST Greg Norman Golf Course",
    "category": "public-and-resort-golf",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81-405 Kingston Heath",
    "website": "https://www.pgawest.com/club/scripts/custom/custom.asp?NS=PG&PAGECFG=COURSETOURV2&CID=526&DN=NORMAN",
    "description": "Public golf course in La Quinta, California.",
    "cid": "14035098257868316999"
  },
  {
    "name": "PGA WEST Greg Norman Golf Course",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81-405 Kingston Heath",
    "website": "https://www.pgawest.com/club/scripts/custom/custom.asp?NS=PG&PAGECFG=COURSETOURV2&CID=526&DN=NORMAN",
    "description": "Public golf course in La Quinta, California.",
    "cid": "14035098257868316999"
  },
  {
    "name": "PGA WEST Greg Norman Golf Course",
    "category": "golf-shop-and-apparel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "81-405 Kingston Heath",
    "website": "https://www.pgawest.com/club/scripts/custom/custom.asp?NS=PG&PAGECFG=COURSETOURV2&CID=526&DN=NORMAN",
    "description": "Public golf course in La Quinta, California.",
    "cid": "14035098257868316999"
  },
  {
    "name": "PGA WEST Jack Nicklaus Private Course",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55955 Pga Blvd",
    "website": "http://www.pgawest.com/",
    "description": "Golf course in La Quinta, California.",
    "cid": "16489832396471718912"
  },
  {
    "name": "PGA WEST Nicklaus Tournament Course",
    "category": "public-and-resort-golf",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56-150 Pga Blvd",
    "website": "https://www.pgawest.com/club/scripts/custom/custom.asp?NS=PG&PAGECFG=COURSETOURV2&CID=525&DN=NICKLAUSTOURN",
    "description": "Public golf course in La Quinta, California.",
    "cid": "14367837200931015134"
  },
  {
    "name": "PGA WEST Nicklaus Tournament Course",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56-150 Pga Blvd",
    "website": "https://www.pgawest.com/club/scripts/custom/custom.asp?NS=PG&PAGECFG=COURSETOURV2&CID=525&DN=NICKLAUSTOURN",
    "description": "Public golf course in La Quinta, California.",
    "cid": "14367837200931015134"
  },
  {
    "name": "PGA WEST Nicklaus Tournament Course",
    "category": "golf-shop-and-apparel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56-150 Pga Blvd",
    "website": "https://www.pgawest.com/club/scripts/custom/custom.asp?NS=PG&PAGECFG=COURSETOURV2&CID=525&DN=NICKLAUSTOURN",
    "description": "Public golf course in La Quinta, California.",
    "cid": "14367837200931015134"
  },
  {
    "name": "PGA WEST Pete Dye Clubhouse",
    "category": "event-venue",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50200 Avenida Vista Bonita",
    "website": "https://www.pgawest.com/dining#anchor-pete",
    "description": "Golf course in La Quinta, California.",
    "cid": "18269217974550932017"
  },
  {
    "name": "PGA WEST Pete Dye Mountain Course",
    "category": "public-and-resort-golf",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-200 Avenida Vista Bonita",
    "website": "https://www.pgawest.com/golf",
    "description": "Public golf course in La Quinta, California.",
    "cid": "13443078202182048369"
  },
  {
    "name": "PGA WEST Pete Dye Mountain Course",
    "category": "golf-lessons",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-200 Avenida Vista Bonita",
    "website": "https://www.pgawest.com/golf",
    "description": "Public golf course in La Quinta, California.",
    "cid": "13443078202182048369"
  },
  {
    "name": "PGA WEST Pete Dye Mountain Course",
    "category": "golf-shop-and-apparel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-200 Avenida Vista Bonita",
    "website": "https://www.pgawest.com/golf",
    "description": "Public golf course in La Quinta, California.",
    "cid": "13443078202182048369"
  },
  {
    "name": "PGA WEST Pete Dye Stadium Course",
    "category": "public-and-resort-golf",
    "city": "La Quinta",
    "zip": "92253",
    "street": "56150 Pga Blvd",
    "website": "http://www.pgawest.com/",
    "description": "Public golf course in La Quinta, California.",
    "cid": "5421281034820982612"
  },
  {
    "name": "PGA WEST Private Clubhouse & Golf Courses",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55-955 Pga Blvd",
    "website": "http://www.pgawest.com/",
    "description": "Private golf course in La Quinta, California.",
    "cid": "2271004270427538671"
  },
  {
    "name": "PGA WEST Residential Association Inc",
    "category": "golf-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54320 Southern Hill",
    "website": "https://www.pgawest.org/",
    "description": "Homeowners' association in La Quinta, California.",
    "cid": "1156315654796348900"
  },
  {
    "name": "PGA WEST Tom Weiskopf Private Course",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55-955 Pga Blvd",
    "website": "http://www.pgawest.com/",
    "description": "Private golf course in La Quinta, California.",
    "cid": "14576625412465226533"
  },
  {
    "name": "Pilates Oneeleven",
    "category": "pilates",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Plaza La Quinta, 78-401 CA-111 F",
    "description": "Pilates studio in La Quinta, California.",
    "cid": "8894748143897120757"
  },
  {
    "name": "PilatesAbility by Mary Fran",
    "category": "pilates",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Main St",
    "description": "Pilates studio in La Quinta, California.",
    "cid": "14602926045439311629"
  },
  {
    "name": "Pillow Donna",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Marriage or relationship counselor in La Quinta, California.",
    "cid": "4344464414716402184"
  },
  {
    "name": "Pinnacle Design Company",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico #202",
    "website": "http://www.pinnacle-design.com/",
    "description": "Landscape architect in La Quinta, California.",
    "cid": "12135489440581236876"
  },
  {
    "name": "Pinnacle Design Company",
    "category": "golf-course-architect",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico #202",
    "website": "http://www.pinnacle-design.com/",
    "description": "Landscape architect in La Quinta, California.",
    "cid": "12135489440581236876"
  },
  {
    "name": "Pircher Insurance Agency",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92254",
    "street": "78188 Cll Las Ramblas",
    "website": "https://socalhealthinsurance.com/about-us",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "4398217320231333663"
  },
  {
    "name": "Pircher Insurance Agency",
    "category": "medicare-insurance",
    "city": "La Quinta",
    "zip": "92254",
    "street": "78188 Cll Las Ramblas",
    "website": "https://socalhealthinsurance.com/about-us",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "4398217320231333663"
  },
  {
    "name": "Planet Fitness",
    "category": "health-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78987 CA-111",
    "website": "https://www.planetfitness.com/gyms/la-quinta-ca?utm_medium=organic&utm_source=extnet",
    "description": "Gym in La Quinta, California.",
    "cid": "228665324860378729"
  },
  {
    "name": "Platinum Luxury @ PGA West",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80409 Platinum Wy",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "17899864323197556956"
  },
  {
    "name": "PMU by P. Hernandez",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Ste.110",
    "description": "Permanent make-up clinic in La Quinta, California.",
    "cid": "11463832373223024629"
  },
  {
    "name": "Pocial",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 #255",
    "website": "https://pocial.com/",
    "description": "Software company in La Quinta, California.",
    "cid": "12737078018464239819"
  },
  {
    "name": "Pokehana",
    "category": "seafood",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78742 CA-111 Ste A",
    "website": "http://pokehana.com/",
    "description": "Seafood restaurant in La Quinta, California.",
    "cid": "17109966085766072041"
  },
  {
    "name": "Postal Connection",
    "category": "mobile-notary",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50991 Washington St Ste 4",
    "website": "http://www.lqpostal.com/",
    "description": "Shipping and mailing service in La Quinta, California.",
    "cid": "5515217437070194040"
  },
  {
    "name": "Premier Properties of the Desert",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado #104",
    "website": "https://www.premierpropertiesofthedesert.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "16457907712083948081"
  },
  {
    "name": "Prime Barber Shop",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44025 Jefferson St #102",
    "description": "Barber shop in La Quinta, California.",
    "cid": "1332435400750497242"
  },
  {
    "name": "Pro Circuit A.V.,Inc.",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78474 CA-111 Ste b",
    "website": "http://procircuitav.com/",
    "description": "Audio visual consultant in La Quinta, California.",
    "cid": "13892732319866277232"
  },
  {
    "name": "Pro Circuit A.V.,Inc.",
    "category": "home-security",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78474 CA-111 Ste b",
    "website": "http://procircuitav.com/",
    "description": "Audio visual consultant in La Quinta, California.",
    "cid": "13892732319866277232"
  },
  {
    "name": "Pro Desk at The Home Depot",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/pro-desk?emt=PROGoogleMaps",
    "description": "Building materials supplier in La Quinta, California.",
    "cid": "6464639507355631228"
  },
  {
    "name": "Pro Desk at The Home Depot",
    "category": "insulation",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630/pro-desk?emt=PROGoogleMaps",
    "description": "Building materials supplier in La Quinta, California.",
    "cid": "6464639507355631228"
  },
  {
    "name": "Project Links",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79205 Diane Dr",
    "website": "http://projectlinks.net/",
    "description": "Landscape architect in La Quinta, California.",
    "cid": "18121192229372557886"
  },
  {
    "name": "Property Management Coachella",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80075 Via Pessaro",
    "description": "Property management company in La Quinta, California.",
    "cid": "11138149656753281098"
  },
  {
    "name": "Prosolace Insurance Solutions for Professionals",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78109 Lago Dr",
    "website": "http://www.trglife.net/",
    "description": "Business to business service in La Quinta, California.",
    "cid": "12036195915540045664"
  },
  {
    "name": "Qadeer Kashik OD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "description": "Eye care center in La Quinta, California.",
    "cid": "6185666767006839380"
  },
  {
    "name": "Qing Tian, MD",
    "category": "ent-allergy-and-hearing",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-647 Caleo Bay #210",
    "description": "Otolaryngologist in La Quinta, California.",
    "cid": "14805614776484597625"
  },
  {
    "name": "Quality Massage",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51105 Avenida Villa #202",
    "website": "http://lqqualitymassage.com/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "14734732337495256424"
  },
  {
    "name": "Quynten Pio - WFG National Title Company",
    "category": "title-and-escrow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 120",
    "description": "Title company in La Quinta, California.",
    "cid": "9377330052694524780"
  },
  {
    "name": "Quynten Pio - WFG National Title Company",
    "category": "1031-exchange",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43576 Washington St Ste 120",
    "description": "Title company in La Quinta, California.",
    "cid": "9377330052694524780"
  },
  {
    "name": "R.D.M. Notary Public",
    "category": "mobile-notary",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Community of Hidden Canyon, 47865 Stillwater Dr",
    "website": "http://rdmtaxservice.com/",
    "description": "Notary public in La Quinta, California.",
    "cid": "9024809691765235867"
  },
  {
    "name": "Raceway Express Car Wash",
    "category": "car-detailing-and-ceramic-coating",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78992 CA-111",
    "website": "https://lqcarwash.com/?y_source=1_MTA1MTA2MjgzMS03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Car wash in La Quinta, California.",
    "cid": "14718364156991013574"
  },
  {
    "name": "Ramin Pooyan, DO",
    "category": "orthopedics-and-sports-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-647 Caleo Bay #210",
    "website": "https://www.desertcaredocs.com/locations/detail/desert-care-network-primary-specialty-care-multi-specialty--la-quinta",
    "description": "Orthopedic surgeon in La Quinta, California.",
    "cid": "2269577610791303727"
  },
  {
    "name": "Rancho La Quinta Country Club",
    "category": "tennis-and-pickleball-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-301 Cascadas Circle",
    "website": "http://www.rancholaquinta.com/",
    "description": "Country club in La Quinta, California.",
    "cid": "6270721873004591759"
  },
  {
    "name": "Rancho La Quinta Country Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-301 Cascadas Circle",
    "website": "http://www.rancholaquinta.com/",
    "description": "Country club in La Quinta, California.",
    "cid": "6270721873004591759"
  },
  {
    "name": "Rancho La Quinta Master HOA",
    "category": "golf-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79285 Rancho La Quinta Dr",
    "website": "http://www.rlqma.com/",
    "description": "Homeowners' association in La Quinta, California.",
    "cid": "10813809846827643746"
  },
  {
    "name": "Rancho La Quinta Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 Rancho La Quinta Dr",
    "website": "https://www.rancholaquinta.com/Real_Estate",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5465100688867579493"
  },
  {
    "name": "Randy Smith Realtor",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47060 Washington St Ste 5101",
    "website": "http://www.desertsmith.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "15993234189760557464"
  },
  {
    "name": "Randy Willard, Inc.",
    "category": "mens-clothier-and-formalwear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-370 CA-111 Unit 135",
    "website": "http://themanmakesthesuit.com/",
    "description": "Clothing store in La Quinta, California.",
    "cid": "12166968907465436376"
  },
  {
    "name": "Ray Martin Design Incorporation",
    "category": "landscaping",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado",
    "website": "http://raymartindesign.com/",
    "description": "Landscape designer in La Quinta, California.",
    "cid": "3979203874694198240"
  },
  {
    "name": "Ray of Hope Counseling",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #214",
    "website": "https://www.rhopecounseling.com/",
    "description": "Psychotherapist in La Quinta, California.",
    "cid": "17796845802440887045"
  },
  {
    "name": "RD RNNR Libations Pints & Plates (roadrunner la quinta)",
    "category": "sports-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 200",
    "website": "http://www.roadrunnerlq.com/",
    "description": "Bar & grill in La Quinta, California.",
    "cid": "16950844488171839794"
  },
  {
    "name": "RD RNNR Libations Pints & Plates (roadrunner la quinta)",
    "category": "cocktail-and-rooftop-bars",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 200",
    "website": "http://www.roadrunnerlq.com/",
    "description": "Bar & grill in La Quinta, California.",
    "cid": "16950844488171839794"
  },
  {
    "name": "Real Estate and Mortgage Loan Expert Michael Charles",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43845 Milan Ct",
    "website": "https://charlesdesertrealestate.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "2020049834652397146"
  },
  {
    "name": "REALIZE UR VISION",
    "category": "executive-and-life-coach",
    "city": "La Quinta",
    "zip": "92253",
    "street": "58005 Carmona",
    "website": "http://realizeurvision.com/",
    "description": "Life coach in La Quinta, California.",
    "cid": "12784252726019157358"
  },
  {
    "name": "Realty Executives Desert Lifestyles",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 101",
    "website": "https://www.realtyexecutives.com/Agent/Michael-Leon",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "1305245107157796592"
  },
  {
    "name": "Realty Executives Desert Lifestyles",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 101",
    "website": "https://www.realtyexecutives.com/Agent/Michael-Leon",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "1305245107157796592"
  },
  {
    "name": "Realty Executives Desert Lifestyles",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 101",
    "website": "https://www.realtyexecutives.com/Agent/Michael-Leon",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "1305245107157796592"
  },
  {
    "name": "Residence Inn by Marriott La Quinta",
    "category": "resort-and-hotel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79675 CA-111",
    "website": "https://www.marriott.com/en-us/hotels/psprq-residence-inn-la-quinta/overview/",
    "description": "Hotel in La Quinta, California.",
    "cid": "211982716536974687"
  },
  {
    "name": "Resort Home Destinations",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Calle Tampico",
    "website": "https://www.resorthd.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "8947394056530967655"
  },
  {
    "name": "Resort Home Destinations",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Calle Tampico",
    "website": "https://www.resorthd.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "8947394056530967655"
  },
  {
    "name": "Retina institute",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47474 Washington St",
    "description": "Eye care center in La Quinta, California.",
    "cid": "2066606102000056994"
  },
  {
    "name": "Richard Read Interiors",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St Ste 104",
    "website": "http://www.richardreadinteriors.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "5275594201659164606"
  },
  {
    "name": "Rick's Property Services",
    "category": "handyman",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://rickspropertyservices.com/",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "18260854419573507805"
  },
  {
    "name": "Rick's Property Services",
    "category": "roofing-and-gutters",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://rickspropertyservices.com/",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "18260854419573507805"
  },
  {
    "name": "Rick's Property Services",
    "category": "window-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://rickspropertyservices.com/",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "18260854419573507805"
  },
  {
    "name": "Rick's Property Services",
    "category": "pressure-washing",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://rickspropertyservices.com/",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "18260854419573507805"
  },
  {
    "name": "Rick's Property Services",
    "category": "junk-removal",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://rickspropertyservices.com/",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "18260854419573507805"
  },
  {
    "name": "Rick's Property Services",
    "category": "movers",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://rickspropertyservices.com/",
    "description": "Handyman/Handywoman/Handyperson in La Quinta, California.",
    "cid": "18260854419573507805"
  },
  {
    "name": "Rivale Inspection Services La Quinta CA",
    "category": "home-inspector",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54984 Shoal Creek",
    "website": "https://inspectordean.org/",
    "description": "Home inspector in La Quinta, California.",
    "cid": "15809286328690113216"
  },
  {
    "name": "Riverside Behavioral Health",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico",
    "description": "Mental health service in La Quinta, California.",
    "cid": "13250745619429374248"
  },
  {
    "name": "Roadrunner Pool Services",
    "category": "pool-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78600 CA-111",
    "website": "https://www.roadrunnerpools.com/",
    "description": "Swimming pool contractor in La Quinta, California.",
    "cid": "5610879041250389300"
  },
  {
    "name": "Roam.e Boutique",
    "category": "womens-boutique",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78010 Main St Ste 106",
    "website": "http://www.shoproam-e.com/",
    "description": "Women's clothing store in La Quinta, California.",
    "cid": "12657310847449957917"
  },
  {
    "name": "Robert Stowe Insurance Agency, Inc. A Farmers Insurance Agency",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 #100",
    "website": "http://www.farmersagent.com/rstowe/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "7923898524806824280"
  },
  {
    "name": "Robert Stowe Insurance Agency, Inc. A Farmers Insurance Agency",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 #100",
    "website": "http://www.farmersagent.com/rstowe/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "7923898524806824280"
  },
  {
    "name": "Robert W Jackson-Attorney At Law",
    "category": "personal-injury-attorney",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47040 Washington St Ste 3201",
    "description": "Attorney in La Quinta, California.",
    "cid": "11591660391673523660"
  },
  {
    "name": "Roger A. Sullivan, Realtor",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Washington St #101",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "4381545957803110779"
  },
  {
    "name": "Rosas Casita",
    "category": "senior-living-and-memory-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45515 Sunbrook Ln",
    "website": "https://rosascasita.com/",
    "description": "Assisted living facility in La Quinta, California.",
    "cid": "1545507862573665858"
  },
  {
    "name": "Rosati's Pizza",
    "category": "italian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79630 CA-111 m2",
    "website": "https://myrosatis.com/laquinta/",
    "description": "Pizza restaurant in La Quinta, California.",
    "cid": "350063422149322513"
  },
  {
    "name": "Rosati's Pizza",
    "category": "pizza",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79630 CA-111 m2",
    "website": "https://myrosatis.com/laquinta/",
    "description": "Pizza restaurant in La Quinta, California.",
    "cid": "350063422149322513"
  },
  {
    "name": "Roth Michael S OD",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47647 Caleo Bay #110",
    "website": "http://www.evanseyecare.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "6570899980378823089"
  },
  {
    "name": "Royale Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Estado",
    "website": "http://www.royalere.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "2167917206670709093"
  },
  {
    "name": "Royale Real Estate",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Estado",
    "website": "http://www.royalere.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "2167917206670709093"
  },
  {
    "name": "Royale Real Estate",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Estado",
    "website": "http://www.royalere.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "2167917206670709093"
  },
  {
    "name": "Royale Vacation Rentals",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78080 Cll Estado #201",
    "website": "https://www.royalevacationrentals.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "15316825000074821578"
  },
  {
    "name": "Rubio's Coastal Grill",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-447 CA-111 Ste A",
    "website": "https://www.rubios.com/restaurant-locations/california/la-quinta",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "5045605895264458088"
  },
  {
    "name": "Rubio's Coastal Grill",
    "category": "seafood",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-447 CA-111 Ste A",
    "website": "https://www.rubios.com/restaurant-locations/california/la-quinta",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "5045605895264458088"
  },
  {
    "name": "Ruff Life Grooming LLC",
    "category": "pet-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 Suite 104",
    "description": "Pet groomer in La Quinta, California.",
    "cid": "12151792638226820019"
  },
  {
    "name": "Rush My Passport",
    "category": "passport-and-visa-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "inside FedEx Office, 79174 CA-111 Ste 102",
    "website": "https://www.rushmypassport.com/",
    "description": "Visa and passport office in La Quinta, California.",
    "cid": "10908673780140167826"
  },
  {
    "name": "Rustic Pottery Imports",
    "category": "plant-nursery-and-plant-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78023 Cll Estado",
    "description": "Pottery store in La Quinta, California.",
    "cid": "474194613280827310"
  },
  {
    "name": "Ruth Hernandez Elite Realtor",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 220",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "14151881193011292028"
  },
  {
    "name": "Ruth Hernandez Elite Realtor",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 220",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "14151881193011292028"
  },
  {
    "name": "Ruth Hernandez Elite Realtor",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 220",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "14151881193011292028"
  },
  {
    "name": "S.E. SKIN",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 117",
    "website": "http://www.seskinlq.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "16920079786033354950"
  },
  {
    "name": "S.E. SKIN",
    "category": "spray-tan",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 117",
    "website": "http://www.seskinlq.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "16920079786033354950"
  },
  {
    "name": "S.E. SKIN",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 117",
    "website": "http://www.seskinlq.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "16920079786033354950"
  },
  {
    "name": "Sabatinos Pizza Pasta and Wings",
    "category": "italian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 Ste 103",
    "website": "http://sabatinosppw.com/",
    "description": "Pizza restaurant in La Quinta, California.",
    "cid": "15276740374006045643"
  },
  {
    "name": "Sabatinos Pizza Pasta and Wings",
    "category": "pizza",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 Ste 103",
    "website": "http://sabatinosppw.com/",
    "description": "Pizza restaurant in La Quinta, California.",
    "cid": "15276740374006045643"
  },
  {
    "name": "Sal's Painting LLC",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79125 Corporate Centre Dr",
    "website": "http://salspaintingllc.com/",
    "description": "Painter in La Quinta, California.",
    "cid": "16752158911208118488"
  },
  {
    "name": "Sal's Painting LLC",
    "category": "stucco",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79125 Corporate Centre Dr",
    "website": "http://salspaintingllc.com/",
    "description": "Painter in La Quinta, California.",
    "cid": "16752158911208118488"
  },
  {
    "name": "Sam's Sushi",
    "category": "sushi",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 #5",
    "description": "Sushi restaurant in La Quinta, California.",
    "cid": "8521367781813930689"
  },
  {
    "name": "Sandoval’s Painting",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50000 Avenida Ramirez",
    "website": "https://laquintaresidentialpainting.com/",
    "description": "Painter in La Quinta, California.",
    "cid": "8724885418274187542"
  },
  {
    "name": "Santa Rosa Irrigation",
    "category": "irrigation-and-rainwater",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44385 Camino Lavanda",
    "description": "Lawn sprinkler system contractor in La Quinta, California.",
    "cid": "12641402226498649018"
  },
  {
    "name": "Sarah Parker Therapy",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78060 Cll Estado",
    "website": "http://sarahparkertherapy.com/",
    "description": "Counselor in La Quinta, California.",
    "cid": "11702671203357667961"
  },
  {
    "name": "Sawa Sushi",
    "category": "sushi",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78995 CA-111 Ste 6",
    "description": "Sushi restaurant in La Quinta, California.",
    "cid": "12118750051350237247"
  },
  {
    "name": "Sawicky Robert K PhD",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Psychologist in La Quinta, California.",
    "cid": "4577782661129414636"
  },
  {
    "name": "Schowe Properties",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St",
    "website": "http://schoweproperties.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "7547960931945952122"
  },
  {
    "name": "Sea Star Massage Spa",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Suite 140",
    "website": "https://nbgad2022.wixsite.com/sea-star-massage-spa",
    "description": "Massage spa in La Quinta, California.",
    "cid": "17351348885960184182"
  },
  {
    "name": "Sea Star Massage Spa",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Suite 140",
    "website": "https://nbgad2022.wixsite.com/sea-star-massage-spa",
    "description": "Massage spa in La Quinta, California.",
    "cid": "17351348885960184182"
  },
  {
    "name": "See's Candies",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78359 CA-111",
    "website": "https://chocolateshops.sees.com/ca/laquinta/chocolate_shops_la-quinta_ca_1ca119.html",
    "description": "Chocolate shop in La Quinta, California.",
    "cid": "11334169795098033814"
  },
  {
    "name": "Seiden Kaiem Karate School",
    "category": "martial-arts",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78595 CA-111 Ste 150",
    "website": "https://seidenjuku.org/",
    "description": "Karate school in La Quinta, California.",
    "cid": "11628913349919500269"
  },
  {
    "name": "Senior Home Professional Care // Desert Fox",
    "category": "in-home-care-and-home-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45010 Desert Fox Dr",
    "description": "Home health care service in La Quinta, California.",
    "cid": "8970944875181692163"
  },
  {
    "name": "SEPHORA at Kohl's",
    "category": "perfume-and-home-fragrance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78950 CA-111",
    "website": "https://www.sephora.com/happening/stores/kohls-at-laquinta",
    "description": "Cosmetics store in La Quinta, California.",
    "cid": "11429647582966982133"
  },
  {
    "name": "Serenity Hideaway II PGA West",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Oak-Tree",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "9890452353891649473"
  },
  {
    "name": "Serenity Hideaway PGA West",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Oak-Hill",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "15531548612796643989"
  },
  {
    "name": "Shadow Palms Realty Group",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 220",
    "website": "https://shadowpalmsrealty.com/contact-form/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "17390348070415271392"
  },
  {
    "name": "Sheri Dettman",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-060 Washington St Ste 5201",
    "website": "https://www.yourresorthome.com/",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "9335832614052557403"
  },
  {
    "name": "Sherwin-Williams Paint Store",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 Ste 12",
    "website": "https://www.sherwin-williams.com/store-locator/paint-store/la-quinta/ca/703487?utm_source=google&utm_medium=local_listing&utm_campaign=tag_local_listing",
    "description": "Paint store in La Quinta, California.",
    "cid": "14514196885414255105"
  },
  {
    "name": "Shiloh Senior Living in La Quinta",
    "category": "senior-living-and-memory-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43629 Parkway Esplanade W",
    "website": "https://shilohlivingcv.com/",
    "description": "Assisted living facility in La Quinta, California.",
    "cid": "10244092921433953328"
  },
  {
    "name": "Signe Beck, REALTOR | Signe Inc.- Keller Williams Luxury Homes",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://www.signeinc.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "10081356844067908863"
  },
  {
    "name": "Signe Beck, REALTOR | Signe Inc.- Keller Williams Luxury Homes",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "https://www.signeinc.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "10081356844067908863"
  },
  {
    "name": "SilverRock Resort",
    "category": "resort-and-hotel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79179 Ahmanson Ln",
    "website": "http://www.silverrock.org/",
    "description": "Golf course in La Quinta, California.",
    "cid": "12111701878149889900"
  },
  {
    "name": "SilverRock Resort",
    "category": "public-and-resort-golf",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79179 Ahmanson Ln",
    "website": "http://www.silverrock.org/",
    "description": "Golf course in La Quinta, California.",
    "cid": "12111701878149889900"
  },
  {
    "name": "Sixth Street Coffee",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111 Unit 101",
    "website": "http://www.sixthstreetcoffee.com/",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "16602700514796110194"
  },
  {
    "name": "Skincare Beauty Artist",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111",
    "description": "Day spa in La Quinta, California.",
    "cid": "6812670126382116782"
  },
  {
    "name": "Skincare Beauty Artist",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111",
    "description": "Day spa in La Quinta, California.",
    "cid": "6812670126382116782"
  },
  {
    "name": "Skincare by Jules @ The Skin Loft",
    "category": "spray-tan",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-401 CA-111 #401b",
    "website": "http://skinloft.net/",
    "description": "Day spa in La Quinta, California.",
    "cid": "8000574759600961330"
  },
  {
    "name": "Skincare by Jules @ The Skin Loft",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-401 CA-111 #401b",
    "website": "http://skinloft.net/",
    "description": "Day spa in La Quinta, California.",
    "cid": "8000574759600961330"
  },
  {
    "name": "Skinceptional Medi Spa",
    "category": "iv-therapy",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 #160",
    "website": "https://skinceptionalspa.com/",
    "description": "Medical spa in La Quinta, California.",
    "cid": "14598027619795427397"
  },
  {
    "name": "SkinnyGlow",
    "category": "recovery-studio",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 Suite 17",
    "website": "http://www.getskinnyglow.com/",
    "description": "Health and beauty shop in La Quinta, California.",
    "cid": "3194715741456764380"
  },
  {
    "name": "SlicedByJojo",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78525 CA-111 Ste 300 Suite 300",
    "website": "https://slicedbyjojo011.square.site/",
    "description": "Barber shop in La Quinta, California.",
    "cid": "2852170714883821910"
  },
  {
    "name": "Slip On Sconce",
    "category": "lighting-showroom",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78365 CA-111 Ste 297",
    "website": "http://sliponsconce.com/",
    "description": "Lighting store in La Quinta, California.",
    "cid": "6614667612261190160"
  },
  {
    "name": "SlottedStampz",
    "category": "golf-art-and-memorabilia",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51828 Via Jimeno",
    "website": "https://slottedstampz.com/",
    "description": "Artist in La Quinta, California.",
    "cid": "5862547599133077378"
  },
  {
    "name": "Smart Brand Hotels",
    "category": "resort-and-hotel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St",
    "description": "Hotel in La Quinta, California.",
    "cid": "7616359395431428740"
  },
  {
    "name": "SMG Audio Video",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79774 Ambassador Cir",
    "website": "https://www.smgaudiovideo.com/",
    "description": "Home theater store in La Quinta, California.",
    "cid": "11143523492084155731"
  },
  {
    "name": "So Cal Stoneworks Inc",
    "category": "countertops",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79768 Arnold Palmer",
    "description": "Granite supplier in La Quinta, California.",
    "cid": "6100150240248905706"
  },
  {
    "name": "Soila Thompson, Realtor - Premier Realty Associates",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St",
    "description": "Real estate consultant in La Quinta, California.",
    "cid": "5332934658063797404"
  },
  {
    "name": "Solar Panel Pros",
    "category": "solar-and-batteries",
    "city": "La Quinta",
    "zip": "92253",
    "street": "42215 Washington St Ste 132",
    "website": "http://www.solarpanelprosllc.com/",
    "description": "Solar energy company in La Quinta, California.",
    "cid": "8591625979879199060"
  },
  {
    "name": "Solis Wealth Management Inc",
    "category": "trust-company",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78075 Main St #204",
    "website": "https://soliswealth.com/",
    "description": "Financial consultant in La Quinta, California.",
    "cid": "8551070451028492077"
  },
  {
    "name": "SolTerra",
    "category": "luxury-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47470 Aloe Wy",
    "website": "https://www.liveatsolterralq.com/?rccustomid=NTkwOTc%3D-%2BckuT4c4dsY%3D&utm_source=gmb&utm_medium=organic",
    "description": "Apartment rental agency in La Quinta, California.",
    "cid": "4998807220701820926"
  },
  {
    "name": "Soto Rita C DDS.",
    "category": "pediatric-dentist-and-orthodontist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78900 Avenue 47 STE 110",
    "description": "Pediatric dentist in La Quinta, California.",
    "cid": "11341544060868252703"
  },
  {
    "name": "Spa 4 Life",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 Suite 103",
    "website": "https://www.spa4life.org/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "11073185270626257018"
  },
  {
    "name": "Spa Hibiscus La Quinta",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Santa Rosa Plz",
    "website": "http://spa-hibiscus.square.site/",
    "description": "Spa in La Quinta, California.",
    "cid": "9435384519973211670"
  },
  {
    "name": "Spa Hibiscus La Quinta",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Santa Rosa Plz",
    "website": "http://spa-hibiscus.square.site/",
    "description": "Spa in La Quinta, California.",
    "cid": "9435384519973211670"
  },
  {
    "name": "Spa La Quinta",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49499 Eisenhower Dr",
    "website": "http://www.laquintaresort.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "4095712371664532426"
  },
  {
    "name": "Spa La Quinta",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49499 Eisenhower Dr",
    "website": "http://www.laquintaresort.com/",
    "description": "Day spa in La Quinta, California.",
    "cid": "4095712371664532426"
  },
  {
    "name": "Spark Clean Brite - Carpet Cleaning & More (La Quinta, CA Branch)",
    "category": "mold-and-water-damage-restoration",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53840 Avenida Obregon",
    "website": "https://sparkcleanbrite.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "1990459071081018741"
  },
  {
    "name": "Spark Clean Brite - Carpet Cleaning & More (La Quinta, CA Branch)",
    "category": "roofing-and-gutters",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53840 Avenida Obregon",
    "website": "https://sparkcleanbrite.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "1990459071081018741"
  },
  {
    "name": "Spark Clean Brite - Carpet Cleaning & More (La Quinta, CA Branch)",
    "category": "window-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53840 Avenida Obregon",
    "website": "https://sparkcleanbrite.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "1990459071081018741"
  },
  {
    "name": "Spark Clean Brite - Carpet Cleaning & More (La Quinta, CA Branch)",
    "category": "carpet-tile-and-grout-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53840 Avenida Obregon",
    "website": "https://sparkcleanbrite.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "1990459071081018741"
  },
  {
    "name": "Spark Clean Brite - Carpet Cleaning & More (La Quinta, CA Branch)",
    "category": "pressure-washing",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53840 Avenida Obregon",
    "website": "https://sparkcleanbrite.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "1990459071081018741"
  },
  {
    "name": "Spark Clean Brite - Carpet Cleaning & More (La Quinta, CA Branch)",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53840 Avenida Obregon",
    "website": "https://sparkcleanbrite.com/",
    "description": "Carpet cleaning service in La Quinta, California.",
    "cid": "1990459071081018741"
  },
  {
    "name": "Spencer Chiropractic",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47020 Washington St",
    "website": "https://www.laquintachiropractor.com/",
    "description": "Chiropractor in La Quinta, California.",
    "cid": "13784598718794962693"
  },
  {
    "name": "Spencer Orthopedics",
    "category": "orthopedics-and-sports-medicine",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47020 Washington St",
    "website": "https://spencerorthopedics.com/",
    "description": "Orthopedic surgeon in La Quinta, California.",
    "cid": "1563403887361273588"
  },
  {
    "name": "Spencer Orthopedics",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47020 Washington St",
    "website": "https://spencerorthopedics.com/",
    "description": "Orthopedic surgeon in La Quinta, California.",
    "cid": "1563403887361273588"
  },
  {
    "name": "Sport Clips Haircuts of La Quinta",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Ste 104",
    "website": "https://sportclips.com/us-ca-laquinta-ca603?utm_source=google&utm_medium=link&utm_campaign=gbp&utm_content=soci",
    "description": "Hair salon in La Quinta, California.",
    "cid": "15645382408209133154"
  },
  {
    "name": "Sport Clips Haircuts of La Quinta",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Ste 104",
    "website": "https://sportclips.com/us-ca-laquinta-ca603?utm_source=google&utm_medium=link&utm_campaign=gbp&utm_content=soci",
    "description": "Hair salon in La Quinta, California.",
    "cid": "15645382408209133154"
  },
  {
    "name": "Spring Digital, Inc.",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-401 CA-111 Ste D",
    "website": "https://springdigital.agency/",
    "description": "Marketing agency in La Quinta, California.",
    "cid": "12770167581420540769"
  },
  {
    "name": "Sprouts Farmers Market",
    "category": "meal-prep-and-grocery-delivery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79050 CA-111",
    "website": "https://sprouts.com/store/ca/la-quinta/la-quinta",
    "description": "Grocery store in La Quinta, California.",
    "cid": "12530462012910819699"
  },
  {
    "name": "Sprouts Floral",
    "category": "florist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79050 CA-111",
    "website": "https://www.sprouts.com/healthy-living/fresh-flowers/",
    "description": "Florist in La Quinta, California.",
    "cid": "14023059272386758765"
  },
  {
    "name": "Stanfield Real Estate Group | Sotheby's International",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St",
    "website": "http://www.stanfieldrealestate.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "15835970380193354154"
  },
  {
    "name": "Staples Print & Marketing Services",
    "category": "invitations-and-stationery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78680 CA-111",
    "website": "https://stores.staples.com/ca/la-quinta/78680-highway-111/print-and-marketing-services?cmpid=st_ll_goo&cid=LS:RETAIL:G&utm_source=google&utm_medium=organic&utm_campaign=Google_Business_Listing",
    "description": "Print shop in La Quinta, California.",
    "cid": "7865602708751015413"
  },
  {
    "name": "Staples Travel Services",
    "category": "passport-and-visa-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78680 CA-111",
    "website": "https://stores.staples.com/ca/la-quinta/78680-highway-111/travel-services",
    "description": "Passport photo processor in La Quinta, California.",
    "cid": "11657595892712325745"
  },
  {
    "name": "Starbucks",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78752 CA-111",
    "website": "https://www.starbucks.com/store-locator/store/1028019",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "13006307929439929381"
  },
  {
    "name": "Starbucks Coffee Company",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78935 CA-111",
    "website": "https://www.starbucks.com/store-locator/store/14187",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "10589686857301058220"
  },
  {
    "name": "Starbucks Coffee Company",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79845 CA-111",
    "website": "https://www.starbucks.com/store-locator/store/11028/",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "5012790916813938638"
  },
  {
    "name": "Starbucks Coffee Company",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50951 Washington St",
    "website": "https://www.starbucks.com/store-locator/store/14394/",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "6202506733911587668"
  },
  {
    "name": "Starbucks Coffee Company",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-271 CA-111",
    "website": "https://www.starbucks.com/store-locator/store/13868",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "6728539376965267653"
  },
  {
    "name": "Statewide Services, Inc.",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St Ste 4101",
    "website": "https://www.statewideservices.com/",
    "description": "General contractor in La Quinta, California.",
    "cid": "4287562758113825574"
  },
  {
    "name": "Statewide Services, Inc.",
    "category": "tile-and-stone",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St Ste 4101",
    "website": "https://www.statewideservices.com/",
    "description": "General contractor in La Quinta, California.",
    "cid": "4287562758113825574"
  },
  {
    "name": "Statewide Services, Inc.",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47050 Washington St Ste 4101",
    "website": "https://www.statewideservices.com/",
    "description": "General contractor in La Quinta, California.",
    "cid": "4287562758113825574"
  },
  {
    "name": "Stay PGA West",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55665 Pebble Beach",
    "description": "Holiday home in La Quinta, California.",
    "cid": "10067702079853269997"
  },
  {
    "name": "Stephanie West",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "http://stephwest.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "16478459642286545168"
  },
  {
    "name": "Stephanie West",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "http://stephwest.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "16478459642286545168"
  },
  {
    "name": "Stephanie West",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47100 Washington St #101",
    "website": "http://stephwest.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "16478459642286545168"
  },
  {
    "name": "Still Waters Hospice of the Desert",
    "category": "in-home-care-and-home-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78150 Calle Tampico #205b",
    "website": "https://www.stillwatershospiceofthedesert.com/",
    "description": "Hospice in La Quinta, California.",
    "cid": "3883772155869048230"
  },
  {
    "name": "Stone Creek Ranch",
    "category": "new-home-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80270 Stone Creek Ct",
    "website": "https://www.tollbrothers.com/luxury-homes-for-sale/California/Stone-Creek-Ranch?utm_source=Yext&utm_medium=Local+Listings&utm_campaign=Yext+Community+Local+Listings&utm_content=Community+Link&y_source=1_MjY3Njk4NzUtNzE1LWxvY2F0aW9uLndlYnNpdGU%3D",
    "description": "Home builder in La Quinta, California.",
    "cid": "4227222499069814044"
  },
  {
    "name": "StorQuest Self Storage",
    "category": "storage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Dune Palms Rd",
    "website": "https://www.storquest.com/self-storage/ca/la-quinta/47350-dune-palms-road/",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "12179571299927779395"
  },
  {
    "name": "StorQuest Self Storage",
    "category": "storage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79315 CA-111",
    "website": "https://www.storquest.com/self-storage/ca/la-quinta/79315-highway-111/",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "8032619889254903555"
  },
  {
    "name": "StorQuest Self Storage",
    "category": "car-storage-and-garage-condos",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Dune Palms Rd",
    "website": "https://www.storquest.com/self-storage/ca/la-quinta/47350-dune-palms-road/?utm_source=GBP&utm_medium=organic",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "12179571299927779395"
  },
  {
    "name": "StorQuest Self Storage",
    "category": "car-storage-and-garage-condos",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79315 CA-111",
    "website": "https://www.storquest.com/self-storage/ca/la-quinta/79315-highway-111/?utm_source=GBP&utm_medium=organic",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "8032619889254903555"
  },
  {
    "name": "StorQuest Self Storage",
    "category": "rv-dealer-and-storage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Dune Palms Rd",
    "website": "https://www.storquest.com/self-storage/ca/la-quinta/47350-dune-palms-road/?utm_source=GBP&utm_medium=organic",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "12179571299927779395"
  },
  {
    "name": "StorQuest Self Storage",
    "category": "boat-dealer-and-storage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Dune Palms Rd",
    "website": "https://www.storquest.com/self-storage/ca/la-quinta/47350-dune-palms-road/?utm_source=GBP&utm_medium=organic",
    "description": "Self-storage facility in La Quinta, California.",
    "cid": "12179571299927779395"
  },
  {
    "name": "Stowe Insurance Services, Inc.",
    "category": "home-and-auto-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79710 CA-111 #100",
    "website": "https://stoweins.com/",
    "description": "Insurance broker in La Quinta, California.",
    "cid": "18402727146815641687"
  },
  {
    "name": "Strong Republic Personal Training",
    "category": "personal-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78575 CA-111 Ste 400",
    "website": "https://strongrepublicpersonaltraining.com/personal-trainers-la-quinta.html",
    "description": "Personal trainer in La Quinta, California.",
    "cid": "6199178051731438648"
  },
  {
    "name": "Strong Republic Personal Training",
    "category": "health-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78575 CA-111 Ste 400",
    "website": "https://strongrepublicpersonaltraining.com/personal-trainers-la-quinta.html",
    "description": "Personal trainer in La Quinta, California.",
    "cid": "6199178051731438648"
  },
  {
    "name": "Strong Republic Personal Training",
    "category": "nutritionist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78575 CA-111 Ste 400",
    "website": "https://strongrepublicpersonaltraining.com/personal-trainers-la-quinta.html",
    "description": "Personal trainer in La Quinta, California.",
    "cid": "6199178051731438648"
  },
  {
    "name": "Studio \"M\" Hair & Day Spa",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-680 Eisenhower Dr ste #1",
    "website": "https://studiomhairanddayspa.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "11096269500967379240"
  },
  {
    "name": "Studio \"M\" Hair & Day Spa",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-680 Eisenhower Dr ste #1",
    "website": "https://studiomhairanddayspa.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "11096269500967379240"
  },
  {
    "name": "Studio \"M\" Hair & Day Spa",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-680 Eisenhower Dr ste #1",
    "website": "https://studiomhairanddayspa.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "11096269500967379240"
  },
  {
    "name": "Studio 88 Salon",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46650 Adams St Ste 130",
    "website": "https://studio-88-101903.square.site/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "9230147486583212499"
  },
  {
    "name": "Stuft Pizza Bar & Grill",
    "category": "fine-dining",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St #100",
    "website": "https://stuftpizzabarandgrill.com/",
    "description": "Pizza restaurant in La Quinta, California.",
    "cid": "5665591163138859293"
  },
  {
    "name": "Stuft Pizza Bar & Grill",
    "category": "italian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St #100",
    "website": "https://stuftpizzabarandgrill.com/",
    "description": "Pizza restaurant in La Quinta, California.",
    "cid": "5665591163138859293"
  },
  {
    "name": "Stuft Pizza Bar & Grill",
    "category": "pizza",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St #100",
    "website": "https://stuftpizzabarandgrill.com/",
    "description": "Pizza restaurant in La Quinta, California.",
    "cid": "5665591163138859293"
  },
  {
    "name": "Style Nails",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46660 Washington St #2",
    "website": "https://stylenailslaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "2185416179767156936"
  },
  {
    "name": "Style Nails",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "46660 Washington St #2",
    "website": "https://stylenailslaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "2185416179767156936"
  },
  {
    "name": "Summerwell La Quinta",
    "category": "luxury-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "55150 Monroe St",
    "website": "https://www.summerwelllaquinta.com/?switch_cls[id]=64893&utm_source=gmb&utm_medium=organic",
    "description": "Housing complex in La Quinta, California.",
    "cid": "16715547349953373644"
  },
  {
    "name": "Supercuts",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78995 CA-111 Ste 4",
    "website": "https://www.supercuts.com/locations/nearme/haircut/ca/la-quinta/78995-highway-111-ste-4/80298",
    "description": "Hair salon in La Quinta, California.",
    "cid": "13690347049640882544"
  },
  {
    "name": "Supercuts",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78995 CA-111 Ste 4",
    "website": "https://www.supercuts.com/locations/nearme/haircut/ca/la-quinta/78995-highway-111-ste-4/80298",
    "description": "Hair salon in La Quinta, California.",
    "cid": "13690347049640882544"
  },
  {
    "name": "Supreme Pool Tile Cleaning",
    "category": "pool-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "La Quinta, CA 92253",
    "website": "https://supremepooltileworks.com/",
    "description": "Pool cleaning service in La Quinta, California.",
    "cid": "13706186211504273178"
  },
  {
    "name": "Susan Jacobs",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47 - 250 W Washington Blvd Suite B",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "1441508419516504682"
  },
  {
    "name": "Sway’s Barber Lounge",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78525 CA-111 Ste 300",
    "description": "Barber shop in La Quinta, California.",
    "cid": "13528979196532942424"
  },
  {
    "name": "Sweet haven cafe",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 #11",
    "description": "Cafe in La Quinta, California.",
    "cid": "2053529781233336525"
  },
  {
    "name": "Swirly Rolls Bakery",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47795 Dune Palms Rd",
    "description": "Bakery in La Quinta, California.",
    "cid": "17859903006450860745"
  },
  {
    "name": "Sync Meeting Management",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-405 CA-111 Ste 9-475",
    "website": "http://www.syncmm.com/",
    "description": "Event management company in La Quinta, California.",
    "cid": "8816756268491314859"
  },
  {
    "name": "T.J.'s Salon and Spa",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 Hwy111 Ste 9",
    "description": "Hair salon in La Quinta, California.",
    "cid": "15697284908969785443"
  },
  {
    "name": "Taco Bell",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78932 CA-111",
    "website": "https://locations.tacobell.com/ca/la-quinta/78932-highway-111.html?utm_source=yext&utm_campaign=googlelistings&utm_medium=referral&utm_term=027782&utm_content=website&y_source=1_NjE0MjE2MC03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Fast food restaurant in La Quinta, California.",
    "cid": "4221203098720674820"
  },
  {
    "name": "TagWorks",
    "category": "pet-supply-store",
    "city": "La Quinta",
    "zip": "92253",
    "street": "PetSmart, 79-375 CA-111",
    "description": "Pet supply store in La Quinta, California.",
    "cid": "9496107937895576651"
  },
  {
    "name": "Tampico Meat Market",
    "category": "butcher-and-gourmet-market",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Calle Tampico",
    "description": "Butcher shop in La Quinta, California.",
    "cid": "9301342198500411066"
  },
  {
    "name": "Tanya Franco | Hairstylist & BARBER",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79-430 CA-111",
    "website": "http://www.tanyafranco.com/",
    "description": "Barber shop in La Quinta, California.",
    "cid": "2892348184087554255"
  },
  {
    "name": "Taqueria Teotihuacan",
    "category": "mexican",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79410 CA-111",
    "website": "http://www.taqueriateotihuacan.com/",
    "description": "Mexican restaurant in La Quinta, California.",
    "cid": "7035330706245931012"
  },
  {
    "name": "Target",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78935 CA-111",
    "website": "https://www.target.com/sl/la-quinta/1867",
    "description": "Department store in La Quinta, California.",
    "cid": "4718831982935002140"
  },
  {
    "name": "TAY Desert FLOW",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78140 Calle Tampico",
    "website": "https://www.ruhealth.org/behavioral-health/pss/transitional-age-youth",
    "description": "Mental health clinic in La Quinta, California.",
    "cid": "2182308081099079900"
  },
  {
    "name": "Team Hargett",
    "category": "personal-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 6",
    "description": "Physical fitness program in La Quinta, California.",
    "cid": "541447977717447350"
  },
  {
    "name": "Team Hargett",
    "category": "health-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 6",
    "description": "Physical fitness program in La Quinta, California.",
    "cid": "541447977717447350"
  },
  {
    "name": "Team Hargett",
    "category": "nutritionist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 6",
    "description": "Physical fitness program in La Quinta, California.",
    "cid": "541447977717447350"
  },
  {
    "name": "Team Hargett",
    "category": "martial-arts",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 6",
    "description": "Physical fitness program in La Quinta, California.",
    "cid": "541447977717447350"
  },
  {
    "name": "team wheeler",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47170 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "3676974497781505773"
  },
  {
    "name": "Teri Cortland Psy D",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77-935 Calle Tampico #204",
    "website": "https://www.tericortland.com/",
    "description": "Psychologist in La Quinta, California.",
    "cid": "5088020025209434047"
  },
  {
    "name": "TFI Jiu Jitsu La Quinta",
    "category": "martial-arts",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 6",
    "website": "https://tfijiujitsu.com/la-quinta/",
    "description": "Martial arts school in La Quinta, California.",
    "cid": "4338703632928725729"
  },
  {
    "name": "TFI Jiu Jitsu La Quinta",
    "category": "summer-camps",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 6",
    "website": "https://tfijiujitsu.com/la-quinta/",
    "description": "Martial arts school in La Quinta, California.",
    "cid": "4338703632928725729"
  },
  {
    "name": "The Art of Focus",
    "category": "martial-arts",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 220",
    "description": "Taekwondo school in La Quinta, California.",
    "cid": "16661440519000200408"
  },
  {
    "name": "The Brandt Group Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-350 Washington St",
    "website": "http://thebrandtgroupre.com/",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "12796039394107759032"
  },
  {
    "name": "The Bunker Bar",
    "category": "cocktail-and-rooftop-bars",
    "city": "La Quinta",
    "zip": "92253",
    "street": "at the PGA WEST Pete Dye Clubhouse, 50200 Avenida Vista Bonita",
    "website": "https://www.pgawest.com/dining#anchor-pete",
    "description": "Bar & grill in La Quinta, California.",
    "cid": "6359428709253803793"
  },
  {
    "name": "The Bunny",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79680 CA-111 Ste 101",
    "website": "http://thebunnytea.com/",
    "description": "Bubble tea store in La Quinta, California.",
    "cid": "11422000773913219189"
  },
  {
    "name": "The Butler Did It",
    "category": "caterer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48800 Legacy Dr",
    "website": "https://www.thebutlerdiditps.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "9276770509824901405"
  },
  {
    "name": "The Butler Did It",
    "category": "event-planner",
    "city": "La Quinta",
    "zip": "92253",
    "street": "48800 Legacy Dr",
    "website": "https://www.thebutlerdiditps.com/",
    "description": "Caterer in La Quinta, California.",
    "cid": "9276770509824901405"
  },
  {
    "name": "The Chateau at Lake La Quinta",
    "category": "event-venue",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-120 Caleo Bay",
    "website": "https://thechateau.com/?utm_source=gmb",
    "description": "Hotel in La Quinta, California.",
    "cid": "14984178323412689232"
  },
  {
    "name": "The Chateau at Lake La Quinta",
    "category": "resort-and-hotel",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-120 Caleo Bay",
    "website": "https://thechateau.com/",
    "description": "Hotel in La Quinta, California.",
    "cid": "14984178323412689232"
  },
  {
    "name": "The Chiropractic Studio",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78450 CA-111 Suite 2",
    "website": "http://thechiropracticstudio.org/",
    "description": "Chiropractor in La Quinta, California.",
    "cid": "1924513277619411537"
  },
  {
    "name": "The Citrus Club at PGA WEST",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50-503 Mandarina",
    "website": "http://www.thecitrusclub.com/",
    "description": "Golf club in La Quinta, California.",
    "cid": "15683829611167011569"
  },
  {
    "name": "The Desert Getaway",
    "category": "golf-travel-and-vacation-rentals",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80418 Spanish Bay",
    "website": "https://thegetawayproperties.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "17369075584822893422"
  },
  {
    "name": "The Enclave at Capistrano by D.R. Horton",
    "category": "new-home-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "57-435 Crown Valley Ct",
    "website": "https://www.drhorton.com/california/palm-springs/la-quinta/the-enclave-at-capistrano?utm_source=googlemybusiness&utm_medium=organic&utm_content=230-77IE&utm_campaign=gmb",
    "description": "Home builder in La Quinta, California.",
    "cid": "11748852061401080006"
  },
  {
    "name": "The Golf Bar",
    "category": "sports-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79815 CA-111 Ste 102",
    "website": "https://www.thegolfbar.com/",
    "description": "Sports bar in La Quinta, California.",
    "cid": "1915487765045538897"
  },
  {
    "name": "The Grove",
    "category": "event-venue",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49401 Avenida Obregon",
    "description": "Wedding venue in La Quinta, California.",
    "cid": "2089735534718252179"
  },
  {
    "name": "The Haus of Design",
    "category": "home-stager",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79095 Arbola Cir",
    "description": "Interior designer in La Quinta, California.",
    "cid": "3310428976115521122"
  },
  {
    "name": "The Home Depot",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630?emt=MSGoogleMaps",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "12246951935080129909"
  },
  {
    "name": "The Home Depot",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630?emt=MSGoogleMaps",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "12246951935080129909"
  },
  {
    "name": "The Home Depot",
    "category": "plumbing-fixture-showroom",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630?emt=MSGoogleMaps",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "12246951935080129909"
  },
  {
    "name": "The Home Depot",
    "category": "luxury-appliances-and-repair",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79900 CA-111",
    "website": "https://www.homedepot.com/l/La-Quinta/CA/La-Quinta/92253/6630?emt=MSGoogleMaps",
    "description": "Home improvement store in La Quinta, California.",
    "cid": "12246951935080129909"
  },
  {
    "name": "The John K Miller Group",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60750 Trilogy Pkwy",
    "website": "http://www.johnkevinmiller.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "11115559785962306180"
  },
  {
    "name": "The La Quinta Country Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77-750 Avenue 50",
    "website": "http://www.lqcc.org/",
    "description": "Golf club in La Quinta, California.",
    "cid": "7488770507800938386"
  },
  {
    "name": "The Lash Gal",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "Sola Salon, 79430 CA-111 Ste 25",
    "description": "Eyelash salon in La Quinta, California.",
    "cid": "91794573253194323"
  },
  {
    "name": "THE LIGHT HOUSE",
    "category": "outdoor-lighting",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd Ste 101",
    "website": "https://pdlighthouse.com/",
    "description": "Lighting store in La Quinta, California.",
    "cid": "18012808864854569595"
  },
  {
    "name": "THE LIGHT HOUSE",
    "category": "lighting-showroom",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd Ste 101",
    "website": "https://pdlighthouse.com/",
    "description": "Lighting store in La Quinta, California.",
    "cid": "18012808864854569595"
  },
  {
    "name": "The Locklear Group Realty",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43616 Bordeaux Dr",
    "website": "http://www.thelockleargroup.com/Contact",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "116273889106958623"
  },
  {
    "name": "The Madison Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "53035 Meriwether Way",
    "website": "http://www.madisonclubca.com/",
    "description": "Golf club in La Quinta, California.",
    "cid": "13411118226784675455"
  },
  {
    "name": "The Marketplace",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "49499 Eisenhower Dr",
    "website": "https://www.laquintaresort.com/dining/the-marketplace/",
    "description": "Coffee shop in La Quinta, California.",
    "cid": "5049019184248120767"
  },
  {
    "name": "The Palms at La Quinta Assisted Living and Memory Care",
    "category": "senior-living-and-memory-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45160 Seeley Dr",
    "website": "https://thepalmsatlaquintaseniorliving.com/",
    "description": "Retirement community in La Quinta, California.",
    "cid": "9096777352383838694"
  },
  {
    "name": "The Palms At La Quinta Gracious Retirement Living",
    "category": "55-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45190 Seeley Dr",
    "website": "https://seniorlivinginstyle.com/the-palms-at-la-quinta/",
    "description": "Retirement community in La Quinta, California.",
    "cid": "13141624912061286630"
  },
  {
    "name": "The Palms At La Quinta Gracious Retirement Living",
    "category": "senior-living-and-memory-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45190 Seeley Dr",
    "website": "https://seniorlivinginstyle.com/the-palms-at-la-quinta/",
    "description": "Retirement community in La Quinta, California.",
    "cid": "13141624912061286630"
  },
  {
    "name": "The Palms Golf Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "57000 Palms Dr",
    "website": "http://www.thepalmsgc.org/",
    "description": "Golf club in La Quinta, California.",
    "cid": "13981648557236803780"
  },
  {
    "name": "The Quarry at La Quinta",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "1 Quarry Ln",
    "website": "http://www.thequarrygc.com/",
    "description": "Golf club in La Quinta, California.",
    "cid": "5998924175337170139"
  },
  {
    "name": "The Revery Group",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-100 Washington St #101",
    "website": "https://thereverygroup.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "15676042648057627678"
  },
  {
    "name": "The Revery Group",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-100 Washington St #101",
    "website": "https://thereverygroup.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "15676042648057627678"
  },
  {
    "name": "The Revery Group",
    "category": "commercial-and-investment-real-estate",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47-100 Washington St #101",
    "website": "https://thereverygroup.com/",
    "description": "Real estate agent in La Quinta, California.",
    "cid": "15676042648057627678"
  },
  {
    "name": "The Skin Loft",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-401 CA-111 #401v",
    "website": "http://www.skinloft.net/",
    "description": "Day spa in La Quinta, California.",
    "cid": "16833318160579685587"
  },
  {
    "name": "The Skin Loft",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-401 CA-111 #401v",
    "website": "http://www.skinloft.net/",
    "description": "Day spa in La Quinta, California.",
    "cid": "16833318160579685587"
  },
  {
    "name": "The Treasure House",
    "category": "senior-living-and-memory-care",
    "city": "La Quinta",
    "zip": "92253",
    "street": "43565 Parkway Esplanade W",
    "description": "Retirement home in La Quinta, California.",
    "cid": "7040307748445172530"
  },
  {
    "name": "The Village Pup",
    "category": "pet-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78050 Cll Cadiz",
    "website": "http://www.thevillagepup.com/",
    "description": "Dog day care center in La Quinta, California.",
    "cid": "17716873686288046222"
  },
  {
    "name": "The Village Pup",
    "category": "pet-boarding-and-daycare",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78050 Cll Cadiz",
    "website": "http://www.thevillagepup.com/",
    "description": "Dog day care center in La Quinta, California.",
    "cid": "17716873686288046222"
  },
  {
    "name": "The Village Pup",
    "category": "pet-sitter-and-dog-walker",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78050 Cll Cadiz",
    "website": "http://www.thevillagepup.com/",
    "description": "Dog day care center in La Quinta, California.",
    "cid": "17716873686288046222"
  },
  {
    "name": "The Village Pup",
    "category": "dog-trainer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78050 Cll Cadiz",
    "website": "http://www.thevillagepup.com/",
    "description": "Dog day care center in La Quinta, California.",
    "cid": "17716873686288046222"
  },
  {
    "name": "The Wellness Center",
    "category": "water-treatment",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44310 Willow Cir",
    "description": "Water filter supplier in La Quinta, California.",
    "cid": "13381902550944461256"
  },
  {
    "name": "The Wellness Center",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44310 Willow Cir",
    "description": "Water filter supplier in La Quinta, California.",
    "cid": "13381902550944461256"
  },
  {
    "name": "Thrive Functional Wellness Center",
    "category": "hormone-therapy-and-mens-health",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 285",
    "website": "https://thrivefunctionalwellness.com/",
    "description": "Wellness center in La Quinta, California.",
    "cid": "18412733603226146386"
  },
  {
    "name": "Thrive Functional Wellness Center",
    "category": "weight-loss-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 285",
    "website": "https://thrivefunctionalwellness.com/",
    "description": "Wellness center in La Quinta, California.",
    "cid": "18412733603226146386"
  },
  {
    "name": "Thrive Functional Wellness Center",
    "category": "nutritionist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 285",
    "website": "https://thrivefunctionalwellness.com/?utm_source=Google&utm_medium=GBP",
    "description": "Wellness center in La Quinta, California.",
    "cid": "18412733603226146386"
  },
  {
    "name": "Thrive Functional Wellness Center",
    "category": "chiropractor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 285",
    "website": "https://thrivefunctionalwellness.com/",
    "description": "Wellness center in La Quinta, California.",
    "cid": "18412733603226146386"
  },
  {
    "name": "Tiffany's Sweet Spot",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78590 CA-111",
    "website": "https://tiffanyssweetspot.com/",
    "description": "Bakery in La Quinta, California.",
    "cid": "1153836239607343434"
  },
  {
    "name": "Toll Brothers at Griffin Ranch",
    "category": "new-home-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54485 Seattle Slew Way",
    "website": "https://www.tollbrothers.com/luxury-homes-for-sale/California/Toll-Brothers-at-Griffin-Ranch?utm_source=Yext&utm_medium=Local+Listings&utm_campaign=Yext+Community+Local+Listings&utm_content=Community+Link&y_source=1_MjA1NzM0ODIyNC03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D",
    "description": "Home builder in La Quinta, California.",
    "cid": "21448377361018495"
  },
  {
    "name": "Toltec Therapy",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78115 Cll Estado #201",
    "website": "https://www.toltectherapy.com/",
    "description": "Psychotherapist in La Quinta, California.",
    "cid": "5373496463071942971"
  },
  {
    "name": "Top Nails & Spa",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79835 CA-111 #103&104",
    "website": "https://topnailandspalaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "1724144452296655580"
  },
  {
    "name": "Torre Nissan",
    "category": "auto-repair-and-tires",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79125 CA-111",
    "website": "https://www.torrenissan.com/",
    "description": "Nissan dealer in La Quinta, California.",
    "cid": "17468576586744241112"
  },
  {
    "name": "Torres Commercial Plumbing",
    "category": "plumber",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45705 Coldbrook Ln",
    "website": "https://www.torrescommercialplumbing.com/",
    "description": "Plumber in La Quinta, California.",
    "cid": "14496518806761406887"
  },
  {
    "name": "Torres Commercial Plumbing",
    "category": "well-septic-and-water-hauling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "45705 Coldbrook Ln",
    "website": "https://www.torrescommercialplumbing.com/",
    "description": "Plumber in La Quinta, California.",
    "cid": "14496518806761406887"
  },
  {
    "name": "Total Vision La Quinta",
    "category": "eyewear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 107",
    "website": "https://totalvisionlaquinta.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "14469081189181123467"
  },
  {
    "name": "Total Vision La Quinta",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 107",
    "website": "https://totalvisionlaquinta.com/",
    "description": "Optometrist in La Quinta, California.",
    "cid": "14469081189181123467"
  },
  {
    "name": "Totally You salon",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 2",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "5803405850076503682"
  },
  {
    "name": "Totally You salon",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79485 CA-111 Ste 2",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "5803405850076503682"
  },
  {
    "name": "Tradition Golf Club",
    "category": "private-country-club",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78505 Avenue 52",
    "website": "http://www.traditiongc.com/",
    "description": "Private golf course in La Quinta, California.",
    "cid": "17247284030547377783"
  },
  {
    "name": "Trevor Jimmy Breen’s Barbershop",
    "category": "barber-and-mens-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Barber shop in La Quinta, California.",
    "cid": "208861697866886427"
  },
  {
    "name": "Trilogy Golf Club",
    "category": "golf-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60-750 Trilogy Pkwy",
    "website": "https://www.mytrilogylaquinta.com/",
    "description": "Retirement community in La Quinta, California.",
    "cid": "3108852420904121205"
  },
  {
    "name": "Trilogy Golf Club",
    "category": "55-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60-750 Trilogy Pkwy",
    "website": "https://www.mytrilogylaquinta.com/",
    "description": "Retirement community in La Quinta, California.",
    "cid": "3108852420904121205"
  },
  {
    "name": "Trilogy Golf Club at La Quinta",
    "category": "public-and-resort-golf",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60151 Trilogy Pkwy",
    "website": "https://www.mytrilogylife.com/laquinta/golf/",
    "description": "Golf club in La Quinta, California.",
    "cid": "14762189579646671102"
  },
  {
    "name": "Trilogy La Quinta Maintenance Association",
    "category": "golf-communities",
    "city": "La Quinta",
    "zip": "92253",
    "street": "60750 Trilogy Pkwy",
    "website": "https://www.mytrilogylaquinta.com/home/",
    "description": "Homeowners' association in La Quinta, California.",
    "cid": "16508342153380336789"
  },
  {
    "name": "Trish's Lashes - Brows & Beauty Studio",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79800 CA-111 #105",
    "website": "https://trishslashes.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "17268866334145895025"
  },
  {
    "name": "Trish's Lashes - Brows & Beauty Studio",
    "category": "lash-and-brow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79800 CA-111 #105",
    "website": "https://trishslashes.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "17268866334145895025"
  },
  {
    "name": "Troy Pro",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 200",
    "website": "https://troypro.com/",
    "description": "Construction company in La Quinta, California.",
    "cid": "485637914550506486"
  },
  {
    "name": "Troy Pro",
    "category": "flooring",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 200",
    "website": "https://troypro.com/",
    "description": "Construction company in La Quinta, California.",
    "cid": "485637914550506486"
  },
  {
    "name": "Troy Pro",
    "category": "tile-and-stone",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 200",
    "website": "https://troypro.com/",
    "description": "Construction company in La Quinta, California.",
    "cid": "485637914550506486"
  },
  {
    "name": "Troy Pro",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 200",
    "website": "https://troypro.com/",
    "description": "Construction company in La Quinta, California.",
    "cid": "485637914550506486"
  },
  {
    "name": "Troy Pro",
    "category": "concrete-and-foundation-repair",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 200",
    "website": "https://troypro.com/",
    "description": "Construction company in La Quinta, California.",
    "cid": "485637914550506486"
  },
  {
    "name": "Troy Pro",
    "category": "demolition-and-excavation",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78015 Main St Ste 200",
    "website": "https://troypro.com/",
    "description": "Construction company in La Quinta, California.",
    "cid": "485637914550506486"
  },
  {
    "name": "Tub & Tile Doctor",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54280 Avenida Juarez",
    "description": "General contractor in La Quinta, California.",
    "cid": "10101870491134628392"
  },
  {
    "name": "Tub & Tile Doctor",
    "category": "tile-and-stone",
    "city": "La Quinta",
    "zip": "92253",
    "street": "54280 Avenida Juarez",
    "description": "General contractor in La Quinta, California.",
    "cid": "10101870491134628392"
  },
  {
    "name": "Tutti Frutti Frozen Yogurt - La Quinta",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79845 CA-111 #103",
    "description": "Frozen yogurt shop in La Quinta, California.",
    "cid": "4950580127861179757"
  },
  {
    "name": "TY Healing Center",
    "category": "acupuncture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78341 CA-111",
    "website": "https://www.tyhealingacu.com/",
    "description": "Acupuncturist in La Quinta, California.",
    "cid": "5162783094585751169"
  },
  {
    "name": "UCR Health - La Quinta",
    "category": "pediatrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 Suite 102",
    "website": "https://www.ucrhealth.org/",
    "description": "Pediatrician in La Quinta, California.",
    "cid": "4832847341135430007"
  },
  {
    "name": "Ulta Beauty",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78825, 78825 CA-111",
    "website": "https://www.ulta.com/stores/la-quinta-ca-1314",
    "description": "Cosmetics store in La Quinta, California.",
    "cid": "4220311880130650968"
  },
  {
    "name": "Uptown Escrow Services, Inc.",
    "category": "title-and-escrow",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78370 CA-111 Ste 290",
    "website": "https://uptownescrow.com/",
    "description": "Escrow service in La Quinta, California.",
    "cid": "18153291498800315336"
  },
  {
    "name": "US Taekwondo Team (USTT)",
    "category": "martial-arts",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79740 CA-111 Ste A102",
    "website": "http://www.ustt.us/",
    "description": "Taekwondo school in La Quinta, California.",
    "cid": "17138134175242586332"
  },
  {
    "name": "V Nails",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111",
    "website": "http://vnailslaquinta.com/",
    "description": "Nail salon in La Quinta, California.",
    "cid": "3932268064761572559"
  },
  {
    "name": "Vacanza Stays",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47120 Dune Palms Rd #105",
    "website": "https://vacanzastays.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "16133927756870449451"
  },
  {
    "name": "Valencia Electric",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51535 Avenida Bermudas",
    "description": "Electrician in La Quinta, California.",
    "cid": "3339274881450098502"
  },
  {
    "name": "Valencia Electric",
    "category": "outdoor-lighting",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51535 Avenida Bermudas",
    "description": "Electrician in La Quinta, California.",
    "cid": "3339274881450098502"
  },
  {
    "name": "Valerie Valero",
    "category": "womens-health-and-fertility",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79200 Corporate Centre Dr Suite 201",
    "description": "Obstetrician-gynecologist in La Quinta, California.",
    "cid": "12129939575061947702"
  },
  {
    "name": "Valley Veterinary Urgent Care & La Quinta Pet Hospital",
    "category": "veterinarian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78555 CA-111",
    "website": "http://lqpethospital.com/",
    "description": "Veterinarian in La Quinta, California.",
    "cid": "2436696670819248062"
  },
  {
    "name": "Valleywide Plumbing Services",
    "category": "plumber",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79405 CA-111 Ste 9-480",
    "description": "Plumber in La Quinta, California.",
    "cid": "2500787043293415432"
  },
  {
    "name": "Valpak",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://www.valpak.com/",
    "description": "Advertising agency in La Quinta, California.",
    "cid": "8756462418657108283"
  },
  {
    "name": "Vance Builders",
    "category": "kitchen-and-bath-remodeling",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Construction company in La Quinta, California.",
    "cid": "11114521780756024505"
  },
  {
    "name": "Vance Builders",
    "category": "cabinetry-and-built-ins",
    "city": "La Quinta",
    "zip": "92253",
    "description": "Construction company in La Quinta, California.",
    "cid": "11114521780756024505"
  },
  {
    "name": "VARE Properties",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78140 Calle Tampico #103",
    "website": "http://www.vareproperties.com/",
    "description": "Vacation home rental agency in La Quinta, California.",
    "cid": "12169086038603412103"
  },
  {
    "name": "VCA All Creatures Animal Hospital",
    "category": "veterinarian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-267 CA-111",
    "website": "https://vcahospitals.com/all-creatures-ca",
    "description": "Veterinarian in La Quinta, California.",
    "cid": "8087394828553387858"
  },
  {
    "name": "VCA Village Park Animal Hospital",
    "category": "veterinarian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51230 Eisenhower Dr",
    "website": "https://vcahospitals.com/village-park-ca",
    "description": "Veterinarian in La Quinta, California.",
    "cid": "5837018903645820512"
  },
  {
    "name": "VCA Village Park Animal Hospital",
    "category": "pet-grooming",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51230 Eisenhower Dr",
    "website": "https://vcahospitals.com/village-park-ca",
    "description": "Veterinarian in La Quinta, California.",
    "cid": "5837018903645820512"
  },
  {
    "name": "VCA Village Park Animal Hospital",
    "category": "pet-boarding-and-daycare",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51230 Eisenhower Dr",
    "website": "https://vcahospitals.com/village-park-ca",
    "description": "Veterinarian in La Quinta, California.",
    "cid": "5837018903645820512"
  },
  {
    "name": "Vein Specialist Institute",
    "category": "vein-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78100 Main St #208",
    "website": "https://ezveins.com/",
    "description": "Doctor in La Quinta, California.",
    "cid": "11719218602327747029"
  },
  {
    "name": "Vetco Vaccination Clinic",
    "category": "veterinarian",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78720 CA-111",
    "website": "https://stores.petco.com/ca/laquinta/vaccinations-laquinta-ca-1152.html",
    "description": "Veterinarian in La Quinta, California.",
    "cid": "10752726064168868367"
  },
  {
    "name": "Village Peddler",
    "category": "bike-and-e-bike-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St #2D",
    "website": "https://villagepeddlerlq.com/",
    "description": "Bicycle rental service in La Quinta, California.",
    "cid": "6061117756980606955"
  },
  {
    "name": "Vintage Electric",
    "category": "electrician",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47350 Dune Palms Rd #116",
    "website": "http://vintageelectric.us/electricians-in-la-quinta/",
    "description": "Electrician in La Quinta, California.",
    "cid": "13072347833363605604"
  },
  {
    "name": "Virginia Klair",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78560 CA-111",
    "description": "Ophthalmology clinic in La Quinta, California.",
    "cid": "14185607207805831819"
  },
  {
    "name": "Vons",
    "category": "meal-prep-and-grocery-delivery",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-271 CA-111",
    "website": "https://local.vons.com/ca/la-quinta/78-271-state-hwy-111.html",
    "description": "Grocery store in La Quinta, California.",
    "cid": "17308250567496308889"
  },
  {
    "name": "Vons Bakery",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-271 CA-111",
    "website": "https://local.vons.com/ca/la-quinta/78-271-state-hwy-111/bakery.html",
    "description": "Bakery in La Quinta, California.",
    "cid": "517956384024007392"
  },
  {
    "name": "Vons Floral",
    "category": "florist",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-271 CA-111",
    "website": "https://local.vons.com/ca/la-quinta/78-271-state-hwy-111/floral.html",
    "description": "Florist in La Quinta, California.",
    "cid": "1661838996054667866"
  },
  {
    "name": "VYP Real Estate & Associates",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-401 CA-111 Ste G",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5613124424127763292"
  },
  {
    "name": "VYP Real Estate & Associates",
    "category": "lots-and-land",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-401 CA-111 Ste G",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "5613124424127763292"
  },
  {
    "name": "Walgreens Photo",
    "category": "passport-and-visa-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "47900 Washington St",
    "website": "https://www.walgreens.com/locator/walgreens-47900+washington+st-la+quinta-ca-92253/id=7765",
    "description": "Passport photo processor in La Quinta, California.",
    "cid": "4971735344652145322"
  },
  {
    "name": "Walmart Auto Care Center",
    "category": "auto-repair-and-tires",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 CA-111",
    "website": "https://www.walmart.com/store/1805-la-quinta-ca/auto-care-center/?veh=seo_loc",
    "description": "Oil change service in La Quinta, California.",
    "cid": "1419183141861890094"
  },
  {
    "name": "Walmart Bakery",
    "category": "bakery-and-cake-designer",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 CA-111",
    "website": "https://www.walmart.com/store/1805-la-quinta-ca/bakery/?veh=seo_loc",
    "description": "Bakery in La Quinta, California.",
    "cid": "15506958321713512470"
  },
  {
    "name": "Walmart Garden Center",
    "category": "plant-nursery-and-plant-service",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 Us Hwy 111",
    "website": "https://www.walmart.com/store/1805-la-quinta-ca/patio-garden-services/?veh=seo_loc",
    "description": "Garden center in La Quinta, California.",
    "cid": "10301836049771670831"
  },
  {
    "name": "Walmart Garden Center",
    "category": "outdoor-furniture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 Us Hwy 111",
    "website": "https://www.walmart.com/store/1805-la-quinta-ca/patio-garden-services/?veh=seo_loc",
    "description": "Garden center in La Quinta, California.",
    "cid": "10301836049771670831"
  },
  {
    "name": "Walmart Garden Center",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 Us Hwy 111",
    "website": "https://www.walmart.com/store/1805-la-quinta-ca/patio-garden-services/?veh=seo_loc",
    "description": "Garden center in La Quinta, California.",
    "cid": "10301836049771670831"
  },
  {
    "name": "Walmart Supercenter",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 CA-111",
    "website": "https://www.walmart.com/store/1805-la-quinta-ca/?veh=seo_loc",
    "description": "Department store in La Quinta, California.",
    "cid": "122040334046863708"
  },
  {
    "name": "Walmart Vision & Glasses",
    "category": "eyewear",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 Us Hwy 111",
    "website": "https://www.walmart.com/store/1805-la-quinta-ca/vision-center?veh=seo_loc",
    "description": "Optician in La Quinta, California.",
    "cid": "15668401152188148651"
  },
  {
    "name": "Walmart Vision & Glasses",
    "category": "eye-care-and-lasik",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79295 Us Hwy 111",
    "website": "https://www.walmart.com/store/1805-la-quinta-ca/vision-center",
    "description": "Optician in La Quinta, California.",
    "cid": "15668401152188148651"
  },
  {
    "name": "WBA Insurance Agency",
    "category": "life-and-long-term-care-insurance",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51025 Avenida Mendoza Ste 101",
    "website": "https://wbainsurance.com/contact/la-quinta-ca-insurance/",
    "description": "Insurance agency in La Quinta, California.",
    "cid": "11241526358450946663"
  },
  {
    "name": "Wellness Massage",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79800 CA-111 #106",
    "website": "https://wellnessmassageca.com/",
    "description": "Massage spa in La Quinta, California.",
    "cid": "2862812348465568013"
  },
  {
    "name": "Wellness Massage",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79800 CA-111 #106",
    "website": "https://wellnessmassageca.com/",
    "description": "Massage spa in La Quinta, California.",
    "cid": "2862812348465568013"
  },
  {
    "name": "Wellspring Counseling Center",
    "category": "therapy-and-counseling",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-370 CA-111 #215",
    "website": "http://thewellspringcounseling.com/",
    "description": "Mental health clinic in La Quinta, California.",
    "cid": "15988094223544552229"
  },
  {
    "name": "Wendy Herrera hair stylist",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79430 CA-111 #105",
    "description": "Hair salon in La Quinta, California.",
    "cid": "1832579766871988843"
  },
  {
    "name": "White Sands Management and Real Estate",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "16074603342533070710"
  },
  {
    "name": "White Sands Management and Real Estate",
    "category": "realtor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St",
    "description": "Real estate agency in La Quinta, California.",
    "cid": "16074603342533070710"
  },
  {
    "name": "Will Power Solar",
    "category": "solar-and-batteries",
    "city": "La Quinta",
    "zip": "92253",
    "website": "https://willpower-solar.com/",
    "description": "Solar energy company in La Quinta, California.",
    "cid": "1252149043863409939"
  },
  {
    "name": "Willetts Design & Associates",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "51555 Desert Club Dr",
    "website": "https://willettsdesign.com/",
    "description": "Interior designer in La Quinta, California.",
    "cid": "8445483023219969174"
  },
  {
    "name": "Window Film Depot - Home & Commercial Window Tint",
    "category": "window-cleaning",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78710 Maracas Ct",
    "website": "https://www.windowfilmdepot.com/locations/california/palm-springs/",
    "description": "Window tinting service in La Quinta, California.",
    "cid": "6624807883038717873"
  },
  {
    "name": "Window Film Depot - Home & Commercial Window Tint",
    "category": "painting-and-wall-finishes",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78710 Maracas Ct",
    "website": "https://www.windowfilmdepot.com/locations/california/palm-springs/",
    "description": "Window tinting service in La Quinta, California.",
    "cid": "6624807883038717873"
  },
  {
    "name": "Window Film Depot - Home & Commercial Window Tint",
    "category": "window-coverings-shades-and-tint",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78710 Maracas Ct",
    "website": "https://www.windowfilmdepot.com/locations/california/palm-springs/",
    "description": "Window tinting service in La Quinta, California.",
    "cid": "6624807883038717873"
  },
  {
    "name": "Window Film Depot - Home & Commercial Window Tint",
    "category": "window-tint-ppf-and-wraps",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78710 Maracas Ct",
    "website": "https://www.windowfilmdepot.com/locations/california/palm-springs/",
    "description": "Window tinting service in La Quinta, California.",
    "cid": "6624807883038717873"
  },
  {
    "name": "Wondercuts Inc",
    "category": "hair-salon-and-blowout-bar",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79255 CA-111 #3",
    "website": "http://www.deserthairsalon.com/",
    "description": "Hair salon in La Quinta, California.",
    "cid": "2384306694128325923"
  },
  {
    "name": "World Class Casino Entertainment",
    "category": "party-rentals-and-decor",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-480 CA-111",
    "website": "http://www.worldclassce.com/",
    "description": "Party equipment rental service in La Quinta, California.",
    "cid": "3155250108350735006"
  },
  {
    "name": "World Market",
    "category": "outdoor-furniture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78983 CA-111",
    "website": "https://www.worldmarket.com/stores/store?id=CP334",
    "description": "Furniture store in La Quinta, California.",
    "cid": "6663269676160726012"
  },
  {
    "name": "World Market",
    "category": "furniture-rugs-and-antiques",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78983 CA-111",
    "website": "https://www.worldmarket.com/stores/store?id=CP334",
    "description": "Furniture store in La Quinta, California.",
    "cid": "6663269676160726012"
  },
  {
    "name": "World Market",
    "category": "lighting-showroom",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78983 CA-111",
    "website": "https://www.worldmarket.com/stores/store?id=CP334",
    "description": "Furniture store in La Quinta, California.",
    "cid": "6663269676160726012"
  },
  {
    "name": "World Taekwondo Center",
    "category": "martial-arts",
    "city": "La Quinta",
    "zip": "92253",
    "street": "44155 Jefferson St",
    "description": "Martial arts school in La Quinta, California.",
    "cid": "5039023252076863770"
  },
  {
    "name": "WW Studio La Quinta",
    "category": "weight-loss-clinic",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78995 CA-111 Ste 8",
    "website": "https://www.weightwatchers.com/us/find-a-workshop/1180730/ww-studio-la-quinta-la-quinta-ca",
    "description": "Weight loss service in La Quinta, California.",
    "cid": "6588036819644672067"
  },
  {
    "name": "YES PLEASE",
    "category": "brunch",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 100",
    "website": "http://yespleaselaquinta.com/",
    "description": "Cafe in La Quinta, California.",
    "cid": "6649569731638017662"
  },
  {
    "name": "YES PLEASE",
    "category": "coffee-shop",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78065 Main St Ste 100",
    "website": "http://yespleaselaquinta.com/",
    "description": "Cafe in La Quinta, California.",
    "cid": "6649569731638017662"
  },
  {
    "name": "YogaSix",
    "category": "yoga",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79070 CA-111 Ste 101",
    "description": "Yoga studio in La Quinta, California.",
    "cid": "1212900013221343784"
  },
  {
    "name": "Yogurt Island U-Create",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78447 CA-111 Ste B",
    "description": "Frozen yogurt shop in La Quinta, California.",
    "cid": "17174194255208794529"
  },
  {
    "name": "Yogurtland La Quinta",
    "category": "ice-cream-and-chocolatier",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79174 CA-111 #103",
    "website": "https://www.yogurtland.com/locations/view/1285",
    "description": "Frozen yogurt shop in La Quinta, California.",
    "cid": "10639176658305892242"
  },
  {
    "name": "Yôr Elegance Spa",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-060 Cll Estado",
    "website": "https://yorelegancespa.com/",
    "description": "Spa in La Quinta, California.",
    "cid": "15153003068792727153"
  },
  {
    "name": "Yôr Elegance Spa",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-060 Cll Estado",
    "website": "https://yorelegancespa.com/",
    "description": "Spa in La Quinta, California.",
    "cid": "15153003068792727153"
  },
  {
    "name": "YOUR Community Management",
    "category": "property-management",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79175 Shadow Trail",
    "description": "Property management company in La Quinta, California.",
    "cid": "16263647988640340276"
  },
  {
    "name": "Your Design World",
    "category": "marketing-and-web-design",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78905 Vía Trieste",
    "website": "http://www.yourdesignworld.com/",
    "description": "Website designer in La Quinta, California.",
    "cid": "4004523328613731044"
  },
  {
    "name": "YUJUN SPA",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "77935 Calle Tampico Ste 104&105",
    "website": "http://www.yujunspa.com/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "4753936669700040340"
  },
  {
    "name": "Yun Therapy",
    "category": "acupuncture",
    "city": "La Quinta",
    "zip": "92253",
    "street": "79440 Corporate Centre Dr Ste 111A",
    "website": "https://www.yuntherapy.com/",
    "description": "Acupuncture clinic in La Quinta, California.",
    "cid": "547689974639751551"
  },
  {
    "name": "Z Davidson Golf & Resort Properties",
    "category": "appraiser",
    "city": "La Quinta",
    "zip": "92253",
    "street": "80884 Via Puerta Azul",
    "website": "http://zdavidsongolf.com/",
    "description": "Appraiser in La Quinta, California.",
    "cid": "15318775781383176382"
  },
  {
    "name": "Zen 2 Nails",
    "category": "nail-salon",
    "city": "La Quinta",
    "zip": "92253",
    "street": "50855 Washington St Ste 2A",
    "website": "http://zen2nailslaquinta.com/",
    "description": "Beauty salon in La Quinta, California.",
    "cid": "5879605087514646721"
  },
  {
    "name": "ZX Care Center Massage",
    "category": "massage",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-900 Avenue 47 Ste 111",
    "website": "https://zxcarecebternassage.netlify.app/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "13737825811217919076"
  },
  {
    "name": "ZX Care Center Massage",
    "category": "spa",
    "city": "La Quinta",
    "zip": "92253",
    "street": "78-900 Avenue 47 Ste 111",
    "website": "https://zxcarecebternassage.netlify.app/",
    "description": "Massage therapist in La Quinta, California.",
    "cid": "13737825811217919076"
  }
];
