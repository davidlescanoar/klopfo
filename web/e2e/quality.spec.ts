import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const SCREENS = [
  "/check",
  "/check?job=silberdistel",
  "/check?job=flinkfeder",
  "/applications",
  "/applications?app=morgenkranich",
  "/",
];

async function check(page: Page, where: string) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${where} ${v.id}: ${v.nodes[0].html}`)).toEqual([]);

  const layout = await page.evaluate(() => {
    const dialog = document.querySelector("dialog");
    return {
      overflow: Math.max(
        document.documentElement.scrollWidth - window.innerWidth,
        dialog ? dialog.scrollWidth - dialog.clientWidth : 0,
      ),
      small: [
        ...(dialog ?? document).querySelectorAll(
          "button, select, nav a, .btn, .row[href], .seg label, .opt label, .people label",
        ),
      ]
        .filter((el) => el.checkVisibility() && el.getBoundingClientRect().height < 44)
        .map((el) => el.outerHTML.slice(0, 80)),
    };
  });
  expect(layout, where).toEqual({ overflow: 0, small: [] });
}

for (const lang of ["es", "en", "de"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`accessible and fits the screen: ${lang}, ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto("/check");
      await page.locator("header select").selectOption(lang);
      for (const path of SCREENS) {
        await page.goto(path);
        await expect(page.locator("h1")).toBeVisible();
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await check(page, path);
      }
      // Everything that opens on top: a requirement, the profile, a message and the report.
      const isPhone = page.viewportSize()!.width < 960;
      const OPEN: [path: string, selector: string][] = [
        ...(isPhone
          ? ([
              ["/check?job=auenblick", ".req"],
              ["/check", ".who-card"],
            ] as [string, string][])
          : []),
        ["/check?job=morgentau", ".for"],
        ["/applications?app=morgenkranich", ".step .btn"],
        ["/applications", ".tools .btn"],
      ];
      for (const [path, selector] of OPEN) {
        await page.goto(path);
        await page.locator(selector).first().click();
        await expect(page.getByRole("dialog")).toBeVisible();
        await check(page, `${path} ${selector}`);
      }
    });
  }
}
