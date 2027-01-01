// The Publisher, named on every article (Brandi Jo, Jan 1, 2027: "make me The Who").
// The line reads "Published by", because the site's editorial team writes the
// articles. Wording comes from the approved "Meet the Publisher" copy on /join.
import { site } from './site-config';

export const PUBLISHER = {
  name: 'Brandi Jo Newman',
  title: 'Publisher',
  image: '/images/brandi-jo-newman.webp',
  path: '/about#publisher',
  bio: 'Brandi Jo Newman is a golfer, entrepreneur and real estate investor. She played professional golf for 11 years on six continents. She still plays several times a week, travels to golf destinations and competes as a top amateur.',
  // Her own pages that confirm who she is. Add a profile here once she approves it.
  sameAs: ['https://brandijo.com/'],
};

// One Person per site, tied together by @id on the article and About pages.
export function publisherPerson() {
  return {
    '@type': 'Person',
    '@id': `${site.url}/about#publisher`,
    name: PUBLISHER.name,
    jobTitle: PUBLISHER.title,
    description: PUBLISHER.bio,
    image: `${site.url}${PUBLISHER.image}`,
    url: `${site.url}${PUBLISHER.path}`,
    knowsAbout: ['Golf', 'Private golf clubs', 'Golf communities'],
    sameAs: PUBLISHER.sameAs,
  };
}
