import { check, chooseLanguage } from "./check";
import { expect, test } from "./fixtures";

const TITLES = {
  en: "Know which jobs you can really get",
  es: "Descubre a qué trabajos puedes entrar de verdad",
  de: "Sieh, welche Jobs du wirklich bekommen kannst",
};

for (const [locale, lang] of [
  ["es-UY", "es"],
  ["de-DE", "de"],
  ["en-US", "en"],
  ["tr-TR", "en"],
] as const) {
  test.describe(locale, () => {
    test.use({ locale });
    test(`the front page opens in ${lang}`, async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(new RegExp(`/${lang}$`));
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toHaveText(TITLES[lang]);
    });
  });
}

test("the page arrives written, so search engines and link previews can read it", async ({ request }) => {
  for (const [lang, title] of Object.entries(TITLES)) {
    const html = await (await request.get(`/${lang}`)).text();
    expect(html).toContain(`<html lang="${lang}"`);
    expect(html).toContain(title);
    expect(html).toContain('property="og:title"');
  }
  expect((await request.get("/fr")).status()).toBe(404);
});

for (const [lang, [what, where]] of Object.entries({
  en: ["Your job search copilot", "examples are from Germany"],
  es: ["Tu copiloto para buscar trabajo", "ejemplos son de Alemania"],
  de: ["Dein Copilot für die Jobsuche", "Beispiele sind aus Deutschland"],
})) {
  test(`it says what Klopfo is, and where its examples are from: ${lang}`, async ({ page }) => {
    await page.goto(`/${lang}`);
    await expect(page.locator(".pitch")).toContainText(what);
    // Klopfo is not tied to one country. Only the examples are.
    await expect(page.locator(".pitch")).not.toContainText(/German|alem[aá]n|Deutsch/i);
    await expect(page.locator(".stages")).toContainText(where);
  });
}

test("the demo opens in the language chosen on the landing page", async ({ page }) => {
  await page.goto("/en");
  await chooseLanguage(page, "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(TITLES.es);
  await page.getByRole("link", { name: "Probar la demo" }).first().click();
  await expect(page.getByRole("heading", { name: "¿Puedo entrar?" })).toBeVisible();
  // After that, the language chosen inside the app wins.
  await chooseLanguage(page, "de");
  await page.reload();
  await expect(page.locator(".lang > button")).toContainText("Deutsch");
});

test("it shows a real answer with its evidence, and says that the demo is invented", async ({ page }) => {
  await page.goto("/en");
  const example = page.locator(".sample");
  await expect(example).toContainText("Not now");
  await expect(example.locator("mark")).toContainText("mindestens C1");
  await expect(example).toContainText("This is an estimate");
  await expect(page.locator(".pitch")).toContainText("invented");
});

test("changing the German level on the landing page moves the door and the answer", async ({ page }) => {
  await page.goto("/en");
  const example = page.locator(".sample");
  const level = (name: string) => example.getByRole("group").getByText(name, { exact: true }).click();
  await expect(example.locator(".door")).toHaveAttribute("data-open", "0");
  await level("C1");
  await expect(example.getByRole("heading")).toHaveText("Yes");
  await expect(example.locator(".door")).toHaveAttribute("data-open", "1");
  await expect(example.locator("mark")).toContainText("mindestens C1");
  await level("A2");
  await expect(example).toContainText("It asks for German C1 and you have A2");
  await expect(example.locator(".door")).toHaveAttribute("data-open", "0");
});

test("the landing page ends with a way into the demo", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("region").last().getByRole("link", { name: "Try the demo" }).click();
  await expect(page.getByRole("heading", { name: "Can I get in?" })).toBeVisible();
});

test("an example on the landing page opens its answer in the demo", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("link", { name: /Flinkfeder Datenservice/ }).click();
  await expect(page.getByRole("heading", { name: "Do not apply" })).toBeVisible();
});

for (const lang of ["es", "en", "de"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`the landing page is accessible and fits the screen: ${lang}, ${colorScheme}`, async ({ page, isMobile }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      for (const width of isMobile ? [360, 390] : [768, 1024, 1920]) {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(`/${lang}`);
        await check(page, `/${lang} at ${width} px`);
        await page.locator(".lang > button").click();
        await check(page, `/${lang} at ${width} px, language menu`);
      }
    });
  }
}
