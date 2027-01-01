import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * What a page may load and contact. Next.js writes small scripts into each page, so inline ones must be allowed;
 * even then, nothing can be loaded from another site, and data can only go to this site and to the statistics.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  `connect-src 'self' https://eu.i.posthog.com${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  // The browser tests use their own build, so that they never depend on the last one or on local settings.
  distDir: process.env.NEXT_DIST_DIR,
  cacheComponents: true,
  partialPrefetching: true,
  // The app and the landing page have separate layouts, so the "not found" page needs its own.
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    },
  ],
  // The front page opens in the browser's language, or in English when it is not one of the three.
  redirects: async () => [
    ...["es", "de"].map((lang) => ({
      source: "/",
      has: [{ type: "header" as const, key: "accept-language", value: `${lang}\\b.*` }],
      destination: `/${lang}`,
      permanent: false,
    })),
    { source: "/", destination: "/en", permanent: false },
  ],
  // Runs after the real pages and before "/[lang]", which would otherwise take any word for a language.
  rewrites: async () => [{ source: "/:word((?!(?:en|es|de)(?:/|$)|_next/).+)", destination: "/not/found" }],
  // Lets a phone on the same Wi-Fi use the dev server.
  allowedDevOrigins: ["*.local", "192.168.*.*", "10.*.*.*"],
};

export default nextConfig;
