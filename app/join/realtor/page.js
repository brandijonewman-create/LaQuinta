import RealtorCheckout from '@/components/join/RealtorCheckout';
import { partner, partnerIsSigned } from '@/lib/exclusive-partner';

// Realtor checkout (Brandi Jo, Dec 19, 2026). Not indexed: reached from the realtor buttons.
// La Quinta's seat is held (Kathy Schowe): the page puts Kathy front and center
// and shows that La Quinta's realtor chose this site (Brandi Jo, Dec 19, 2026:
// "just put her on the page and make it look good", no stats or bio details).
export const metadata = {
  title: 'For Realtors | La Quinta Golf Lifestyle',
  description: "Kathy Schowe is La Quinta Golf Lifestyle's realtor. One realtor represents each site in the Golf Lifestyle Network.",
  robots: { index: false, follow: true },
};

const HERO = { image: '/images/hero/homepage-hero-golden-hour.webp', alt: 'A desert golf green beside a lake at sunset, with palms and the Santa Rosa Mountains behind', note: 'AI-generated image' };

function KathyHeld() {
  const k = partner.signed;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-palm text-white">
        <img src={HERO.image} alt={HERO.alt} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-palm/60 via-palm/70 to-palm" />
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center md:py-28">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Our La Quinta Realtor</p>
          <div className="mt-8 rounded-full bg-gradient-to-br from-gold to-gold-dark p-1.5 shadow-2xl">
            <img
              src={k.photo}
              alt={`${k.name}, ${k.brokerage}`}
              width={220}
              height={220}
              className="h-44 w-44 rounded-full border-4 border-palm object-cover md:h-56 md:w-56"
            />
          </div>
          <h1 className="mt-8 font-serif text-5xl leading-tight md:text-6xl">{k.name}</h1>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] text-white/75">{k.brokerage}</p>
          <p className="mt-8 max-w-xl font-serif text-2xl italic leading-snug text-sand-100 md:text-3xl">
            La Quinta&rsquo;s realtor chose La Quinta Golf Lifestyle.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={k.idxUrl} target="_blank" rel="noopener" className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-wider text-palm hover:bg-gold-dark">
              See Homes with Kathy
            </a>
            <a href="/#your-realtor" className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:bg-white/10">
              Meet Kathy
            </a>
          </div>
          <p className="mt-10 text-[11px] text-white/50">Background: {HERO.note}</p>
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-20">
          <p className="text-xs uppercase tracking-[0.22em] text-terracotta-dark">One realtor per site</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-ink md:text-4xl">The La Quinta seat is Kathy&rsquo;s.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/75">
            Every other La Quinta category is open to one local business. Claim yours before a competitor does.
          </p>
          <a href="/join" className="mt-8 inline-flex rounded-full bg-ink px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:opacity-90">
            See Open Categories
          </a>
        </div>
      </section>
    </>
  );
}

export default function RealtorJoinPage() {
  if (partnerIsSigned()) return <KathyHeld />;
  return <RealtorCheckout market="la-quinta" siteName="La Quinta Golf Lifestyle" hero={HERO} />;
}
