# Technical decisions

| Area | Decision | Reason |
|---|---|---|
| Backend | Python, FastAPI, SQLAlchemy 2, Alembic, Pydantic v2, pytest, ruff | AI ecosystem, typed contracts, OpenAPI generated automatically |
| Shape | Modular monolith: memory, jobs, applications, documents, analytics, email, billing | Simple for one developer, with clear boundaries |
| Repository | One, with a folder per part: `web/` now, `api/` in stage 1 | One change can update the API and the screen together; each part is still deployed on its own |
| License | AGPL-3.0 | Open to read, use and improve; a modified version offered as a service must stay open too |
| Web | Next.js + TypeScript, installable (PWA), client generated from OpenAPI | Works from a link, with end-to-end types |
| Landing page | In the same app, one address per language, written at build time | Search engines and link previews can read it; it shares the design and the rules |
| Hosting for the landing page and the demo | Cloudflare Workers, free plan. Every page is a file (`output: "export"`); `web/worker/` chooses the language of `/` and sends the contact form | Files are free without a limit, the program stops at its limit instead of charging, and commercial use is allowed. Netlify adds a badge to free sites that covers the menu on a phone; the free plan of Vercel is for non-commercial use only. Checked on 1 January 2027 |
| Contact form | Sent to our own mailbox by Cloudflare, not stored in a database | Free to a verified address of ours, and there is no second place to delete messages from. Limited to five messages a minute per connection |
| Postal address in the legal notice | Set on the host for each build (`IMPRINT_ADDRESS`, `IMPRINT_EMAIL`), never in the repository | The history of a public repository keeps it forever. Without both, the pages say so and stay out of search engines |
| Security headers | Set in `web/public/_headers`, with inline scripts allowed | Pages are written at build time, so a per-visit code for each script is not possible. Nothing loads from another site, and data only goes to this site and to PostHog. A new outside service must be added there |
| Contact e-mail | Zoho Mail Lite on klopfo.com, EU data centre | An address on our own domain can move to another provider. Zoho is named on the privacy page because it stores the messages. Checked on 1 January 2027 |
| Visitor statistics | PostHog Cloud EU (Frankfurt), free plan, in two steps. Everybody: cookieless mode without its script (`web/src/lib/stats.ts`), plus the country, which our own program on Cloudflare reads from the IP address. People who agree: `posthog-js` with cookies, returning visits, clicks, page speed and recordings with every field hidden (`statsWithConsent.ts`) | Visits can be counted without asking, and the rest needs a yes. Only those who agree download the script (about 260 KB), from our own site. "No" looks the same as "Yes", and can be changed on the privacy page. Free up to 1 million events and 5,000 recordings a month. Before the app shows real personal data, recordings must hide text too. Checked on 1 January 2027 |
| Database | PostgreSQL with Row-Level Security; pgvector when long-text search needs it | Isolation is expensive to add later |
| Exact data | Dates, degrees and deadlines in tables; semantic search only for long text | Exact questions need exact answers |
| Cloud | AWS Frankfurt with Terraform, from stage 1 | EU region, reproducible |
| Queue | SQS and workers, from stage 4 | Not needed before slow tasks exist |
| LLM | Provider interface, validated structured output, versioned prompts, cost logged per call | Replace models safely and know the cost per user |
| E-mail | Forwarding address first, not mailbox access | Less access to private data and no Gmail restricted-scope review |
| Mobile | PWA first, native later if used | iOS web apps cannot receive shares; Android ones can |
| MCP | Read-only first, permission per data type, revocable, never sends | Extra channel for advanced users |

## Not using
Kafka, Elasticsearch, GraphQL and Kubernetes: the scale does not justify them. No LinkedIn scraping.

## Quality
| Area | Decision | Reason |
|---|---|---|
| Method | Test first for logic; bug fixes start with a failing test | Rules such as "Can I get in?" must be right |
| Unit tests (web) | Node's built-in test runner on pure functions | Runs TypeScript directly, no extra dependency |
| Browser tests | Playwright against its own production build (`.next-e2e`), at 390 px and desktop | Tests what people use, and never reaches the real statistics |
| Accessibility | axe on every screen, in 3 languages, light and dark; touch targets and overflow measured | The audience is not technical, and uses computers and phones |
| CI | GitHub Actions: lint, types, unit, build, browser tests | Same checks for every change |
| Format | Prettier, 120 columns | No discussion about style; small diffs |
| Git hooks | Plain shell in `.githooks`, no extra dependency | Fast checks before each commit; rejects commits attributed to an AI assistant |
| Fonts | DM Sans, stored in `web/src/fonts` with its licence | No request to Google; builds do not depend on it |

In `web/`: `pnpm check` (format, lint, types, unit tests), then `pnpm build` and `pnpm e2e`.

## Security baseline
- `user_id` on every user table, RLS, and tests that try to read another user's data.
- Encrypted files; sensitive fields encrypted separately.
- Postings and e-mails are untrusted data, never instructions for the model.
- Agent tools are read-only, limited, and get `user_id` from the server.
