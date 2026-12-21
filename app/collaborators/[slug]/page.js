import { notFound, permanentRedirect } from 'next/navigation';
import { getProfile } from '@/lib/collaborator-profiles';

// Old /collaborators/[slug] addresses move to the Collaborator's root profile
// page (Brandi Jo, Dec 21, 2026: /kathy-schowe, no folder). Anything else is
// not a page. Ridgemont stays out.
// Rendered on request so the 308 carries a Location header.
export const dynamic = 'force-dynamic';

export const metadata = {
  robots: { index: false, follow: true },
};

export default function CollaboratorRedirect({ params }) {
  const p = getProfile(params.slug);
  if (!p) notFound();
  permanentRedirect(`/${p.slug}`);
}
