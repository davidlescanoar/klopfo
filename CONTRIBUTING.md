# Contributing to Klopfo

Thank you for looking. Klopfo is an early prototype built by one person, so the most useful help right now is telling us where it fails.

## What helps most
- **Try the demo and say what confused you.** People who are not technical are the most valuable testers.
- **Correct a translation.** The interface text is in [`web/src/i18n`](web/src/i18n), in English, Spanish and German.
- **Report a bug**, with what you did, what you expected and what happened.

Open an issue, in English. Never include real personal data or the text of a real job posting.

## Code
Please open an issue before writing code. Outside pull requests cannot be merged yet: a contributor agreement comes first, and it is not ready.

If you want to explore the project:
1. [`web/README.md`](web/README.md) explains how to run it.
2. [`docs/PRODUCT.md`](docs/PRODUCT.md) has the rules that never change, such as "nothing is sent automatically".
3. [`docs/DESIGN.md`](docs/DESIGN.md) comes before any change to a screen.

Before a change is finished, `pnpm check`, `pnpm build` and `pnpm e2e` must pass in `web/`. New behaviour comes with its tests.

## License
The code is under [AGPL-3.0](LICENSE).
