import { SiteFoldSpot } from '@/components/fold-collaborators-site';
import { foldData } from '@/lib/fold-collaborators';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src="/images/hero/homepage-hero-golden-hour.webp"
        alt="A desert golf green beside a lake at sunset, with palms, bougainvillea, a tile-roofed clubhouse and the Santa Rosa Mountains behind"
        width={1672}
        height={941}
        loading="eager"
        fetchpriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />
      <span className="absolute bottom-3 right-4 z-10 text-[10px] uppercase tracking-[0.2em] text-white/70">
        AI-generated image
      </span>

      <div className="relative min-h-[100svh] container flex flex-col justify-end pt-36 pb-20 lg:pb-28">
        <div className="max-w-3xl animate-fade-up">
          <div className="flex items-center mb-6">
            <span className="editorial-rule" />
            <span className="text-xs uppercase tracking-[0.32em] text-gold">
              La Quinta, California
            </span>
          </div>

          <h1 className="font-serif text-white text-balance text-5xl md:text-6xl lg:text-7xl leading-[1.03] font-medium">
            The private golf communities and desert lifestyle of La Quinta.
          </h1>

          <p className="text-sand-50/85 text-lg md:text-xl mt-8 max-w-2xl leading-relaxed">
            Every golf community in La Quinta, from the flagship private clubs
            to the resort and active-adult neighborhoods around them.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-sand-50 text-palm hover:bg-white h-12 px-7 text-sm uppercase tracking-[0.18em]"
            >
              <Link href="/communities">Explore Communities</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/70 bg-transparent text-white hover:bg-white hover:text-palm h-12 px-7 text-sm uppercase tracking-[0.18em]"
            >
              <Link href="/community-quiz">Find Your Lifestyle Profile</Link>
            </Button>
            <a
              href="#community-map"
              className="inline-flex items-center gap-2 rounded-full bg-gold/95 hover:bg-gold text-palm h-12 px-7 text-sm uppercase tracking-[0.18em] font-medium transition-colors"
            >
              See the Community Map
            </a>
          </div>

          {/* Kathy on the first screen (Brandi Jo, Dec 21, 2026: a Collaborator in every fold). */}
          <div className="mt-6 max-w-2xl [&_p]:my-0">
            <SiteFoldSpot data={foldData} variant="line" dark />
          </div>
        </div>
      </div>
    </section>
  );
}
