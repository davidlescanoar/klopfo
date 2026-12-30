import type { Page } from "@playwright/test";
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
  const change = page.getByRole("button", { name: /^(Para .* Editar|.*Cambiar perfil)$/ });
  if (await change.count()) await change.click();
  await page.getByRole("group", { name: question }).getByText(value, { exact: true }).click();
}
const nav = (page: Page, name: string) => page.getByRole("navigation").getByRole("link", { name }).click();

test("first visit: try an example, see why, save, send, and find it again", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/check$/);

  await button(page, "Probar un ejemplo").click();
  await expect(page.getByRole("heading", { name: "Sí, puedes entrar" })).toBeVisible();
  const detail = await openRequirement(page, "Inglés");
  await expect(detail.locator("mark")).toContainText("Our working language is English");
  await expect(detail).toContainText("Nuestro idioma de trabajo es el inglés");
  await page.keyboard.press("Escape");

  await button(page, "Guardar").click();
  await page.getByRole("link", { name: "Ver en Postulaciones" }).click();
  await button(page, "Marcar como enviada").click();

  await nav(page, "Postulaciones");
  await expect(group(page, "Esperando respuesta")).toContainText("Kranichfeld Software");
  await nav(page, "Hoy");
  await expect(page.getByRole("link", { name: "Kranichfeld Software" })).toBeVisible();

  await page.reload();
  await expect(page.getByRole("link", { name: "Kranichfeld Software" })).toBeVisible();
});

test("changing the profile changes the answer immediately", async ({ page }) => {
  await page.goto("/check?job=kranichfeld");
  await answer(page, "Inglés", "B1");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("heading", { name: "Por ahora no" })).toBeVisible();
  await expect(page.locator(".answer")).toContainText("Pide inglés C1 y hoy tienes B1.");
});

test("the profile can be changed before choosing a posting", async ({ page }) => {
  await page.goto("/check");
  await answer(page, "Alemán", "C1");
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: /Administración y atención a inquilinos/ }).click();
  await expect(page.getByRole("heading", { name: "Sí, puedes entrar" })).toBeVisible();
});

test("the sentence that decided the answer is visible without opening anything", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  await expect(page.locator("mark")).toHaveText(
    "Verhandlungssichere Deutschkenntnisse (mindestens C1) setzen wir voraus.",
  );
  await expect(page.locator(".req").first()).toContainText("Alemán");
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
  const german = page.locator(".req").filter({ has: page.getByText("Alemán", { exact: true }) });
  await expect(german).toContainText("No dice el nivel");
  await expect(german).not.toContainText("Pide alemán");
});

for (const [job, needs] of [
  ["auenblick", "C1"],
  ["silberdistel", "A2"],
]) {
  test(`the climb to ${needs} is readable from every level`, async ({ page }) => {
    await page.goto(`/check?job=${job}`);
    for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
      await answer(page, "Alemán", level);
      await page.keyboard.press("Escape");
      await openRequirement(page, "Alemán");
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
  await button(page, "Preparar la respuesta").click();
  await button(page, "Copiar texto").click();
  const message = page.getByRole("dialog").locator(".toast");
  await expect(message).toHaveText("Texto copiado");
  const onTop = await message.evaluate((el) => {
    const box = el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
  });
  expect(onTop).toBe(true);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("vielen Dank für die Einladung");
});

test("pasted text gets an honest answer, not an invented one", async ({ page }) => {
  await page.goto("/check");
  await page.getByLabel("Pega el enlace o el texto de la oferta").fill("Wir suchen eine Person (m/w/d)");
  await button(page, "Revisar oferta").click();
  await expect(page.locator("#paste-error")).toContainText("Esta demo todavía no puede leer");
});

test("a scam signal says do not apply and offers no way to save", async ({ page }) => {
  await page.goto("/check?job=flinkfeder");
  await expect(page.getByRole("heading", { name: "No te postules" })).toBeVisible();
  await expect(page.locator("mark").first()).toContainText("Video-Ident");
  await expect(button(page, "Guardar")).toHaveCount(0);
});

test("a duplicate points to the other posting", async ({ page }) => {
  await page.goto("/check?job=kranichfeld-portal");
  await page.getByRole("link", { name: "Ver la otra oferta" }).click();
  await expect(page).toHaveURL(/job=kranichfeld$/);
});

test("Today: finishing the main task brings the next one, and undo brings it back", async ({ page }) => {
  await page.goto("/check");
  await nav(page, "Hoy");
  const main = page.locator("#main-task");
  await expect(main).toContainText("Confirma tu entrevista");
  await button(page, "Preparar la respuesta").click();
  await expect(page.getByRole("dialog")).toContainText("vielen Dank für die Einladung");
  await button(page, "Ya lo envié").click();
  await expect(main).toContainText("Envía tu postulación a Tannwald Optik");
  await button(page, "Deshacer").click();
  await expect(main).toContainText("Confirma tu entrevista");
});

test("a forwarded e-mail updates the application, and can be corrected", async ({ page }) => {
  await page.goto("/applications");
  await button(page, "Simular un correo reenviado").click();
  await expect(group(page, "Esperando respuesta")).toContainText("Tannwald Optik");
  await button(page, "No, deshacer").click();
  await expect(group(page, "Te toca a ti")).toContainText("Tannwald Optik");
});

test("undo never reverts something that happened after it", async ({ page }) => {
  await page.goto("/applications?app=wiesengrund");
  await button(page, "Cerrar postulación").click();
  await nav(page, "Postulaciones");
  await button(page, "Simular un correo reenviado").click();
  await expect(button(page, "Deshacer")).toHaveCount(0);
});

test("the report lists sent applications of the chosen month and closes with Escape", async ({ page }) => {
  await page.goto("/applications");
  await button(page, "Ver informe para la Agentur").click();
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
  await expect(group(page, "Esperando respuesta")).toContainText("Tannwald Optik");
});

test("damaged saved data does not break the app", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("klopfo-demo-v2", '{"lang":"es","worlds":{}}'));
  await page.goto("/applications");
  await expect(page.getByRole("heading", { name: "Postulaciones" })).toBeVisible();
});

test("the report is in German for the office, with its words explained in the interface language", async ({ page }) => {
  await page.goto("/applications");
  await button(page, "Ver informe para la Agentur").click();
  const paper = page.locator(".paper");
  await expect(paper).toHaveAttribute("lang", "de");
  await expect(paper).toContainText("Einladung zum Gespräch");
  await expect(paper).not.toContainText("Entrevista");
  await expect(page.locator(".glossary")).toContainText("Invitación a entrevista");

  await page.keyboard.press("Escape");
  await page.locator("header select, .lang select").first().selectOption("de");
  await button(page, "Nachweis ansehen").click();
  await expect(page.locator(".glossary")).toHaveCount(0);
});

test("after 'Not now', saving is not pushed as the main action", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  await expect(button(page, "Guardar")).not.toHaveClass(/pri/);
  await page.goto("/check?job=kranichfeld");
  await expect(button(page, "Guardar")).toHaveClass(/pri/);
});

test("the answer says whose profile it is for, before the evidence", async ({ page }) => {
  await page.goto("/check?job=auenblick");
  const whose = page.getByText("Para Lucía: alemán B1, inglés C1");
  await expect(whose).toBeInViewport();
  await page.locator(".for").click();
  await expect(page.getByRole("dialog")).toContainText("Tu perfil");
});
