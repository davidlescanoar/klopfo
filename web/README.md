# Web app

Clickable prototype of Klopfo: Next.js and TypeScript, invented data. Every page is a file; `worker` holds the little that needs a program. What people do in the demo is saved in their browser; statistics go to PostHog only when `NEXT_PUBLIC_POSTHOG_KEY` is set, and use cookies only after a yes.

```sh
pnpm install
pnpm dev                                  # http://localhost:3000/en, while writing code
pnpm build && pnpm start                  # the finished site, as Cloudflare serves it
pnpm check                                # format, lint, types and unit tests
pnpm exec playwright install chromium     # once
pnpm e2e                                  # browser tests on their own production build
```

`wrangler.jsonc` describes the site on Cloudflare. In a local run, a message from the contact form is written to a file instead of being sent.

To open it on a phone, use the same Wi-Fi and go to `http://<computer-name>.local:3000`.

| Folder           | What is in it                                                                   |
| ---------------- | ------------------------------------------------------------------------------- |
| `src/lib`        | Rules and data changes as pure functions, with their tests, and the React store |
| `src/data`       | Invented people, companies and postings                                         |
| `src/i18n`       | Interface text in Spanish, English and German                                   |
| `src/components` | Screens and shared pieces; `drawings` has the door, climb, calendar and plant   |
| `src/fonts`      | DM Sans and its licence                                                         |
| `worker`         | Language of the front page and the contact form, with their tests               |
| `public`         | Share images and the security headers (`_headers`)                              |
| `e2e`            | Browser, accessibility and layout tests                                         |

Colours are in `src/app/tokens.css`, layout in `src/app/globals.css`. Read `../docs/DESIGN.md` before changing a screen.
