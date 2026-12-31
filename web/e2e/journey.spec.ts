import type { Page } from "@playwright/test";
import { chooseLanguage } from "./check";
import { expect, test } from "./fixtures";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const group = (page: Page, name: string) =>
  page.locator(".groups section").filter({ has: page.getByRole("heading", { name }) });
/** A sheet on a phone, in place on a computer. Returns where the detail is. */
async function openRequirement(page: Page, name: string) {
  const row = page.locator(".req").filter({ has: page.getByText(name, { exact: true }) });
  if ((await row.getAttribute("aria-expanded")) !== "true") await row.click();
  return page.locator(".sheet, .inline");
}
/** Opens the profile where it is not already on screen. */
async function answer(page: Page, question: string, value: string) {
  const change = page.getByRole("button", { name: /^(For .* Edit|.*Change profile)$/ });
  if (await change.count()) await change.click();
  await page.getByRole("group", { name: question }).getByText(value, { exact: true }).click();
}
const nav = (page: Page, name: string) => page.getByRole("navigation").getByRole("link", { name }).click();

test("first visit: try an example, see why, save, send, and find it again", async ({ page }) => {
  await page.goto("/today");
  await expect(page).toHaveURL(/\/check$/);

  await button(page, "Try an example").click();
  await expect(page.getByRole("heading", { name: "Yes, you can get in" })).toBeVisible();
  const detail = await openRequirement(page, "English");
  await expect(detail.locator("mark")).toContainText("Our working language is English");
  await page.keyboard.press("Escape");

  await button(page, "Save").click();
  await page.getByRole("link", { name: "See it in Applications" }).click();
  await button(page, "Mark as sent").click();

  await nav(page, "Applications");
  await expect(group(page, "Waiting")).toContainText("Kranichfeld Software");
  await nav(page, "Today");
  await expect(page.getByRole("link", { name: "Kranichfeld Software" })).toBeVisible();

  await page.reload();
  await expect(page.getByRole("link", { name: "Kranichfeld Software" })).toBeVisible();
});

test("changing the profile changes the answer immediately", async ({ page }) => {
  await page.goto("/check?job=kranichfeld");
  await answer(page, "English", "B1");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("heading", { name: "Not now" })).toBeVisible();
  await expect(page.locator(".answer")).toContainText("It asks for English C1 and you have B1 today.");
});

test("the profile can be changed before choosing a posting", async ({ page }) => {
  await page.goto("/check");
  await answer(page, "German", "C1");
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: /Tenant services administrator/ }).click();
  await expect(page.getByRole("heading", { name: "Yes, you can get in" })).toBeVisible();
});

test("the sentence that decided the answer is visible without opening anything", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  await expect(page.locator("mark")).toHaveText(
    "Verhandlungssichere Deutschkenntnisse (mindestens C1) setzen wir voraus.",
  );
  await expect(page.getByText("We require business-fluent German (at least C1).").first()).toBeVisible();
  await expect(page.locator(".req").first()).toContainText("German");
});

test("closing a requirement returns the focus to it", async ({ page }) => {
  await page.goto("/check?job=silberdistel");
  const row = page.locator(".req").last();
  await row.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".sheet mark, .inline mark")).toBeVisible();
  await page.keyboard.press((await page.locator(".sheet").count()) ? "Escape" : "Enter");
  await expect(page.locator(".sheet, .inline")).toHaveCount(0);
  await expect(row).toBeFocused();
});

test("a level the posting does not name is never presented as its own", async ({ page }) => {
  await page.goto("/check?job=kranichfeld");
  const german = page.locator(".req").filter({ has: page.getByText("German", { exact: true }) });
  await expect(german).toContainText("It names no level");
  await expect(german).not.toContainText("It asks for German");
});

for (const [job, needs] of [
  ["auenblick", "C1"],
  ["silberdistel", "A2"],
]) {
  test(`the climb to ${needs} is readable from every level`, async ({ page }) => {
    await page.goto(`/check?job=${job}`);
    for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
      await answer(page, "German", level);
      await page.keyboard.press("Escape");
      await openRequirement(page, "German");
      // On a phone the result shows a climb too, behind the open sheet.
      const collisions = await page.locator("dialog .climb, .inline .climb").evaluate((svg) => {
        const box = (el: Element) => el.getBoundingClientRect();
        const outer = box(svg);
        const tags = [...svg.querySelectorAll(".climb-tag")];
        const marks = [...svg.querySelectorAll(".climb-pin, .climb-you"), ...tags];
        return tags.flatMap((tag) => {
          const a = box(tag);
          const cut = a.left < outer.left || a.right > outer.right || a.top < outer.top;
          const hit = marks.some((m) => {
            const b = box(m);
            return m !== tag && a.left < b.right && b.left < a.right && a.top + 3 < b.bottom && b.top < a.bottom - 3;
          });
          return cut || hit ? [tag.textContent] : [];
        });
      });
      expect(collisions, level).toEqual([]);
      await page.keyboard.press("Escape");
    }
  });
}

test("copying a message says so on top of the open sheet", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/applications?app=morgenkranich");
  await button(page, "Prepare the reply").click();
  await button(page, "Copy text").click();
  const message = page.getByRole("dialog").locator(".toast");
  await expect(message).toHaveText("Text copied");
  const onTop = await message.evaluate((el) => {
    const box = el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
  });
  expect(onTop).toBe(true);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("vielen Dank für die Einladung");
});

test("pasted text gets an honest answer, not an invented one", async ({ page }) => {
  await page.goto("/check");
  await page.getByLabel("Paste the link or the text of the posting").fill("Wir suchen eine Person (m/w/d)");
  await button(page, "Check posting").click();
  await expect(page.locator("#paste-error")).toContainText("This demo cannot read");
});

test("a scam signal says do not apply and offers no way to save", async ({ page }) => {
  await page.goto("/check?job=flinkfeder");
  await expect(page.getByRole("heading", { name: "Do not apply" })).toBeVisible();
  await expect(page.locator("mark").first()).toContainText("Video-Ident");
  await expect(button(page, "Save")).toHaveCount(0);
});

test("a duplicate points to the other posting", async ({ page }) => {
  await page.goto("/check?job=kranichfeld-portal");
  await page.getByRole("link", { name: "See the other posting" }).click();
  await expect(page).toHaveURL(/job=kranichfeld$/);
});

test("Today: finishing the main task brings the next one, and undo brings it back", async ({ page }) => {
  await page.goto("/check");
  await nav(page, "Today");
  const main = page.locator("#main-task");
  await expect(main).toContainText("Confirm your interview");
  await button(page, "Prepare the reply").click();
  await expect(page.getByRole("dialog")).toContainText("vielen Dank für die Einladung");
  await button(page, "I have sent it").click();
  await expect(main).toContainText("Send your application to Tannwald Optik");
  await button(page, "Undo").click();
  await expect(main).toContainText("Confirm your interview");
});

test("a forwarded e-mail updates the application, and can be corrected", async ({ page }) => {
  await page.goto("/applications");
  await button(page, "Simulate a forwarded e-mail").click();
  await expect(group(page, "Waiting")).toContainText("Tannwald Optik");
  await button(page, "No, undo it").click();
  await expect(group(page, "Your turn")).toContainText("Tannwald Optik");
});

test("undo never reverts something that happened after it", async ({ page }) => {
  await page.goto("/applications?app=wiesengrund");
  await button(page, "Close application").click();
  await nav(page, "Applications");
  await button(page, "Simulate a forwarded e-mail").click();
  await expect(button(page, "Undo")).toHaveCount(0);
});

test("the report lists sent applications of the chosen month and closes with Escape", async ({ page }) => {
  await page.goto("/applications");
  await button(page, "See report for the Agentur").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Wiesengrund Verlag");
  await expect(dialog).not.toContainText("Tannwald Optik");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("swiping right marks an application as sent", async ({ page, isMobile }) => {
  test.skip(!isMobile, "touch only");
  await page.goto("/applications");
  const card = page.locator(".app-card", { hasText: "Tannwald Optik" });
  await card.scrollIntoViewIfNeeded();
  const box = (await card.boundingBox())!;
  const touch = await page.context().newCDPSession(page);
  const at = (x: number) => [{ x: box.x + 60 + x, y: box.y + 30 }];
  await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: at(0) });
  for (let x = 16; x <= 128; x += 16)
    await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: at(x) });
  await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect(group(page, "Waiting")).toContainText("Tannwald Optik");
});

test("damaged saved data does not break the app", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("klopfo-demo-v2", '{"lang":"en","worlds":{}}'));
  await page.goto("/applications");
  await expect(page.getByRole("heading", { name: "Applications" })).toBeVisible();
});

test("the report is in German for the office, with its words explained in the interface language", async ({ page }) => {
  await page.goto("/applications");
  await button(page, "See report for the Agentur").click();
  const paper = page.locator(".paper");
  await expect(paper).toHaveAttribute("lang", "de");
  await expect(paper).toContainText("Einladung zum Gespräch");
  await expect(paper).not.toContainText("Interview");
  await expect(page.locator(".glossary")).toContainText("Invited to an interview");

  await page.keyboard.press("Escape");
  await chooseLanguage(page, "de");
  await button(page, "Nachweis ansehen").click();
  await expect(page.locator(".glossary")).toHaveCount(0);
});

test("after 'Not now', saving is not pushed as the main action", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  await expect(button(page, "Save")).not.toHaveClass(/pri/);
  await page.goto("/check?job=kranichfeld");
  await expect(button(page, "Save")).toHaveClass(/pri/);
});

test("the answer says whose profile it is for, before the evidence", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  const whose = page.getByText("For Lucía: German B1, English C1");
  await expect(whose).toBeInViewport();
  await page.locator(".for").click();
  await expect(page.getByRole("dialog")).toContainText("Your profile");
});
