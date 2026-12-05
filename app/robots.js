import { site } from '@/lib/site-config';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        // Every PDF sits behind a lead form and is served only from /api/.
        disallow: ['/downloads/community-guide-', '/api/'],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
