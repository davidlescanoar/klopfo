import { check } from "./check";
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
  expect(stats[0].properties.$geoip_country_code).toBe("UY");
  // People paste private things: only the fact that they tried is counted.
  expect(JSON.stringify(stats)).not.toContain("Jane");
  expect(JSON.stringify(stats)).not.toContain("example.com");
});

test.describe("before an answer", () => {
  test.use({ unanswered: true });

  test("visits are counted and leave nothing in the browser", async ({ page, stats, context }) => {
    await page.goto("/en");
    await expect(page.getByRole("region", { name: "Help us improve Klopfo?" })).toBeVisible();
    await expect.poll(() => stats.length).toBe(1);
    expect(await context.cookies()).toEqual([]);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  });

  test("the question is readable, and a no is asked only once", async ({ page, context }) => {
    for (const [path, no] of [
      ["/en", "No, thanks"],
      ["/es", "No, gracias"],
      ["/de", "Nein, danke"],
      ["/check?lang=de", "Nein, danke"],
    ]) {
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme: path === "/de" ? "dark" : "light" });
      await page.goto(path);
      await expect(page.getByRole("button", { name: no })).toBeVisible();
      await check(page, `question on ${path}`);
    }
    await page.getByRole("button", { name: "Nein, danke" }).click();
    await expect(page.locator(".ask")).toHaveCount(0);
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".ask")).toHaveCount(0);
    expect(await context.cookies()).toEqual([]);
  });

  test("an answer and its buttons are never covered by the question", async ({ page }) => {
    await page.goto("/check?job=kranichfeld");
    await expect(page.getByRole("button", { name: "Save", exact: true })).toBeVisible();
    await expect(page.locator(".ask")).toBeHidden();
  });

  test("a yes starts the cookies, and taking it back removes them", async ({ page, stats, context }) => {
    // PostHog ignores browsers that are driven by a program.
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "webdriver", { value: false });
      Object.defineProperty(navigator, "userAgent", { value: navigator.userAgent.replace("Headless", "") });
      Object.defineProperty(navigator, "userAgentData", { value: undefined });
    });
    const withConsent: string[] = [];
    await context.route("https://eu.i.posthog.com/**", (route) => {
      withConsent.push(route.request().url());
      return route.fulfill({ json: {}, headers: { "access-control-allow-origin": "*" } });
    });
    await page.goto("/en");
    await page.getByRole("button", { name: "Yes, I agree" }).click();
    await expect(page.locator(".ask")).toHaveCount(0);
    await expect.poll(async () => (await context.cookies()).length).toBe(1);
    await page.goto("/en/privacy");
    await expect(page.getByRole("radio", { name: "Also returning visits" })).toBeChecked();
    await expect.poll(() => withConsent.length).toBeGreaterThan(1);
    expect(stats).toEqual([]);

    const reloaded = page.waitForEvent("load");
    await page.getByRole("radio", { name: "Visits, without cookies" }).check();
    await reloaded;
    await expect.poll(async () => (await context.cookies()).length).toBe(0);
    await expect
      .poll(() => page.evaluate(() => Object.keys({ ...localStorage, ...sessionStorage })))
      .toEqual(["klopfo-stats"]);
  });

  test("a browser that asks not to be tracked is neither counted nor asked", async ({ page, stats }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { value: true }));
    await page.goto("/check?job=auenblick");
    await expect(page.locator(".answer")).toBeVisible();
    await page.goto("/check");
    await expect(page.locator("#posting")).toBeVisible();
    await expect(page.locator(".ask")).toHaveCount(0);
    expect(stats).toEqual([]);
  });

  test("nobody is counted or asked when the browser cannot remember a no", async ({ page, stats }) => {
    await page.addInitScript(() => {
      Storage.prototype.getItem = () => {
        throw new Error("blocked");
      };
      Storage.prototype.setItem = Storage.prototype.getItem;
    });
    await page.goto("/en/privacy");
    await expect(page.getByRole("radio", { name: "Nothing" })).toBeChecked();
    await page.goto("/check?job=auenblick");
    await expect(page.locator(".answer")).toBeVisible();
    expect(stats).toEqual([]);
  });
});

test.describe("on the privacy page", () => {
  test.use({ unanswered: true });
  test("nobody is counted after saying no, and it can be undone", async ({ page, stats }) => {
    await page.goto("/en/privacy");
    await expect.poll(() => stats.length).toBe(1);
    await expect(page.getByRole("radio", { name: "Visits, without cookies" })).toBeChecked();
    await page.getByRole("radio", { name: "Nothing" }).check();
    await page.goto("/check?job=auenblick");
    await expect(page.locator(".answer")).toBeVisible();
    await page.goto("/en/privacy");
    await expect(page.getByRole("radio", { name: "Nothing" })).toBeChecked();
    expect(stats).toHaveLength(1);
    await page.getByRole("radio", { name: "Visits, without cookies" }).check();
    await page.goto("/en");
    await expect.poll(() => stats.length).toBe(2);
  });
});
