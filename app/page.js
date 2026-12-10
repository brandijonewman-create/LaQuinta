import Hero from '@/components/home/hero';
import IntroBlock, { ArchitectsPreview } from '@/components/home/editorial-intro';
import FeaturedCommunities from '@/components/home/featured-communities';
import LifestylePreview from '@/components/home/lifestyle-preview';
import QuizCta from '@/components/home/quiz-cta';
import LatestJournal from '@/components/home/latest-journal';
import OldAnchorRedirect from '@/components/home/old-anchor-redirect';

export const metadata = {
  alternates: { canonical: '/' },
};

// Homepage section order (Dec 9, 2026, streamlined for buyers):
//   Hero → Intro → Communities → Quiz CTA → Architects → Lifestyle → Latest articles
// The realtor pitch and its form live on /collaborators#realtor; the
// announcement band and the header's For Businesses link point there.
// Old /#become-our-partner links forward there (OldAnchorRedirect).
export default function HomePage() {
  return (
    <>
      <OldAnchorRedirect />
      <Hero />
      <IntroBlock />
      <FeaturedCommunities />
      <QuizCta />
      <ArchitectsPreview />
      <LifestylePreview />
      <LatestJournal />
    </>
  );
}
