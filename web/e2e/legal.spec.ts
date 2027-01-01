import { check } from "./check";
import { expect, test } from "./fixtures";

const NAMES = {
  en: ["Legal notice", "Privacy"],
  es: ["Aviso legal", "Privacidad"],
  de: ["Impressum", "Datenschutz"],
} as const;

for (const [lang, names] of Object.entries(NAMES)) {
  test(`the legal pages are readable and one tap away: ${lang}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const from of [`/${lang}`, `/check?lang=${lang}`]) {
      for (const name of names) {
        await page.goto(from);
        await page
          .getByRole("contentinfo")
          .or(page.locator(".footer"))
          .getByRole("link", { name, exact: true })
          .click();
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await check(page, `${name} from ${from}`);
      }
    }
  });
}

test("the privacy page names every company that receives data", async ({ request }) => {
  for (const lang of Object.keys(NAMES)) {
    const html = await (await request.get(`/${lang}/privacy`)).text();
    for (const company of ["Netlify, Inc.", "PostHog, Inc.", "Zoho Corporation GmbH"]) expect(html).toContain(company);
  }
});

test("changing the language stays on the same legal page", async ({ page }) => {
  await page.goto("/en/privacy");
  await page.getByRole("button", { name: "Language" }).click();
  await page.getByRole("link", { name: "Deutsch" }).click();
  await expect(page).toHaveURL(/\/de\/privacy$/);
});

test("without an address the site says so and stays out of search engines", async ({ page }) => {
  await page.goto("/en/imprint");
  await expect(page.getByRole("main")).toContainText("David Lescano");
  await expect(page.getByRole("main")).toContainText("not public yet");
  for (const path of ["/en", "/en/imprint"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

test.describe("when the host fails", () => {
  test.use({ expectedProblem: /status of 500/ });
  test("a message is sent once, and a failure keeps the text", async ({ page }) => {
    let status = 500;
    let sent = "";
    await page.route("**/__forms.html", (route) => {
      sent = route.request().postData() ?? "";
      return route.fulfill({ status, body: "" });
    });
    await page.goto("/en/imprint");
    await page.getByLabel("Your e-mail").fill("lucia@example.com");
    await page.getByLabel("Message").fill("Hello & thanks");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator(".contact").getByRole("alert")).toContainText("could not be sent");
    await expect(page.getByLabel("Message")).toHaveValue("Hello & thanks");

    status = 200;
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator(".contact")).toContainText("Your message was sent");
    expect(Object.fromEntries(new URLSearchParams(sent))).toEqual({
      "form-name": "contact",
      website: "",
      email: "lucia@example.com",
      message: "Hello & thanks",
    });
  });
});

test("the host knows every field of the contact form", async ({ request, page }) => {
  // Netlify only accepts fields that it found in this static file at build time.
  const html = await (await request.get("/__forms.html")).text();
  await page.goto("/en/imprint");
  const names = await page.locator(".contact [name]").evaluateAll((els) => els.map((el) => el.getAttribute("name")!));
  for (const name of names) expect(html).toContain(name === "form-name" ? 'name="contact"' : `name="${name}"`);
});

test("a shared link shows a picture in its language", async ({ request }) => {
  for (const lang of Object.keys(NAMES)) {
    const html = await (await request.get(`/${lang}`)).text();
    expect(html).toContain(`/share/${lang}.png`);
    expect(html).toContain('content="summary_large_image"');
    const image = await request.get(`/share/${lang}.png`);
    expect(image.headers()["content-type"]).toBe("image/png");
  }
});
