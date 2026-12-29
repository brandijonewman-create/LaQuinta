import ListingJoinForm from '@/components/join/ListingJoinForm';

// Paid directory listing (Brandi Jo, Dec 29, 2026). Not indexed: reached from the directory buttons.
export const metadata = {
  title: 'List Your Business',
  description: 'A directory listing on La Quinta Golf Lifestyle: address, phone, website link and one article. $19 a month.',
  robots: { index: false, follow: true },
};

export default function ListingJoinPage() {
  return <ListingJoinForm market="la-quinta" siteName="La Quinta Golf Lifestyle" complimentaryHref="/directory#add-your-business" />;
}
