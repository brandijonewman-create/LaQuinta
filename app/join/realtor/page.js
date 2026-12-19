import RealtorCheckout from '@/components/join/RealtorCheckout';
import { partnerIsSigned } from '@/lib/exclusive-partner';

// Realtor checkout (Brandi Jo, Dec 19, 2026). Not indexed: reached from the realtor buttons.
// La Quinta's seat is held (Kathy Schowe), so the page says so instead of opening checkout.
export const metadata = {
  title: 'Realtor seat | La Quinta Golf Lifestyle',
  description: 'The one realtor seat on La Quinta Golf Lifestyle. Free through December 31, 2027, then $199 a month. The first realtor with a card on file holds it.',
  robots: { index: false, follow: true },
};

const HERO = { image: '/images/hero/homepage-hero-golden-hour.webp', alt: 'A desert golf green beside a lake at sunset, with palms and the Santa Rosa Mountains behind', note: 'AI-generated image' };

export default function RealtorJoinPage() {
  if (partnerIsSigned()) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.22em] text-ink/60">Real Estate Collaborator</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">The La Quinta realtor seat is taken.</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">
          One realtor holds each site. Reply to any of our emails to join the waitlist for La Quinta, or claim a seat on another market in the network.
        </p>
        <a href="/join" className="mt-8 inline-flex rounded-full bg-ink px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:opacity-90">See open categories</a>
      </section>
    );
  }
  return <RealtorCheckout market="la-quinta" siteName="La Quinta Golf Lifestyle" hero={HERO} />;
}
