import { notFound } from 'next/navigation';
import { presentationData } from '@/lib/listing-presentation';
import Presentation from '@/components/listing-presentation/presentation';

export const metadata = {
  title: 'Your La Quinta golf home',
  description: 'A private listing presentation from Kathy Schowe and La Quinta Golf Lifestyle.',
  robots: { index: false, follow: false },
};

export default function Page() {
  const data = presentationData();
  if (!data) notFound();
  return <Presentation data={data} />;
}
