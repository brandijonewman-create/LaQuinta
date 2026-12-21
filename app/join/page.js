import JoinForm from '@/components/join/JoinForm';
import { partner, partnerIsSigned } from '@/lib/exclusive-partner';

// One page to become a Collaborator (Brandi Jo, Dec 10, 2026): short profile,
// then payment on the same page. Not indexed: reached from the sales buttons.
export const metadata = {
  title: 'Become a Collaborator | La Quinta Golf Lifestyle',
  description: 'Claim your category on La Quinta Golf Lifestyle. One business per category. Your name on every page and article in your category.',
  robots: { index: false, follow: true },
};

export default function JoinPage() {
  const k = partnerIsSigned() ? partner.signed : null;
  return (
    <JoinForm
      market="la-quinta"
      siteName="La Quinta Golf Lifestyle"
      lockMarket
      heldCategories={k ? ['Real estate agent'] : []}
      realtor={k ? { name: k.name, brokerage: k.brokerage, photo: k.photo } : null}
    />
  );
}
