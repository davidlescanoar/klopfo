import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect } from "./fixtures";

/** Accessible, nothing wider than the screen, and nothing too small to touch. */
export async function check(page: Page, where: string) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${where} ${v.id}: ${v.nodes[0].html}`)).toEqual([]);

  const layout = await page.evaluate(() => {
    const dialog = document.querySelector("dialog");
    return {
      overflow: Math.max(
        document.documentElement.scrollWidth - window.innerWidth,
        dialog ? dialog.scrollWidth - dialog.clientWidth : 0,
      ),
      small: [
        ...(dialog ?? document).querySelectorAll(
          "button, select, nav a, .lang a, .btn, .row[href], .link, .seg label, .opt label, .people label",
        ),
      ]
        .filter((el) => el.checkVisibility() && el.getBoundingClientRect().height < 44)
        .map((el) => el.outerHTML.slice(0, 80)),
    };
  });
  expect(layout, where).toEqual({ overflow: 0, small: [] });
}

/** The same menu on the landing page and in the app. */
export async function chooseLanguage(page: Page, lang: string) {
  await page.locator(".lang > button").click();
  await page.locator(`.lang-menu [lang=${lang}]`).click();
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
}
