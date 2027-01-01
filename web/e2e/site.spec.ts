import { expect, test } from "./fixtures";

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
