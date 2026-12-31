// The public pages and the sample workspace are built on their own and shown at this site's addresses.
// Sign-in, sign-up and the app itself are served from here.
const PAGES = 'https://flowra-new.pages.dev';
const page = (source) => ({ source, destination: PAGES + source.replace(/\([^)]*\)/, '') });

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        page('/'),
        page('/:name(about|components|how-it-works|price|questions|whats-new|works-with|your-data)'),
        page('/for/:role'),
        page('/demo'),
        page('/demo/:name'),
        page('/site/:path*'),
      ],
      afterFiles: [],
      fallback: [page('/:file(icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|llms.txt)'), page('/fonts/:file')],
    };
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pbjuiefmfvdrngsoazuc.supabase.co',
        pathname: '/storage/v1/object/public/avatars/**',
      },
    ],
  },
};

export default nextConfig;
