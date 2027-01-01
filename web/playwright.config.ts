import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

// Tests run against the production build: what people will actually use.
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${PORT}`, locale: "en-GB", trace: "retain-on-failure" },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 850 } } },
  ],
  webServer: {
    command: `pnpm build && pnpm exec wrangler dev --port ${PORT} --assets .next-e2e`,
    port: PORT,
    reuseExistingServer: false,
    timeout: 180_000,
    env: { NEXT_DIST_DIR: ".next-e2e", NEXT_PUBLIC_POSTHOG_KEY: "e2e", IMPRINT_ADDRESS: "", IMPRINT_EMAIL: "" },
  },
});
