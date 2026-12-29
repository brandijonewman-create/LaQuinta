// Directory helpers shared by /directory and /directory/[category].
import { directoryCategories, directoryListings } from '@/lib/directory-listings';
import { directoryLogos } from '@/lib/directory-logos';
import { DIRECTORY_GROUPS, CATEGORY_GROUP, OTHER_GROUP } from '@/lib/directory-groups';

export const logoFor = (l) => l.logo || (l.cid ? directoryLogos[l.cid] : undefined);

// The website link, street address and phone belong to paid listings and Collaborators
// (Brandi Jo, Dec 29, 2026). Set "paid": true on a listing to show them. The details
// stay on file for the rest, which show name, city and description.
export const websiteFor = (l) => (l.paid ? l.website : undefined);
export const streetFor = (l) => (l.paid ? l.street : undefined);
export const phoneFor = (l) => (l.paid ? l.phone : undefined);

const byName = (a, b) => a.name.localeCompare(b.name);

export function listingsFor(categorySlug) {
  return directoryListings.filter((l) => l.category === categorySlug).sort(byName);
}

// Categories that have at least one listing, with counts and up to 3 logos.
export function categoriesWithListings() {
  return directoryCategories
    .map((c) => {
      const listings = listingsFor(c.slug);
      return {
        ...c,
        count: listings.length,
        logos: listings.map(logoFor).filter(Boolean).slice(0, 3),
        group: CATEGORY_GROUP[c.slug] || OTHER_GROUP.slug,
      };
    })
    .filter((c) => c.count > 0);
}

export function getCategory(slug) {
  return categoriesWithListings().find((c) => c.slug === slug);
}

export function groupsWithCategories() {
  const cats = categoriesWithListings();
  return [...DIRECTORY_GROUPS, OTHER_GROUP]
    .map((g) => {
      const categories = cats.filter((c) => c.group === g.slug).sort(byName);
      return { ...g, categories, count: categories.reduce((n, c) => n + c.count, 0) };
    })
    .filter((g) => g.categories.length > 0);
}

export function groupOf(categorySlug) {
  const slug = CATEGORY_GROUP[categorySlug] || OTHER_GROUP.slug;
  return [...DIRECTORY_GROUPS, OTHER_GROUP].find((g) => g.slug === slug);
}

// Small index for the search box: name, category name and slug only.
export function searchIndex() {
  const names = Object.fromEntries(directoryCategories.map((c) => [c.slug, c.name]));
  return directoryListings.map((l) => ({ n: l.name, c: l.category, cn: names[l.category] || '' }));
}
