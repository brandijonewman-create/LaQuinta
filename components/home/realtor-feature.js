import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { partner } from '@/lib/exclusive-partner';

// Home page Real Estate Collaborator feature (preview, Dec 12, 2026).
// Facts from Kathy Schowe's own agent page (californialifestylerealty.com,
// checked Dec 8, 2026). Photo: her own headshot from her agent page;
// falls back to a monogram if no photo is set.
export default function RealtorFeature() {
  const k = partner.signed;
  if (partner.status !== 'signed' || !k) return null;

  const facts = [
    { label: 'Home club', value: 'La Quinta Country Club member since 2000' },
    { label: 'Selling La Quinta', value: 'Since 2007' },
    { label: 'Lives', value: 'In La Quinta, full time' },
    { label: 'Focus', value: 'Golf properties' },
  ];

  return (
    <section id="your-realtor" className="bg-sand-100 scroll-mt-24">
      <div className="container py-20 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-4">
          {k.photo ? (
            <img
              src={k.photo}
              alt={`${k.name}, ${k.brokerage}`}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full max-w-sm mx-auto rounded-sm object-cover object-top bg-palm"
            />
          ) : (
            <div
              className="aspect-[4/5] w-full max-w-sm mx-auto rounded-sm bg-palm flex flex-col items-center justify-center text-sand-50"
              role="img"
              aria-label={`Photo of ${k.name} coming soon`}
            >
              <span className="font-serif text-7xl tracking-wide">KS</span>
              <span className="mt-4 text-[10px] uppercase tracking-[0.28em] text-gold">Photo coming soon</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-8">
          <div className="editorial-eyebrow mb-4">
            <span className="editorial-rule" />
            Your La Quinta Realtor
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-palm leading-[1.05]">
            <Link href="/kathy-schowe" className="hover:text-gold transition-colors">{k.name}</Link>, a golfer selling golf homes.
          </h2>
          <p className="text-foreground/75 mt-6 text-base md:text-lg leading-relaxed max-w-2xl">
            Kathy played women&rsquo;s golf at Texas Tech and moved to California in 1989
            to play professional golf. She has been a member at La Quinta Country Club
            since 2000 and has sold La Quinta homes since 2007. She lives here full time,
            and her focus is golf properties.
          </p>

          <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-6 max-w-2xl">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-palm/20 pt-4">
                <dt className="text-[11px] uppercase tracking-[0.24em] text-gold">{f.label}</dt>
                <dd className="font-serif text-xl text-palm mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-sm text-foreground/60">
            {k.brokerage} &middot; {k.license} &middot; {k.office}
          </p>

          {k.socials?.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="text-[11px] uppercase tracking-[0.24em] text-gold">Follow Kathy</span>
              {k.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="text-xs uppercase tracking-[0.2em] text-palm border-b border-palm/40 pb-0.5 hover:text-gold hover:border-gold transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={k.idxUrl || k.agentPage}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-palm text-sand-50 font-semibold tracking-[0.18em] uppercase text-xs px-7 py-4 hover:bg-palm/90 transition-colors"
            >
              See Homes for Sale <ArrowUpRight size={15} />
            </a>
            <Link
              href="/kathy-schowe"
              className="inline-flex items-center gap-2 rounded-full border border-palm text-palm font-semibold tracking-[0.18em] uppercase text-xs px-7 py-4 hover:bg-palm hover:text-sand-50 transition-colors"
            >
              Meet Kathy
            </Link>
            <Link
              href="/communities/la-quinta-country-club"
              className="inline-flex items-center gap-2 rounded-full border border-palm text-palm font-semibold tracking-[0.18em] uppercase text-xs px-7 py-4 hover:bg-palm hover:text-sand-50 transition-colors"
            >
              Her Home Club
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
