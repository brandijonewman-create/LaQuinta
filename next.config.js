const nextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'avatars.githubusercontent.com', pathname: '/**' },
    ],
  },
  experimental: {
    // Remove if not using Server Components
    serverComponentsExternalPackages: ['mongodb'],
    // Gated PDFs live outside /public and ship only with the API function
    // that checks the lead before serving them.
    outputFileTracingIncludes: {
      '/api/[[...path]]': ['./private/downloads/**/*'],
    },
  },
  webpack(config, { dev }) {
    if (dev) {
      // Reduce CPU/memory from file watching
      config.watchOptions = {
        poll: 2000, // check every 2 seconds
        aggregateTimeout: 300, // wait before rebuilding
        ignored: ['**/node_modules'],
      };
    }
    return config;
  },
  onDemandEntries: {
    maxInactiveAge: 10000,
    pagesBufferLength: 2,
  },
  // Jan 1 2027 (Brandi Jo: "Remove the directories."): /directory answers 404 and
  // the $19 listing page goes to the Collaborator seats. The pages and listings
  // stay in the code. To bring the directory back, revert that release.
  async rewrites() {
    return { beforeFiles: [
      { source: '/directory', destination: '/__directory-off' },
      { source: '/directory/:path*', destination: '/__directory-off' },
    ] };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *;" },
          { key: "Access-Control-Allow-Origin", value: process.env.CORS_ORIGINS || "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "*" },
        ],
      },
    ];
  },
  // Force www → apex on the production domain. Cloudflare fronts this site,
  // so the redirect is also enforceable at the edge; this fallback ensures
  // Next.js origins never serve a 200 on the www host. Cache should be
  // purged at Cloudflare after deploy so the previously-cached 200s on
  // https://www.laquintagolflifestyle.com/* are evicted.
  async redirects() {
    return [
      { source: '/join/listing', destination: '/join', permanent: false },
      { source: '/lifestyle/fritz-burns-park', destination: '/lifestyle/la-quinta-golf-season', permanent: true },
      { source: '/lifestyle/bear-creek-trail', destination: '/lifestyle/resort-and-public-golf', permanent: true },
      { source: '/lifestyle/old-town-la-quinta', destination: '/lifestyle/private-club-life', permanent: true },
      { source: '/blog/tom-fazio-golf-courses-in-california', destination: '/blog/la-quinta-golf-communities-designed-by-tom-fazio', permanent: true },
      {
        source: '/:path*',
        has: [
          { type: 'host', value: 'www.laquintagolflifestyle.com' },
        ],
        destination: 'https://laquintagolflifestyle.com/:path*',
        statusCode: 301,
      },
      // Every download sits behind a lead form: old direct PDF links go to
      // the matching form page.
      {
        source: '/downloads/la-quinta-market-report-:zip-q3-2026.pdf',
        destination: '/market-reports/:zip',
        permanent: true,
      },
      {
        source: '/downloads/community-guide-:slug.pdf',
        destination: '/downloads/community-guide-:slug',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
