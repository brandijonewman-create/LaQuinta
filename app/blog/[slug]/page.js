import { notFound } from 'next/navigation';
import { clampDescription, ogFor, fitTitle } from '@/lib/meta-utils';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { linkCollaborators } from '@/lib/collaborator-profiles';
import remarkGfm from 'remark-gfm';
import PageHero from '@/components/shared/page-hero';
import RealtorHeroCard from '@/components/shared/realtor-hero-card';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import CollaboratorHeadshot from '@/components/collaborators/collaborator-headshot';
import { getPost, getPostSlugs } from '@/lib/blog';
import { getCollaborator } from '@/lib/collaborators';
import { mdxComponents } from '@/components/mdx-components';
import { JsonLd, articleSchema, faqSchema, breadcrumbSchema } from '@/lib/json-ld';
import { owner, author, site, market } from '@/lib/site-config';
import { partner } from '@/lib/exclusive-partner';
import ArticlePromoCards from '@/components/promo/article-promo-cards';
import { featuredServiceFor } from '@/lib/featured-service';
import RealtorInlineForm from '@/components/blog/realtor-inline-form';
import DecisionBrief from '@/components/blog/decision-brief';
import RealtorFollow from '@/components/blog/realtor-follow';
import RememberArticle from '@/components/search/remember-article';
import { PUBLISHER } from '@/lib/publisher';
import PublisherCard from '@/components/blog/publisher-card';
import OpenSeat from '@/components/blog/open-seat';
import { realtorContact } from '@/components/blog/realtor-contact';

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.frontmatter.seoTitle
      ? { absolute: post.frontmatter.seoTitle }
      : post.frontmatter.title,
    description: clampDescription(post.frontmatter.excerpt),
    alternates: { canonical: `/blog/${params.slug}` },
    openGraph: ogFor(`/blog/${params.slug}`, {
      title: post.frontmatter.seoTitle || post.frontmatter.title,
      description: post.frontmatter.excerpt,
      image: post.frontmatter.cover,
      type: 'article',
      publishedTime: post.frontmatter.date,
    }),
  };
}

// Split the article body so the inline realtor form sits inside the story
// (Brandi Jo, Dec 15, 2026). The break goes before the third H2, or the
// second when an article has only two. Headings inside code fences are
// ignored. Returns null when there is no good break; the form then follows
// the article body.
function splitForInlineForm(content) {
  const lines = content.split('\n');
  const starts = [];
  let fenced = false;
  lines.forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    else if (!fenced && /^##\s/.test(line)) starts.push(i);
  });
  const at = starts.length >= 3 ? starts[2] : starts.length === 2 ? starts[1] : -1;
  if (at <= 0) return null;
  return [lines.slice(0, at).join('\n'), lines.slice(at).join('\n')];
}

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  } catch {
    return iso;
  }
}

export default function BlogPostPage({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const fm = post.frontmatter;

  // Featured service spot after the TLDR and at the bottom (Dec 13, 2026).
  const service = featuredServiceFor({ title: fm.title, keyword: fm.keyword, featuredService: fm.featuredService });
  const featured = service ? {
    service,
    place: market.region,
    directoryHref: null,
    collaborator: service.realtor && partner.status === 'signed' && partner.signed?.name
      ? { name: partner.signed.name, url: partner.signed.idxUrl || partner.signed.website || null }
      : null,
  } : null;
  // Kathy's photo card replaces the text realtor spot (Brandi Jo, Dec 14, 2026).
  const realtorFeatured = Boolean(featured?.collaborator && featured.service?.realtor);
  // The article's Collaborator seat when the topic is not real estate.
  const seat = featured && !featured.service?.realtor ? featured.service : null;
  // Each Collaborator's name links to their profile page the first time it appears.
  const body = linkCollaborators(post.content);
  const inlineParts = splitForInlineForm(body);
  const mdxOptions = { mdxOptions: { remarkPlugins: [remarkGfm] } };

  // Author: every article is attributed to the site's publisher until
  // additional strategic partners contribute. Rendered as plain text (the
  // collaborators section is deactivated), so no profile link.
  const articleData = articleSchema(post, 'blog', null);
  const faqData = faqSchema(fm.faq);
  const crumbData = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: fm.title, url: `/blog/${post.slug}` },
  ]);

  return (
    <>
      {!fm.draft && <RememberArticle href={`/blog/${post.slug}`} title={fm.title} />}
      <JsonLd data={articleData} />
      <JsonLd data={faqData} />
      <JsonLd data={crumbData} />
      {/* The article's Collaborator category, for the fold spots. */}
      <span hidden data-fold-category={featured ? featured.service?.key || '' : ''} />

      <PageHero variant="image" image={fm.cover} credit={fm.coverCredit || (fm.cover && fm.cover.startsWith('/images/communities/') ? 'AI-generated image' : undefined)} eyebrow={fm.category} title={fm.title} subtitle={fm.excerpt}>
        {/* Kathy's card with her photo back on the cover (Brandi Jo, Dec 19, 2026). */}
        {(!featured || realtorFeatured) && <RealtorHeroCard tone="dark" />}
        {/* Other topics: that category's Collaborator seat on the cover (Dec 19, 2026). */}
        {seat && <OpenSeat seat={seat} variant="hero" />}
      </PageHero>
      {/* Article column plus a right rail where the realtor slides in on desktop (Dec 19, 2026). */}
      <div className="container py-16 lg:py-24 lg:grid lg:grid-cols-[minmax(0,48rem)_320px] lg:gap-12 lg:justify-center">
      <section className="min-w-0 max-w-3xl mx-auto lg:mx-0">
        <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: fm.title }]} />

        {/* Byline. Every article is attributed to the site's publisher,
            rendered as plain text with a headshot (no profile link). */}
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground/70">
          <img src={PUBLISHER.image} alt="" width={36} height={36} className="h-9 w-9 flex-shrink-0 rounded-full object-cover" />
          <span>
            <span className="block text-foreground/55 text-[11px] uppercase tracking-[0.2em]">Published by</span>
            <Link href={PUBLISHER.path} className="block text-palm font-medium hover:underline underline-offset-4">{PUBLISHER.name}</Link>
          </span>
          <span className="text-foreground/30">·</span>
          <span className="text-foreground/65">{formatDate(fm.date)}</span>
          {fm.updated && fm.updated > fm.date ? (
            <>
              <span className="text-foreground/30">·</span>
              <span className="text-foreground/65">Updated {formatDate(fm.updated)}</span>
            </>
          ) : null}
          {fm.readMin ? (
            <>
              <span className="text-foreground/30">·</span>
              <span className="text-foreground/65">{fm.readMin} min read</span>
            </>
          ) : null}
        </div>

        {/* Every article opens with a Decision Brief; the TLDR fills it until a brief is written (Dec 19, 2026). */}
        <DecisionBrief brief={fm.brief} tldr={fm.tldr} excerpt={fm.excerpt} seat={seat} showRealtor={!featured || Boolean(featured.service?.realtor)} />

        {/* Local experts block removed from articles: Kathy is on the cover, in the brief and in the panel (Brandi Jo, Dec 19, 2026). */}

        {/* Kathy appears three times on an article: the brief button, the inline form and the end card (Brandi Jo, Dec 19, 2026). */}
        {/* Inline "Featured ... this spot is open" blocks removed: looked cheap (Brandi Jo, Dec 19, 2026). */}

        <article className="article-body prose-editorial mt-10">
          {inlineParts ? (
            <>
              <MDXRemote source={inlineParts[0]} components={mdxComponents} options={mdxOptions} />
              <RealtorInlineForm subject={fm.title} />
              <MDXRemote source={inlineParts[1]} components={mdxComponents} options={mdxOptions} />
            </>
          ) : (
            <>
              <MDXRemote source={body} components={mdxComponents} options={mdxOptions} />
              <RealtorInlineForm subject={fm.title} />
            </>
          )}
        </article>

        {realtorFeatured && <div className="not-prose my-10"><RealtorHeroCard tone="light" placement="featured_bottom" /></div>}


        {Array.isArray(fm.faq) && fm.faq.length > 0 && (
          <div id="article-faq" className="mt-16 border-t border-border pt-10">
            <h2 className="font-serif text-3xl text-palm mb-6">Frequently asked</h2>
            <dl className="space-y-6">
              {fm.faq.map((q, i) => (
                <div key={i} className="border-b border-border pb-6">
                  <dt className="font-serif text-xl text-palm">{q.q}</dt>
                  <dd className="text-foreground/75 leading-relaxed mt-2">{q.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Kathy appears only on real estate articles (Brandi Jo, Dec 19, 2026). */}

        <PublisherCard />

        {/* The Collaborator offer sits below the FAQ, after the reader is done (Brandi Jo, Dec 19, 2026). */}
        {/* promo: false hides the Collaborator offer on a Collaborator showcase article (Brandi Jo, Dec 21, 2026). */}
        {fm.promo !== false && <ArticlePromoCards siteName={site.name} region={market.region} realtorSeatOpen={partner.status !== 'signed'} />}


        <div className="mt-14">
          <Link href="/blog" className="text-xs uppercase tracking-[0.22em] text-terracotta hover:text-palm">&larr; All posts</Link>
        </div>
      </section>
      <div className="relative [overflow-x:clip]">
        <RealtorFollow k={featured && !featured.service?.realtor ? null : realtorContact(fm.brief)} seat={seat} />
      </div>
      </div>
    </>
  );
}
