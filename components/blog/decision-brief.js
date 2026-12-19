// The Decision Brief (Brandi Jo, Dec 18, 2026): replaces the TL;DR on any
// article whose frontmatter carries `brief`. Serious buyers read to decide,
// so the brief answers, prices, fits and flags in one card, then hands the
// reader to the Real Estate Collaborator.
//
// Frontmatter:
//   brief:
//     answer: "One line that settles the title question."
//     costs: "Ranges in our voice; never name a publication."
//     fits: "The golf household this suits."
//     knowFirst: "The one thing to know before buying."
//     topic: "homes at Tradition"   # finishes the prefilled text message
//
// "Talk with [Realtor] now" opens a text to the realtor's own phone with a
// line naming this site. Realtors are free (Dec 16, 2026), so no tracking.
// On a computer, where texting does not work, her number shows instead.
import { partner } from '@/lib/exclusive-partner';
import { site } from '@/lib/site-config';

function Item({ label, children }) {
  return (
    <div className="border-t-2 border-terracotta pt-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-1.5">{label}</p>
      <p className="text-[15px] leading-relaxed text-sand-50">{children}</p>
    </div>
  );
}

export default function DecisionBrief({ brief }) {
  if (!brief || !brief.answer) return null;
  const realtor = partner.status === 'signed' ? partner.signed : null;
  const phone = realtor?.phone || null;
  const first = realtor?.name ? realtor.name.split(' ')[0] : null;
  const topic = brief.topic || `homes in ${site.name.replace(/ Golf Lifestyle$/, '')}`;
  const body = first
    ? `Hi ${first}, I found you on ${site.name} and have a question about ${topic}.`
    : '';
  const smsHref = phone ? `sms:${phone.replace(/[^\d+]/g, '')}?&body=${encodeURIComponent(body)}` : null;
  const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null;

  return (
    <section aria-label="The Decision Brief" className="not-prose mt-10 bg-palm text-sand-50 rounded-md px-6 py-7 sm:px-9 sm:py-9 shadow-[0_18px_40px_rgba(6,40,64,0.18)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-terracotta pb-3 mb-6">
        <h2 className="text-[13px] font-bold uppercase tracking-[0.28em] text-terracotta">The Decision Brief</h2>
        <span className="text-[13px] text-sand-50/75">Everything you need to decide, in 30 seconds</span>
      </div>

      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-1.5">The answer</p>
      <p className="font-serif text-2xl sm:text-3xl leading-snug text-white mb-7">{brief.answer}</p>

      <div className="grid gap-6 sm:grid-cols-3 mb-7">
        {brief.costs && <Item label="What it costs">{brief.costs}</Item>}
        {brief.fits && <Item label="Who it fits">{brief.fits}</Item>}
        {brief.knowFirst && <Item label="Know this first">{brief.knowFirst}</Item>}
      </div>

      {smsHref && (
        <div className="bg-palm-700 rounded px-5 py-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta mb-1">Your next move</p>
          <p className="text-white text-base">Questions about {topic}? Text {realtor.name} directly.</p>
          <a href={smsHref} className="md:hidden mt-4 block text-center bg-terracotta hover:bg-terracotta-dark text-palm font-bold text-base px-4 py-3.5 rounded">
            Talk with {first} now
          </a>
          <p className="hidden md:block mt-3 text-white text-lg">
            Talk with {first} now: <a href={telHref} className="font-semibold text-terracotta hover:text-white">{phone}</a>
          </p>
        </div>
      )}

      <p className="mt-5 text-xs leading-relaxed text-sand-50/65">
        {realtor
          ? <>Figures are estimates. Check current fees with the club and ask {realtor.name} about homes before you buy.</>
          : <>Figures are estimates. Check current fees with the club and verify with a licensed real estate professional before you buy.</>}
      </p>
    </section>
  );
}
