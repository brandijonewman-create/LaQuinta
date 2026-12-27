import Hero from '@/components/home/hero';
import IntroBlock, { ArchitectsPreview } from '@/components/home/editorial-intro';
import FeaturedCommunities from '@/components/home/featured-communities';
import CommunityMapSnippet from '@/components/home/community-map-snippet';
import QuizCta from '@/components/home/quiz-cta';
import LatestJournal from '@/components/home/latest-journal';
import SearchBox from '@/components/search/search-box';
import RealtorFeature from '@/components/home/realtor-feature';

export const metadata = {
  alternates: { canonical: '/' },
};

// Homepage section order (cleaned up Dec 11, 2026, buyer-first):
//   Hero, Community map, Communities, Quiz, Guide intro, Architects,
//   Latest articles. Preview/kathy-home: Real Estate Collaborator feature
//   (Kathy Schowe) right after the hero; realtor strip removed.
// The full realtor pitch and its form live on /collaborators. The buyer
// contact form still mounts globally below <main> on every page.
export default function HomePage() {
  return (
    <>
      <Hero />
      <RealtorFeature />
      <SearchBox />
      <CommunityMapSnippet />
      <FeaturedCommunities />
      <QuizCta />
      <IntroBlock />
      <ArchitectsPreview />
      <LatestJournal />
    </>
  );
}
