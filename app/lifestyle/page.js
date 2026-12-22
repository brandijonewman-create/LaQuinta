import Link from 'next/link';
import PageHero from '@/components/shared/page-hero';
import RealtorHeroCard from '@/components/shared/realtor-hero-card';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import { LIFESTYLE_PAGES } from '@/lib/content/lifestyle-content';

export const metadata = {
  title: 'La Quinta Golf Lifestyle Guides',
  description: 'The golf lifestyle in La Quinta: the golf season, private club life, and resort and public golf at PGA West and SilverRock.',
  alternates: { canonical: '/lifestyle' },
};

export default function LifestyleIndexPage() {
  const entries = Object.entries(LIFESTYLE_PAGES);
  return (
    <>
      <PageHero variant="image" image="/images/lifestyle/golf-season.webp" credit="AI-generated image"
        eyebrow="Lifestyle"
        title="The golf lifestyle in La Quinta."
        subtitle="How golf households live here: the season, the club and the courses every golfer can play.">
        <RealtorHeroCard tone="dark" />
      </PageHero>
      <section className="container py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Lifestyle' }]} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
          {entries.map(([slug, p]) => (
            <Link
              key={slug}
              href={`/lifestyle/${slug}`}
              className="group block border border-border bg-white hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-sand-100">
                <span className="absolute bottom-2 right-3 z-10 text-[9px] uppercase tracking-[0.2em] text-white/80">AI-generated image</span>
                <img
                  src={p.heroImage}
                  alt={p.imageAlt || p.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="text-[11px] uppercase tracking-[0.22em] text-terracotta">{p.eyebrow}</div>
                <h2 className="font-serif text-2xl text-palm mt-2 leading-tight">{p.title}</h2>
                <p className="text-sm text-foreground/70 mt-3 leading-relaxed">{p.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
