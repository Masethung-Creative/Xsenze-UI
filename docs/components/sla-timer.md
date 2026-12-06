# SLA timer

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/sla-timer.html

How long is left to answer or fix something, in words: "2 h 30 m left", amber as the end nears, red with "Over by 12 m" once it passes. Give it the minutes left when the page was made, so a wrong clock on someone's computer does not matter, or the time it is due.

```html
<div class="xz-row" style="flex-wrap: wrap">
  <span data-xz-sla data-minutes="150">2 h 30 m left</span>
  <span data-xz-sla data-minutes="22">22 m left</span>
  <span data-xz-sla data-minutes="-12">Over by 12 m</span>
  <span data-xz-sla data-minutes="45" data-paused>Paused · 45 m left</span>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-sla` + `data-minutes` | The minutes left when the page was made; below zero is already over. Write the same words inside it for people without the script. |
| `<time data-xz-sla datetime>` | Or the time it is due, with its time zone (`2026-12-06T14:00+05:30`). |
| `data-warn` | Minutes before the end that it turns amber (30). |
| `data-paused` | Stops the clock, for a ticket waiting on the customer; take it away and the clock goes on from where it stopped. |
| `xz:sla` | Fires with `state` (`warn` or `over`) when it turns amber or red while the page is open. |

- **Accessibility:** the time is in words, and the colour only repeats it. It changes once a minute or so and is not said aloud each time; put the SLA in the row's name if people sort by it.
