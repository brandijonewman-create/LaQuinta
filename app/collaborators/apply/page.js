import PageHero from '@/components/shared/page-hero';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import ClaimCategoryForm from '@/components/collaborators/ClaimCategoryForm';
import { site } from '@/lib/site-config';

// Founding Collaborator claim (Brandi Jo, Dec 5, 2026): every Collaborator
// applies here. We confirm the category is open, then email the checkout link.
export const metadata = {
  title: 'Claim Your Category: Founding Collaborator',
  description: `Claim your business category on ${site.name}. One business per category, $39 a month or $300 a year, founding rate locked while you stay.`,
  alternates: { canonical: '/collaborators/apply' },
  robots: { index: true, follow: true },
};

export default function CollaboratorApplyPage({ searchParams }) {
  const plan = searchParams?.plan === 'annual' ? 'annual' : 'monthly';
  return (
    <>
      <PageHero
        eyebrow="Founding Collaborator"
        title="Claim your category."
        subtitle="One business holds each category. Tell us yours. We confirm it is open, then email your checkout link within one business day."
      />
      <section className="container py-16 lg:py-20 max-w-3xl">
        <Breadcrumbs items={[{ label: 'Collaborators', href: '/collaborators' }, { label: 'Apply' }]} />
        <div className="mt-8">
          <ClaimCategoryForm siteName={site.name} initialPlan={plan} initialCategory={typeof searchParams?.category === 'string' ? searchParams.category : ''} />
        </div>
      </section>
    </>
  );
}
