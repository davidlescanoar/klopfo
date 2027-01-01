import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is a file. What needs a program is in worker/, and the headers are in public/_headers.
  output: "export",
  // The browser tests use their own build, so that they never depend on the last one or on local settings.
  distDir: process.env.NEXT_DIST_DIR,
  // The app and the landing page have separate layouts, so the "not found" page needs its own.
  experimental: { globalNotFound: true },
  // Lets a phone on the same Wi-Fi use the dev server.
  allowedDevOrigins: ["*.local", "192.168.*.*", "10.*.*.*"],
};

export default nextConfig;
