import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const pillars = [
  {
    eyebrow: 'The Architects',
    title: 'Pete Dye, Tom Fazio, Arnold Palmer, and the routings that shaped La Quinta.',
    href: '/architects',
    image: '/images/lifestyle/home-tile-architects.webp',
    imageAlt: 'AI-generated image of a desert golf hole with sculpted bunkers and water below the Santa Rosa Mountains at golden hour',
  },
  {
    eyebrow: 'The Map',
    title: 'An interactive lifestyle map: clubs, neighborhoods, hiking, and Old Town.',
    href: '/desert-lifestyle-map',
    image: '/images/lifestyle/home-tile-map.webp',
    imageAlt: 'AI-generated image of La Quinta golf communities at the base of the Santa Rosa Mountains from above',
  },
  {
    eyebrow: 'The Guides',
    title: 'Long-form guides: starting with the 2026 La Quinta Buyer&rsquo;s Guide.',
    href: '/guides',
    image: '/images/lifestyle/home-tile-guides.webp',
    imageAlt: 'AI-generated image of a golf home patio with a fire bowl and bougainvillea overlooking a fairway at golden hour',
  },
];

export default function LifestylePreview() {
  return (
    <section className="container py-24 lg:py-32">
      <div className="max-w-2xl mb-14">
        <div className="editorial-eyebrow mb-4">
          <span className="editorial-rule" />
          On the Site
        </div>
        <h2 className="font-serif text-4xl md:text-5xl text-palm leading-[1.05]">
          More than fairways.
        </h2>
        <p className="text-foreground/70 mt-5 text-base md:text-lg leading-relaxed">
          La Quinta is a story about water, design, and a winter sun that built a
          century of architecture. We cover all three.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="group relative block aspect-[3/4] overflow-hidden bg-sand-100"
          >
            <img
              src={p.image}
              alt={p.imageAlt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute top-3 right-4 z-10 text-[10px] uppercase tracking-[0.2em] text-white/80 [text-shadow:_0_1px_3px_rgba(0,0,0,0.7)]">AI-generated image</span>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10" />
            <div className="absolute inset-0 p-7 lg:p-8 flex flex-col justify-end text-white">
              <div className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
                {p.eyebrow}
              </div>
              <div
                className="font-serif text-2xl lg:text-[26px] leading-[1.2]"
                dangerouslySetInnerHTML={{ __html: p.title }}
              />
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-sand-50/90 group-hover:text-gold transition-colors">
                Enter <ArrowUpRight size={13} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
