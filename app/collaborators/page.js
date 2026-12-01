import Link from 'next/link';
import PageHero from '@/components/shared/page-hero';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import ContextualContactForm from '@/components/contextual-contact-form';
import { site } from '@/lib/site-config';

// Collaborators: the network offer (hub, Nov 28, 2026).
// Free Listing $0. Collaborator $25 a month or $250 a year, paid through
// Stripe payment links (market la-quinta, tier collaborator).
// Premier Realtor $300 a month or $3,000 a year, one realtor per domain.
const STRIPE_MONTHLY = 'https://buy.stripe.com/00wbJ05jx9UlgBy2hlbEA0A';
const STRIPE_ANNUAL = 'https://buy.stripe.com/dRmeVcfYbgiJada8FJbEA0B';

export const metadata = {
  title: 'Collaborators: List Your La Quinta Business',
  description:
    'Put your business in front of La Quinta golf community buyers and owners. Free listing, or become a Collaborator for $25 a month with a monthly article and social features.',
  alternates: { canonical: '/collaborators' },
  robots: { index: true, follow: true },
};

const collaboratorFeatures = [
  'Your listing with your website, phone and email',
  'One article a month about your business, written by our team',
  'Features on our Facebook, Instagram, YouTube, Pinterest and LinkedIn',
  'Founding rate locked for life while you stay a Collaborator',
];

const faqs = [
  {
    q: 'Who is a Collaborator?',
    a: 'A local business that serves La Quinta golf community owners: lenders, insurance, builders, designers, landscapers, pool service, wealth advisors, dining, fitness and more. You pay $25 a month or $250 a year.',
  },
  {
    q: 'Can I cancel?',
    a: 'Yes. Monthly billing, cancel anytime. Your founding rate stays locked for as long as you remain a Collaborator.',
  },
  {
    q: 'Are paid placements labeled?',
    a: 'Yes. Articles about a paying Collaborator carry the "Sponsored" label.',
  },
  {
    q: 'What happens after I pay?',
    a: 'We email you within one business day to collect your logo, photos and business details, then publish your listing and schedule your first article.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function CollaboratorsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHero
        eyebrow="For Businesses"
        title="Reach La Quinta's golf community owners."
        subtitle={`${site.name} is read by buyers and owners across La Quinta's private clubs and gated communities. Put your business in front of them for $25 a month.`}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={STRIPE_MONTHLY}
            className="inline-flex items-center px-6 py-3 bg-gold text-palm font-semibold text-sm uppercase tracking-[0.14em] hover:bg-gold/90"
          >
            Become a Collaborator, $25 a month
          </a>
          <a
            href="#plans"
            className="inline-flex items-center px-6 py-3 border border-palm/30 text-palm text-sm uppercase tracking-[0.14em] hover:border-gold"
          >
            See the plans
          </a>
        </div>
      </PageHero>

      <section id="plans" className="container py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Collaborators' }]} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          <div className="border border-border bg-white p-8 flex flex-col">
            <div className="editorial-eyebrow">Free Listing</div>
            <div className="font-serif text-4xl text-palm mt-4">$0</div>
            <p className="text-sm text-foreground/60 mt-1">Free, always</p>
            <ul className="mt-6 space-y-2 text-foreground/80 text-sm flex-1">
              <li>Your business name and a short description</li>
            </ul>
            <a
              href="#free-listing"
              className="mt-8 inline-flex justify-center px-6 py-3 border border-palm text-palm text-sm uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50"
            >
              Add your business free
            </a>
          </div>

          <div className="border-2 border-gold bg-sand-50 p-8 flex flex-col">
            <div className="editorial-eyebrow">Collaborator</div>
            <div className="font-serif text-4xl text-palm mt-4">
              $25<span className="text-lg text-foreground/60"> a month</span>
            </div>
            <p className="text-sm text-foreground/60 mt-1">Or $250 a year, two months free</p>
            <ul className="mt-6 space-y-2 text-foreground/80 text-sm flex-1">
              {collaboratorFeatures.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-gold">&bull;</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href={STRIPE_MONTHLY}
                className="inline-flex justify-center px-6 py-3 bg-palm text-sand-50 text-sm font-semibold uppercase tracking-[0.14em] hover:bg-palm/90"
              >
                Start monthly
              </a>
              <a
                href={STRIPE_ANNUAL}
                className="inline-flex justify-center px-6 py-3 border border-palm text-palm text-sm uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50"
              >
                Pay yearly, save $50
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border border-border bg-white p-8">
          <div className="editorial-eyebrow">Premier Realtor</div>
          <h2 className="font-serif text-2xl text-palm mt-3">One realtor for La Quinta Golf Lifestyle.</h2>
          <p className="mt-3 text-foreground/80 leading-relaxed max-w-3xl">
            $300 a month or $3,000 a year. One California-licensed realtor holds this site, exclusively, and receives our subscriber list, updated every month.
          </p>
          <Link
            href="/#become-our-partner"
            className="mt-5 inline-block text-sm uppercase tracking-[0.14em] text-palm border-b border-gold pb-1"
          >
            Ask about the spot
          </Link>
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="font-serif text-3xl text-palm">Questions</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-palm">{f.q}</dt>
                <dd className="mt-2 text-foreground/80 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="bg-sand-50/40 border-t border-border">
        <ContextualContactForm
          subject="a free La Quinta listing"
          eyebrow="Free Listing"
          headline="Add your business free."
          intro="Send your business name, website and a one-line description. We add free listings within one business day."
          questionLabel="Business name, website and a short description"
          questionPlaceholder="Example: Desert Pool Care, desertpoolcare.com, weekly pool service in La Quinta"
          submitLabel="Send my listing"
          formId="free-listing"
        />
      </div>
    </>
  );
}
