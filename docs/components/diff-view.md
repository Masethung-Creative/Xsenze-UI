# Diff view

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/diff-view.html

What changed between two versions of a file, line by line, with the words that changed marked inside each line. Show it side by side or in one column, with line numbers on both sides; long stretches that did not change fold away until you open them. Give it the two texts and it works out the changes, or give it a patch as version control writes it.

```html
    <div class="xz-diff" data-xz-diff data-file="src/fares/fare.js" style="width: 100%">
<pre class="xz-diff__old" aria-label="Before">// Fare for one bus ticket, in rupees.
import { routeKm } from './routes.js';

const BASE = 40;
const PER_KM = 1.6;

export function fare(route, seat) {
  const km = routeKm(route);
  let total = BASE + km * PER_KM;
  if (seat === 'sleeper') total *= 1.4;
  return Math.round(total);
}

export function refund(paid, hoursBefore) {
  if (hoursBefore &gt;= 24) return paid;
  if (hoursBefore &gt;= 6) return paid * 0.5;
  return 0;
}</pre>
<pre class="xz-diff__new" aria-label="After">// Fare for one bus ticket, in rupees, with 5% GST.
import { routeKm } from './routes.js';

const BASE = 40;
const PER_KM = 1.75;
const GST = 0.05;
const NIGHT = 1.1;

export function fare(route, seat, departs) {
  const km = routeKm(route);
  let total = BASE + km * PER_KM;
  if (seat === 'sleeper') total *= 1.4;
  if (departs.getHours() &gt;= 22) total *= NIGHT;
  return Math.round(total * (1 + GST));
}

export function refund(paid, hoursBefore) {
  if (hoursBefore &gt;= 24) return paid;
  if (hoursBefore &gt;= 6) return paid * 0.5;
  return 0;
}</pre>
    </div>
```

From a patch, here a clinic's booking settings:

```html
    <div class="xz-diff" data-xz-diff data-view="unified" style="width: 100%">
<pre class="xz-diff__patch">--- a/config/booking.yml
+++ b/config/booking.yml
@@ -4,9 +4,10 @@ clinic:
   name: Sunrise Eye Clinic, Kochi
   opens: "09:00"
-  closes: "18:00"
+  closes: "19:30"
   slot_minutes: 15
-  doctors: 3
+  doctors: 4
   reminders:
     sms: true
-    whatsapp: false
+    whatsapp: true
+    hours_before: 24</pre>
    </div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-diff` + `data-xz-diff` | The view. `data-file` names the file in the bar; `data-context` is how many unchanged lines stay open round each change (3); `data-view="split"` or `"unified"` fixes the view, otherwise it is split, and unified in boxes under 640px wide. |
| `pre.xz-diff__old` + `pre.xz-diff__new` | The two texts to compare. Without the script they show side by side; give each an `aria-label`. |
| `pre.xz-diff__patch` | Or a patch in the unified form (`@@ -4,9 +4,10 @@` hunks), as version control writes it. The file name comes from its `+++` line. |
| `table.xz-diff__table` | The table the script writes, which a server can also write: `tr.is-add`, `tr.is-del`, `td.xz-diff__n` for line numbers, `td.xz-diff__code` with `<mark>` round changed words, `tr.xz-diff__hunk`. |
| `element.xzDiff` | `view('split' \| 'unified')`, `stats()` gives `{ added, removed }`, `set(oldText, newText)` compares two new texts. |
| `xz:diff` | Fires with `view`, `added` and `removed` when the view changes or new texts are set. |

- **Accessibility:** a table with a caption that gives the file and the counts. Each added or removed line starts with "Added" or "Removed" for screen readers, since the colour and the + and − marks are not read. A folded stretch is a button that says how many lines it holds; opening it puts focus on the first of them.
- Compare files of a few thousand lines in the browser; for larger ones, send the patch from your server.
