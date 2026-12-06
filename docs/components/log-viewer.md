# Log viewer

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/log-viewer.html

The lines a service writes, easy to read and search: each level in its colour, a button per level with its count to hide or show it, a search that marks every match and steps through them, wrapping long lines, and Follow, which keeps the newest line in view until you scroll up. Give it plain text as a service writes it, or a list of lines. Lines out of sight are not drawn, so thousands stay quick.

```html
    <div class="xz-log" id="log-demo" data-xz-log aria-label="Dispatch service log" style="width: 100%">
<pre>2026-12-06 09:14:02.118 INFO  dispatch-api 4.12.0 started on port 8080
2026-12-06 09:14:02.240 INFO  Connected to the routes database (pune-db-2)
2026-12-06 09:14:03.007 DEBUG Loaded 214 riders and 38 zones
2026-12-06 09:14:05.512 INFO  Order PNQ-88213 assigned to rider R-1042 (Kothrud), 2.4 km
2026-12-06 09:14:06.930 INFO  Order PNQ-88214 assigned to rider R-0977 (Baner), 3.1 km
2026-12-06 09:14:09.044 WARN  Maps reply took 1,840 ms (limit 1,500 ms) for zone Hinjewadi
2026-12-06 09:14:11.201 INFO  Order PNQ-88215 assigned to rider R-1108 (Viman Nagar), 1.7 km
2026-12-06 09:14:12.663 DEBUG Rider R-0977 location 18.5590, 73.7868
2026-12-06 09:14:14.385 ERROR Payment check failed for order PNQ-88216: gateway timed out after 10 s
    at PaymentClient.verify (payments/client.js:88:13)
    at async assignOrder (dispatch/assign.js:41:5)
2026-12-06 09:14:14.390 INFO  Order PNQ-88216 held for payment, retry in 30 s
2026-12-06 09:14:16.802 INFO  Order PNQ-88217 assigned to rider R-1042 (Kothrud), 0.9 km
2026-12-06 09:14:19.118 WARN  Rider R-1201 has not moved for 12 minutes (Hadapsar)
2026-12-06 09:14:21.540 INFO  Batch of 6 orders sent to the Wakad hub
2026-12-06 09:14:24.971 DEBUG Cache hit rate 92.4% over the last minute
2026-12-06 09:14:28.330 INFO  Order PNQ-88216 payment confirmed, assigned to rider R-0864 (Aundh), 2.2 km
2026-12-06 09:14:31.007 INFO  Health check passed: database, maps, payments, messages</pre>
    </div>
    <div class="xz-row" role="group" aria-label="Try it">
      <button class="xz-btn xz-btn--sm" type="button" data-log="stream" aria-pressed="false">Stream new lines</button>
      <button class="xz-btn xz-btn--sm" type="button" data-log="many">Add 5,000 lines</button>
      <button class="xz-btn xz-btn--sm" type="button" data-log="clear">Clear</button>
    </div>
```

Or write the lines yourself, which also reads well without the script:

```html
<div class="xz-log" data-xz-log aria-label="Build log">
  <ol class="xz-log__lines">
    <li data-level="warn"><time>09:14:09</time> <span class="xz-log__level">WARN</span> <span class="xz-log__msg">Slow reply from maps</span></li>
  </ol>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-log` + `data-xz-log` | The viewer. Name it with `aria-label`. `data-max` is the most lines kept (5,000), the oldest dropped first; `data-wrap` starts with long lines wrapped, as boxes under 480px wide do unless it is `"false"`; `data-follow="false"` starts with Follow off. `--xz-log-height` sets the most height (22rem). `xz-log--plain` leaves out the level column, for terminal output; errors and warnings keep their colour. |
| `<pre>` inside it | Plain text, a line each: an optional date and time, a level (`ERROR`, `WARN`, `INFO`, `DEBUG`, also `FATAL`, `TRACE` and others, with or without brackets), then the message. An indented line, such as a stack trace, stays with the line above. |
| `ol.xz-log__lines > li[data-level]` | Or the lines as a list, each with a `time`, `.xz-log__level` and `.xz-log__msg`. |
| `element.xzLog` | `add(lines)` takes a string (one or many lines), `{ level, time, text }` or a list of either; lines added in one moment are drawn together. Also `clear()`, `search(text)`, `levels(['error', 'warn'])`, `follow(on)` and `lines()`. |
| `xz:log` | Fires with `change` (`add`, `filter`, `search`, `follow`, `wrap`, `only`, `clear`), `levels`, `query`, `matches` and `count`. |

- **Accessibility:** the level buttons are toggle buttons with their counts in their names. In the search, Enter goes to the next match and Shift+Enter to the one before; each is said aloud with its line number and Escape clears the search. The lines sit in a region that takes focus, so the arrow keys scroll it. New errors are said aloud, at most every few seconds, and other new lines are not, so a busy log does not drown out everything else.
- The level is in words as well as colour, and each line keeps its number when others are hidden.
