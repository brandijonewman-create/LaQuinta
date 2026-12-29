import PageHero from '@/components/shared/page-hero';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import { site, MARKET_DISCLAIMER } from '@/lib/site-config';

export const metadata = {
  title: 'Terms of Use',
  description: `Terms of use for ${site.name}.`,
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" subtitle="The terms under which this site is published." />
      <section className="container py-16 lg:py-24 max-w-3xl">
        <Breadcrumbs items={[{ label: 'Terms' }]} />
        <div className="prose-editorial mt-10 space-y-6 text-foreground/80 leading-relaxed">
          <p>
            {site.name} is a lifestyle guide to La Quinta&rsquo;s private golf communities. Buying and selling inquiries go to one California-licensed realtor, our Real Estate Collaborator. Nothing on this site constitutes legal, tax, or real-estate advice.
          </p>
          <p>
            All market figures referenced on this site are presented as ranges. {MARKET_DISCLAIMER}
          </p>
          <h2 className="font-serif text-2xl text-palm">Paid directory listings</h2>
          <p>
            A paid directory listing is $19 a month, billed monthly until you cancel. It includes your business name, street address, phone number and website link in the directory, and one article written for search engines and AI answer engines. We publish the article within the first month. Paid links are marked as sponsored in the page code. You may ask us to leave out your street address. Complimentary listings show a business name, city and description only.
          </p>
          <p>
            When your subscription ends, we remove your listing and your website link. The article belongs to the Site and stays published. We remove your business name and link from it, and we may feature another business in that place.
          </p>
          <p className="italic text-foreground/65 text-sm">
            Full legal language ships before public launch.
          </p>
        </div>
      </section>
    </>
  );
}
