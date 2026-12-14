import type { NextConfig } from "next";

const securityHeaders = [
  // Don't let the browser guess a file's type
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Other sites see only our domain, never the full page address (YouTube embeds need the domain)
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  /* config options here */
  // The Next.js dev-tools button (development only) defaults to bottom-left, where it
  // covers the portal's Home tab on phones. Top-left keeps the tab bar clear.
  devIndicators: { position: 'top-left' },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        // No other site may show our pages inside a frame
        source: '/((?!studio(?:/|$)).*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
        ],
      },
      {
        // Sanity's own dashboard opens the Studio in a frame
        source: '/studio/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self' https://sanity.io https://*.sanity.io" },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    // 90 is for the full-screen home hero; everything else uses the default 75
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
