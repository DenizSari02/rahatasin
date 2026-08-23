import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://www.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net https://www.google.com https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.google.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google.com",
].join("; ");

const nextConfig: NextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/bodrum-nakliyat", destination: "/mugla/bodrum-nakliyat", statusCode: 301 },
      { source: "/marmaris-nakliyat", destination: "/mugla/marmaris-nakliyat", statusCode: 301 },
      { source: "/fethiye-nakliyat", destination: "/mugla/fethiye-nakliyat", statusCode: 301 },
      { source: "/kusadasi-nakliyat", destination: "/aydin/kusadasi-nakliyat", statusCode: 301 },
      { source: "/cesme-nakliyat", destination: "/izmir/cesme-nakliyat", statusCode: 301 },
      { source: "/alanya-nakliyat", destination: "/antalya/alanya-nakliyat", statusCode: 301 },
      { source: "/didim-nakliyat", destination: "/aydin/didim-nakliyat", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default nextConfig;
