import { notFound } from 'next/navigation';
import { clampDescription, ogFor, fitTitle } from '@/lib/meta-utils';
import Link from 'next/link';
import PageHero from '@/components/shared/page-hero';
import RealtorHeroCard from '@/components/shared/realtor-hero-card';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import { JsonLd, articleSchema, faqSchema, breadcrumbSchema } from '@/lib/json-ld';
import { getLifestylePage, getLifestyleSlugs } from '@/lib/content/lifestyle-content';
import { site, owner } from '@/lib/site-config';

export function generateStaticParams() {
  return getLifestyleSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const page = getLifestylePage(params.slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle || page.title },
    description: clampDescription(page.metaDescription),
    alternates: { canonical: `/lifestyle/${params.slug}` },
    openGraph: ogFor(`/lifestyle/${params.slug}`, {
      title: page.metaTitle || page.title,
      description: page.metaDescription,
      image: page.heroImage,
      type: 'article',
    }),
  };
}

// Rich text: a string, or an array of strings and { text, href } links.
function toPlain(body) {
  if (!Array.isArray(body)) return body || '';
  return body.map((part) => (typeof part === 'string' ? part : part.text)).join('');
}

function RichText({ body }) {
  if (!Array.isArray(body)) return body;
  return body.map((part, i) => {
    if (typeof part === 'string') return <span key={i}>{part}</span>;
    const external = /^https?:/.test(part.href);
    return external ? (
      <a key={i} href={part.href} target="_blank" rel="noopener" className="text-palm underline decoration-terracotta underline-offset-4 hover:text-terracotta">{part.text}</a>
    ) : (
      <Link key={i} href={part.href} className="text-palm underline decoration-terracotta underline-offset-4 hover:text-terracotta">{part.text}</Link>
    );
  });
}

// Article schema dated from the page's own published date.
function lifestyleArticleSchema(slug, page) {
  const iso = page.published;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.metaTitle || page.title,
    description: page.metaDescription,
    datePublished: iso,
    dateModified: iso,
    image: page.heroImage ? [`${site.url}${page.heroImage}`] : undefined,
    author: { '@type': 'Organization', name: owner.name || site.name },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: `${site.url}/icon.png` },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${site.url}/lifestyle/${slug}`,
    },
  };
}

export default function LifestylePage({ params }) {
  const page = getLifestylePage(params.slug);
  if (!page) notFound();

  const crumb = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Lifestyle', url: '/lifestyle' },
    { name: page.title, url: `/lifestyle/${params.slug}` },
  ]);
  const article = lifestyleArticleSchema(params.slug, page);
  const faq = faqSchema(page.faqs);

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={crumb} />
      <JsonLd data={faq} />

      <PageHero
        variant="image"
        image={page.heroImage}
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.tagline}
        imageAlt={page.imageAlt}
        credit="AI-generated image">
        <RealtorHeroCard tone="dark" />
      </PageHero>

      <section className="container pt-10 max-w-3xl">
        <Breadcrumbs
          items={[
            { label: 'Lifestyle', href: '/lifestyle' },
            { label: page.title },
          ]}
        />
      </section>

      <section className="container py-10 lg:py-14 max-w-3xl">
        <p className="text-foreground/85 leading-relaxed text-lg"><RichText body={page.intro} /></p>

        {page.sections?.map((s, i) => (
          <div key={i} className="mt-10">
            <h2 className="font-serif text-3xl text-palm mb-3">{s.heading}</h2>
            <p className="text-foreground/80 leading-relaxed"><RichText body={s.body} /></p>
          </div>
        ))}

        {Array.isArray(page.faqs) && page.faqs.length > 0 && (
          <div className="mt-14 border-t border-border pt-10">
            <h2 className="font-serif text-3xl text-palm mb-6">Frequently asked</h2>
            <dl className="space-y-6">
              {page.faqs.map((q, i) => (
                <div key={i} className="border-b border-border pb-6">
                  <dt className="font-serif text-xl text-palm">{q.q}</dt>
                  <dd className="text-foreground/75 leading-relaxed mt-2">{q.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="mt-14"><RealtorHeroCard tone="light" placement="after_faq" /></div>

        {Array.isArray(page.related) && page.related.length > 0 && (
          <div className="mt-14 border-t border-border pt-10">
            <div className="editorial-eyebrow mb-4"><span className="editorial-rule" />Related</div>
            <ul className="space-y-3">
              {page.related.map((r, i) => (
                <li key={i}>
                  <Link
                    href={r.href}
                    className="text-palm underline decoration-terracotta underline-offset-4 hover:text-terracotta"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
