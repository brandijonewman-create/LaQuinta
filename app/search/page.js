import SearchPage from '@/components/search/search-page';
import { getAllPosts } from '@/lib/blog';
import { PROFILES } from '@/lib/collaborator-profiles';

// Search results stay out of Google; the pages they lead to are the ones to rank.
export const metadata = {
  title: 'Search',
  description: 'Find articles, golf communities, clubs and local experts on La Quinta Golf Lifestyle.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/search' },
};

export default function Page() {
  const latest = getAllPosts().slice(0, 6).map((p) => ({ h: `/blog/${p.slug}`, n: p.frontmatter.title }));
  // Paid or signed Collaborators only, so the expert spot is never given away.
  const experts = PROFILES.map((p) => ({ type: p.type, seat: p.seat || '', name: p.name, category: p.category || 'Real Estate', headline: p.headline || '', photo: p.photo || '', href: `/${p.slug}` }));
  return <SearchPage latest={latest} experts={experts} place="La Quinta" />;
}
