# Klopfo

**Know which jobs you can really get, apply without losing track, and turn what you are missing into a plan.**

A job search copilot for international professionals, on the computer and on the phone. The name comes from the German *klopfen*, to knock on a door.

**[Try the demo at klopfo.com](https://klopfo.com)**: invented data, no account.

| Which jobs fit me? | Why not this one? | What do I do today? | Where is everything? |
|---|---|---|---|
| ![Example postings, each with its answer](docs/images/examples.png) | ![The answer "Not now", with the sentence that decided it](docs/images/not-now.png) | ![One main task for today](docs/images/today.png) | ![Applications grouped by whose turn it is](docs/images/applications.png) |

## The problem
Job postings hide what decides an application: the real language level, whether a degree is mandatory, and whether a work permit is needed. People from abroad apply for months to jobs they could never get, and miss ones they could.

## What it does
- **Says yes, maybe or not now**, and shows the exact sentence behind the answer, translated.
- **Says "do not apply"** when a posting looks like a scam.
- **Tracks applications by whose turn it is**, with one main task a day.
- **Writes the message in the language of the posting.** The person always reviews and sends it.
- Works in English, German and Spanish.

## Principles
1. Nothing is sent automatically.
2. Facts are never invented. What the posting does not say is shown as unclear.
3. Every answer shows its evidence. No match scores.

## Status
**Stage 0: a clickable prototype with invented data**, to learn whether people understand it before building the backend. Reading real postings comes next, then accounts and the tracker. See the [roadmap](docs/ROADMAP.md).

## Run it
Needs Node 26 and pnpm 10.

```sh
cd web
pnpm install
pnpm dev      # http://localhost:3000/en
```

## How it is built
Next.js, React and TypeScript, with plain CSS and no component library.

- **Rules are pure functions** in [`web/src/lib`](web/src/lib), separate from the screen and from storage, and written test-first.
- **Browser tests** run the main journeys on phone and desktop. Every screen is checked for accessibility, touch target size and overflow, in three languages, in light and dark.
- **The same checks** run before each commit and in GitHub Actions.

| Read more | |
|---|---|
| [Product](docs/PRODUCT.md) | Audience, promise and rules |
| [Technical decisions](docs/DECISIONS.md) | What was chosen, what was not, and why |
| [Design guide](docs/DESIGN.md) | The ideas behind the interface |
| [Web app](web/README.md) | Commands and code structure |

## License
[AGPL-3.0](LICENSE). You can use, study and change it; if you run a modified version as a service, you must share your changes. The DM Sans font has its own [license](web/src/fonts/dm-sans-OFL.txt).

## Take part
Feedback and translation fixes are welcome: see [CONTRIBUTING](CONTRIBUTING.md).

Built by [David Lescano](https://github.com/davidlescanoar).
