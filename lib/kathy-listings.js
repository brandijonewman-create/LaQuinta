// Kathy Schowe's current La Quinta listings, shown on /homes-for-sale
// (Brandi Jo, by voice, Dec 16, 2026: "let's use Kathy's listings for that").
//
// Source: Kathy's agent page and each listing page on
// californialifestylerealty.com (Desert Area MLS data via iHomefinder,
// updated Dec 16, 2026, 4:25 a.m. PT). Prices and status change: recheck
// every listing against her agent page before each refresh, and update
// CHECKED_ON. Under-contract and sold listings stay off this page.
// Photos load from the listing's own MLS photo; credit California
// Lifestyle Realty. Never an AI image of a listing.
// Prices are kept here for upkeep only and are not shown on the page
// (Brandi Jo, Dec 16, 2026: a wrong price hurts; Kathy's page has the live one).

export const CHECKED_ON = '2026-12-16';
export const CHECKED_ON_LABEL = 'December 16, 2026';

export const AGENT_PAGE = 'https://californialifestylerealty.com/KathySchowe';

const DETAIL = 'https://californialifestylerealty.com/homes-for-sale-details';

export const kathyListings = [
  {
    mls: '219156938',
    address: '48771 San Vicente Street',
    price: 2798000,
    beds: 3,
    baths: '3',
    sqft: 2772,
    type: 'Single-family home',
    neighborhood: 'La Quinta Country Club, Golf Estates',
    golf: 'On the course',
    highlight: 'On the 15th fairway, a par 3 at La Quinta Country Club, with mountain views, a private pool and spa, and a cabana with an outdoor kitchen.',
    photo: 'https://cdn.resize.sparkplatform.com/gps/1280x960/true/20261206191540537432000000-o.jpg',
    url: `${DETAIL}/48771-SAN-VICENTE-STREET-LA-QUINTA-CA-92253/219156938/19/`,
  },
  {
    mls: '219156401',
    address: '78224 San Timoteo Street',
    price: 2287000,
    beds: 4,
    baths: '5 full, 1 half',
    sqft: 3309,
    type: 'Single-family home',
    neighborhood: 'La Quinta Country Club, Golf Estates',
    golf: 'On the course',
    highlight: 'Custom estate overlooking the 13th and 14th fairways, with a private pool and spa and mountain views.',
    photo: 'https://cdn.resize.sparkplatform.com/gps/1280x960/true/20261121165238973977000000-o.jpg',
    url: `${DETAIL}/78224-SAN-TIMOTEO-STREET-LA-QUINTA-CA-92253/219156401/19/`,
  },
  {
    mls: '219155450',
    address: '49920 Coachella Drive',
    price: 975000,
    beds: 3,
    baths: '3',
    sqft: 2215,
    type: 'Condo',
    neighborhood: 'La Quinta Country Club, Golf Estates',
    golf: 'On the course',
    highlight: 'Remodeled single-level condo with views of several fairways near the 6th green, plus a two-car garage and a golf cart garage.',
    photo: 'https://cdn.resize.sparkplatform.com/gps/1280x960/true/20261104160010048016000000-o.jpg',
    url: `${DETAIL}/49920-COACHELLA-DRIVE-LA-QUINTA-CA-92253/219155450/19/`,
  },
  {
    mls: '219150082',
    address: '78007 Lago Drive',
    price: 932000,
    beds: 3,
    baths: '3',
    sqft: 2365,
    type: 'Condo',
    neighborhood: 'La Quinta Country Club, Lago La Quinta',
    golf: 'Inside the club gates',
    highlight: 'Upgraded condo with lake, fountain and Santa Rosa Mountain views, in a gated enclave with three pools and spas.',
    photo: 'https://cdn.resize.sparkplatform.com/gps/1280x960/true/20260708204351897633000000-o.jpg',
    url: `${DETAIL}/78007-LAGO-DRIVE-LA-QUINTA-CA-92253/219150082/19/`,
  },
  {
    mls: '219153264',
    address: '49910 Lago Drive',
    price: 877000,
    beds: 3,
    baths: '3',
    sqft: 2296,
    type: 'Condo',
    neighborhood: 'La Quinta Country Club, Lago La Quinta',
    golf: 'Inside the club gates',
    highlight: 'Remodeled single-level corner condo with mountain views and a kitchen built for entertaining.',
    photo: 'https://cdn.resize.sparkplatform.com/gps/1280x960/true/20260925172651028722000000-o.jpg',
    url: `${DETAIL}/49910-LAGO-DRIVE-LA-QUINTA-CA-92253/219153264/19/`,
  },
  {
    mls: '219153767',
    address: '49430 Avenida Club La Quinta',
    price: 797000,
    beds: 2,
    baths: '2',
    sqft: 2273,
    type: 'Condo',
    neighborhood: 'La Quinta Country Club, Club La Quinta',
    golf: 'On the course',
    highlight: 'Updated, furnished condo next to the club’s new chipping and practice green, with golf course and mountain views.',
    photo: 'https://cdn.resize.sparkplatform.com/gps/1280x960/true/20261004201553918240000000-o.jpg',
    url: `${DETAIL}/49430-AVENIDA-CLUB-LA-QUINTA-LA-QUINTA-CA-92253/219153767/19/`,
  },
  {
    mls: '219157143',
    address: '78050 Coronados Circle',
    price: 780000,
    beds: 4,
    baths: '3',
    sqft: 2010,
    type: 'Condo',
    neighborhood: 'La Quinta Country Club, Golf Estates',
    golf: 'Golf course views',
    highlight: 'Single-level condo with an attached casita on a cul-de-sac near the 18th tee, with pool, golf course and mountain views.',
    photo: 'https://sparkmark-cdn.flexmls.cloud/e1/RlMBpZ-jJ-xuc12akBD4BngWCVB6gqNb26Iaj9whEPbcp9an43Ihaz-diQlGDQBNAsVGkQFxjE1NHKdJ_esVcRA3vPTIC7bB-18qAQMitqrLaDsCtDoKHxN6nL_4O6InwW5G6I-e9SVOzpW-yppfFvi3OEUTiTNMogg8FKQ1C6-MRL3VHTkNOQ',
    url: `${DETAIL}/78050-CORONADOS-CIRCLE-LA-QUINTA-CA-92253/219157143/19/`,
  },
  {
    mls: '219153942',
    address: '78169 Lago Drive',
    price: 699000,
    beds: 3,
    baths: '3',
    sqft: 2296,
    type: 'Condo',
    neighborhood: 'La Quinta Country Club, Lago La Quinta',
    golf: 'Inside the club gates',
    highlight: 'South-facing lake and mountain views, a private courtyard, and a location close to the clubhouse.',
    photo: 'https://cdn.resize.sparkplatform.com/gps/1280x960/true/20261005230840646557000000-o.jpg',
    url: `${DETAIL}/78169-LAGO-DRIVE-LA-QUINTA-CA-92253/219153942/19/`,
  },
];

export const formatPrice = (n) => '$' + n.toLocaleString('en-US');
