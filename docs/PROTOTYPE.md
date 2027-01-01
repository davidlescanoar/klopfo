# Prototype: three screens

**Purpose:** learn whether people understand the product before building the backend.
**Test:** someone who does not work in IT understands it without an explanation.

## Scope
- Next.js + TypeScript in `web/`, designed for computer and phone alike, so the screens can become the real app.
- Fictional data in local typed fixtures. No backend, login or AI calls. Visits and a few actions are counted without cookies; returning visits, clicks and recordings only after a yes. People can change or switch off both.
- Interface in Spanish, English and German, with copy in translation files from the start.
- Reachable from a phone on the same Wi-Fi.
- Mark it visibly as a demo. "Can I get in?" returns prepared examples; pasting other text must say that the demo cannot analyse it.

## Navigation
Bottom bar on mobile, sidebar on desktop: **Today · Can I get in? · Applications**. "Today" sends a first visit to "Can I get in?".
The landing page is at `/en`, `/es` and `/de`; `/` picks the browser's language. It uses the same rules and invented postings as the demo.

## 1. Today
- One main card with one action, for example "Confirm your interview with Morgenkranich Logistik", with date and button.
- Below, at most three smaller items: a deadline, a follow-up, a travel reimbursement reminder.
- Completing an item moves to the next one, with undo.
- Empty state: "Nothing urgent today", plus one suggestion.

## 2. Can I get in?
- Input: link or pasted text, plus "Try an example".
- Short profile on the same screen: German level, English level, degree (yes / no / in progress), work permit.
- Result: **Yes**, **Maybe** or **Not now**, with a one-sentence reason in plain language.
- Requirements: language, degree, permit, experience, location. Each shows met / unclear / missing and whether it is required or a plus.
- Tapping a requirement opens the original sentence, highlighted, with a translation.
- Changing the profile updates the result immediately.
- Actions: save, discard. Note: "This is an estimate, not your chance of being hired."

## 3. Applications
- List grouped by what is needed: "Your turn", "Waiting", "Closed".
- Swipe or use buttons to change the status; undo always available. Every gesture has a visible alternative.
- Detail: timeline, CV sent, proof stored, next step.
- "Mark as sent" with one tap.
- A simulated forwarded e-mail shows a status updating itself, with "Was this right?".
- Filter by month, and a preview of the Nachweis with fictional data.

## Fictional data
- Main profile: Lucía Ferrer, from Uruguay, living in Leipzig, administrative assistant, Spanish native, English C1, German B1, degree not completed.
- Second profile, to prove it is not only for IT: Arjun Mehta, warehouse team lead, German A2.
- Eight postings that cover: German required, German a plus, "English or German", degree mandatory, "or equivalent experience", permit unclear, duplicate posting, and one scam signal (video identification before a contract).
- Before using an invented company name, check that it is not an obvious real employer.

## Quality bar
- Excellent at 390 px and at desktop width; light and dark; keyboard and screen-reader usable; touch targets of at least 44 px; reduced motion respected.
- A distinct visual identity: calm, warm and trustworthy. Not a generic SaaS template.
- Status never relies on colour alone.

## Done when
1. The full path works on a computer and on a phone: try an example → see the reason → save → mark as sent → see it in Applications and Today.
2. It was checked in a browser at both widths, with no console errors.
3. Three people tried it, at least one outside IT, and what confused them is written down.

## Questions for testers
1. What do you think this app does? (Before explaining anything.)
2. Would you apply to this job? Why?
3. Where would you look for the applications that need something from you?
4. What did you expect to happen that did not?
