import type { Page } from "@playwright/test";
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
