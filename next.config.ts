import type { NextConfig } from "next";

// Report-Only CSP: browser logs violations but does not block anything.
// This is the safe first step (Next.js inline scripts/styles + third-party
// map tiles/routing need to be observed before enforcing). Tighten to an
// enforced Content-Security-Policy once violations are reviewed in hosting.
// Note: frame-ancestors is intentionally omitted here because browsers ignore
// it in Report-Only mode (we already enforce X-Frame-Options: SAMEORIGIN).
const cspReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.tile.openstreetmap.org https://unpkg.com https://images.unsplash.com",
  "font-src 'self' data:",
  "connect-src 'self' https://valhalla1.openstreetmap.de https://*.tile.openstreetmap.org https://unpkg.com",
  "worker-src 'self' blob:",
  "media-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "geolocation=(self), camera=(), microphone=(), payment=()",
          },
          {
            key: "Content-Security-Policy-Report-Only",
            value: cspReportOnly,
          },
        ],
      },
    ];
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
