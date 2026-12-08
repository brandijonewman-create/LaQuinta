// La Quinta business directory: free listings.
// Source: Google Business Profiles pulled through DataForSEO, Dec 5 to Dec 8, 2026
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
  }
];
