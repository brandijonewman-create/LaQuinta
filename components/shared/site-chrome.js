'use client';

// Hides the site header, footer, forms and pop-ups on pages a realtor shows a
// seller in person. Everything else on the site is unchanged.
import { usePathname } from 'next/navigation';

export const BARE_PREFIX = '/listing-presentation';

export default function SiteChrome({ children }) {
  const pathname = usePathname() || '/';
  return pathname.startsWith(BARE_PREFIX) ? null : children;
}
