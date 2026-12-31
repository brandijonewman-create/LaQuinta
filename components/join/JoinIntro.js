// The /join sales copy, every site (Brandi Jo, Dec 19, 2026, line by line).
// Source: claude/drafts/join-page-copy-2026-12-19.md in the network project.
// Layout (Dec 19, 2026): golden-hour hero, the realtor who chose the site,
// the AI section beside a club image, the Publisher with her photo, and the
// offer on a navy band. Every word is the approved copy.

import { PRICE_NOTE, StruckPrice } from './JoinPrice';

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

// Every buy button on the page (Dec 21, 2026: "More buttons, cards and links to buy").
function Claim({ onClaim, plan, children = 'Claim Your Category', light = false, className = '' }) {
  return (
    <a
      href="#open-categories"
      onClick={() => onClaim && onClaim(plan)}
      className={`inline-flex justify-center rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-wider ${light ? 'bg-palm text-white hover:opacity-90' : 'bg-gold text-palm hover:bg-gold-dark'} ${className}`}
    >
      {children}
    </a>
  );
}

export default function JoinIntro({ marketName, realtor = null, onClaim }) {
  const site = `${marketName} Golf Lifestyle`;
  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-palm text-white">
        <img src={HERO.image} alt={HERO.alt} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-palm/50 via-palm/70 to-palm" />
        <div className="mx-auto max-w-3xl px-4 pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Founding Collaborator</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] md:text-7xl">Be the answer your next client finds.</h1>
          <p className="mt-6 font-serif text-2xl leading-snug text-sand-100 md:text-3xl">
            Your name on every page. The local authority in your category.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Golf Lifestyle Network is a technology company built by a golfer, entrepreneur and real estate investor. We find the
            questions people ask Google and ChatGPT about living the golf lifestyle in {marketName}, answer them, and name you as
            the local expert in your category.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Claim onClaim={onClaim} />
            <div>
              <p className="font-serif text-3xl leading-none"><StruckPrice className="mr-3 text-white/60" />$79<span className="ml-2 font-sans text-base">a month</span></p>
              <p className="mt-2 text-sm text-white/80">{PRICE_NOTE} One business per category.</p>
            </div>
          </div>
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

      {/* In front of buyers ready to decide (Brandi Jo, Dec 23, 2026: "We place our collaborators in front of intent buyers ... We provide authority.") */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-dark">Intent buyers</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-5xl">In front of buyers who are ready to decide</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              Other services sell lists of people who once searched. We place you in front of the buyers themselves. The readers of {site} are
              home buyers and homeowners in {marketName}&rsquo;s private golf communities, researching a decision they are about to make. They
              come for answers, and they find you named as the local authority.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ['Intent', 'Every reader arrives with a question about a decision in front of them: the community, the home, the build, the loan.'],
              ['Qualified', 'High-net-worth golf households buying, owning and improving homes in private golf communities.'],
              ['Ready', 'They are researching now, before they call anyone. Your name is the one they read.'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-ink/10 bg-white p-7 shadow-sm">
                <p className="font-serif text-2xl text-ink">{k}</p>
                <p className="mt-3 leading-relaxed text-ink/75">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 font-serif text-2xl italic text-ink md:text-3xl">We bring the buyers. You become the authority.</p>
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
              searching, built to rank on Google and get cited by AI. Your name sits inside the answers that fit your expertise.
            </p>
            <Claim onClaim={onClaim} light className="mt-8">Become the Answer</Claim>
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
              <Claim onClaim={onClaim} light className="mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="bg-palm text-white">
        <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
          <h2 className="font-serif text-3xl leading-tight md:text-5xl">What you get for $79 a month</h2>
          <ul className="mt-10 space-y-5 text-lg leading-relaxed text-white/90 md:text-xl">
            {[
              `Your category, closed to every competitor on ${site}`,
              'Named as the local expert in your category, on the site that answers golf buyers\' questions',
              'Your name and link on every page of the site',
              'Your name in the articles that fit your expertise, each one built for Google and AI answers',
              'Bonus: contacts in your category go straight to you',
              'Your founding rate, locked for life',
            ].map((t) => (
              <li key={t} className="flex gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0">
                <Check />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {[
              ['monthly', 'Monthly', '$79', 'a month', PRICE_NOTE, 'Claim Monthly'],
              ['annual', 'Annual', '$790', 'a year', 'Two months free, locked for life', 'Claim Annual'],
            ].map(([plan, name, amount, per, note, cta]) => (
              <div key={plan} className={`flex flex-col rounded-2xl p-7 ${plan === 'annual' ? 'bg-gold text-palm' : 'bg-white/5 ring-1 ring-white/20'}`}>
                <p className={`text-xs uppercase tracking-[0.22em] ${plan === 'annual' ? 'text-palm/70' : 'text-gold'}`}>{name}</p>
                <p className="mt-3 font-serif text-5xl leading-none">{plan === 'monthly' && <StruckPrice className="mr-3 text-white/60" />}{amount}<span className="ml-2 font-sans text-base">{per}</span></p>
                <p className={`mt-3 ${plan === 'annual' ? 'text-palm/80' : 'text-white/75'}`}>{note}</p>
                <Claim onClaim={onClaim} plan={plan} light={plan === 'annual'} className="mt-6 w-full">{cta}</Claim>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* How it compares (Brandi Jo, Dec 21, 2026). Competitor prices from each
          company's published pricing and industry reports, checked Dec 21, 2026:
          Yelp Ads from $150 a month (about $320 average per location, Yelp Q3 2026 10-Q);
          Angi $15 to $85 per lead plus about $300 a year, each lead shared with 3 to 8 pros;
          AI article tools (Outrank, RankYak, SEObot) $49 to $99 a month. No links to competitors. */}
      <section className="bg-sand-50">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-24">
          <h2 className="font-serif text-3xl leading-tight text-ink md:text-5xl">How it compares</h2>
          <p className="mt-4 text-lg text-ink/75">What local businesses pay for attention, side by side.</p>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-ink/10 bg-white shadow-sm">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm md:text-base">
              <thead>
                <tr className="border-b border-ink/10">
                  <th scope="col" className="p-4 font-medium text-ink/60"><span className="sr-only">Feature</span></th>
                  <th scope="col" className="bg-palm p-4 font-serif text-lg text-white">{site}<span className="block text-xs font-sans uppercase tracking-[0.18em] text-gold">Founding Collaborator</span></th>
                  <th scope="col" className="p-4 font-serif text-lg text-ink">Yelp Ads</th>
                  <th scope="col" className="p-4 font-serif text-lg text-ink">Angi</th>
                  <th scope="col" className="p-4 font-serif text-lg text-ink">AI article tools</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Price', '$79 a month', 'From $150 a month, about $320 on average', '$15 to $85 per lead, plus about $300 a year', '$49 to $99 a month'],
                  ['Your rate', 'Locked for life', 'Clicks priced by auction', 'Lead prices set by Angi', 'Set by the tool'],
                  ['Your category', 'Yours alone on the site', 'Open to every advertiser', 'Each lead shared with 3 to 8 pros', 'Open to anyone'],
                  ['Who reads it', 'Golf households in private golf communities', 'Everyone on Yelp', 'Everyone on Angi', 'Whoever finds your site'],
                  ['Your name in articles', 'Every article that fits your expertise', 'Not included', 'Not included', 'Only on your own site'],
                  ['Built for Google and AI answers', 'Yes, every article', 'Not included', 'Not included', 'Yes, if your site ranks'],
                  ['Who does the work', 'We do', 'You manage the budget', 'You chase each lead', 'You run your site'],
                ].map(([label, ours, ...rest]) => (
                  <tr key={label} className="border-b border-ink/10 last:border-0">
                    <th scope="row" className="p-4 font-medium text-ink">{label}</th>
                    <td className="bg-palm/95 p-4 font-semibold text-white"><span className="flex gap-2"><Check />{ours}</span></td>
                    {rest.map((v, i) => <td key={i} className="p-4 text-ink/70">{v}</td>)}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-ink/10">
                  <th scope="row" className="p-4"><span className="sr-only">Claim</span></th>
                  <td className="bg-palm/95 p-4"><Claim onClaim={onClaim} className="w-full px-4 py-3 text-xs">Claim Your Seat</Claim></td>
                  <td colSpan={3} className="p-4" />
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="mt-4 text-xs text-ink/55">Competitor prices from each company&rsquo;s published pricing and industry reports, December 2026.</p>
          <Claim onClaim={onClaim} className="mt-8" />
        </div>
      </section>
    </div>
  );
}
