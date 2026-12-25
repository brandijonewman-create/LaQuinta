// Data for the Real Estate Collaborator's Listing Presentation Page
// (Brandi Jo, Dec 25, 2026). Kathy's facts come from her live profile page
// (lib/collaborator-profiles.js) and her published quotes. No traffic claims,
// no sale price or timing promises, nothing promised on Kathy's behalf.
import { communities } from '@/lib/site-config';
import { getCommunityContent } from '@/lib/content/community-content';
import { getAllPosts, getAllGuides } from '@/lib/blog';
import { getProfile, articlesNaming, phoneHref } from '@/lib/collaborator-profiles';

export function presentationData() {
  const p = getProfile('kathy-schowe');
  if (!p) return null;
  const posts = getAllPosts();
  const articles = articlesNaming(p, { posts, guides: getAllGuides() });
  return {
    agent: {
      name: p.name, firstName: p.firstName, business: p.business, license: p.license,
      photo: p.photo, phone: p.phone, tel: phoneHref(p.phone), website: p.website,
      facts: p.facts, path: `/${p.slug}`,
    },
    articleCount: articles.length,
    communities: communities.map((c) => {
      const content = getCommunityContent(c.slug);
      const links = (content.journal || []).slice(0, 2).map((j) => ({ title: j.title, href: j.href }));
      return { slug: c.slug, name: c.name, image: `/images/communities/${c.slug}.jpg`, tagline: content.tagline || '', links };
    }),
  };
}
