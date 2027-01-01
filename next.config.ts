import type { NextConfig } from "next";

// shortcut: 'unsafe-inline' scripts (Next + inline no-flash script); move to nonces only if worth making pages dynamic.
const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.supabase.co https://www.google-analytics.com https://www.googletagmanager.com",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://*.google-analytics.com https://www.googletagmanager.com",
  "frame-src 'self' https:",
  "worker-src 'self' blob:",
].join('; ')

// Uploaded logos and gallery pictures come from whichever database this build uses.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: supabaseUrl
      ? [{ hostname: new URL(supabaseUrl).hostname, pathname: '/storage/v1/object/public/**' }]
      : [],
  },
  compiler: {
    // Keep errors and warnings: admin screens tell people to check the console.
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react', 'recharts'],
  },
  async headers() {
    return [
      // File names aren't hashed, so a week rather than immutable.
      ...['/images/:path*', '/videos/:path*'].map((source) => ({
        source,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }],
      })),
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          // Enforced: only directives that cannot break rendering.
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
          // Report-only: full policy; watch the browser console, then promote.
          { key: 'Content-Security-Policy-Report-Only', value: CSP_REPORT_ONLY },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      // The concept case studies are gone; send old links to the Work section.
      { source: '/work/:slug', destination: '/#work', permanent: false },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.lyptron.com' }],
        destination: 'https://lyptron.com/:path*',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
