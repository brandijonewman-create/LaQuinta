// The Decision Brief (Brandi Jo, Dec 18, 2026; numbers-first v2 Dec 19, 2026).
// Replaces the TL;DR on any article whose frontmatter carries `brief`.
// Searchers want the number, so v2 leads with it, then hands them to the
// Real Estate Collaborator with their next question already written.
//
// Frontmatter (v2):
//   brief:
//     join: "$150K to $160K"          # big figure, "to join"
//     dues: "$15K to $43.5K"          # big figure, "a year in dues"
//     firstYear: "$165K to $203.5K"   # first year, all in, before the home
//     fits: "golf households who ..."
//     knowFirst: "membership is by invitation"
//     topic: "homes at Tradition"
//     ask: "What does Tradition cost all-in with a home?"   # prefilled text
//     checklist: "/downloads/tradition-tour-checklist"     # optional
// Older briefs (answer, costs, fits, knowFirst) still render in the v1 layout.
// Ranges in our voice; never name a publication (Dec 19, 2026).
import Link from 'next/link';
import { realtorContact } from '@/components/blog/realtor-contact';
import OpenSeat from '@/components/blog/open-seat';
import { Tag, Users, Lightbulb } from 'lucide-react';

// Every brief value starts with a capital letter (Brandi Jo, Dec 21, 2026:
// "these not capitalized and no icons, it doesn't read well"). Fixed here so
// every article reads right without touching frontmatter.
function cap(v) {
  if (typeof v !== 'string') return v;
  const i = v.search(/\S/);
  if (i < 0) return v;
  return v.slice(0, i) + v.charAt(i).toUpperCase() + v.slice(i + 1);
}

function Item({ label, icon: Icon, children }) {
  return (
    <div className="border-t-2 border-terracotta pt-4">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-2.5">
        {Icon && <Icon className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={2.25} aria-hidden="true" />}
        {label}
      </p>
      <p className="text-[15px] leading-relaxed text-sand-50">{cap(children)}</p>
    </div>
  );
}

export default function DecisionBrief({ brief: given, tldr, excerpt, seat, showRealtor = true }) {
  // Every article gets a Decision Brief (Brandi Jo, Dec 19, 2026: "Everywhere
  // there is a TLDR, I want a decision brief"). Without a written brief, the
  // article's fact-checked TLDR fills it: first point is the answer, the rest
  // are the points to know.
  const points = Array.isArray(tldr) ? tldr.filter(Boolean) : [];
  const brief = given || (points.length ? { answer: points[0], points: points.slice(1) } : (excerpt ? { answer: excerpt, points: [] } : null));
  if (!brief || !(brief.join || brief.answer)) return null;
  // Kathy only on real estate articles (Brandi Jo, Dec 19, 2026).
  const k = showRealtor ? realtorContact(brief) : null;
  const v2 = Boolean(brief.join);
  // Columns match the items present, so two items get half the width each
  // (Brandi Jo, Dec 21, 2026: "spread that out a little bit").
  const itemCount = [brief.costs, brief.fits, brief.knowFirst].filter(Boolean).length;
  const itemCols = itemCount === 3 ? 'sm:grid-cols-3' : itemCount === 2 ? 'sm:grid-cols-2' : '';

  return (
    <section id="decision-brief" data-collaborator={k || seat ? 'brief' : undefined} aria-label="The Decision Brief" className="not-prose mt-10 bg-palm text-sand-50 rounded-lg px-5 py-6 sm:px-8 sm:py-8 shadow-[0_18px_40px_rgba(6,40,64,0.18)]">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.28em] text-terracotta mb-4">The Decision Brief</h2>

      {v2 ? (
        <>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="font-serif text-[26px] sm:text-4xl leading-tight text-white">{brief.join}</p>
              <p className="text-[13px] text-sand-50/75 mt-1">to join</p>
            </div>
            {brief.dues && (
              <div>
                <p className="font-serif text-[26px] sm:text-4xl leading-tight text-white">{brief.dues}</p>
                <p className="text-[13px] text-sand-50/75 mt-1">a year in dues</p>
              </div>
            )}
          </div>
          {brief.firstYear && (
            <div className="bg-palm-700 border-l-[3px] border-terracotta rounded px-3 py-2.5 mb-4 text-[14px] text-white">
              <span className="font-semibold text-terracotta">First year, all in:</span> {brief.firstYear} before the home
            </div>
          )}
          <div className="space-y-1.5 text-[14px] leading-relaxed mb-5">
            {brief.fits && <p><span className="font-semibold text-terracotta">Fits:</span> {cap(brief.fits)}</p>}
            {brief.knowFirst && <p><span className="font-semibold text-terracotta">Know first:</span> {cap(brief.knowFirst)}</p>}
          </div>
        </>
      ) : (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-1.5">The answer</p>
          <p className="font-serif text-2xl sm:text-3xl leading-snug text-white mb-9">{cap(brief.answer)}</p>
          {Array.isArray(brief.points) ? (
            brief.points.length > 0 && (
              <>
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-2">
                  <Lightbulb className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={2.25} aria-hidden="true" />
                  Know this first
                </p>
                <ul className="space-y-2 mb-7 text-[15px] leading-relaxed text-sand-50/90">
                  {brief.points.map((t, i) => (
                    <li key={i} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-terracotta flex-shrink-0" aria-hidden="true" /><span>{cap(t)}</span></li>
                  ))}
                </ul>
              </>
            )
          ) : (
            <div className={`grid gap-8 sm:gap-10 mb-9 ${itemCols}`}>
              {brief.costs && <Item label="What it costs" icon={Tag}>{brief.costs}</Item>}
              {brief.fits && <Item label="Who it fits" icon={Users}>{brief.fits}</Item>}
              {brief.knowFirst && <Item label="Know this first" icon={Lightbulb}>{brief.knowFirst}</Item>}
            </div>
          )}
        </>
      )}

      {k?.sms && (
        <div className={`grid gap-4 ${brief.checklist ? 'sm:grid-cols-2 sm:items-start' : ''}`}>
          {/* Without a checklist, Kathy fills the full width: face and name on the left,
              ask and phone on the right, bigger (Brandi Jo, Dec 21, 2026). */}
          <div className={brief.checklist ? '' : 'md:grid md:grid-cols-2 md:items-center md:gap-6'}>
            {/* Kathy's face inside the brief, on every screen size (Brandi Jo, Dec 19, 2026). */}
            <div className={`flex items-center gap-4 mb-4 min-w-0 ${brief.checklist ? '' : 'md:mb-0'}`}>
              {k.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={k.photo} alt={`${k.name}, ${k.brokerage}`} className="w-20 h-20 rounded-full object-cover object-top flex-shrink-0 ring-2 ring-terracotta" />
              ) : null}
              <div className="min-w-0">
                <p className="font-serif text-white text-2xl leading-tight whitespace-nowrap"><a href="/kathy-schowe" className="hover:underline underline-offset-4">{k.name}</a></p>
                <p className="text-sand-50/75 text-[14px] leading-snug mt-1">La Quinta realtor · {k.brokerage}</p>
              </div>
            </div>
            <a href={k.sms} className="md:hidden block text-center bg-terracotta hover:bg-terracotta-dark text-palm font-bold text-base px-4 py-3.5 rounded-md">
              Ask {k.first} {v2 ? 'the all-in cost' : 'now'}
            </a>
            <p className="md:hidden mt-2 text-center text-[12px] text-sand-50/75">Opens a text to {k.name}</p>
            <div className={`hidden md:block ${brief.checklist ? '' : 'md:text-right min-w-0'}`}>
              <p className="text-sand-50/85 text-[15px] leading-snug">
                Ask {k.name} {v2 ? 'the all-in cost' : `about ${k.topic}`}
              </p>
              <a href={k.tel} className="inline-block mt-1 font-serif text-2xl text-terracotta hover:text-white whitespace-nowrap">{k.phone}</a>
            </div>
          </div>
          {brief.checklist && (
            <Link href={brief.checklist} className="block text-center border-[1.5px] border-terracotta text-white font-semibold text-[14px] px-4 py-3 rounded-md hover:bg-palm-700">
              Get the printable tour checklist
            </Link>
          )}
        </div>
      )}

      {!k && seat && <OpenSeat seat={seat} variant="brief" />}

      <p className="mt-4 text-[11px] leading-relaxed text-sand-50/60">
        {v2
          ? (k
            ? <>Figures are estimates. Check current fees with the club and ask {k.name} about homes before you buy.</>
            : <>Figures are estimates. Check current fees with the club and verify with a licensed real estate professional before you buy.</>)
          : (k
            ? <>Figures are estimates. Verify with {k.name}, our La Quinta realtor, before you act.</>
            : <>Figures are estimates. Verify with a licensed professional before you act.</>)}
      </p>
    </section>
  );
}
