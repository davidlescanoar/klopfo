# Klopfo: instructions for Claude

Job search copilot for international professionals, on the computer and on the phone.
**It is not only for Germany.** Germany is the first country with rules and examples; names, slogans and headlines never tie Klopfo to one country.
It is meant to be David's own tool, a portfolio project, and a product with many users that can charge later.

## Start of every session
1. `CLAUDE.local.md` (private, git-ignored) loads the current status and the private context. If it is missing, say so.
2. Read the doc that matches the task before acting:
   - `docs/PRODUCT.md`: audience, promise, differentiators, product rules, experience goals
   - `docs/PROTOTYPE.md`: the three-screen prototype (current task)
   - `docs/ROADMAP.md`: stages and what "done" means for each
   - `docs/DECISIONS.md`: stack and technical decisions, with reasons
   - `docs/DESIGN.md`: colours, font, components and design rules. Read it before touching any screen
3. Continue from "Next step" in the status file. Do not reopen settled decisions unless new evidence appears.

Always loaded:

@docs/PRODUCT.md

@docs/PROTOTYPE.md

## Product rules (never break)
1. **Nothing is sent automatically.** The person reviews and sends every application, e-mail and report.
2. **The AI never invents facts.** Facts are `confirmed`, `inferred` or `unknown`. Only confirmed facts enter documents. Unknown ones become a question.
3. **Show the evidence.** Every requirement links to the exact sentence in the posting; every CV line links to its fact.
4. **Say no when it is no.** "Do not apply" and "no certification needed" are valid answers.
5. **Inform, don't advise on law.** Cite the source and date. Never promise that an authority will accept something.

## Repository safety
- This repo may become public. **No real personal data, strategy or pricing** in tracked files: they belong in `private/`.
- Demo data is always fictional: people, companies and postings.
- Real job postings are third-party text. Use them for local evals only; never commit them.
- Before any commit, check `git status` and confirm nothing private is staged.

## How to work
- Reply in the language of David's message (Rioplatense Spanish or English). Code, comments and tracked docs are in English.
- **Everything we commit, publish or write on GitHub is in English**: code, comments, tests, file and branch names, commits, issues, pull requests, docs. The only exception is the app's own German and Spanish content (translations and invented postings) and the tests that check it.
- Write any German text for David with a Spanish translation. German UI copy lives in the translation files.
- Keep the scope closed: new ideas go to `private/IDEAS.md`, not into the current stage.
- Add a technology only when a feature needs it and David can defend it in an interview.
- Computer and phone matter equally: neither is a reduced version of the other, and both need excellent UI and UX. Check every screen at 390 px and at desktop width before calling it done.
- When a technology, provider or feature changes, update in the same change everything that describes it: the privacy page and legal notice in all three languages, `docs/`, the READMEs, `wrangler.jsonc` and the private notes. What the site says must always be true.
- Run and look at the result. Report what was tested and what was not.
- Make slow commands finish sooner: split them into independent parts and run those at the same time. Check scripts should take about a minute. Never skip a check, overload the computer or make results less reliable to save time.
- Commit or push only when David asks. See "Commits".
- Do not create cloud resources, buy domains, publish or deploy without asking.

## Design
- `docs/DESIGN.md` is the visual guideline: colours, type, style, tone. Follow it for anything on screen. It does not freeze features, content or layout, and the design itself can still be improved; update the guide when it changes.
- Claude can work on features, fixes and tests within the current stage without asking first. Commits, publishing, cloud resources and new stages still need David's word.

## Commits
- **Never commit under Claude's name.** No Claude author, co-author, "Generated with" line or any other attribution, in commits or pull requests.
- **Always commit as David Lescano**, with the name and e-mail already in his git settings. Do not change them or suggest another address.
- Before every commit: review the change for quality and simplicity, remove what is not needed, and pass every check. New behaviour comes with its tests.
- Small commits with one purpose, in the imperative, explaining why when it is not obvious.
- This is a professional app, built in public. Recruiters, engineers and companies will read the code, the history and the README: write each of them for that reader.

## Quality (from the first line of code)
The goal is excellent, stable and scalable software that David can show to people.
- **Test first** for logic: write the failing test, see it fail, then implement. A bug fix starts with a test that reproduces it.
- Keep rules and data changes in pure functions, separate from the screen, storage and network.
- Main user journeys have browser tests on phone and desktop, including accessibility, in all three languages.
- Nothing is done until lint, types, unit tests, build and browser tests pass. Never weaken or skip a test to make it pass.
- The same checks run in GitHub Actions. Commands and choices: `docs/DECISIONS.md`.
- Scalable means clear boundaries and simple code, not technology added in advance.

## Saving is automatic
David never has to ask to save or resume.
- Update `private/STATUS.md` after every finished step and **as soon as David makes a decision**, even if no file changed. Do not wait for the end of the session.
- **Every rule or preference David states is permanent.** Write it down in the same turn, before continuing: working and quality rules here in `CLAUDE.md`, private ones in `private/CONTEXTO.md`, product decisions in `private/STATUS.md` and `docs/`. Never leave one only in the conversation.
- Keep it short and current: replace outdated lines instead of adding a diary. It always ends up with one concrete next step.
- For long tasks, save before starting each part, so an interrupted session can continue.
- Put new ideas in `private/IDEAS.md`. Update tracked docs when a decision changes them.
- A local hook loads the status at startup, and another checks that it was saved after file changes.
