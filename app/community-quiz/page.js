import Breadcrumbs from '@/components/shared/breadcrumbs';
import { communities } from '@/lib/site-config';
import { getCommunityContent } from '@/lib/content/community-content';
import QuizClient from './QuizClient';

export const metadata = {
  title: 'Find Your La Quinta Golf Community: Six-Question Quiz',
  description: 'Six questions on how often you play, the club life you want, membership style, home style, budget and full time or seasonal. Your top match from 28 La Quinta communities, plus two runners-up.',
  alternates: { canonical: '/community-quiz' },
};

// Only what the community pages already publish: their image and their
// first buyer's guide article.
function communityMeta() {
  const out = {};
  for (const c of communities) {
    const content = getCommunityContent(c.slug) || {};
    const first = Array.isArray(content.journal) ? content.journal.find((j) => j?.href) : null;
    out[c.slug] = {
      image: content.image || `/images/communities/${c.slug}.jpg`,
      article: first ? { href: first.href, title: first.title } : null,
    };
  }
  return out;
}

export default function QuizPage() {
  return (
    <section className="bg-sand-50 min-h-[100svh]">
      <div className="container pt-32 lg:pt-40 pb-16 lg:pb-24">
        <div className="mb-8 lg:mb-10">
          <Breadcrumbs items={[{ label: 'Community Quiz' }]} />
        </div>
        <QuizClient communityMeta={communityMeta()} />
      </div>
    </section>
  );
}
