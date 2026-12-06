# Xsenze skill

> Teaches an AI coding tool to build with the Xsenze UI Kit correctly on the first try: the files, the class and attribute names, tokens, themes and the checks to run.

Give this file to your coding tool before you ask it for a page. Then add a look, a brief or a recipe from the same kit.

## Load the kit

- Every page needs one stylesheet and one script: `xsenze.min.css` and `xsenze.min.js` (with `defer`). Copy the current lines from https://xsenze-ui.vercel.app/docs/getting-started.md.
- Some parts need an optional pair as well. Each part's page says which: `xsenze-charts` (charts), `xsenze-icons` (any icon beyond the common ones in the main script; see the Icons page), `xsenze-apps` (chat and the AI parts: reasoning, tool steps, citations, approval, AI label and summary; quiz, lesson player, attendance grid, swipe actions, pull to refresh, calendar month view, tree view, rich text editor), `xsenze-india` (PAN, GSTIN, Aadhaar, IFSC and PIN fields, the address with PIN lookup, UPI payment, GST invoice), `xsenze-data` (data grid, board and lists in order, Gantt chart, org chart), `xsenze-work` (task panel, backlog totals, sprint, roadmap, goals with key results, milestones, timesheet, time tracker, permissions, approval chain, shifts and load, mentions, activity log, votes, presence, import mapper, widget dashboard, rule builder, process editor, log viewer, diff view, pipeline, SLA timer; the backlog, roadmap and dashboard also need the data pack), `xsenze-tools` (panels, colour, maths, print) or `xsenze-fx` (effects).
- No build step. Markup added after the page loads starts with `Xsenze.init(root)`.

## Write markup the kit's way

- Look up each part in the index before writing it: https://xsenze-ui.vercel.app/docs/llms.txt. Every link there is a Markdown copy with the part's markup and settings. Copy that markup, then change the words.
- Classes start with `xz-` and follow block, element, modifier: `xz-card`, `xz-card__body`, `xz-btn--primary`.
- Behaviour is switched on with `data-xz-` attributes, such as `data-xz-table`, `data-xz-reveal` or `data-xz-theme-toggle`. Do not write your own script for something a part already does.
- Use real elements: `button` for actions, `a` for links, `label` for every field, `table` for tables. Keep the `aria-` attributes from the part's markup.

## Assistants

- Build an assistant from the kit's AI parts, not your own: `xz-reasoning` for what it thought, `xz-tool-steps` for what it did, `xz-cite` with `xz-sources` for where each fact came from, and `form.xz-approval` before it sends, pays or changes records.
- For Indian forms and payments use the India pack: `input[data-xz-id="pan|gstin|aadhaar|ifsc|pin"]` rather than your own patterns, `select[data-xz-states]` for the state, `fieldset.xz-address[data-xz-address]` for an address, `section.xz-upi[data-xz-upi]` to take a UPI payment (call `el.xzUpi.set('paid')` only after the server confirms it), and `article.xz-invoice[data-xz-invoice]` for a GST invoice.
- For data-heavy screens: `div.xz-datagrid[data-xz-datagrid]` around a table for thousands of rows or editing in place (the plain `table[data-xz-table]` for pages of records with filters and bulk actions); `data-xz-sortable` lists, in an `xz-board` for stages, never a drag-only list; `figure.xz-gantt[data-xz-gantt]` with a table of tasks; `ul.xz-org[data-xz-org]` for teams; a `select multiple` in `data-xz-combobox` for several choices; `data-xz-presets` on range date pickers in reports.
- Prefer what the browser does natively: `xz-textarea--grow` instead of a script that sizes a text box, `data-xz-reveal="scroll"` for content that rises in as the page scrolls, `xz-cq` on a box whose parts should fit its width rather than the screen's. Options in an `xz-select` may hold an icon; keep their words complete on their own.
- Anything that moves by itself for more than five seconds gets a pause button beside it (`data-xz-pause="#id"`). Use `xz-signup` for an email sign-up, `xz-path` for the steps one thing went through and `xz-radial` for many items in a few groups (both need the data pack). Keep `xz-editorial` for one or two titles a page.
- For work software, open a task in `xz-task` inside a drawer beside the board, not a new page; total a list's points with `data-xz-sum`; give each goal (`xz-okr`) two to four results people can measure; pick people with `data-xz-combobox="people"`. Use `xz-timesheet` for a week of hours, `xz-tracker` for a timer, `xz-permissions` for roles by actions (with `data-needs` between actions) and `xz-chain` for approvals in order; ask for a reason when something is sent back. Add `data-xz-mention` to comment boxes, `xz-activity` for history and audit trails (from the server, read-only), `xz-vote` for ideas and `xz-presence` where people work on the same thing. Bring spreadsheets in with `xz-import` (list the fields in `ul.xz-import__fields`; check the rows again on the server) and let people arrange a home page with `xz-widgets`. On charts, mark plans with `data-xz-chart-forecast`, `data-xz-chart-target` and a `data-xz-type="budget"` or `"target"` series. Write automations with `xz-rules` (When, If, Then, with the summary sentence shown) and draw processes with `xz-process`, linking each step to the next with `ul.xz-process__next` so the list reads on its own.
- Mark anything AI wrote with `xz-ai-label`, and say how fresh it is.

## Colour, type and space

- Never type a colour, size or font into a component. Use the tokens: `var(--xz-text)`, `var(--xz-surface)`, `var(--xz-accent)`, `var(--xz-space-4)`, `var(--xz-radius-surface)`. The list is in https://xsenze-ui.vercel.app/docs/theming.md.
- Brand colours go in a separate stylesheet after the kit's, with a value for the light and the dark theme for each token you change.
- Set `data-theme="light"`, `"dark"` or `"auto"` on `html`. A dark band on a light page is `data-theme="dark"` on that band, with `background: var(--xz-bg)`.

## For India

- Money with `₹` and lakh and crore grouping, dates day first (`DD/MM/YYYY` or `1 Dec 2026`), mobile numbers as `+91` and ten digits. `Xsenze.format` has the helpers.
- Keep Noto Sans in the font stack when the page has Indian-language text.

## Before you hand the page back

1. Every field has a label, every icon-only button has an `aria-label`, every image has `alt`.
2. Text keeps 4.5:1 contrast in both themes. Do not put light grey text on white.
3. The page works at 390px wide with no sideways scroll.
4. Motion stops with "reduce motion": the kit's parts already do, so do not add your own animation without the same check.
5. Forms post as plain HTML forms: set `action`, `method` and each field's `name`.
