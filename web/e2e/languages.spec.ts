import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";

for (const [locale, lang] of [
  ["tr-TR", "en"],
  ["en-US", "en"],
  ["de-DE", "de"],
  ["es-UY", "es"],
]) {
  test.describe(locale, () => {
    test.use({ locale });
    test(`opens in ${lang}`, async ({ page }) => {
      await page.goto("/check");
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("header select")).toHaveValue(lang);
    });
  });
}

test("a message starts in the language of the posting and can be changed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); // axe would measure colours halfway through the fade-in
  await page.goto("/check");
  await page.getByRole("navigation").getByRole("link", { name: "Hoy" }).click();
  await page
    .locator("li", { hasText: "Wiesengrund Verlag" })
    .getByRole("button", { name: "Preparar el mensaje" })
    .click();

  const dialog = page.getByRole("dialog");
  const letter = dialog.locator(".letter").first();
  await expect(dialog.getByLabel("Idioma del mensaje")).toHaveValue("en");
  await expect(letter).toContainText("Good morning");
  await expect(dialog.locator(".letter.soft")).toContainText("Buenos días");
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);

  await dialog.getByLabel("Idioma del mensaje").selectOption("de");
  await expect(letter).toContainText("Guten Tag");
  await dialog.getByLabel("Idioma del mensaje").selectOption("es");
  await expect(dialog.locator(".letter.soft")).toHaveCount(0);
});

test("the app is called Klopfo in every language", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Klopfo (demo)");
  for (const lang of ["en", "de", "es"]) {
    await page.getByRole("combobox").first().selectOption(lang);
    await expect(page.locator(".brand")).toHaveText("Klopfo");
  }
});
