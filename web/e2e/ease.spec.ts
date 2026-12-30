import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const example = (page: Page, company: string) => page.locator("a.row", { hasText: company }).first();

test("the examples show their answer before opening them, and follow the profile", async ({ page, isMobile }) => {
  await page.goto("/check");
  await expect(example(page, "Kranichfeld Software")).toContainText("Sí");
  await expect(example(page, "Auenblick Hausverwaltung")).toContainText("Por ahora no");
  await expect(example(page, "Morgentau Reisen")).toContainText("Quizás");
  await expect(example(page, "Flinkfeder Datenservice")).toContainText("No te postules");

  if (isMobile) await page.locator(".who-card").click();
  await page.getByRole("group", { name: "Alemán" }).getByText("C1", { exact: true }).click();
  if (isMobile) await page.keyboard.press("Escape");
  await expect(example(page, "Auenblick Hausverwaltung")).toContainText("Sí");
});

test("the main button follows what the person is doing", async ({ page }) => {
  await page.goto("/check");
  await expect(button(page, "Probar un ejemplo")).toHaveClass(/pri/);
  await page.locator("#posting").fill("https://example.com/job");
  await expect(button(page, "Revisar oferta")).toHaveClass(/pri/);
  await expect(button(page, "Probar un ejemplo")).not.toHaveClass(/pri/);
});

test("a 'not now' says how close it is", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  await expect(page.locator(".answer")).toContainText("Todo lo demás que exige lo cumples.");
  await expect(page.locator(".climb").first()).toBeVisible();
});

test("a phone shows a whole application card without a close button on each", async ({ page }) => {
  await page.goto("/applications");
  await expect(page.locator(".app-card").first()).toBeVisible();
  await expect(button(page, "Cerrar postulación")).toHaveCount(0);
  await expect(page.locator(".app-card", { hasText: "Wiesengrund Verlag" })).toContainText("hace 12 días");
  await page.locator(".app-card a", { hasText: "Wiesengrund Verlag" }).click();
  await expect(button(page, "Cerrar postulación")).toBeVisible();
});

test("the door settles on the answer", async ({ page }) => {
  await page.goto("/check?job=kranichfeld");
  await expect(page.locator(".answer .door")).toHaveAttribute("data-open", "1");
  await page.goto("/check?job=auenblick");
  await expect(page.locator(".answer .door")).toHaveAttribute("data-open", "0");
});
