// La Quinta business directory: free listings.
// Source: Google Business Profiles pulled through DataForSEO, Dec 5 and Dec 6, 2026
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

export const DIRECTORY_UPDATED = '2026-12-07';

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
  }
];
