import { test as base, expect } from "@playwright/test";

export interface Stat {
  event: string;
  properties: Record<string, string>;
}

/** Every test also fails on any browser console error or warning. */
export const test = base.extend<{ cleanConsole: void; stats: Stat[]; expectedProblem: RegExp | undefined }>({
  /** What the statistics would send. Always on, so that a test never reaches the real service. */
  stats: [
    async ({ context }, use) => {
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
