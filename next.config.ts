import path from "node:path";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
// Tags added in Tag Manager (TikTok, Meta, Google Ads) load from many hosts, so allow any HTTPS host only when it is on.
const tags = process.env.NEXT_PUBLIC_GTM_ID ? " https:" : "";

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js puts inline scripts in static pages. Blocking them would need a server-rendered page on every visit.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${tags}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data:${tags}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}${tags}`,
  `frame-src 'self'${tags}`,
  // The booking form may only ever send guests to Azzurro.
  "form-action 'self' https://www.azzurrohotels.com https://azzurrohotels.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const config: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  turbopack: { root: path.resolve(".") },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [55, 65],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    // One small stylesheet: inlining it removes a render-blocking request.
    inlineCss: true,
  },
};

export default config;
