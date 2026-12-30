# Design brief: Job Search OS

"Job Search OS" is a working title. All people, companies and postings below are invented.

## Your task
Design the interface of this web app, phone first. A working prototype already exists, so the content and behaviour below are settled. The visual design is open.

Deliver, in this order:
1. **Two or three distinct visual directions**, each shown on the same screen: the result of "Can I get in?" at 390 px. Explain each in two sentences and recommend one. Stop there and wait for my choice.
2. **The chosen direction on all screens** listed below, at 390 px and at 1280 px, in light and dark.
3. **A small design system**: colours for both modes, type scale, spacing, radius, icons, and every component with its states.

Build the designs as self-contained HTML and CSS that I can open in a browser. Use the real texts in this brief, never placeholder text. Talk to me in Spanish.

## The product
A job search copilot for international professionals in Germany.

> Know which jobs you can really get, apply without losing track, and turn what you are missing into a plan.

**Who uses it:** people from other countries looking for work in Germany, in any occupation. Most are not technical. Many read German with difficulty, are tired of rejections, and use the app on a phone, with one hand, between other things.

**How it should feel:** calm, warm and trustworthy. It is honest when the answer is no, and it never makes people feel guilty. "Shall we move the date?", never "You lost your streak".

## What makes it different
1. **Can I get in?** It shows the language level, degree and work permit a posting really demands, with the exact sentence as evidence.
2. **A tracker that fills itself.** Forward a confirmation e-mail and the application is marked as sent, with the proof stored.
3. **Reminders worth money.** "Ask about travel costs before you buy the ticket", with a message ready.
4. **From gap to plan.** Saved postings show what is worth learning.
5. **Interview practice** at the person's own level of German.

## Rules the design must respect
- **The app never sends anything.** The person reviews, copies and sends. No button may suggest otherwise.
- **Show the evidence.** Every requirement opens the original sentence, highlighted, with a translation.
- **Facts are confirmed, inferred or unknown.** Unknown is shown as unclear, never hidden or guessed.
- **"Do not apply" is a valid answer** and must be as clear as "Yes".
- Always say: "This is an estimate, not your chance of being hired." No percentages or match scores.
- One main action per screen. "Today" is not a dashboard.
- No technical words such as AI model, token or RAG.

## Navigation
Bottom bar on phones, sidebar on desktop: **Today · Can I get in? · Applications**. The first visit opens "Can I get in?", later visits open "Today". A small label always says "Demo with invented data". The language selector is always reachable.

## Screens to design

### 1. Can I get in? (start)
- One line of introduction and a field to paste a link or the text of a posting.
- Two buttons: "Try an example" (main) and "Check posting".
- A list of eight example postings. Each can be marked Saved or Discarded.
- Short profile: German level, English level, university degree (yes, no, in progress), work permit (any job, limited, none yet). Changing it updates the result immediately.
- States: empty field, and "This demo cannot read your own postings yet."

### 2. Can I get in? (result): the most important screen
- Job, company, city, and the original title.
- **The answer**: Yes, you can get in / Maybe / Not now / Do not apply (scam), with a one-sentence reason.
- Whose profile was used, with a link to change it.
- Actions: Save, Discard.
- Requirements: language, degree, work permit, experience, location. Each shows **You meet it / Unclear / Missing**, and **Required / A plus**. Tapping one opens the source sentence and its translation.
- Variants: duplicate posting notice; scam warning; "The posting does not mention this."

| Example | Answer | Reason |
|---|---|---|
| Office coordinator, Kranichfeld Software | Yes | You meet everything this posting requires. |
| Travel booking assistant, Morgentau Reisen | Maybe | It asks for "good German" without a level. That often means B2 and you have B1, so ask first. |
| Tenant services administrator, Auenblick Hausverwaltung | Not now | It asks for German C1 and you have B1 today. |
| Data entry from home, Flinkfeder Datenservice | Do not apply | They ask you to identify yourself by video before giving you a contract. That is a typical sign of a scam. |

Source sentence for the third one: "Verhandlungssichere Deutschkenntnisse (mindestens C1) setzen wir voraus." Translation: "We require business-fluent German (at least C1)."

### 3. Today
- Greeting and **one main card with one action**: "Confirm your interview with Morgenkranich Logistik", date and time, button "Prepare the reply".
- At most three smaller items: a deadline, travel costs, a follow-up. Some offer "Shall we move the date?"
- "On its way": applications sent today.
- Finishing an item brings the next one, with undo.
- Empty state: "Nothing urgent today", plus one suggestion.

### 4. Applications (list)
- Three groups by what is needed: **Your turn · Waiting · Closed**.
- Each card: company, job, status, date, and "Mark as sent" when it applies. Swipe right to mark as sent, left to close. Every gesture also has a visible button.
- Filter by month, and a button to see the report for the employment agency.
- A block that simulates a forwarded e-mail: the status updates itself, then asks "Was this right?" with Yes and "No, undo it".
- Empty groups.

### 5. Application (detail)
Status, next step, CV sent, stored proof, timeline of what has happened, and actions to change the status, close or reopen.

### 6. Message draft (sheet on phones, dialog on desktop)
- "We never send anything. Check it, copy it and send it yourself."
- The message is in **the language of the posting**, with a selector to change it, and a translation below when it differs from the interface language.
- Buttons: "Copy text" and "I have sent it".

### 7. Proof of applications (sheet or dialog)
A preview of the list the person hands in to the agency (*Nachweis der Eigenbemühungen*): date, company, job, status. It must read well on a phone.

### Shared pieces
Undo message, loading, error page, focus states, and buttons in every state.

## People in the demo
- **Lucía Ferrer**, from Uruguay, lives in Leipzig, administrative assistant. Spanish native, English C1, German B1, no completed degree.
- **Arjun Mehta**, warehouse team lead, German A2, English B2, work permit limited to one employer.

## Later, so the system can grow (do not design these now)
- Reading any posting from a link, personal accounts, importing existing lists, a document archive.
- CV and cover letter where each line links to a confirmed fact; interview practice.
- Goals with dates, a short weekly review with one next step, and learning plans based on saved postings.
- A public landing page in German and English.

## Constraints
- **Languages:** Spanish, English and German. German words are long: check "Eingangsbestätigung" and "Als gesendet markieren" at 390 px.
- **Accessibility:** WCAG 2.2 AA contrast in both modes, touch targets of at least 44 px, visible keyboard focus, reduced motion respected. Status is never shown by colour alone.
- **Technology:** Next.js, React and plain CSS with variables, no Tailwind or component library. Fonts must be free to self-host and cover Spanish and German characters.
- Light pages that load well on a slow connection.
- **Not a generic SaaS template**: no stock gradients, metric tiles or decorative illustrations of people.

## The current prototype, for reference
- Idea: **a doorway**. The answer appears as a door that is open, ajar or closed. A yellow highlighter always means "this is the sentence in the posting".
- Colours: petrol `#0d4f52`, pale green-grey `#e9efec`, warm yellow `#ffc857`.
- Type: Bricolage Grotesque for headings and Atkinson Hyperlegible for text, chosen for people reading in a second language.

You may keep, improve or replace any of this. If you replace the door, the new idea must be just as quick to understand.

## How I will judge it
1. Someone outside IT understands the answer within five seconds.
2. It is obvious what to do next on every screen.
3. It looks like its own product, not a template.
