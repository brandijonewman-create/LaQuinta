import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import LifestyleMap from '@/components/lifestyle-map';

// Home page community map snippet (Brandi Jo, Dec 11, 2026: every site gets
// its lifestyle map page plus a map snippet on the home page).
export default function CommunityMapSnippet() {
  return (
    <section id="community-map" className="container py-20 lg:py-24 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <div className="editorial-eyebrow mb-4">
            <span className="editorial-rule" />
            Community Map
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-palm leading-[1.05]">
            Find your golf community.
          </h2>
          <p className="text-foreground/70 mt-5 text-base md:text-lg leading-relaxed">
            La Quinta&rsquo;s private golf clubs on one map. Tap a club to open its profile.
          </p>
        </div>
        <Link
          href="/desert-lifestyle-map"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-palm border-b border-palm pb-1 hover:text-gold hover:border-gold transition-colors"
        >
          Open the full lifestyle map <ArrowUpRight size={13} />
        </Link>
      </div>
      <LifestyleMap snippet />
    </section>
  );
}
