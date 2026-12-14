import Link from 'next/link';
import PageHero from '@/components/shared/page-hero';
import RealtorHeroCard from '@/components/shared/realtor-hero-card';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import ContextualContactForm from '@/components/contextual-contact-form';
import DirectorySearch from '@/components/directory/directory-search';
import LogoStack from '@/components/directory/logo-stack';
import { site } from '@/lib/site-config';
import { DIRECTORY_UPDATED, directoryListings } from '@/lib/directory-listings';
import { groupsWithCategories, categoriesWithListings, searchIndex } from '@/lib/directory';

export const metadata = {
  title: 'La Quinta Business Directory',
  description:
    'Find local businesses that serve La Quinta golf community owners: golf, real estate, builders, pools, home services, health, dining and more, organized by what you need.',
  alternates: { canonical: '/directory' },
  robots: { index: true, follow: true },
};

function updatedLabel() {
  const d = new Date(`${DIRECTORY_UPDATED}T12:00:00Z`);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export default function DirectoryPage() {
  const groups = groupsWithCategories();
  const categories = categoriesWithListings();
  const index = searchIndex();
  const total = directoryListings.length;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'La Quinta Business Directory',
    url: `${site.url}/directory`,
    hasPart: categories.map((c) => ({ '@type': 'CollectionPage', name: `${c.name} in La Quinta`, url: `${site.url}/directory/${c.slug}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Directory"
        title="Find the right local pro for La Quinta golf living."
        subtitle={`${total.toLocaleString('en-US')} La Quinta businesses in ${categories.length} categories, organized by what you need. Search by name or service, or browse below.`}
      >
        <div className="max-w-3xl">
          <DirectorySearch index={index} categories={categories.map(({ slug, name, count }) => ({ slug, name, count }))} />
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href="#add-your-business" className="text-palm underline decoration-gold underline-offset-4 hover:text-palm-700">Add your business free</a>
          <Link href="/collaborators" className="text-palm underline decoration-gold underline-offset-4 hover:text-palm-700">Become a Collaborator</Link>
        </div>
        <RealtorHeroCard tone="light" />
      </PageHero>

      <section className="container py-10 lg:py-12">
        <Breadcrumbs items={[{ label: 'Directory' }]} />

        <nav aria-label="Directory groups" className="mt-8 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a key={g.slug} href={`#${g.slug}`} className="border border-border bg-sand-50/60 px-4 py-2 text-sm text-foreground/80 hover:border-palm hover:text-palm">
              {g.name}
            </a>
          ))}
        </nav>

        {groups.map((g) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-28 mt-16">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
              <div>
                <h2 className="font-serif text-3xl text-palm">{g.name}</h2>
                <p className="mt-1 text-foreground/70">{g.blurb}</p>
              </div>
              <p className="text-sm text-foreground/60">{g.count.toLocaleString('en-US')} businesses</p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/directory/${c.slug}`}
                    className="group flex h-full items-center justify-between gap-4 border border-border bg-white p-5 transition-colors hover:border-palm"
                  >
                    <span className="min-w-0">
                      <span className="block font-serif text-lg leading-snug text-palm group-hover:underline decoration-gold underline-offset-4">{c.name}</span>
                      <span className="mt-1 block text-sm text-foreground/60">{c.count} {c.count === 1 ? 'business' : 'businesses'}</span>
                    </span>
                    <LogoStack logos={c.logos} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="mt-20 bg-sand-50 border border-border p-8">
          <h2 className="font-serif text-2xl text-palm">About these listings</h2>
          <p className="mt-4 text-foreground/75 leading-relaxed">
            Free listings come from each business&rsquo;s own public Google Business Profile, checked {updatedLabel()}: located in La Quinta and listed in the category shown, or offering that work in its Google profile. Logos are each business&rsquo;s own, from that profile. A few firms based elsewhere are listed because their own websites show completed work in La Quinta golf communities. A listing here is not an endorsement. Verify licenses, insurance and references before you hire. Free listings are never paid placements. Some businesses featured on this site are Collaborators who support it. We take no referral fees.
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
