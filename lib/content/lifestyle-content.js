// Editorial golf lifestyle pages. Freely readable, not lead gated (top of
// the SEO funnel). Every fact is linked inline to its source and logged in
// the hub at claude/la-quinta/fact-check-2026-12-08-lifestyle.md.
//
// A section body is either a plain string or an array of parts, where a
// part is a string or { text, href } for an inline link.

const SRC = {
  golfpassOverseed: 'https://www.golfpass.com/travel-advisor/articles/fall-isnt-always-the-best-time-to-flock-to-desert-golf-destinations-where-the-courses-overseed',
  pgaWestOverseed: 'https://www.pgawest.com/our-story/announcements/overseed-information?S=L',
  pgaTour: 'https://www.pgatour.com/article/news/latest/2026/11/23/palo-alto-networks-welcomed-as-pga-tour-challenger-series-event-title-sponsor-la-quinta',
  pgaWest: 'https://www.pgawest.com/',
  rancho: 'https://rancholaquinta.com/Staging/Experiences',
  lqcc: 'https://www.lqcc.org/membership',
  andalusia: 'https://www.businesswire.com/news/home/20200226005805/en/Andalusia-Country-Club-Debuts-Property-wide-Renovations-Announces',
  hideaway: 'https://discoverylandco.com/communities/hideaway/',
  madison: 'https://discoverylandco.com/communities/madison/',
  silverrock: 'https://laquintaca.gov/business/economic-development/silverrock-resort-development',
};

export const LIFESTYLE_PAGES = {
  'la-quinta-golf-season': {
    title: 'The La Quinta Golf Season',
    tagline: 'How a golf year runs in La Quinta, from fall overseeding to tournament week.',
    metaTitle: 'La Quinta Golf Season: Overseeding, High Season and Tournament Week',
    metaDescription: 'When is golf season in La Quinta? How fall overseeding works, when high season runs and when the PGA Tour comes to PGA West and La Quinta Country Club.',
    heroImage: '/images/lifestyle/golf-season.webp',
    imageAlt: 'Two golfers walking a green desert fairway at sunrise with palms and the Santa Rosa Mountains behind',
    eyebrow: 'La Quinta Lifestyle · The Season',
    published: '2026-12-08',
    intro: [
      'The golf lifestyle in La Quinta follows the calendar of the grass. Desert courses are built on Bermuda grass, which goes dormant in winter, so each fall most courses overseed with ryegrass to keep fairways, tees and greens green for the season, as ',
      { text: 'GolfPass explains', href: SRC.golfpassOverseed },
      '. That one practice sets the rhythm of the year for every golf household in town: a fall pause, a long green high season, and one week in January when the PGA Tour plays its home courses.',
    ],
    sections: [
      {
        heading: 'Fall: overseeding sets up the year',
        body: [
          'Desert courses typically overseed in early fall and close anywhere from two weeks to two months, according to ',
          { text: 'GolfPass', href: SRC.golfpassOverseed },
          ', which quotes an estimate that two-thirds of Coachella Valley courses close at some point in October. A past PGA WEST schedule shows how one club staggers the work: its ',
          { text: '2013 overseed notice', href: SRC.pgaWestOverseed },
          ' closed courses one after another from September 30 through late October, reopened them through November, and kept carts on the paths for three to four weeks after each reopening. Dates change every year, so ask your club for its current overseed calendar before you book a fall visit or a closing.',
        ],
      },
      {
        heading: 'Winter and spring: high season',
        body: [
          'Once the ryegrass is in, the desert plays green against brown rough, the look GolfPass calls "brown-on-green." ',
          { text: 'GolfPass', href: SRC.golfpassOverseed },
          ' puts the desert high season at January through April. For a buyer, a high season visit shows a community in full swing.',
        ],
      },
      {
        heading: 'January: tournament week',
        body: [
          'La Quinta hosts a PGA Tour event every January. The ',
          { text: 'PGA Tour lists', href: SRC.pgaTour },
          ' The American Express for January 21 to 24, 2027, on the PGA West Pete Dye Stadium Course, the PGA West Nicklaus Tournament Course and La Quinta Country Club. It is one of only two PGA Tour events with a pro-am, where amateurs play alongside the pros, and the Tour says the event has raised more than $68 million for charitable causes. From 2028, Palo Alto Networks becomes title sponsor and the event joins the new PGA Tour Challenger Series. Our ',
          { text: 'tournament briefing', href: '/blog/la-quinta-pga-tour-event-palo-alto-networks-2028' },
          ' covers what changes.',
        ],
      },
      {
        heading: 'Plan your golf year',
        body: [
          'Four questions shape a La Quinta golf year: when your club overseeds, which weeks your home course is closed, how tournament week affects member play if you live at a host club, and which months you plan to be in residence. Ask the club directly, and compare the communities on our ',
          { text: 'golf clubs page', href: '/golf-clubs' },
          '.',
        ],
      },
    ],
    faqs: [
      {
        q: 'When is golf season in La Quinta?',
        a: 'GolfPass puts desert high season at January through April. Courses overseed in early fall, so most are green and fully open from late fall through spring. Check with your club for current dates.',
      },
      {
        q: 'Why do La Quinta golf courses close in the fall?',
        a: 'For overseeding. Desert courses grow Bermuda grass, which goes dormant in winter, so clubs seed ryegrass in early fall. GolfPass reports closures of two weeks to two months.',
      },
      {
        q: 'When is the PGA Tour event in La Quinta?',
        a: 'The PGA Tour lists The American Express for January 21 to 24, 2027, on the PGA West Pete Dye Stadium Course, the PGA West Nicklaus Tournament Course and La Quinta Country Club.',
      },
    ],
    related: [
      { label: 'PGA West', href: '/communities/pga-west' },
      { label: 'La Quinta Country Club', href: '/communities/la-quinta-country-club' },
      { label: 'Private Club Life in La Quinta', href: '/lifestyle/private-club-life' },
    ],
  },

  'private-club-life': {
    title: 'Private Club Life in La Quinta',
    tagline: 'Golf groups, racquet courts, fitness and a full social calendar, all inside the gate.',
    metaTitle: 'Private Club Life in La Quinta: What Membership Looks Like Day to Day',
    metaDescription: 'What private club life in La Quinta looks like: golf groups and tournaments, tennis and pickleball, fitness, clubhouse dining and the social calendar at Rancho La Quinta, La Quinta Country Club, PGA West and more.',
    heroImage: '/images/lifestyle/private-club-life.webp',
    imageAlt: 'A stone clubhouse patio set for dinner at sunset, overlooking a golf green, a lake and pickleball courts below the Santa Rosa Mountains',
    eyebrow: 'La Quinta Lifestyle · The Club',
    published: '2026-12-08',
    intro: [
      'For many La Quinta households, the private club is the center of the golf lifestyle. The morning is golf, the afternoon is pickleball, a class or the pool, and the evening is the clubhouse patio. Each club defines membership its own way, so the best way to understand club life is to look at what the clubs themselves say they offer.',
    ],
    sections: [
      {
        heading: 'A full day at the club',
        body: [
          'Rancho La Quinta shows how much a single club can hold. Its ',
          { text: 'experiences page', href: SRC.rancho },
          ' lists two 18-hole championship courses, one by Robert Trent Jones Jr. and one by Jerry Pate, nine tennis courts including a sunken stadium court, eight pickleball courts, bocce, and dedicated spaces for yoga, Pilates and aerobics. The Main Clubhouse serves lunch and dinner with patio views of the Jones course, and the RLQ Circles program brings members together around shared interests.',
        ],
      },
      {
        heading: 'Golf groups and the social calendar',
        body: [
          'At La Quinta Country Club, one of the three host courses of the January PGA Tour event, the ',
          { text: 'membership page', href: SRC.lqcc },
          ' describes weekly golf groups, club tournaments and extensive practice facilities, alongside a fitness center, pickleball, card games, curated day trips, a speaker series and small group gatherings. The club offers three categories, Regular Golf, Junior Executive (up to 50 years) and Social, and states that membership and homeownership on the property are independent of one another.',
        ],
      },
      {
        heading: 'Sports clubs beyond the golf course',
        body: [
          'PGA West lists four private member courses on its ',
          { text: 'home page', href: SRC.pgaWest },
          ': Pete Dye Citrus, the Jack Nicklaus Private Course, the Tom Weiskopf Private Course and the Arnold Palmer Private Course, plus a Sports Club and a dedicated dog park for members. At Andalusia Country Club, a ',
          { text: '2020 club announcement', href: SRC.andalusia },
          ' describes a Rees Jones course and a Sports Club with fitness, tennis, pickleball and bocce. Amenities change over time, so check with the club for current details.',
        ],
      },
      {
        heading: 'Members-only enclaves',
        body: [
          'At the most private end, the club and the community are one and the same. ',
          { text: 'The Hideaway', href: SRC.hideaway },
          ' is a members-only club on 600 acres with the Santa Rosa Mountains as its backdrop. ',
          { text: 'The Madison Club', href: SRC.madison },
          ' pairs Tom Fazio golf with residences that include clubhouse suites. Our community guides to ',
          { text: 'The Hideaway', href: '/communities/the-hideaway' },
          ' and ',
          { text: 'The Madison Club', href: '/communities/the-madison-club' },
          ' go deeper.',
        ],
      },
      {
        heading: 'Questions to ask any club',
        body: [
          'Is membership tied to owning a home in the community? Which categories are open, and is there a wait list? Which racquet, fitness and social programs come with each category? How does the club handle overseeding and, at host clubs, tournament week? Our guide to ',
          { text: 'club membership styles', href: '/blog/club-membership-styles' },
          ' explains how access works at different kinds of clubs.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you have to own a home to join La Quinta Country Club?',
        a: 'La Quinta Country Club states that membership and homeownership on the property are independent of one another. It offers Regular Golf, Junior Executive (up to 50 years) and Social categories.',
      },
      {
        q: 'Which La Quinta clubs have pickleball?',
        a: 'Rancho La Quinta lists eight pickleball courts, La Quinta Country Club lists pickleball among its amenities, and a 2020 Andalusia announcement lists pickleball in its Sports Club. Check with each club for current details.',
      },
      {
        q: 'How many private courses does PGA West have?',
        a: 'PGA West lists four private member courses: Pete Dye Citrus, the Jack Nicklaus Private Course, the Tom Weiskopf Private Course and the Arnold Palmer Private Course.',
      },
    ],
    related: [
      { label: 'Rancho La Quinta Country Club', href: '/communities/rancho-la-quinta-country-club' },
      { label: 'Andalusia Country Club', href: '/communities/andalusia-country-club' },
      { label: 'Resort and Public Golf in La Quinta', href: '/lifestyle/resort-and-public-golf' },
    ],
  },

  'resort-and-public-golf': {
    title: 'Resort and Public Golf in La Quinta',
    tagline: 'Tournament courses, a city course and a golf academy, open to every golfer in town.',
    metaTitle: 'Resort and Public Golf in La Quinta: PGA West Resort Courses and SilverRock',
    metaDescription: 'Where to play golf in La Quinta without a membership: the five PGA West resort courses, including the Pete Dye Stadium Course, and the Arnold Palmer Classic Course at SilverRock.',
    heroImage: '/images/lifestyle/resort-and-public-golf.webp',
    imageAlt: 'A golfer on the tee of a desert island-green hole at golden hour with palms and the Santa Rosa Mountains behind',
    eyebrow: 'La Quinta Lifestyle · Play',
    published: '2026-12-08',
    intro: [
      'Every golfer who tees it up in La Quinta is living the golf lifestyle, member or not. The city has tournament courses you can book as a resort guest, a public course on city land, and a full golf academy. For visitors and for buyers testing out a community before they join, this is where the La Quinta golf year starts.',
    ],
    sections: [
      {
        heading: 'The PGA West resort courses',
        body: [
          'PGA West lists five resort courses on its ',
          { text: 'home page', href: SRC.pgaWest },
          ': the Pete Dye Stadium Course, the Pete Dye Mountain Course, the Pete Dye Dunes Course, the Jack Nicklaus Tournament Course and the Greg Norman Course. Across its nine courses the designers are Pete Dye, Jack Nicklaus, Greg Norman, Arnold Palmer and Tom Weiskopf. The resort side also offers a Golf Academy, The Performance Lab, indoor golf and club rentals. Check with PGA West for current booking rules and rates.',
        ],
      },
      {
        heading: 'Play the tournament courses',
        body: [
          'Two of those resort courses are PGA Tour venues. The ',
          { text: 'PGA Tour lists', href: SRC.pgaTour },
          ' the PGA West Pete Dye Stadium Course and the PGA West Nicklaus Tournament Course, with La Quinta Country Club, as the host courses for The American Express, January 21 to 24, 2027. Booking one puts you on the same holes the pros play that week.',
        ],
      },
      {
        heading: 'SilverRock: the city course',
        body: [
          'The ',
          { text: 'City of La Quinta', href: SRC.silverrock },
          ' describes the Arnold Palmer Classic Course at SilverRock Resort as a tournament golf course open to the public, on a 525-acre parcel the La Quinta Redevelopment Agency bought in 2002. It was home to the PGA Tour’s Bob Hope Classic from 2008 to 2011, and the city lists a 140-room luxury hotel and a 200-room lifestyle hotel as planned for the site.',
        ],
      },
      {
        heading: 'Book around the season',
        body: [
          'Resort and public courses overseed in the fall like every desert course, so time a fall trip with their posted closure dates. Our guide to ',
          { text: 'the La Quinta golf season', href: '/lifestyle/la-quinta-golf-season' },
          ' covers overseeding, high season and tournament week.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can the public play the PGA West Stadium Course?',
        a: 'PGA West lists the Pete Dye Stadium Course as one of its five resort courses. Check with PGA West for current booking rules, rates and any overseed or tournament closures.',
      },
      {
        q: 'Is there a city-owned golf course in La Quinta?',
        a: 'The City of La Quinta describes the Arnold Palmer Classic Course at SilverRock Resort as open to the public, on land the La Quinta Redevelopment Agency bought in 2002.',
      },
      {
        q: 'How many golf courses does PGA West have?',
        a: 'PGA West lists nine courses: five resort courses and four private member courses, designed by Pete Dye, Jack Nicklaus, Greg Norman, Arnold Palmer and Tom Weiskopf.',
      },
    ],
    related: [
      { label: 'PGA West', href: '/communities/pga-west' },
      { label: 'The La Quinta Golf Season', href: '/lifestyle/la-quinta-golf-season' },
      { label: 'Private Club Life in La Quinta', href: '/lifestyle/private-club-life' },
    ],
  },
};

export function getLifestylePage(slug) {
  return LIFESTYLE_PAGES[slug] || null;
}

export function getLifestyleSlugs() {
  return Object.keys(LIFESTYLE_PAGES);
}
