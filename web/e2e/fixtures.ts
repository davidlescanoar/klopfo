import { test as base, expect } from "@playwright/test";

/** Every test also fails on any browser console error or warning. */
export const test = base.extend<{ cleanConsole: void }>({
  cleanConsole: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on("console", (m) => {
        if (["error", "warning"].includes(m.type())) problems.push(m.text());
      });
      page.on("pageerror", (e) => problems.push(String(e)));
      await use();
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});
export { expect };
