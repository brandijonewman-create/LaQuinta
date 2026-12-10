import { redirect } from 'next/navigation';

// No application step (Brandi Jo, Dec 9, 2026: claude/decision-2026-12-09-direct-checkout.md).
// Old /collaborators/apply links go straight to the La Quinta Stripe checkout.
const STRIPE_MONTHLY = 'https://buy.stripe.com/bJe9AS8vJ2rTbhe7BFbEA0J';
const STRIPE_ANNUAL = 'https://buy.stripe.com/cNifZg6nBaYpclicVZbEA0K';

export const metadata = { robots: { index: false, follow: false } };

export default function CollaboratorApplyPage({ searchParams }) {
  redirect(searchParams?.plan === 'annual' ? STRIPE_ANNUAL : STRIPE_MONTHLY);
}
