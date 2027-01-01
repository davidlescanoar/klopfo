# Design guide

The approved look of the app (30 December 2026). Read this before touching any screen.
Everything needed to continue is in this repository; nothing depends on a previous conversation.

## Where everything is
| What | Where |
|---|---|
| Colours, corners, shadows, for light and dark | `web/src/app/tokens.css` |
| Layout and components | `web/src/app/globals.css` |
| Font files and licence (DM Sans, SIL OFL 1.1) | `web/src/fonts/` |
| Icons | `web/src/components/Icon.tsx` |
| Door, climb, calendar, plant | `web/src/components/drawings/` |
| Interface text in three languages | `web/src/i18n/*.json` |
| Picture of every screen, light/dark, EN/ES/DE | `docs/design/screens.html` |
| Picture of every component and its states | `docs/design/design-system.html` |
| The original request | `docs/DESIGN_BRIEF.md` |

The HTML files open in any browser and need no server. When the app and the pictures disagree, the app and this guide win.

## The idea in one minute
Calm, warm, trustworthy. A near-white warm page, white cards with soft shadows, one typeface, and one small lit object.
Three signs carry the meaning, and each has one job:

1. **The door is the answer.** Open = yes, ajar = maybe, closed with the light on = not now, dark with a warning sign = do not apply. It swings to the answer when a result opens or the profile changes. Small doors next to each example give the same answer in the list. It appears nowhere else, except on the start page, where the question is still open. The landing page shows it with real answers from the demo.
2. **The highlighter is the evidence.** Yellow only ever marks a real sentence from the posting.
3. **The climb is the distance.** Only for language levels, and only when the person has a level. If the posting names no level, the pin is dashed, shows "?" and says "Often".

## Rules
- **One main action.** One filled button per screen; in a list, one per card. The rest are quiet or plain text. After "Not now", Save and Discard are both quiet: we do not push a job we just advised against.
- **A no is not the end.** After "Not now" or "Do not apply", up to two postings that do fit follow. If none fits, the "Maybe" ones, and the title says so.
- **Say whose result it is.** A compact profile button sits right under the answer, before the evidence.
- **Say how close it is.** When only one point is in the way: "Everything else it requires fits you." Otherwise, how many other points there are.
- **The main button follows the person.** "Try an example" until something is pasted, then "Check posting".
- **A card shows the date that matters**: the interview, the deadline, or how long ago it was sent. Closing lives inside the application, not on every card.
- **No button suggests that the app sends anything.** In a message the main action is "Copy text".
- **Status is icon + word + colour.** Take the colour away and it must still read.
- **Never state what the posting does not say.** No level in the posting means "It names no level", not a guessed one.
- **No guilt.** "Shall we move the date?", never a count of missed days.
- **No percentages, scores or metric tiles.** Always show "This is an estimate, not your chance of being hired."
- **No technical words** in the interface.
- An error shows the tipped-over plant and a calm day shows the plant. Never the door.
- The proof of applications looks like paper: black on white, also in dark mode, with full dates. It is always in formal German, because a German office reads it; its words are explained below in the interface language.

### Tried and rejected
Heavy blocks of colour, headlines of 60 px or more, crude drawings, and a second serif typeface (its "C1" looked like "Cl").
Look at real, well-made apps before designing something new. References used: Airbnb, Tiimo, Wise, Gentler Streak, Oura, Ada.

## Colours
Use the variable, never the hex value. Full list in `tokens.css`.

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f7f5f1` | `#171614` | Page |
| `--card` | `#ffffff` | `#23211e` | Cards, sheets, fields |
| `--dock` | `#ffffff` | `#1d1b19` | Bottom bar, sidebar |
| `--ink` | `#23211e` | `#f4f0e9` | Main text |
| `--ink2` | `#4a453e` | `#d6d0c5` | Secondary text |
| `--soft` | `#69645c` | `#aba498` | Labels, dates |
| `--line` | `#ebe6dd` | `#34312c` | Dividers only |
| `--edge` | `#8d877c` | `#837c70` | Borders of fields and radios |
| `--main` | `#17544f` | `#93d3c9` | The main action, links |
| `--on` | `#ffffff` | `#0c2f2b` | Text on `--main` |
| `--quiet` | `#f1ede6` | `#322f2a` | Other buttons, notes |
| `--focus` | `#c2551f` | `#ffb38a` | Keyboard focus ring |
| `--ok` | `#25704c` | `#86d3a8` | You meet it |
| `--un` | `#825600` | `#f0c66f` | Unclear |
| `--no` | `#ad4524` | `#f5a58b` | Missing, errors |
| `--mk` / `--mki` | `#ffe382` / `#241d08` | `#f3cd5b` / `#241d08` | Highlighter and its text |
| `--t0`…`--t4` and `--t0i`…`--t4i` | five soft tints | their text | Company marks; tint 2 also marks "your turn" |
| `--you` | `#ff8463` | `#ff8463` | The person |

Contrast: text 4.5:1, borders and focus rings 3:1, in both modes. On the green hill of the climb use `--ink2` or `--ink`; `--soft` is too faint there.

## Type
DM Sans only. 400 to read, 600 to decide; 500 and 700 only in small details.

| Role | Phone | Computer | Weight |
|---|---|---|---|
| Answer ("Not now") | 38 (32 when longer than 15 letters) | 46 (36) | 600 |
| Page title | 32 | 40 | 600 |
| Main task | 24 | 30 | 600 |
| Sheet title | 21 | 25 | 600 |
| Section title | 19 | 19 | 600 |
| Reason, sentence from the posting | 17 | 18 | 400 |
| Body, buttons, fields | 16 | 16 | 400 / 600 |
| Small | 14 | 14 | 400 |
| Label, the smallest allowed | 13 | 13 | 400 |

Large sizes use letter-spacing -0.025em. A field is never below 16 px, or iPhones zoom in. A language and its level ("German C1") never split across lines.

## Space, corners, size
- Space: 4, 8, 12, 16, 20, 28.
- Corners: 14 segments, 16 buttons and fields, 22 cards, 30 sheets, full circle for round buttons.
- Anything you can tap is at least 44 px high. Buttons are 48, and 52 at the bottom of the screen.
- Screen margin on phones: 16 for cards, 20 for text.

## Motion
The door swings in 700 ms. Sheets slide up in 240 ms, messages fade in 160 ms. With reduced motion both simply appear.
A message with Undo stays 8 seconds; without Undo, 3 seconds.

## Layout
- **Phone (390 px):** content, then a fixed bottom bar. On a result, the door sits next to the answer so that the highlighted sentence fits on the first screen, also at 375 × 667, and Discard and Save sit above the bar. Details open in a bottom sheet.
- **Computer (from 960 px):** sidebar of 232 px and two columns. A requirement opens in place; messages and the report open in a dialog, with the original and its translation side by side.
- **Small laptop (960 to 1199 px):** the answer narrows to 300 px so the sentence and the climb stay readable. **Large monitor:** the content stays at 1180 px, centred.
- **Landing page:** no sidebar, 1120 px at most. One short line above the title says what Klopfo is. The product is the picture: a real answer with its sentence, not an illustration. It says what works today and what does not. The German level can be changed right there: the door and the answer follow. It ends with a second way into the demo.
- **Page not found:** it cannot know the reader's language, so it speaks all three, each with its own way back.
- Check 360, 390, 1024, 1280 and 1920 px, light and dark, in the three languages. German is usually where a layout breaks.

## Components
| Component | Notes |
|---|---|
| Buttons `.btn` | `.pri` main, `.qt` quiet, `.txt` plain text. States: hover, pressed, focus, disabled |
| Round button `.rnd` | Back and close only; needs an accessible name |
| Fields `textarea`, `select` | `--edge` border; a problem adds a thicker red border, an icon and a sentence |
| `Logo` | The K is a door: the stem is the door, the leg is the light. Petrol and `--lamp`; it also works in one colour. Not an answer: never use it in place of `Door`. The browser tab uses `web/src/app/icon.svg` |
| `LanguageMenu` | One menu for the landing page and the app: globe, current language, and a card with each language in its own words. In the sidebar it lines up with the navigation and opens upwards |
| Segments `.seg` | One tap per answer: levels and degree |
| Radio list `.opt` | When the options are sentences: work permit |
| Status `.st` | `met`, `unclear`, `missing` for a requirement |
| Tag `.tagp` | `turn`, `waiting`, `closed` for an application |
| Row `.row` in `.card.list` | Icon circle, title, explanation |
| Quote `mark` | Original sentence, then the translation if the interface uses another language |
| `Sheet` | Native `dialog`: focus, Escape and return of focus come from the browser. Close it before it leaves the page (layout effect), or the focus is lost |
| `StatsQuestion` | Asks once for cookies, in a small card above the bottom bar. Both answers are quiet buttons of the same size. It waits while an answer with its buttons is on screen |
| `Toast` | Dark on light, light on dark. Also rendered inside an open sheet, which would cover it |
| `PostingRow` | A posting with its small door and answer: example list and "You can get into these" |
| `ProfileForm` | On screen on the start page of a computer; in a sheet everywhere else |
| `Climb` | Its labels move to stay clear of the markers; a browser test checks every level |
| `useWide` | The one place that knows if details open in place or in a sheet. Same 960 px as `globals.css` |

## Requirements list
Order: what blocks first (required and missing, then required and unclear), then a plus you lack, then what you meet.
The highlighted sentence under the answer is always the one that decided it.

## Checks before calling a screen done
`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm e2e` in `web/`. The browser tests cover accessibility, 44 px targets and sideways scrolling in three languages and both modes. Then look at it yourself.

## Open questions
- An open door may promise too much; the estimate line balances it. Watch how testers read it.
- "Save" after "Not now" is now quiet, but may still be unclear. Ask testers what they expect it to do.
