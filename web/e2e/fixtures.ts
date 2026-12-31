import { test as base, expect } from "@playwright/test";

/** Every test also fails on any browser console error or warning. */
export const test = base.extend<{ cleanConsole: void; expectedProblem: RegExp | undefined }>({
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
