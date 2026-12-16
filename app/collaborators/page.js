import Link from 'next/link';
import PageHero from '@/components/shared/page-hero';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import ContextualContactForm from '@/components/contextual-contact-form';
import { site } from '@/lib/site-config';
import { partner, partnerIsSigned } from '@/lib/exclusive-partner';

const realtorHeld = partnerIsSigned();

// Collaborators: the network offer (hub, Dec 4, 2026).
// Free Listing $0. Founding Collaborator $39 a month or $300 a year, one per
// category, paid through Stripe payment links (market la-quinta, tier collaborator).
// The realtor is the Real Estate Collaborator at the same price, one per domain.
// Every buy button opens Stripe checkout directly. No application step
// (Brandi Jo, Dec 9, 2026: claude/decision-2026-12-09-direct-checkout.md).
// Checkout asks the business category; a duplicate category is refunded.
const STRIPE_MONTHLY = '/join';
const STRIPE_ANNUAL = '/join?plan=annual';

export const metadata = {
  title: 'Collaborators: List Your La Quinta Business',
  description:
    'Put your business in front of La Quinta golf community buyers and owners. One business per category: every sign-up for your category, instantly, and one SEO and AEO article a week, built to rank on Google and show up in AI answers like ChatGPT and Claude, for $39 a month.',
  alternates: { canonical: '/collaborators' },
  robots: { index: true, follow: true },
};

const collaboratorFeatures = [
  'Your category, exclusively yours on this site',
  "Every lead from your category's guide, sent to you the moment it arrives",
  'One SEO and AEO article a week, built to rank on Google and show up in AI answers like ChatGPT and Claude',
  'Featured as the local expert in our editorial articles',
  'Your founding rate stays locked as long as you stay a Collaborator',
];

const faqs = [
  {
    q: 'Who is a Collaborator?',
    a: 'A local business that serves La Quinta golf community owners: lenders, insurance, builders, designers, landscapers, pool service, wealth advisors, dining, fitness and more. One business holds each category. You pay $39 a month or $300 a year.',
  },
  {
    q: 'Can I cancel?',
    a: 'Yes. Monthly billing, cancel anytime. Your founding rate stays locked for as long as you remain a Collaborator.',
  },
  {
    q: 'Are paid placements labeled?',
    a: 'Yes. Every page carries this footer line: "Some businesses featured on this site are Collaborators who support it." Links to a Collaborator\'s website are marked as paid links.',
  },
  {
    q: 'What happens after I pay?',
    a: 'We email you to collect your logo, photos and business details, then publish your listing and schedule your first article.',
  },
  {
    q: 'Do you take referral fees or sell ads?',
    a: 'No. We take no referral fees and run no ads. The site is supported by Collaborators, local businesses that pay a flat monthly fee and add their local expertise to our content.',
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
        subtitle={`${site.name} is read by buyers and owners across La Quinta's private clubs and gated communities. One business per category, $39 a month.`}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={STRIPE_MONTHLY}
            className="inline-flex items-center px-6 py-3 bg-gold text-palm font-semibold text-sm uppercase tracking-[0.14em] hover:bg-gold/90"
          >
            Become a Collaborator, $39 a month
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
            <div className="editorial-eyebrow">Founding Collaborator</div>
            <div className="font-serif text-4xl text-palm mt-4">
              $39<span className="text-lg text-foreground/60"> a month</span>
            </div>
            <p className="text-sm text-foreground/60 mt-1">Or $300 a year, save $168</p>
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
                Claim your category
              </a>
              <a
                href={STRIPE_ANNUAL}
                className="inline-flex justify-center px-6 py-3 border border-palm text-palm text-sm uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50"
              >
                Claim yearly, save $168
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border border-border bg-white p-8">
          <div className="editorial-eyebrow">Real Estate Collaborator</div>
          {realtorHeld ? (
            <>
              <h2 className="font-serif text-2xl text-palm mt-3">{partner.signed.name} holds the La Quinta realtor spot.</h2>
              <p className="mt-3 text-foreground/80 leading-relaxed max-w-3xl">
                One California-licensed realtor holds this site, exclusively. {partner.signed.name} of {partner.signed.brokerage} receives every buying and selling contact from La Quinta Golf Lifestyle.
              </p>
              <a
                href={partner.signed.idxUrl}
                target="_blank"
                rel="noopener"
                className="mt-5 inline-block text-sm uppercase tracking-[0.14em] text-palm border-b border-gold pb-1"
              >
                See homes for sale with {partner.signed.name.split(' ')[0]}
              </a>
            </>
          ) : (
            <>
          <h2 className="font-serif text-2xl text-palm mt-3">One realtor for La Quinta Golf Lifestyle.</h2>
          <p className="mt-3 text-foreground/80 leading-relaxed max-w-3xl">
            $39 a month or $300 a year, the same founding rate as every Collaborator. One California-licensed realtor holds this site, exclusively: every buying and selling contact from our site, instantly, one SEO and AEO article a week, built to rank on Google and show up in AI answers like ChatGPT and Claude, and our &ldquo;See Homes for Sale&rdquo; buttons link to your own IDX search.
          </p>
          <a
            href="/join?category=realtor"
            className="mt-5 inline-block text-sm uppercase tracking-[0.14em] text-palm border-b border-gold pb-1"
          >
            Claim the Realtor spot, $39 a month
          </a>
            </>
          )}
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
