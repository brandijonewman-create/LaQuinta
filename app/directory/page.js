import Link from 'next/link';
import PageHero from '@/components/shared/page-hero';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import ContextualContactForm from '@/components/contextual-contact-form';
import { site } from '@/lib/site-config';
import ListingLogo from '@/components/shared/listing-logo';
import {
  DIRECTORY_UPDATED,
  directoryCategories,
  directoryListings,
} from '@/lib/directory-listings';
import { directoryLogos } from '@/lib/directory-logos';

const logoFor = (l) => l.logo || (l.cid ? directoryLogos[l.cid] : undefined);

export const metadata = {
  title: 'La Quinta Business Directory',
  description:
    'Local businesses that serve La Quinta golf community owners: builders, architects, interior designers, contractors, pool builders, home theater pros, wealth advisors, estate planning attorneys, banks, mortgage lenders, home watch, private security, med spas, plastic surgeons, longevity medicine and primary care doctors.',
  alternates: { canonical: '/directory' },
  robots: { index: true, follow: true },
};

function updatedLabel() {
  const d = new Date(`${DIRECTORY_UPDATED}T12:00:00Z`);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

function listingSchema(l) {
  return {
    '@type': 'LocalBusiness',
    name: l.name,
    description: l.description,
    ...(l.website ? { url: l.website } : {}),
    ...(logoFor(l) ? { logo: logoFor(l) } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(l.street ? { streetAddress: l.street } : {}),
      addressLocality: l.city,
      addressRegion: 'CA',
      ...(l.zip ? { postalCode: l.zip } : {}),
      addressCountry: 'US',
    },
  };
}

export default function DirectoryPage() {
  const groups = directoryCategories.map((c) => ({
    ...c,
    listings: directoryListings
      .filter((l) => l.category === c.slug)
      .sort((a, b) => a.name.localeCompare(b.name)),
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'La Quinta Business Directory',
    url: `${site.url}/directory`,
    numberOfItems: directoryListings.length,
    itemListElement: [...directoryListings]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((l, i) => ({ '@type': 'ListItem', position: i + 1, item: listingSchema(l) })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Directory"
        title="The businesses behind La Quinta golf living."
        subtitle={`Builders, architects, designers, contractors, pool and outdoor living pros, home theater installers, wealth advisors, estate planning attorneys, banks, mortgage lenders, home watch, private security, med spas, plastic surgeons, longevity medicine and primary care doctors that serve the golf lifestyle in La Quinta. ${directoryListings.length} businesses in ${groups.length} categories, with more added every week.`}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#add-your-business"
            className="inline-flex justify-center px-6 py-3 bg-palm text-sand-50 text-sm font-semibold uppercase tracking-[0.14em] hover:bg-palm/90"
          >
            Add your business free
          </a>
          <Link
            href="/collaborators"
            className="inline-flex justify-center px-6 py-3 border border-palm text-palm text-sm uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50"
          >
            Become a Collaborator
          </Link>
        </div>
      </PageHero>

      <section className="container py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Directory' }]} />

        <nav aria-label="Directory categories" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {groups.map((g) => (
            <a key={g.slug} href={`#${g.slug}`} className="text-foreground/75 underline decoration-gold underline-offset-4 hover:text-palm">
              {g.name} ({g.listings.length})
            </a>
          ))}
        </nav>

        {groups.map((g) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-28 mt-14">
            <div className="editorial-eyebrow mb-5"><span className="editorial-rule" />{g.name}</div>
            <ul className="grid gap-4 md:grid-cols-2">
              {g.listings.map((l) => (
                <li key={`${l.name}-${l.street || l.zip}`} className="border border-border bg-sand-50/40 p-6 flex gap-4">
                  <ListingLogo name={l.name} logo={logoFor(l)} />
                  <div className="min-w-0">
                  <p className="font-serif text-xl text-palm">{l.name}</p>
                  <p className="mt-1 text-sm text-foreground/70">{l.description}</p>
                  {l.website ? (
                    <a
                      href={l.website}
                      rel="nofollow noopener"
                      target="_blank"
                      className="mt-3 inline-block text-sm text-foreground/80 underline decoration-gold underline-offset-4 hover:text-palm"
                    >
                      Website
                    </a>
                  ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="mt-16 bg-sand-50 border border-border p-8">
          <h2 className="font-serif text-2xl text-palm">About these listings</h2>
          <p className="mt-4 text-foreground/75 leading-relaxed">
            Free listings come from each business&rsquo;s own public Google Business Profile, checked {updatedLabel()}: located in La Quinta and listed in the category shown, or offering that work in its Google profile. A few firms based elsewhere are listed because their own websites show completed work in La Quinta golf communities. A listing here is not an endorsement. Verify licenses, insurance and references before you hire. Free listings are never paid placements. Some businesses featured on this site are Collaborators who support it. We take no referral fees.
          </p>
          <p className="mt-4 text-foreground/75 leading-relaxed">
            Own a business here and want it added, changed or removed? Use the form below.
          </p>
        </div>
      </section>

      <div id="add-your-business" className="bg-sand-50/40 border-t border-border scroll-mt-28">
        <ContextualContactForm
          subject="a free La Quinta directory listing"
          eyebrow="Free Listing"
          headline="Add, change or remove a listing."
          intro="Send your business name, website and a one-line description, or tell us what to change. We review every request by hand."
          questionLabel="Business name, website and a short description"
          questionPlaceholder="Example: Desert Pool Care, desertpoolcare.com, weekly pool service in La Quinta"
          submitLabel="Send"
          formId="directory-listing"
        />
      </div>
    </>
  );
}
