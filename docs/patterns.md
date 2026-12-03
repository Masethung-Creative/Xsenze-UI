# Guidelines: States, accessibility and words

The rules that make screens built with the kit behave the same way, read the same way and work for everyone.

Page: https://xsenze-ui.vercel.app/docs/patterns.html

## Interaction states

Every interactive component has the same set of states, and each state looks the same across components. To show a state in a design review without touching the control, add the matching class.

| State | How it looks | Trigger | Class for demos |
| --- | --- | --- | --- |
| Default | 1px outline or fill |   |   |
| Hover | Fill moves one step. Outline turns to the text colour. | Pointer over the control | `is-hover` |
| Focus | 2px ring in the focus colour, 2px away from the control | Keyboard focus | `is-focus` |
| Pressed | Fill moves another step. Buttons move down 1px. | Mouse down or touch | `is-active` |
| Selected | Inverse fill, or the brand fill for navigation | `aria-pressed`, `aria-selected`, `aria-current` |   |
| Disabled | Grey fill, grey text, no outline | `disabled` or `aria-disabled="true"` | `is-disabled` |
| Loading | Spinner replaces the label. Width does not change. | Add the class and `aria-busy="true"` | `is-loading` |
| Invalid | Rose outline and a message below | `aria-invalid="true"` | `is-invalid` |
| Read-only | Muted fill, text can be selected | `readonly` |   |

```html
<button class="xz-btn xz-btn--primary" type="button">Default</button>
<button class="xz-btn xz-btn--primary is-hover" type="button">Hover</button>
<button class="xz-btn xz-btn--primary is-focus" type="button">Focus</button>
<button class="xz-btn xz-btn--primary is-active" type="button">Pressed</button>
<button class="xz-btn xz-btn--primary" type="button" disabled>Disabled</button>
<button class="xz-btn xz-btn--primary is-loading" type="button" aria-busy="true">Loading</button>
```

Selected state is set with ARIA attributes, not classes. That way the look and the meaning cannot drift apart.

## Accessibility

The kit targets WCAG 2.2 level AA. The components handle the parts below. The parts in the checklist are yours to do on each screen.

### What the kit does

- **Contrast.** Text is at least 4.5:1 and control outlines and focus rings at least 3:1, in both themes. `npm run check` tests this.
- **Focus.** Every control shows a 2px ring on keyboard focus. Nothing removes the ring.
- **Touch targets.** On touch screens, buttons, inputs, menu items and navigation links are at least 44px tall. Checkboxes and radios include their label in the target.
- **Keyboard.** Tabs, menus and the combobox use arrow keys, Home, End, Enter and Escape. Modals and drawers hold focus inside and return it when they close.
- **Screen readers.** Components set their own roles and states. Toasts and table counts are announced.
- **Motion.** Animation stops when the device asks for reduced motion.
- **Zoom.** Sizes use rem, so text scales with the browser setting, and layouts reflow down to 320px wide.

### Keyboard reference

| Component | Keys |
| --- | --- |
| Tabs | ← → move and select. Home End jump to first and last. |
| Dropdown menu | Enter or ↓ opens. ↑ ↓ move. Esc closes and returns focus. |
| Combobox | Type to filter. ↑ ↓ move. Enter chooses. Esc closes. |
| Modal and drawer | Tab stays inside. Esc closes. |
| Alert dialog | Focus starts on the safe button. Tab stays inside. Esc answers with the safe choice. |
| Accordion and collapsible | Enter or Space opens and closes a section. |
| Toggle button | Enter or Space presses it, and again releases it. |
| Scroll area | Tab reaches a box that scrolls; ↑ ↓, Page Up Page Down and Home End scroll it. |
| Sidebar | The fold button is a button: Enter folds and unfolds. In the rail, each link's name shows as a tooltip on focus. A group opens with Enter. |
| Tooltip | Shows on focus. Esc hides it. |
| Command palette | Ctrl + K (⌘ K on Apple devices) opens and closes. Type to filter. ↑ ↓ move, Page Up Page Down jump. Enter chooses; Ctrl + Enter opens a link in a new tab. Esc closes and returns focus. |
| Data table | Space ticks a row box; Shift + Space ticks every row from the last one ticked. |
| Chart | Tab reaches the chart. ← → move between points, ↑ ↓ between series, Home End jump to the first and last. Each value is read out. Esc hides the tooltip. |
| Calendar | ← → move a day, ↑ ↓ a week. Home End go to the start and end of the week. Page Up Page Down change the month. Enter lists the day's events. |
| Calendar in the page | The date picker's keys. Enter chooses a day, or adds and removes it when several dates are allowed. It stays open. |
| Tree view | ↑ ↓ move. → opens a folder, then moves into it; ← closes it, then moves to its parent. Home End jump to the first and last. * opens every folder at the same level. Type a letter to jump to an item. |
| Hover card | Opens when its link gets keyboard focus. Esc closes it. Tab moves into the card. |
| Chat prompt | Enter sends; Shift + Enter adds a line. While you type in Hindi, Tamil or another input method, Enter finishes the word and does not send. |
| Chat messages | Show more, reactions and the actions under a reply are buttons. After a jump to a message, focus moves to it. |
| Split view | Focus the handle: ← → (or ↑ ↓ for panes one above the other) move it; add Shift to move further. Home End go to the limits. Enter folds the first pane away and brings it back. |
| Menu bar | ← → move along the bar and, when a menu is open, open the next one. ↓ opens a menu; ↑ ↓ move in it. → opens a submenu, ← closes it. Enter or Space chooses; ticks and dots change without closing. Esc closes. Type a letter to jump to an item. |
| Dual list | ↑ ↓ move in a list; Space selects; Shift + ↑ ↓ selects a run; Ctrl + A selects all. Enter moves the selection to the other list. In the second list, Alt + ↑ ↓ reorder. |
| Before and after | Focus the picture: ← → move the line, Home End show all of one picture. |
| Maths keypad | ← → move between the key sets in the tabs. Every key is a button; keys type at the caret in the maths box, and Done closes the keypad and returns to the box. |
| Swipe actions | Every action is a button in the row: Tab to one and its side opens. Esc closes the row. |
| Pull to refresh | Use the Refresh button beside the list; the pull is only a shortcut. The status line says "Refreshing…" and "Up to date". |
| Action sheet | Focus starts on the first choice. Tab moves, Enter chooses, Esc cancels and returns focus. |
| Quiz | Tab reaches the answers, and the arrow keys choose within a question. Back, Next, Flag and Review are buttons; after each move, focus goes to the question. |

### Checklist for each screen

- The page has one `h1`, and headings go down one level at a time.
- The page uses `header`, `nav`, `main` and `footer`, and starts with a skip link (`xz-skip-link`).
- Every input has a visible `label`. A placeholder is not a label.
- Every icon-only button has an `aria-label`.
- Status is never shown by colour alone. Add a word or an icon.
- Error messages are linked to their field with `aria-describedby`. Form validation in the kit does this for you.
- Images have `alt` text, or `alt=""` when they are decoration.
- The `html` element has the right `lang`, and text in another language has its own.
- You can finish the main task using only the keyboard.

## Microcopy

Write the way a helpful colleague would speak: plain, short and specific. Many people using Xsenze products read English as a second language, so choose common words.

### Basics

- **Sentence case everywhere.** "Create account", not "Create Account". Only names take capitals.
- **No full stop** on buttons, labels, headings or single-line messages.
- **No exclamation marks.**
- **Use the same word for the same thing.** If the menu says "Learners", the page title and the button say "learner" too.
- **Address the person as "you".** The product is "we" only when it must take responsibility.

### Button labels

Start with a verb and name the thing. The label should make sense when read alone.

| Use | Instead of | Why |
| --- | --- | --- |
| Save changes | Submit, OK | Says what will happen |
| Create course | Create, New | Names the thing |
| Delete invoice | Yes, Confirm | A confirm button repeats the action, so nobody has to re-read the question |
| Cancel | No, Dismiss, Back | Always the way out of a dialog without changes |
| Sign in, Sign out | Login, Log off | One pair of words across all products |
| Send reset link | Continue | Sets the right expectation |
| Download report | Click here | Works for screen readers and scanning |

A dialog has one primary button. Put it last, on the right, with "Cancel" before it. For a destructive action use the danger button.

### Error messages

Say what to do next. Do not blame the person, and do not show codes they cannot use.

| Situation | Use | Instead of |
| --- | --- | --- |
| Empty required field | Enter your email | This field is required |
| Wrong format | Enter an email address like name@example.com | Invalid email |
| Mobile number | Enter a 10-digit mobile number | Invalid input |
| Password too short | Use at least 8 characters | Password does not meet requirements |
| Wrong sign-in details | Email or password is incorrect. Check both and try again. | Authentication failed |
| Nothing selected | Select a batch | Error: null value |
| Server problem | We could not save your changes. Try again in a minute. | Error 500 |
| No connection | You are offline. Check your connection and try again. | Network error |
| File too large | Choose a file smaller than 5 MB | Upload failed |

```html
<div class="xz-field" style="max-width: 24rem">
  <label class="xz-label" for="mc-mobile">Mobile number</label>
  <div class="xz-input-group">
    <span class="xz-input-group__addon">+91</span>
    <input class="xz-input" id="mc-mobile" type="tel" inputmode="numeric" value="98765" aria-invalid="true" aria-describedby="mc-mobile-error">
  </div>
  <p class="xz-error" id="mc-mobile-error"><i data-xz-icon="circle-alert" data-size="sm"></i> Enter a 10-digit mobile number</p>
</div>
```

### Other messages

| Type | Pattern | Example |
| --- | --- | --- |
| Success toast | Thing + past verb | Course created |
| Confirm dialog title | Question naming the thing | Delete "Batch 14"? |
| Confirm dialog text | The consequence, in one sentence | This removes 32 learners from the batch. You cannot undo this. |
| Empty state, first use | What goes here + how to start | No courses yet. Create your first course to start enrolling learners. |
| Empty state, no results | What was not found + next step | No learners match "anan". Check the spelling or clear the search. |
| Helper text | One short hint, shown before any error | Use at least 8 characters |
| Placeholder | An example value, never an instruction | name@company.in |

## Indian formats

Use these formats in every product. The helpers in `Xsenze.format` produce them, and the table lists the server-side match.

### Money and numbers

| Rule | Example | Helper |
| --- | --- | --- |
| Rupee sign before the amount, no space | ₹24,500 | `format.inr(24500)` |
| Group digits as 3, then 2, 2, 2 | ₹12,34,567 | `format.inr(1234567)` |
| Show paise only when there are paise | ₹1,499.50 | `format.inr(1499.5)` |
| On invoices, always show two decimals | ₹24,500.00 | `format.inr(24500, { decimals: 2 })` |
| Shorten large amounts with L and Cr | ₹2.5 L, ₹1.25 Cr | `format.inrCompact(12500000)` |
| Write lakh and crore in sentences | Revenue crossed 1.25 crore | `format.unit(12500000)` |
| Negative amounts use a minus sign | −₹3,200 | `format.inr(-3200)` |
| Plain numbers use the same grouping | 1,25,000 learners | `format.number(125000)` |
| Percentages have no space | 12.5% | `format.percent(0.125)` |

Do not use "K" or "M" for Indian audiences, and do not write "Rs." or "INR" where the ₹ sign fits. Right-align amounts in tables with `xz-table__num` so the digits line up.

### Dates and time

| Rule | Example | Helper |
| --- | --- | --- |
| Day first, short month name. Use this by default. | 15 Nov 2026 | `format.date('2026-11-15')` |
| Numeric dates are day, month, year | 15/11/2026 | `format.dateShort('2026-11-15')` |
| 12-hour time with am and pm | 15 Nov 2026, 2:30 pm | `format.dateTime('2026-11-15T14:30')` |
| Recent times as words | 2 hours ago, yesterday | `format.relative(date)` |
| Financial year runs April to March | FY 2026-27 | `format.financialYear(date)` |
| Times are in IST unless the screen says otherwise | 2:30 pm IST |   |

Prefer "15 Nov 2026" to "15/11/2026". The month name removes any doubt about day and month order.

### Phone, PIN and tax numbers

| Field | Format | Input settings |
| --- | --- | --- |
| Mobile number | +91 98765 43210 | `type="tel" inputmode="numeric" pattern="[6-9][0-9]{9}"`, with +91 as an addon |
| PIN code | 560 001 or 560001 | `inputmode="numeric" pattern="[1-9][0-9]{5}"` |
| GSTIN | 29ABCDE1234F1Z5 | 15 characters, shown in capitals and monospace |
| PAN | ABCDE1234F | 10 characters, shown in capitals and monospace |

### In markup

Add `data-xz-format` to an element and the kit formats its value when the page loads. The raw value stays in `data-value`.

```html
<p>Fee: <strong data-xz-format="inr" data-value="118000"></strong></p>
<p>Revenue: <strong data-xz-format="inr-compact" data-value="18400000"></strong></p>
<p>Enrolled: <strong data-xz-format="date" data-value="2026-11-15"></strong></p>
<p>Learners: <strong data-xz-format="number" data-value="125000"></strong></p>
```

| Value of data-xz-format | Output |
| --- | --- |
| `inr`, `inr-compact` | ₹1,18,000 and ₹1.84 Cr |
| `number`, `compact`, `percent` | 1,25,000 and 1.25 L and 12.5% |
| `date`, `date-short`, `date-time`, `relative` | 15 Nov 2026 and 15/11/2026 and 15 Nov 2026, 2:30 pm and 2 days ago |
