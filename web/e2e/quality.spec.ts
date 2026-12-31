import { check, chooseLanguage } from "./check";
import { expect, test } from "./fixtures";

const SCREENS = [
  "/check",
  "/check?job=silberdistel",
  "/check?job=flinkfeder",
  "/applications",
  "/applications?app=morgenkranich",
  "/today",
];

for (const lang of ["es", "en", "de"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`accessible and fits the screen: ${lang}, ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto("/check");
      await chooseLanguage(page, lang);
      await page.locator(".lang > button").click();
      await check(page, "language menu");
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
