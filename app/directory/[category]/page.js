import CategorySeat from '@/components/directory/category-seat';
import RealtorHeroCard from '@/components/shared/realtor-hero-card';
import { isRealtorCategory, seatFor } from '@/lib/directory-seats';
import Link from 'next/link';
import { clampDescription, ogFor, fitTitle } from '@/lib/meta-utils';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import ListingLogo from '@/components/shared/listing-logo';
import { site } from '@/lib/site-config';
import { DIRECTORY_UPDATED } from '@/lib/directory-listings';
import { categoriesWithListings, getCategory, groupOf, listingsFor, logoFor, phoneFor, streetFor, websiteFor } from '@/lib/directory';

// One page per directory category (Dec 8, 2026), so a reader sees one kind of
// business at a time instead of every listing on one page.

export function generateStaticParams() {
  return categoriesWithListings().map((c) => ({ category: c.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }) {
  const c = getCategory(params.category);
  if (!c) return {};
  const title = `${c.name} in La Quinta`;
  const description = clampDescription(`${c.count} ${c.name.toLowerCase()} in La Quinta, CA, for golf community homeowners: names, logos and services.`);
  return {
    title: fitTitle(title),
    description,
    alternates: { canonical: `/directory/${c.slug}` },
    openGraph: ogFor(`/directory/${c.slug}`, { title, description }),
    robots: { index: true, follow: true },
  };
}

function listingSchema(l) {
  const logo = logoFor(l);
  return {
    '@type': 'LocalBusiness',
    name: l.name,
    description: l.description,
    ...(websiteFor(l) ? { url: websiteFor(l) } : {}),
    ...(logo ? { logo } : {}),
    ...(phoneFor(l) ? { telephone: phoneFor(l) } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(streetFor(l) ? { streetAddress: streetFor(l) } : {}),
      addressLocality: l.city,
      addressRegion: 'CA',
      ...(l.paid && l.zip ? { postalCode: l.zip } : {}),
      addressCountry: 'US',
    },
  };
}

function updatedLabel() {
  const d = new Date(`${DIRECTORY_UPDATED}T12:00:00Z`);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export default function DirectoryCategoryPage({ params }) {
  const c = getCategory(params.category);
  if (!c) notFound();
  const listings = listingsFor(c.slug);
  const group = groupOf(c.slug);
  const related = categoriesWithListings()
    .filter((x) => x.group === c.group && x.slug !== c.slug)
    .sort((a, b) => b.count - a.count)
    .slice(0, 9);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${c.name} in La Quinta`,
    url: `${site.url}/directory/${c.slug}`,
    numberOfItems: listings.length,
    itemListElement: listings.map((l, i) => ({ '@type': 'ListItem', position: i + 1, item: listingSchema(l) })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-sand-50 border-b border-border">
        <div className="container pt-32 pb-12 lg:pt-36 lg:pb-14">
          <Breadcrumbs items={[{ label: 'Directory', href: '/directory' }, { label: c.name }]} />
          <p className="mt-8 text-xs uppercase tracking-[0.32em] text-gold">{group?.name}</p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl leading-[1.05] text-palm">{c.name} in La Quinta</h1>
          <p className="mt-4 max-w-2xl text-foreground/75 leading-relaxed">
            {listings.length} {listings.length === 1 ? 'business' : 'businesses'} serving La Quinta golf community homeowners. Last updated {updatedLabel()}.
          </p>
          {/* This category's Collaborator on the first screen (Brandi Jo, Dec 21, 2026: every fold). */}
          {isRealtorCategory(c.slug)
            ? <div className="mt-8"><RealtorHeroCard tone="light" placement="directory" /></div>
            : <CategorySeat seat={seatFor(c.slug)} />}
        </div>
      </section>

      <section className="container py-12 lg:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <li key={`${l.name}-${l.street || l.zip}`} className="flex flex-col border border-border bg-white p-6">
              <div className="flex items-start gap-4">
                <ListingLogo name={l.name} logo={logoFor(l)} />
                <div className="min-w-0">
                  <h2 className="font-serif text-xl leading-snug text-palm">{l.name}</h2>
                  <p className="mt-1 text-sm text-foreground/65">{l.description}</p>
                </div>
              </div>
              {streetFor(l) || l.city ? <p className="mt-4 text-sm text-foreground/70">{[streetFor(l), l.city].filter(Boolean).join(', ')}</p> : null}
              {phoneFor(l) ? <a href={`tel:${phoneFor(l).replace(/[^\d+]/g, '')}`} className="mt-2 text-sm underline underline-offset-4">{phoneFor(l)}</a> : null}
              {websiteFor(l) ? (
                <a
                  href={websiteFor(l)}
                  rel="sponsored nofollow noopener"
                  target="_blank"
                  className="mt-auto pt-5 inline-flex text-sm font-semibold uppercase tracking-[0.12em] text-palm underline decoration-gold underline-offset-4 hover:text-palm-700"
                >
                  Visit website
                </a>
              ) : null}
            </li>
          ))}
        </ul>

        {related.length ? (
          <div className="mt-16">
            <h2 className="font-serif text-2xl text-palm">More in {group?.name}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/directory/${r.slug}`} className="inline-block border border-border bg-sand-50/60 px-4 py-2 text-sm text-foreground/80 hover:border-palm hover:text-palm">
                    {r.name} ({r.count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 bg-sand-50 border border-border p-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl text-palm">Own a La Quinta business?</h2>
            <p className="mt-2 text-foreground/75">
              Paid listings show an address, phone and website link. A listing here is not an endorsement; verify licenses, insurance and references before you hire. Some businesses featured on this site are Collaborators who support it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/directory#add-your-business" className="inline-flex px-6 py-3 bg-palm text-sand-50 text-sm font-semibold uppercase tracking-[0.14em] hover:bg-palm/90">
              Add or change a listing
            </Link>
            <Link href="/join" className="inline-flex px-6 py-3 border border-palm text-palm text-sm uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50">
              Become a Collaborator
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
