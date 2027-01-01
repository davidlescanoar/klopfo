import { test as base, expect } from "@playwright/test";

export interface Stat {
  event: string;
  properties: Record<string, string>;
}

/** Every test also fails on any browser console error or warning. */
export const test = base.extend<{
  cleanConsole: void;
  stats: Stat[];
  unanswered: boolean;
  expectedProblem: RegExp | undefined;
}>({
  /** For the tests about the question itself. In the others it was already answered with a no. */
  unanswered: [false, { option: true }],
  /** What the statistics would send without a yes. Always on, so that a test never reaches the real service. */
  stats: [
    async ({ context, unanswered }, use) => {
      if (!unanswered) await context.addInitScript(() => localStorage.setItem("klopfo-stats", "basic"));
      await context.route("**/api/country", (route) => route.fulfill({ body: "UY" }));
      await context.route("https://eu-assets.i.posthog.com/**", (route) => route.fulfill({ json: {} }));
      const sent: Stat[] = [];
      await context.route("https://eu.i.posthog.com/**", (route) => {
        if (route.request().method() === "POST") sent.push(route.request().postDataJSON());
        return route.fulfill({
          json: {},
          headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" },
        });
      });
      await use(sent);
    },
    { auto: true },
  ],
  /** For a test that provokes one error on purpose. */
  expectedProblem: [undefined, { option: true }],
  cleanConsole: [
    async ({ page, expectedProblem }, use) => {
      const problems: string[] = [];
      page.on("console", (m) => {
        if (["error", "warning"].includes(m.type())) problems.push(m.text());
      });
      page.on("pageerror", (e) => problems.push(String(e)));
      await use();
      expect(problems.filter((p) => !expectedProblem?.test(p))).toEqual([]);
    },
    { auto: true },
  ],
});
export { expect };
