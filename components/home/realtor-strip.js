import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

// Slim realtor strip at the bottom of the home page (Dec 11, 2026). The full
// recruitment pitch lives on /collaborators so the home page stays buyer-first.
export default function RealtorStrip() {
  return (
    <section id="become-our-partner" className="bg-palm text-sand-50 scroll-mt-24">
      <div className="container py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <div className="text-[11px] uppercase tracking-[0.28em] text-gold mb-2">For Realtors &middot; La Quinta</div>
          <p className="font-serif text-2xl leading-snug">One Real Estate Collaborator for La Quinta&rsquo;s golf communities.</p>
        </div>
        <Link
          href="/collaborators"
          className="inline-flex items-center gap-2 rounded-full bg-gold text-palm font-semibold tracking-[0.18em] uppercase text-xs px-7 py-4 hover:bg-gold/90 transition-colors self-start md:self-auto"
        >
          See the Collaborator offer <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  );
}
