// The /join sales copy, every site (Brandi Jo, Dec 19, 2026, line by line).
// Source: claude/drafts/join-page-copy-2026-12-19.md in the network project.
// Dec 20, 2026: the seat and the form in the hero, "What you get" next, then the approved copy.
// Layout (Dec 19, 2026): golden-hour hero, the realtor who chose the site,
// the AI section beside a club image, the Publisher with her photo, and the
// offer on a navy band. Every word is the approved copy.

const HERO = {
  image: '/images/hero/homepage-hero-golden-hour.webp',
  alt: 'A desert golf green beside a lake at sunset, with palms and the Santa Rosa Mountains behind',
};
const CLUB = {
  image: '/images/lifestyle/private-club-life.webp',
  alt: 'A stone clubhouse patio set for dinner at sunset, overlooking a golf green, a lake and pickleball courts below the Santa Rosa Mountains',
};

function Credit({ className = '' }) {
  return <span className={`text-[10px] uppercase tracking-[0.2em] ${className}`}>AI-generated image</span>;
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold">
      <path fill="currentColor" d="M7.6 13.4 4.2 10l-1.4 1.4 4.8 4.8L17.2 6.6l-1.4-1.4z" />
    </svg>
  );
}

export default function JoinIntro({ marketName, realtor = null, headline, claim = null }) {
  const site = `${marketName} Golf Lifestyle`;
  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-palm text-white">
        <img src={HERO.image} alt={HERO.alt} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-palm/50 via-palm/70 to-palm" />
        <div className="mx-auto max-w-3xl px-4 pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Founding Collaborator</p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.05] md:text-6xl">{headline || 'Be the answer your next client finds.'}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
            One business per category. Every lead in your category goes straight to you, and your name sits on every page
            and in every article. $199 a month or $1,990 a year, with your founding rate locked for as long as you stay.
          </p>
          {claim}
          <div className="mt-12"><Credit className="text-white/50" /></div>
        </div>
      </section>

      {/* The realtor who chose the site */}
      {realtor && (
        <section className="border-b border-ink/10 bg-sand-100">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-10 text-center sm:flex-row sm:text-left">
            <div className="shrink-0 rounded-full bg-gradient-to-br from-gold to-gold-dark p-1 shadow-lg">
              <img src={realtor.photo} alt={`${realtor.name}, ${realtor.brokerage}`} width={112} height={112} className="h-24 w-24 rounded-full border-2 border-sand-100 object-cover md:h-28 md:w-28" />
            </div>
            <div>
              <p className="font-serif text-2xl italic leading-snug text-ink md:text-3xl">
                {marketName}&rsquo;s realtor chose {site}.
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-ink/60">
                {realtor.name} &middot; {realtor.brokerage}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* What you get */}
      <section className="bg-palm text-white">
        <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
          <h2 className="font-serif text-3xl leading-tight md:text-5xl">What you get for $199 a month</h2>
          <ul className="mt-10 space-y-5 text-lg leading-relaxed text-white/90 md:text-xl">
            {[
              `Your category, closed to every competitor on ${site}`,
              'Every lead in your category, sent directly to you the moment it arrives',
              'Your name and link on every page of the site',
              'Your name in every article we publish, each one built for Google and AI answers',
              'Your founding rate, locked for life',
            ].map((t) => (
              <li key={t} className="flex gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0">
                <Check />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-sand-50">
        <div className="mx-auto max-w-3xl px-4 pt-16 md:pt-24">
          <p className="text-lg leading-relaxed text-ink/80">
            Golf Lifestyle Network is a technology company built by a golfer, entrepreneur and real estate investor. We find the
            questions people ask Google and ChatGPT about living the golf lifestyle in {marketName}, answer them, and send every
            person who asks about your category directly to you.
          </p>
        </div>
      </section>

      {/* Your next client is asking AI right now */}
      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:gap-14 md:py-24">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-ink md:text-5xl">Your next client is asking AI right now</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              Buyers no longer scroll through ten blue links. They ask ChatGPT, Google&rsquo;s AI answers and Perplexity, and they
              get one answer back. That&rsquo;s answer engine optimization, or AEO. AI names the sources that teach, educate and
              share value without a price tag. The businesses that educate future clients before the first call become the answer.
              Everyone else stays invisible.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              Most local businesses run a website that sells and a social feed that posts. Neither answers the questions your
              clients are asking. We do that for you: every article we publish answers a real question people in {marketName} are
              searching, built to rank on Google and get cited by AI. Your name sits inside every one of those answers.
            </p>
          </div>
          <figure className="relative overflow-hidden rounded-2xl shadow-xl">
            <img src={CLUB.image} alt={CLUB.alt} className="aspect-[4/5] w-full object-cover" />
            <Credit className="absolute bottom-3 right-4 text-white/85 [text-shadow:_0_1px_3px_rgba(0,0,0,0.7)]" />
          </figure>
        </div>
      </section>

      {/* Meet the Publisher */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-24">
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:gap-12 md:text-left">
            <img src="/images/brandi-jo-newman.webp" alt="Brandi Jo Newman, Publisher" width={224} height={224} className="h-44 w-44 shrink-0 rounded-full object-cover shadow-xl ring-4 ring-sand-100 md:h-56 md:w-56" />
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-terracotta-dark">Brandi Jo Newman</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-5xl">Meet the Publisher</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/80">
                Brandi Jo Newman is a golfer, entrepreneur and real estate investor. She played professional golf for 11 years on six
                continents. She still plays several times a week, travels to golf destinations and competes as a top amateur. For 30
                years she has built and marketed businesses while investing in real estate. Today she advises small business founders
                on how to step out of their company&rsquo;s day to day without selling it. Every site in the network carries her
                standard: verified facts, real answers and one trusted business per category.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
