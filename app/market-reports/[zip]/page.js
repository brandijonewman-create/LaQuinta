import { notFound } from 'next/navigation';
import PageHero from '@/components/shared/page-hero';
import RealtorHeroCard from '@/components/shared/realtor-hero-card';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import Disclaimer from '@/components/shared/disclaimer';
import LeadGate from '@/components/lead-gate';
import ThinPageIntro from '@/components/shared/thin-page-intro';
import ThinPageFaq from '@/components/shared/thin-page-faq';
import { JsonLd, faqSchema, breadcrumbSchema } from '@/lib/json-ld';
import { MARKET_REPORT_COPY } from '@/lib/content/thin-page-copy';
import { site, owner } from '@/lib/site-config';

const VALID_ZIPS = Object.keys(MARKET_REPORT_COPY);

export function generateStaticParams() {
  return VALID_ZIPS.map((zip) => ({ zip }));
}

export function generateMetadata({ params }) {
  const copy = MARKET_REPORT_COPY[params.zip];
  if (!copy) return {};
  return {
    title: { absolute: copy.title },
    description: copy.metaDescription,
    alternates: { canonical: `/market-reports/${params.zip}` },
  };
}

// Article schema for the quarterly report itself. Google treats a quarterly
// research/data report as an editorial Article when it has clear publish +
// modified dates, an author (the site organization), and an `about` Place.
function marketReportArticleSchema(zip, copy) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: copy.title,
    description: copy.metaDescription,
    datePublished: copy.datePublished,
    dateModified: copy.dateModified,
    author: { '@type': 'Organization', name: owner.name },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: `${site.url}/icon.png` },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${site.url}/market-reports/${zip}`,
    },
    about: {
      '@type': 'Place',
      name: `La Quinta, CA ${zip}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'La Quinta',
        addressRegion: 'CA',
        postalCode: zip,
        addressCountry: 'US',
      },
    },
  };
}

export default function MarketReportZipPage({ params }) {
  if (!VALID_ZIPS.includes(params.zip)) notFound();
  const copy = MARKET_REPORT_COPY[params.zip];

  const crumb = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Market Reports', url: '/market-reports' },
    { name: `La Quinta ${params.zip} Market Report`, url: `/market-reports/${params.zip}` },
  ]);
  const faq = faqSchema(copy.faqs);
  const article = marketReportArticleSchema(params.zip, copy);

  return (
    <>
      <JsonLd data={crumb} />
      <JsonLd data={faq} />
      <JsonLd data={article} />

      <PageHero variant="image" image="/images/communities/rancho-la-quinta-country-club.jpg" credit="AI-generated image"
        eyebrow={`ZIP ${params.zip} · Q3 2026`}
        title={`La Quinta · ${params.zip} Market Report`}
        subtitle={copy.metaDescription}
      >
        <RealtorHeroCard tone="dark" />
      </PageHero>

      <section className="container pt-10">
        <Breadcrumbs
          items={[
            { label: 'Market Reports', href: '/market-reports' },
            { label: params.zip },
          ]}
        />
      </section>

      {/* Public preview intro, everyone sees this. */}
      <ThinPageIntro>{copy.intro}</ThinPageIntro>

      {/* Gated quarterly PDF + summary numbers. */}
      <section className="container pb-16 lg:pb-20">
        <div className="max-w-3xl mx-auto">
          <LeadGate
            assetSlug={`market-report:${params.zip}-q3-2026`}
            assetTitle={`the Q3 2026 La Quinta ${params.zip} Market Report`}
            downloadUrl="gated"
          >
            <div className="space-y-8">
              <Disclaimer />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { m: 'Median range', v: '$1.45M – $1.62M', n: 'Single-family, all communities' },
                  { m: 'Inventory months', v: '4.1 – 5.3', n: 'Q3 seasonal soft' },
                  { m: 'YoY direction', v: 'Flat to +2%', n: 'Median holding' },
                ].map((s) => (
                  <div key={s.m} className="bg-sand-50 border border-border p-5">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-foreground/55">{s.m}</div>
                    <div className="font-serif text-2xl text-palm mt-2">{s.v}</div>
                    <div className="text-[11px] text-foreground/55 mt-1 italic">{s.n}</div>
                  </div>
                ))}
              </div>

              <div>
                <h2 className="font-serif text-3xl text-palm mb-4">What this quarter looked like</h2>
                <p className="text-foreground/80 leading-relaxed">
                  Q3 is the off season in La Quinta&rsquo;s golf communities. Most of them are second-home markets, so buyer activity and new listings follow the winter season, and summer quarters are usually the quietest of the year. That is why this report compares year over year rather than quarter over quarter.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-3xl text-palm mb-4">What to watch in Q4</h2>
                <p className="text-foreground/80 leading-relaxed">
                  Activity in La Quinta&rsquo;s golf communities usually builds as seasonal residents return in the fall. Compare Q4 with Q4 of last year, not with Q3, and ask a California-licensed realtor for current comparables in the community you are considering.
                </p>
              </div>

              <p className="text-foreground/55 italic text-sm pt-4 border-t border-border">
                Ranges are estimates for general information, not an appraisal. Verify with a licensed California real estate professional before you buy or sell.
              </p>
            </div>
          </LeadGate>
        </div>
      </section>

      <ThinPageFaq faqs={copy.faqs} />
    </>
  );
}
