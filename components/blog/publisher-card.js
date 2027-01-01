import Link from 'next/link';
import { PUBLISHER } from '@/lib/publisher';

// Meet the Publisher, at the end of every article (Jan 1, 2027).
export default function PublisherCard() {
  return (
    <aside aria-label="Meet the Publisher" className="not-prose mt-12 flex flex-col gap-5 rounded-2xl border border-border bg-white p-6 sm:flex-row md:p-7">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={PUBLISHER.image} alt="Brandi Jo Newman, Publisher" width={96} height={96} loading="lazy" className="h-24 w-24 shrink-0 rounded-full object-cover" />
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-terracotta-dark">Meet the Publisher</div>
        <div className="mt-1 font-serif text-xl text-palm">{PUBLISHER.name}</div>
        <p className="mt-3 text-[15px] leading-relaxed text-foreground/80">{PUBLISHER.bio}</p>
        <Link href={PUBLISHER.path} className="mt-3 inline-block text-sm underline underline-offset-4 text-palm">More about Brandi Jo</Link>
      </div>
    </aside>
  );
}
