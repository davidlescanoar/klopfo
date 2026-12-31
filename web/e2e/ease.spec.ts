import type { Page } from "@playwright/test";
import { chooseLanguage } from "./check";
import { expect, test } from "./fixtures";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const example = (page: Page, company: string) => page.locator("a.row", { hasText: company }).first();

test("the examples show their answer before opening them, and follow the profile", async ({ page, isMobile }) => {
  await page.goto("/check");
  await expect(example(page, "Kranichfeld Software")).toContainText("Yes");
  await expect(example(page, "Auenblick Hausverwaltung")).toContainText("Not now");
  await expect(example(page, "Morgentau Reisen")).toContainText("Maybe");
  await expect(example(page, "Flinkfeder Datenservice")).toContainText("Do not apply");

  if (isMobile) await page.locator(".who-card").click();
  await page.getByRole("group", { name: "German" }).getByText("C1", { exact: true }).click();
  if (isMobile) await page.keyboard.press("Escape");
  await expect(example(page, "Auenblick Hausverwaltung")).toContainText("Yes");
});

test("the main button follows what the person is doing", async ({ page }) => {
  await page.goto("/check");
  await expect(button(page, "Try an example")).toHaveClass(/pri/);
  await page.locator("#posting").fill("https://example.com/job");
  await expect(button(page, "Check posting")).toHaveClass(/pri/);
  await expect(button(page, "Try an example")).not.toHaveClass(/pri/);
});

test("a 'not now' says how close it is", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  await expect(page.locator(".answer")).toContainText("Everything else it requires fits you.");
  await expect(page.locator(".climb").first()).toBeVisible();
});

test("a phone shows a whole application card without a close button on each", async ({ page }) => {
  await page.goto("/applications");
  await expect(page.locator(".app-card").first()).toBeVisible();
  await expect(button(page, "Close application")).toHaveCount(0);
  await expect(page.locator(".app-card", { hasText: "Wiesengrund Verlag" })).toContainText("12 days ago");
  await page.locator(".app-card a", { hasText: "Wiesengrund Verlag" }).click();
  await expect(button(page, "Close application")).toBeVisible();
});

test("the door settles on the answer", async ({ page }) => {
  await page.goto("/check?job=kranichfeld");
  await expect(page.locator(".answer .door")).toHaveAttribute("data-open", "1");
  await page.goto("/check?job=auenblick");
  await expect(page.locator(".answer .door")).toHaveAttribute("data-open", "0");
});

test.describe("on any computer screen", () => {
  test.skip(({ isMobile }) => isMobile, "computer layout only");

  test("a small laptop keeps the evidence readable", async ({ page }) => {
    for (const width of [960, 1024, 1180]) {
      await page.setViewportSize({ width, height: 768 });
      await page.goto("/check?job=auenblick");
      const label = page.locator(".inline .climb text").first();
      await expect(label).toBeVisible();
      // The fallback font is smaller, and measuring before ours arrives fails now and then.
      await page.evaluate(() => document.fonts.ready);
      const size = await label.evaluate((el) => el.getBoundingClientRect().height);
      expect(size, `climb label at ${width} px`).toBeGreaterThanOrEqual(13);
      const column = await page.locator(".inline mark").first().locator("..").boundingBox();
      expect(column!.width, `sentence column at ${width} px`).toBeGreaterThanOrEqual(260);
    }
  });

  test("a large monitor centres the content", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    for (const path of ["/today", "/check", "/applications"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const [left, right] = await page.locator("main").evaluate((el) => {
        const box = el.getBoundingClientRect();
        const sidebar = document.querySelector("nav")!.getBoundingClientRect().right;
        return [box.left - sidebar, document.documentElement.clientWidth - box.right];
      });
      expect(Math.abs(left - right), path).toBeLessThanOrEqual(2);
    }
  });
});

test("the demo label stays on one line next to the way back", async ({ page, isMobile }) => {
  test.skip(!isMobile, "On a computer it sits in the sidebar");
  for (const [lang, width] of [
    ["es", 390],
    ["de", 360],
  ] as const) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/check");
    await chooseLanguage(page, lang);
    await page.goto("/check?job=auenblick");
    const height = await page.locator(".demo").evaluate((el) => el.getBoundingClientRect().height);
    expect(height, lang).toBeLessThan(20);
    await expect(page.locator(".lang > button")).toHaveAccessibleName(/Español|Deutsch/);
  }
});

test("a 'not now' offers postings that do fit, and a yes does not", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  const others = page.getByRole("region", { name: "You can get into these" });
  await expect(others.getByRole("link")).toHaveCount(2);
  await others.getByRole("link", { name: /Kranichfeld Software/ }).click();
  await expect(page.getByRole("heading", { name: "Yes, you can get in" })).toBeVisible();
  await expect(page.locator(".others:visible")).toHaveCount(0);
});

test("a small phone shows the answer and its sentence without scrolling", async ({ page, isMobile }) => {
  test.skip(!isMobile, "On a computer the sentence sits next to the answer");
  await page.setViewportSize({ width: 375, height: 667 });
  for (const lang of ["en", "es", "de"]) {
    await page.goto("/check");
    await chooseLanguage(page, lang);
    await page.goto("/check?job=auenblick");
    const mark = await page.locator(".evidence mark").boundingBox();
    const dock = await page.locator(".dock").boundingBox();
    expect(mark!.y + mark!.height, lang).toBeLessThanOrEqual(dock!.y);
  }
});
