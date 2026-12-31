import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
  // Lets a phone on the same Wi-Fi use the dev server.
  allowedDevOrigins: ["*.local", "192.168.*.*", "10.*.*.*"],
};

export default nextConfig;
