import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The browser tests use their own build, so that they never depend on the last one or on local settings.
  distDir: process.env.NEXT_DIST_DIR,
  cacheComponents: true,
  partialPrefetching: true,
  // The app and the landing page have separate layouts, so the "not found" page needs its own.
  experimental: { globalNotFound: true },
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
