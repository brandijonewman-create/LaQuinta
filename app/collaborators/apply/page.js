import { redirect } from 'next/navigation';

// Every sales path opens the one-page join form: short profile, then payment
// on the same page (Brandi Jo, Dec 10 and Dec 15, 2026).
export const metadata = { robots: { index: false, follow: true } };

export default function ApplyRedirect({ searchParams }) {
  redirect(searchParams?.plan === 'annual' ? '/join?plan=annual' : '/join');
}
