// PREVIEW ONLY (branch preview/kathy-home, Dec 12, 2026): Kathy Schowe's
// listing reel for her approval. noindex. Never merge to vercel-mongo.
export const metadata = {
  title: 'Listing reel preview',
  robots: { index: false, follow: false },
};

const script = [
  ['Welcome to La Quinta Country Club, and a modern, updated condo with a cool vibe.', 'Living room, with your photo and name'],
  ["Watch the PGA Tour's American Express from your own patio.", 'Patio and fire pit'],
  ['Soaring ceilings, soft desert light, and windows on the mountains and the lake.', 'Dining room'],
  ['Porcelain tile and an open floor plan.', 'Kitchen'],
  ['Two spacious suites.', 'Primary suite'],
  ['The remodeled bath has a soaking tub and a glass shower.', 'Bath'],
  ['Furnished, and ready for your art and personal touches.', 'Second bath'],
  ['Right by the new chipping and practice green. Grab a glass of wine and work on your short game in the evening.', 'Golf, lake and mountains'],
  ['Across the street from La Quinta Resort, close to Old Town, and the Coachella and Stagecoach shuttle.', 'Community pool'],
  ['Two bedrooms, two baths, 2,273 square feet, offered at $797,000. Listed by Kathy Schowe, California Lifestyle Realty. Come see it today.', 'End slide: your photo, DRE 01780607 and @kschowe'],
];

const checks = [
  'The reel and the narration are good to go',
  '$797,000 is still the current price',
  'We may use this headshot, or you will send a newer one',
  'Your original listing photos, if you have them, for a sharper version',
  'Your name is said the way you like it',
];

export default function KathyReelPreview() {
  return (
    <>
      <section className="bg-palm text-sand-50">
        <div className="container py-14 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[340px] rounded-[34px] bg-black p-2.5 ring-1 ring-white/15">
              <video
                src="/previews/kathy-49430/reel.mp4"
                poster="/previews/kathy-49430/poster.jpg"
                controls
                playsInline
                preload="metadata"
                className="block w-full aspect-[9/16] rounded-[26px] bg-black"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-gold font-semibold mb-3">Draft for your approval</p>
            <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] mb-5">
              Your listing reel, 49430 Avenida Club La Quinta
            </h1>
            <p className="text-sand-50/85 text-lg max-w-xl mb-7">
              Kathy, here is the Instagram reel we made from your listing at La Quinta Country Club.
              Press play with the sound on. Nothing posts until you say yes.
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/20 rounded-xl overflow-hidden mb-6">
              {[['$797,000', 'Price on the end slide'], ['2 bed, 2 bath', '2,273 sq ft'], ['54 sec', 'Vertical, with narration']].map(([v, l]) => (
                <div key={v} className="bg-palm px-4 py-3">
                  <dt className="font-serif text-2xl text-white whitespace-nowrap">{v}</dt>
                  <dd className="text-sm text-sand-50/70">{l}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-sand-50/70">
              Listing photos courtesy of California Lifestyle Realty. Your headshot is from your agent page.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="container py-14 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl text-palm mb-2">What the narrator says</h2>
            <p className="text-foreground/65 mb-6">Written from your listing description. One line plays over each photo.</p>
            <ol>
              {script.map(([line, photo], i) => (
                <li key={i} className="grid grid-cols-[2.2em_1fr] gap-2 py-3 border-t border-palm/15">
                  <span className="font-serif text-xl text-gold">{i + 1}</span>
                  <div>
                    {line}
                    <span className="block text-sm text-foreground/60">{photo}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="lg:col-span-5 bg-white border border-palm/15 rounded-2xl p-6">
            <h2 className="font-serif text-3xl text-palm mb-2">Before it posts</h2>
            <p className="text-foreground/65 mb-4">A quick yes on each, or tell us what to change.</p>
            <ul className="mb-5">
              {checks.map((c) => (
                <li key={c} className="grid grid-cols-[22px_1fr] gap-3 py-2.5 border-t border-palm/10 first:border-t-0">
                  <span className="mt-1 h-[18px] w-[18px] rounded border-2 border-gold" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-foreground/60">
              Reply to the email or message this link came in. The Content Team, La Quinta Golf Lifestyle.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
