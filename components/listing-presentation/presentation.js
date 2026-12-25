'use client';

import { useEffect, useState } from 'react';
import { fromHash } from './link';

const wrap = 'mx-auto max-w-6xl px-6';
const h2 = 'font-serif text-3xl md:text-5xl leading-tight text-balance';
const link = 'font-semibold underline decoration-gold decoration-2 underline-offset-4';

const plan = [
  ['Before it lists', 'You and Kathy choose what leads', 'Fairway position, views, the club, the HOA. The details a golf buyer asks about first are ready on day one.'],
  ['Listing week', 'Your home gets its own article', 'A full article on La Quinta Golf Lifestyle with your photos, your community and Kathy as the contact.'],
  ['Listing week', 'Your home gets its own reel', 'A narrated video made from your listing photos, published on our Golf Lifestyle Network Instagram.'],
  ['While it is for sale', 'It joins our homes for sale page', 'Your home sits with Kathy\u2019s other golf listings, and each one leads to her.'],
  ['When it sells', 'The article is marked Sold', 'Your home becomes part of the community\u2019s story on the site.'],
];

const ready = [
  ['HOA', 'Current fees, what they cover, the rules, and any assessment coming up.'],
  ['The club', 'Whether a membership is part of the sale, and the club\u2019s own contact for buyers.'],
  ['The home', 'Dates for the roof, air conditioning, pool equipment and any remodel.'],
  ['Golf living', 'Cart storage, cart access to the club, and which hole the home sits on.'],
];

function Contact({ agent, dark }) {
  const line = dark ? 'border-white/70 text-white' : 'border-palm text-palm';
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a href={`tel:${agent.tel}`} className="rounded-full bg-gold px-7 py-4 text-center font-semibold text-palm">Call {agent.phone}</a>
      <a href={`sms:${agent.tel}`} className={`rounded-full border px-7 py-4 text-center font-semibold ${line}`}>Text {agent.firstName}</a>
    </div>
  );
}

export default function Presentation({ data }) {
  const { agent, communities, articleCount } = data;
  const [home, setHome] = useState({ address: '', community: '', highlights: [] });

  useEffect(() => {
    const read = () => setHome(fromHash(window.location.hash));
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const chosen = communities.find((x) => x.slug === home.community);
  const c = chosen || communities.find((x) => x.slug === 'la-quinta-country-club');
  const place = chosen ? c.name : 'La Quinta';

  return (
    <div className="-mt-11 md:-mt-[4.5rem] bg-sand-50 text-palm text-[17px] leading-relaxed">
      <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-palm text-white">
        <img src={c.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-palm via-palm/70 to-palm/30" />
        <p className="absolute left-6 top-6 font-serif text-xl drop-shadow">La Quinta Golf Lifestyle</p>
        <div className={`${wrap} w-full pb-10 pt-28 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end`}>
          <div className="min-w-0">
            <p className="text-lg text-sand-100">Prepared for the owners of</p>
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] mt-2 break-words text-balance">{home.address || 'Your La Quinta golf home'}</h1>
            <p className="mt-4 text-xl text-sand-100">{chosen ? `${c.name}${/la quinta/i.test(c.name) ? '' : ', La Quinta'}` : 'La Quinta, California'}</p>
            {home.highlights.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {home.highlights.map((x, i) => <li key={i} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-palm">{x}</li>)}
              </ul>
            )}
          </div>
          <div className="flex items-center gap-5 lg:max-w-sm">
            <img src={agent.photo} alt={agent.name} className="h-28 w-28 shrink-0 rounded-full border-4 border-gold object-cover object-top" />
            <div>
              <p className="font-serif text-2xl leading-tight">{agent.name}</p>
              <p className="mt-1 text-sm text-sand-100">{agent.business}<br />{agent.license}</p>
            </div>
          </div>
        </div>
        <p className="px-6 pb-3 text-right text-[13px] text-white/80">AI-generated image of the community setting, not your home</p>
      </section>

      <section className={`${wrap} py-16 md:py-24 grid gap-10 md:grid-cols-2 md:items-center`}>
        <div>
          <h2 className={h2}>Sell the home and the golf lifestyle around it</h2>
          <p className="mt-6">A golf buyer chooses the club, the course and the community along with the house. La Quinta Golf Lifestyle answers those questions for people researching {place}, and Kathy is the one realtor on the site.</p>
          <p className="mt-4">Your home is introduced in that setting, with Kathy as the person to call.</p>
        </div>
        <figure className="border-l-4 border-gold pl-6">
          <blockquote className="font-serif text-2xl md:text-3xl leading-snug">&ldquo;I have played most all of the courses in the valley, experienced guest days and parties. I am able to share the inside scoop!&rdquo;</blockquote>
          <figcaption className="mt-4 font-semibold">Kathy Schowe</figcaption>
        </figure>
      </section>

      <section className="bg-palm text-sand-50">
        <div className={`${wrap} py-16 md:py-24`}>
          <h2 className={h2}>The plan for your home</h2>
          <ol className="mt-10">
            {plan.map(([when, title, body]) => (
              <li key={title} className="grid gap-x-8 gap-y-1 border-t border-white/25 py-6 md:grid-cols-[11rem_1fr_1.3fr]">
                <span className="font-semibold text-gold">{when}</span>
                <h3 className="font-serif text-2xl leading-snug">{title}</h3>
                <p className="text-sand-50/85">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-sand-50/80">Nothing about your home is published until you approve it. Pricing, showings and the MLS are Kathy&rsquo;s part of the plan, and she covers them with you in person.</p>
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24 grid gap-12 md:grid-cols-[minmax(0,320px)_1fr] md:items-center`}>
        <video controls playsInline preload="none" poster="/previews/kathy-49430/poster.jpg" className="mx-auto w-full max-w-[320px] rounded-[2rem] border-8 border-palm bg-palm" aria-label="Listing reel for 49430 Avenida Club La Quinta">
          <source src="/previews/kathy-49430/reel.mp4" type="video/mp4" />
        </video>
        <div>
          <h2 className={h2}>See one we made for Kathy</h2>
          <p className="mt-6">This is the reel for Kathy&rsquo;s listing at 49430 Avenida Club La Quinta, inside La Quinta Country Club. It uses the real listing photos, room by room, and closes with Kathy.</p>
          <p className="mt-4 text-sm text-palm/75">Published December 2026. Price shown as of that date. Listing photos courtesy of California Lifestyle Realty. AI-generated voiceover.</p>
        </div>
      </section>

      <section className="bg-sand-200">
        <div className={`${wrap} py-16 md:py-24 grid gap-10 md:grid-cols-2 md:items-center`}>
          <figure>
            <img src={c.image} alt={`Golf setting at ${c.name}`} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
            <figcaption className="mt-2 text-[13px]">AI-generated image</figcaption>
          </figure>
          <div>
            <h2 className={h2}>Buyers can already read about {c.name}</h2>
            {c.tagline && <p className="mt-6">{c.tagline}</p>}
            <ul className="mt-6 space-y-4">
              <li><a href={`/communities/${c.slug}`} target="_blank" rel="noopener" className={link}>Open the {c.name} page</a></li>
              {c.links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener" className={link}>{l.title}</a></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <h2 className={h2}>What to have ready for a golf buyer</h2>
        <p className="mt-5 max-w-2xl">Gather these before the photos. Clear answers keep an interested buyer moving.</p>
        <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
          {ready.map(([t, d]) => (
            <div key={t} className="border-t-2 border-palm py-6">
              <dt className="font-serif text-2xl">{t}</dt>
              <dd className="mt-2">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-palm text-sand-50">
        <div className={`${wrap} py-16 md:py-24 grid gap-12 md:grid-cols-2`}>
          <div>
            <h2 className={h2}>Your realtor, Kathy Schowe</h2>
            <p className="mt-6 text-sand-50/90">Kathy lives in La Quinta full time and focuses on La Quinta golf properties. She is named in {articleCount} articles and guides on this site.</p>
            <div className="mt-8"><Contact agent={agent} dark /></div>
            <p className="mt-6"><a href={agent.path} target="_blank" rel="noopener" className={link}>Read Kathy&rsquo;s profile</a></p>
          </div>
          <dl>
            {agent.facts.map((f) => (
              <div key={f.label} className="border-t border-white/25 py-5">
                <dt className="text-gold font-semibold">{f.label}</dt>
                <dd className="font-serif text-2xl leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <footer className={`${wrap} pb-12 text-[13px] leading-relaxed text-sand-50/80 space-y-2`}>
          <p className="border-t border-white/25 pt-6">{agent.name}, {agent.business}, {agent.license}. Homes sold figure is from Kathy&rsquo;s agent page. This page describes a marketing plan. It is not an appraisal or a promise of a sale, price or timing.</p>
          <p>If your home is listed with another broker, this is not a solicitation of that listing. Equal Housing Opportunity.</p>
          <p>La Quinta Golf Lifestyle is not a brokerage and is not affiliated with the clubs it covers. Some businesses featured on this site are Collaborators who support it.</p>
        </footer>
      </section>
    </div>
  );
}
