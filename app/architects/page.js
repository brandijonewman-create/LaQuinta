import PageHero from '@/components/shared/page-hero';
import RealtorHeroCard from '@/components/shared/realtor-hero-card';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import ArchitectCard from '@/components/architect-card';
import { architects } from '@/lib/site-config';

export const metadata = {
  title: 'The Architects of La Quinta Golf',
  description: 'Profiles of the course architects whose work defines La Quinta golf, Pete Dye, Tom Fazio, Jack Nicklaus, Arnold Palmer, Greg Norman, Tom Weiskopf, and Rees Jones.',
  alternates: { canonical: '/architects' },
};

export default function ArchitectsIndexPage() {
  return (
    <>
      <PageHero variant="image" image="/images/communities/the-quarry-at-la-quinta.jpg" credit="AI-generated image"
        eyebrow="The Architects"
        title="The seven names behind La Quinta golf."
        subtitle="Pete Dye, Tom Fazio, Jack Nicklaus, Greg Norman, Arnold Palmer, Tom Weiskopf, and Rees Jones: the architects whose routings shaped the city.">
        <RealtorHeroCard tone="dark" />
      </PageHero>
      <section className="container py-16 lg:py-24">
        <Breadcrumbs items={[{ label: 'Architects' }]} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 mt-10">
          {architects.map((a) => <ArchitectCard key={a.slug} architect={a} />)}
        </div>
      </section>
    </>
  );
}
