import { check } from "./check";
import { expect, test } from "./fixtures";

test.describe("an address that does not exist", () => {
  test.use({ expectedProblem: /status of 404/ });
  for (const path of ["/nope", "/fr/privacy", "/es/nope"]) {
    test(`says so in the three languages and leads back: ${path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      expect((await page.goto(path))?.status()).toBe(404);
      await expect(page).toHaveTitle("Page not found · Klopfo");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page does not exist");
      for (const text of ["Esta página no existe", "Diese Seite gibt es nicht"]) {
        await expect(page.getByText(text)).toBeVisible();
      }
      await check(page, path);
      await page.getByRole("link", { name: "Ir al inicio" }).click();
      await expect(page).toHaveURL(/\/es$/);
    });
  }
});

test("the browser gets the protections it only applies when asked", async ({ request }) => {
  for (const path of ["/en", "/check"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    // The only other servers that a page may contact are the ones for the statistics.
    expect(headers["content-security-policy"]).toContain(
      "connect-src 'self' https://eu.i.posthog.com https://eu-assets.i.posthog.com;",
    );
    expect(headers["x-powered-by"]).toBeUndefined();
  }
});

test("a phone finds the logo for its home screen", async ({ page, request }) => {
  for (const path of ["/en", "/check"]) {
    await page.goto(path);
    const href = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
    expect((await request.get(href!)).headers()["content-type"]).toBe("image/png");
  }
});

test("search engines find the landing page in every language", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("https://klopfo.com/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const lang of ["en", "es", "de"]) {
    expect(sitemap).toContain(`<loc>https://klopfo.com/${lang}</loc>`);
    expect(sitemap).toContain(`hreflang="${lang}"`);
  }
});
