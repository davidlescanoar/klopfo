# Web app

Clickable prototype of Klopfo: Next.js and TypeScript, invented data, no backend. What people do in the demo is saved in their browser; anonymous counts go to PostHog only when `NEXT_PUBLIC_POSTHOG_KEY` is set.

```sh
pnpm install
pnpm dev                                  # http://localhost:3000
pnpm check                                # format, lint, types and unit tests
pnpm exec playwright install chromium     # once
pnpm e2e                                  # browser tests on their own production build
```

To open it on a phone, use the same Wi-Fi and go to `http://<computer-name>.local:3000`.

| Folder           | What is in it                                                                   |
| ---------------- | ------------------------------------------------------------------------------- |
| `src/lib`        | Rules and data changes as pure functions, with their tests, and the React store |
| `src/data`       | Invented people, companies and postings                                         |
| `src/i18n`       | Interface text in Spanish, English and German                                   |
| `src/components` | Screens and shared pieces; `drawings` has the door, climb, calendar and plant   |
| `src/fonts`      | DM Sans and its licence                                                         |
| `e2e`            | Browser, accessibility and layout tests                                         |

Colours are in `src/app/tokens.css`, layout in `src/app/globals.css`. Read `../docs/DESIGN.md` before changing a screen.
