import { notFound } from 'next/navigation';
import { presentationData } from '@/lib/listing-presentation';
import Builder from '@/components/listing-presentation/builder';

export const metadata = {
  title: 'Create a listing presentation',
  robots: { index: false, follow: false },
};

export default function Page() {
  const data = presentationData();
  if (!data) notFound();
  return <Builder communities={data.communities.map(({ slug, name }) => ({ slug, name }))} firstName={data.agent.firstName} />;
}
