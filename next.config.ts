import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Lets a verification build use its own folder (NEXT_DIST_DIR=.next-verify) without clobbering a running dev server.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // The whole stylesheet is ~7 KB: inlining it removes a render-blocking request.
    inlineCss: true,
  },
  images: {
    // WebP only: AVIF smears the small UI text in the project screenshots.
    formats: ['image/webp'],
    // Project screenshots are dense with small text, so they're served at 90.
    qualities: [75, 80, 90],
  },
};

export default nextConfig;
