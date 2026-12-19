// The /join sales copy, every site (Brandi Jo, Dec 19, 2026, line by line).
// Source: claude/drafts/join-page-copy-2026-12-19.md in the network project.

function H({ children }) {
  return <h2 className="mt-12 font-serif text-2xl leading-snug text-ink md:text-3xl">{children}</h2>;
}
function P({ children }) {
  return <p className="mt-4 text-lg leading-relaxed text-ink/80">{children}</p>;
}

export default function JoinIntro({ marketName }) {
  const site = `${marketName} Golf Lifestyle`;
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-ink/60">Founding Collaborator</p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">Be the answer your next client finds.</h1>
      <p className="mt-4 font-serif text-xl leading-snug text-ink md:text-2xl">
        Your name on every page. Every lead in your category, straight to you.
      </p>
      <P>
        Golf Lifestyle Network is a technology company built by a golfer, entrepreneur and real estate investor. We find the
        questions people ask Google and ChatGPT about living the golf lifestyle in {marketName}, answer them, and send every
        person who asks about your category directly to you.
      </P>

      <H>Your next client is asking AI right now</H>
      <P>
        Buyers no longer scroll through ten blue links. They ask ChatGPT, Google&rsquo;s AI answers and Perplexity, and they
        get one answer back. That&rsquo;s answer engine optimization, or AEO. AI names the sources that teach, educate and
        share value without a price tag. The businesses that educate future clients before the first call become the answer.
        Everyone else stays invisible.
      </P>
      <P>
        Most local businesses run a website that sells and a social feed that posts. Neither answers the questions your
        clients are asking. We do that for you: every article we publish answers a real question people in {marketName} are
        searching, built to rank on Google and get cited by AI. Your name sits inside every one of those answers.
      </P>

      <H>Meet the Publisher</H>
      <P>
        Brandi Jo Newman is a golfer, entrepreneur and real estate investor. She played professional golf for 11 years on six
        continents. She still plays several times a week, travels to golf destinations and competes as a top amateur. For 30
        years she has built and marketed businesses while investing in real estate. Today she advises small business founders
        on how to step out of their company&rsquo;s day to day without selling it. Every site in the network carries her
        standard: verified facts, real answers and one trusted business per category.
      </P>

      <H>What you get for $199 a month</H>
      <ul className="mt-4 space-y-2 text-lg leading-relaxed text-ink/80">
        <li>&bull; Your category, closed to every competitor on {site}</li>
        <li>&bull; Every lead in your category, sent directly to you the moment it arrives</li>
        <li>&bull; Your name and link on every page of the site</li>
        <li>&bull; Your name in every article we publish, each one built for Google and AI answers</li>
        <li>&bull; Your founding rate, locked for life</li>
      </ul>
    </div>
  );
}
