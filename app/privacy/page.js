import PageHero from '@/components/shared/page-hero';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import { site } from '@/lib/site-config';

export const metadata = {
  title: 'Privacy Policy',
  description: `Privacy policy for ${site.name}. What we collect, who receives it, and your choices.`,
  robots: { index: true, follow: true },
  alternates: { canonical: '/privacy' },
};

const LAST_UPDATED = 'December 5, 2026';

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle={`Last updated: ${LAST_UPDATED}`} />
      <section className="container py-16 lg:py-24 max-w-3xl">
        <Breadcrumbs items={[{ label: 'Privacy' }]} />
        <div className="prose-editorial mt-10 space-y-6 text-foreground/80 leading-relaxed">
          <h2 className="font-serif text-2xl text-palm">1. Who we are</h2>
          <p>
            {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a lifestyle guide to La Quinta golf communities, operated by 7671 Enterprises, LLC DBA Golf Lifestyle Network. You can reach us through the contact form on any page of the site.
          </p>

          <h2 className="font-serif text-2xl text-palm">2. Information we collect</h2>
          <p>
            We collect the information you choose to give us through site forms: the community quiz, guide and market report downloads, the home valuation request and the contact form. This usually includes your name, email address, phone number, the community or topic you asked about and any preferences you share. We also collect standard, non-identifying visit data (browser type, referring page, time of visit) through analytics.
          </p>

          <h2 className="font-serif text-2xl text-palm">3. How we use and share your information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To answer your request and send what you asked for.</li>
            <li>
              To share your details with the site&rsquo;s paid Collaborators. When you sign up for a guide or offer in a business category, we send your sign-up to that category&rsquo;s Collaborator right away. When you ask about buying or selling a home, including a home valuation request, we send it to the site&rsquo;s Real Estate Collaborator, the one California-licensed realtor featured on the site, when one is in place.
            </li>
            <li>
              Each week we share our subscriber list with the site&rsquo;s paid Collaborators. The list includes the name, email address, phone number and community preferences you give us. To stay off that list, tell us through the contact form.
            </li>
            <li>To measure traffic and improve the site.</li>
          </ul>

          <h2 className="font-serif text-2xl text-palm">4. Services we use</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Google Analytics</strong>: aggregate traffic measurement. You can turn it off with the &ldquo;Opt out of analytics&rdquo; link in the footer.</li>
            <li><strong>Mapbox</strong>: draws the interactive lifestyle map.</li>
            <li><strong>Resend</strong>: sends the emails you request, such as guide confirmations.</li>
            <li><strong>MongoDB Atlas</strong>: stores the information you submit through our forms.</li>
          </ul>

          <h2 className="font-serif text-2xl text-palm">5. Cookies</h2>
          <p>
            The site uses cookies for analytics and to remember your choices. You can turn analytics off any time with the &ldquo;Opt out of analytics&rdquo; link in the footer, or by clearing cookies in your browser.
          </p>

          <h2 className="font-serif text-2xl text-palm">6. Your choices</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Unsubscribe.</strong> Every marketing email includes an unsubscribe link.</li>
            <li><strong>Access, correction and deletion.</strong> Ask through the contact form and we will see or change what we hold about you, or delete it.</li>
            <li><strong>California residents (CCPA).</strong> Sharing your details with Collaborators may count as &ldquo;sharing&rdquo; or a &ldquo;sale&rdquo; under California law. You may opt out at any time through the contact form, and we will stop sending your details to Collaborators.</li>
          </ul>

          <h2 className="font-serif text-2xl text-palm">7. Visitors from the EEA, UK and Switzerland</h2>
          <p>
            We rely on your consent for non-essential cookies and for sharing your details with Collaborators. You may withdraw consent, and ask us to access, correct, erase, restrict or port your data, through the contact form. You may also complain to your local data protection authority. Our service providers are based in the United States, so your data may be transferred there.
          </p>

          <h2 className="font-serif text-2xl text-palm">8. Real estate information</h2>
          <p>
            Market figures on this site are ranges for general information. They are not an appraisal or advice. Verify with a licensed California real estate professional before you buy or sell.
          </p>

          <h2 className="font-serif text-2xl text-palm">9. Children</h2>
          <p>The site is meant for adults. We do not knowingly collect information from children under 13.</p>

          <h2 className="font-serif text-2xl text-palm">10. Changes</h2>
          <p>When this policy changes, the date at the top changes with it.</p>
        </div>
      </section>
    </>
  );
}
