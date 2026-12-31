import AxeBuilder from "@axe-core/playwright";
import { chooseLanguage } from "./check";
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
      await page.locator(".lang > button").click();
      await expect(page.locator(".lang-menu [aria-current]")).toHaveAttribute("lang", lang);
    });
  });
}

test("a message starts in the language of the posting and can be changed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); // axe would measure colours halfway through the fade-in
  await page.goto("/applications?app=morgenkranich");
  await page.getByRole("button", { name: "Prepare the reply" }).click();

  const dialog = page.getByRole("dialog");
  const letter = dialog.locator(".letter").first();
  await expect(dialog.getByLabel("Language of the message")).toHaveValue("de");
  await expect(letter).toContainText("Guten Tag");
  await expect(dialog.locator(".letter.soft")).toContainText("Good morning");
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);

  await dialog.getByLabel("Language of the message").selectOption("es");
  await expect(letter).toContainText("Buenos días");
  await dialog.getByLabel("Language of the message").selectOption("en");
  await expect(dialog.locator(".letter.soft")).toHaveCount(0);
});

test("the app is called Klopfo in every language", async ({ page }) => {
  await page.goto("/today");
  await expect(page).toHaveTitle("Klopfo (demo)");
  for (const lang of ["en", "de", "es"]) {
    await chooseLanguage(page, lang);
    await expect(page.locator(".brand")).toHaveText("Klopfo");
  }
});

for (const path of ["/en", "/check"]) {
  test(`the language menu on ${path} works with the keyboard and closes by itself`, async ({ page }) => {
    await page.goto(path);
    const trigger = page.getByRole("button", { name: "Language" });
    const menu = page.locator(".lang-menu");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.press("Enter");
    await expect(menu).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Tab");
    await expect(menu.locator(":focus")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
    await expect(trigger).toBeFocused();

    await trigger.click();
    await page.getByRole("heading", { level: 1 }).click({ position: { x: 5, y: 5 } }); // the menu covers its centre on a phone
    await expect(menu).toHaveCount(0);

    await trigger.press("Enter");
    for (let i = 0; i < 4; i++) await page.keyboard.press("Tab");
    await expect(menu).toHaveCount(0);
  });
}
