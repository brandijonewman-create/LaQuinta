import { site } from '@/lib/site-config';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        // Every PDF sits behind a lead form and is served only from /api/.
        // Preview pages are for private review only.
        disallow: ['/downloads/community-guide-', '/api/', '/preview/'],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
