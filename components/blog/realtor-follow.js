'use client';

// The realtor follows the reader (Brandi Jo, Dec 19, 2026).
// Desktop (lg and up): a panel slides in from the right once the reader
//   scrolls past the Decision Brief, stays in view as the reader scrolls, and
//   slides away at the FAQ. The X closes it for the visit.
// Phone: a bar pins to the bottom once the reader scrolls past the Decision
//   Brief, until the FAQ.
// No tracking: realtors are free.
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export default function RealtorFollow({ k }) {
  const [panel, setPanel] = useState(false);
  const [bar, setBar] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (!k) return undefined;
    const brief = document.getElementById('decision-brief');
    const faq = document.getElementById('article-faq');
    const update = () => {
      const vh = window.innerHeight;
      const atFaq = faq ? faq.getBoundingClientRect().top < vh * 0.6 : false;
      const pastBrief = brief ? brief.getBoundingClientRect().bottom < 0 : window.scrollY > vh;
      // Slide in as soon as the reader is past the brief (Brandi Jo, Dec 19: it came in too late).
      setPanel(pastBrief && !atFaq);
      setBar(pastBrief && !atFaq);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [k]);

  if (!k) return null;
  const showPanel = panel && !closed;

  return (
    <>
      <div
        aria-hidden={!showPanel}
        className={`hidden lg:block sticky top-36 transition-all duration-500 ease-out motion-reduce:transition-none ${showPanel ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0 pointer-events-none'}`}
      >
        <aside aria-label="Your local expert" className="bg-palm text-sand-50 rounded-lg p-6 shadow-[-16px_18px_40px_rgba(6,40,64,0.22)]">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-terracotta">Your local expert</p>
            <button type="button" onClick={() => setClosed(true)} aria-label="Close" className="-m-3 w-11 h-11 flex items-center justify-center text-sand-50/70 hover:text-white">
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex items-center gap-4 mb-3">
            {k.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={k.photo} alt={k.name} className="w-20 h-20 rounded-full object-cover object-top flex-shrink-0 ring-2 ring-terracotta" />
            ) : null}
            <div>
              <p className="font-serif text-2xl text-white leading-tight">{k.name}</p>
              <p className="text-[12px] text-sand-50/70 mt-0.5">{k.brokerage} · {k.license}</p>
              <span className="inline-block mt-1.5 text-[10px] font-bold tracking-[0.15em] uppercase text-palm bg-terracotta px-1.5 py-0.5 rounded-sm">Collaborator</span>
            </div>
          </div>
          <p className="text-[14px] leading-relaxed mb-5">La Quinta Country Club member since 2000. Selling La Quinta golf homes since 2007.</p>
          {k.phone && (
            <p className="text-center text-[15px] text-white mb-3">
              Call or text {k.first}<br />
              <a href={k.tel} className="font-semibold text-terracotta hover:text-white text-lg">{k.phone}</a>
            </p>
          )}
          {k.homes && (
            <a href={k.homes} target="_blank" rel="noopener sponsored" className="block text-center border-[1.5px] border-terracotta text-white font-semibold text-[14px] px-4 py-3 rounded-md hover:bg-palm-700">
              See homes for sale
            </a>
          )}
        </aside>
      </div>

      {k.sms && (
        <div
          role="region"
          aria-label={`Talk with ${k.first}`}
          aria-hidden={!bar}
          className={`lg:hidden fixed inset-x-0 bottom-0 z-40 bg-palm text-white px-4 pt-3 pb-[calc(14px+env(safe-area-inset-bottom))] flex items-center gap-3 shadow-[0_-8px_24px_rgba(6,40,64,0.25)] transition-transform duration-300 motion-reduce:transition-none ${bar ? 'translate-y-0' : 'translate-y-[110%]'}`}
        >
          {k.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={k.photo} alt="" className="w-11 h-11 rounded-full object-cover object-top flex-shrink-0 ring-2 ring-terracotta" />
          ) : null}
          <div className="flex-1 min-w-0">
            <p className="text-[14px] font-semibold leading-tight">Questions about {k.topic.replace(/^homes at /, '')}?</p>
            <p className="text-[12px] text-sand-50/70">{k.name}, La Quinta realtor</p>
          </div>
          <a href={k.sms} tabIndex={bar ? 0 : -1} className="flex-shrink-0 bg-terracotta text-palm font-bold text-[15px] px-5 py-3 rounded-md">Text {k.first}</a>
        </div>
      )}
    </>
  );
}
