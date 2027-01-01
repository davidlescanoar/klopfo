// Takes the pictures that social networks show for a shared link, from the real landing page.
// Run it after a visible change: pnpm build && pnpm start, then node scripts/share-images.mjs
import { chromium } from "@playwright/test";

const CSS = `
  .site { max-width: none; padding: 40px 64px 0; }
  .site main { padding-top: 22px; }
  .site .intro { grid-template-columns: 1fr 480px; gap: 48px; }
  .brand { font-size: 2.25rem; }
  .pitch h1 { font-size: 3.4rem; }
  .pitch .what { font-size: 1.5rem; }
  .lang, .pitch .lead, .pitch .btn, .pitch .small, .sample > .label, .sample .choice, .sample .quote,
  .sample .translation, .sample-note, .site main > section, .site-foot { display: none; }
  html, body { overflow: hidden; }
`;
const browser = await chromium.launch();
for (const lang of ["en", "es", "de"]) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto(`http://localhost:3000/${lang}`);
  await page.addStyleTag({ content: CSS });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`../public/share/${lang}.png`, import.meta.url).pathname });
}
await browser.close();
