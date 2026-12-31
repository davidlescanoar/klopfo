import { expect, test, type Stat } from "./fixtures";

const names = (stats: Stat[]) =>
  stats.map(({ event, properties }) => (event === "$pageview" ? properties.$pathname : event));

test("the path from the landing page to a saved posting can be followed", async ({ page, stats }) => {
  await page.goto("/en?utm_source=linkedin");
  await page.locator(".sample").getByRole("group").getByText("C1", { exact: true }).click();
  await page.getByRole("link", { name: "Try the demo" }).first().click();
  await page.locator("#posting").fill("My name is Jane, https://example.com/job");
  await page.getByRole("button", { name: "Check posting", exact: true }).click();
  await page.locator("a.row", { hasText: "Kranichfeld Software" }).first().click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect.poll(() => names(stats)).toEqual(["/en", "level", "/check", "own-posting", "answer", "save"]);
  expect(stats[0].properties.utm_source).toBe("linkedin");
  // People paste private things: only the fact that they tried is counted.
  expect(JSON.stringify(stats)).not.toContain("Jane");
  expect(JSON.stringify(stats)).not.toContain("example.com");
});

test("nobody is counted after saying no, and it can be undone", async ({ page, stats }) => {
  await page.goto("/en/privacy");
  await expect.poll(() => stats.length).toBe(1);
  const box = page.getByRole("checkbox", { name: "Count my visits" });
  await expect(box).toBeChecked();
  await box.uncheck();
  await page.goto("/check?job=auenblick");
  await expect(page.locator(".answer")).toBeVisible();
  await page.goto("/en/privacy");
  await expect(box).not.toBeChecked();
  expect(stats).toHaveLength(1);
  await box.check();
  await page.goto("/en");
  await expect.poll(() => stats.length).toBe(2);
});

test("a browser that asks not to be tracked is respected", async ({ page, stats }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { value: true }));
  await page.goto("/check?job=auenblick");
  await expect(page.locator(".answer")).toBeVisible();
  expect(stats).toEqual([]);
});

test("the statistics leave nothing in the browser", async ({ page, stats, context }) => {
  await page.goto("/en");
  await expect.poll(() => stats.length).toBe(1);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

test("nobody is counted when the browser cannot remember a no", async ({ page, stats }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error("blocked");
    };
    Storage.prototype.setItem = Storage.prototype.getItem;
  });
  await page.goto("/en/privacy");
  await expect(page.getByRole("checkbox", { name: "Count my visits" })).not.toBeChecked();
  await page.goto("/check?job=auenblick");
  await expect(page.locator(".answer")).toBeVisible();
  expect(stats).toEqual([]);
});
