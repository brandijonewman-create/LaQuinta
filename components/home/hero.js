import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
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

      <div className="relative h-full container flex flex-col justify-end pb-20 lg:pb-28">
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
            A lifestyle guide to every gated, golf, and lifestyle community in
            La Quinta, from the flagship private clubs to the semi-private,
            resort, and active-adult neighborhoods around them. One editorial
            guide, published by the Golf Lifestyle Network.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-none bg-sand-50 text-palm hover:bg-white h-12 px-7 text-sm uppercase tracking-[0.18em]"
            >
              <Link href="/communities">Explore Communities</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none border-white/70 bg-transparent text-white hover:bg-white hover:text-palm h-12 px-7 text-sm uppercase tracking-[0.18em]"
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
        </div>
      </div>
    </section>
  );
}
