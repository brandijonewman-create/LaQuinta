import Link from 'next/link';
import PageHero from '@/components/shared/page-hero';
import RealtorHeroCard from '@/components/shared/realtor-hero-card';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import Disclaimer from '@/components/shared/disclaimer';
import ThinPageFaq from '@/components/shared/thin-page-faq';
import { Button } from '@/components/ui/button';
import { JsonLd, faqSchema, breadcrumbSchema } from '@/lib/json-ld';
import { partner } from '@/lib/exclusive-partner';
import { NAMED_DISCLAIMER } from '@/lib/realtor-disclaimer';
import {
  kathyListings,
  formatPrice,
  CHECKED_ON_LABEL,
  AGENT_PAGE,
} from '@/lib/kathy-listings';

// Targets "property for sale la quinta golf" (Search Console, Dec 16, 2026:
// 169 impressions in 28 days, no page of ours ranking). Kathy Schowe's
// current listings, all inside La Quinta Country Club (Brandi Jo, Dec 16).

export const metadata = {
  title: { absolute: 'La Quinta Golf Property for Sale: Homes at La Quinta Country Club' },
  description: `Golf course homes and condos for sale in La Quinta, CA, from Kathy Schowe, our La Quinta realtor and a La Quinta Country Club member since 2000. Listings checked ${CHECKED_ON_LABEL}.`,
  alternates: { canonical: '/homes-for-sale' },
};

const filters = [
  { slug: 'gated', label: 'Gated communities' },
  { slug: 'golf-membership-included', label: 'Golf membership included' },
  { slug: 'mountain-view', label: 'Mountain views' },
  { slug: 'new-construction', label: 'New construction' },
  { slug: 'pga-west', label: 'PGA West homes' },
  { slug: 'the-madison-club', label: 'The Madison Club homes' },
  { slug: 'under-2-million', label: 'Under $2M' },
  { slug: '2-to-5-million', label: '$2M–$5M' },
  { slug: 'over-5-million', label: 'Over $5M' },
];

const k = partner.status === 'signed' ? partner.signed : null;
const prices = kathyListings.map((l) => l.price);
const low = formatPrice(Math.min(...prices));
const high = formatPrice(Math.max(...prices));
const onCourse = kathyListings.filter((l) => l.golf === 'On the course').length;

const faqs = [
  {
    q: 'What golf property is for sale in La Quinta right now?',
    a: `As of ${CHECKED_ON_LABEL}, Kathy Schowe of California Lifestyle Realty has ${kathyListings.length} homes and condos for sale inside La Quinta Country Club, priced from ${low} to ${high}. ${onCourse} sit on the course. Prices and status change, so confirm each one with Kathy.`,
  },
  {
    q: 'Do I have to join La Quinta Country Club to buy a home there?',
    a: 'La Quinta Country Club states that membership and homeownership on the property are independent of one another. Membership is its own application with the club.',
  },
  {
    q: 'How do I see every La Quinta golf home for sale, not only these?',
    a: 'Use Kathy’s home search at schoweproperties.com, or send her a note through the form on this page and tell her which La Quinta golf community you want.',
  },
  {
    q: 'What is the difference between Golf Estates, Lago La Quinta and Club La Quinta?',
    a: 'All three are neighborhoods inside La Quinta Country Club. In Kathy’s current listings, the Golf Estates homes and condos sit on or look onto the fairways, Club La Quinta sits on the course near the clubhouse, and Lago La Quinta is a gated lake enclave with its own pools, spas and sport court.',
  },
];

export default function HomesForSaleIndex() {
  const crumb = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Homes for Sale', url: '/homes-for-sale' },
  ]);

  return (
    <>
      <JsonLd data={crumb} />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="Homes for Sale"
        title="La Quinta golf property for sale."
        subtitle={`Golf course homes and condos for sale at La Quinta Country Club, listed by Kathy Schowe, our La Quinta realtor. ${kathyListings.length} listings from ${low} to ${high}, checked ${CHECKED_ON_LABEL}.`}
      >
        <RealtorHeroCard tone="light" placement="homes-for-sale" />
      </PageHero>

      <section className="container py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Homes for Sale' }]} />

        <div className="mt-10 max-w-3xl">
          <div className="editorial-eyebrow mb-5"><span className="editorial-rule" />For sale now</div>
          <h2 className="font-serif text-3xl md:text-4xl text-palm">Golf homes for sale at La Quinta Country Club</h2>
          <p className="mt-5 text-foreground/80 leading-relaxed">
            La Quinta Country Club opened in 1959 and is the city&rsquo;s original golf club. Its homes sit
            close to La Quinta Resort and Old Town, and the PGA Tour&rsquo;s American Express plays the course
            every January. Every listing below is Kathy Schowe&rsquo;s, a club member since 2000 who has sold
            La Quinta golf homes since 2007. For the golf lifestyle anywhere else in La Quinta, ask Kathy.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {kathyListings.map((l) => (
            <article key={l.mls} className="border border-border bg-white flex flex-col">
              <a href={l.url} target="_blank" rel="noopener" className="block aspect-[4/3] overflow-hidden bg-sand-50">
                <img
                  src={l.photo}
                  alt={`${l.address}, La Quinta, CA`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </a>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-[10px] uppercase tracking-[0.22em] text-gold">{l.golf}</div>
                <div className="mt-2 font-serif text-2xl text-palm">{formatPrice(l.price)}</div>
                <h3 className="mt-1 font-serif text-lg leading-tight">{l.address}, La Quinta</h3>
                <p className="mt-1 text-sm text-foreground/65">
                  {l.beds} bed &middot; {l.baths} bath &middot; {l.sqft.toLocaleString('en-US')} sq ft &middot; {l.type}
                </p>
                <p className="mt-1 text-xs text-foreground/55">{l.neighborhood}</p>
                <p className="mt-4 text-sm leading-relaxed text-foreground/80 flex-1">{l.highlight}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener"
                    className="rounded-none bg-palm text-sand-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-palm-700 transition"
                  >
                    See photos and details
                  </a>
                  <a
                    href="#contact"
                    className="rounded-none border border-palm text-palm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50 transition"
                  >
                    Ask Kathy
                  </a>
                </div>
                <p className="mt-4 text-[11px] text-foreground/50">
                  MLS {l.mls}. Listed by Kathy Schowe, California Lifestyle Realty. Photo courtesy of California Lifestyle Realty.
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-foreground/55 max-w-3xl">
          Listing details from Kathy&rsquo;s{' '}
          <a href={AGENT_PAGE} target="_blank" rel="noopener" className="underline">agent page</a> at California
          Lifestyle Realty (Desert Area MLS), checked {CHECKED_ON_LABEL}. Prices and availability change.
        </p>

        {k && (
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild className="rounded-none bg-gold text-palm hover:bg-sand-50">
              <a href={k.idxUrl || k.website} target="_blank" rel="noopener">Search every La Quinta home with Kathy</a>
            </Button>
            <Button asChild variant="outline" className="rounded-none">
              <Link href="/communities/la-quinta-country-club">About La Quinta Country Club</Link>
            </Button>
          </div>
        )}

        <div className="mt-12 max-w-2xl">
          <Disclaimer>{NAMED_DISCLAIMER}</Disclaimer>
        </div>

        <div className="mt-16">
          <div className="editorial-eyebrow mb-5"><span className="editorial-rule" />Browse by</div>
          <h2 className="font-serif text-3xl text-palm mb-8">Browse La Quinta by focus</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filters.map((f) => (
              <Link key={f.slug} href={`/homes-for-sale/${f.slug}`} className="group border border-border hover:border-palm bg-sand-50 hover:bg-palm hover:text-sand-50 transition-colors p-5">
                <div className="font-serif text-lg leading-tight">{f.label}</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-foreground/55 group-hover:text-sand-50/70 mt-2">Explore &rarr;</div>
              </Link>
            ))}
          </div>
        </div>

        <ThinPageFaq faqs={faqs} heading="La Quinta golf property: questions buyers ask" />

        <div className="mt-14 flex flex-wrap gap-3 justify-center">
          <Button asChild className="rounded-none bg-palm text-sand-50 hover:bg-palm-700">
            <Link href="/community-quiz">Find Your Lifestyle Profile</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-none">
            <Link href="/guides/2026-la-quinta-buyers-guide">Read the 2026 buyer&rsquo;s guide</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
