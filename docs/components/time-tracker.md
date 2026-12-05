# Time tracker

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/time-tracker.html

Start a timer as you begin a piece of work and stop it when you finish: what you are doing, the project, a clock that counts, and today's entries under it with their times. A running timer is kept on the device, so a reload carries on counting. Each entry can be started again with one button.

```html
<section class="xz-tracker" data-xz-tracker="docs-demo" aria-label="Time tracker" style="width: 100%">
  <div class="xz-tracker__bar">
    <input class="xz-tracker__task" aria-label="What are you working on?" placeholder="What are you working on?">
    <select class="xz-select xz-tracker__project" aria-label="Project"><option value="bakery" data-color="viz-1">Bakery menu cards</option><option value="gym" data-color="viz-2">Gym app screens</option><option value="clinic" data-color="viz-3">Clinic signage</option></select>
    <span class="xz-tracker__clock">0:00:00</span>
    <button class="xz-btn xz-btn--primary xz-tracker__toggle" type="button"><i data-xz-icon="play" data-size="sm"></i><span class="xz-tracker__label">Start</span></button>
  </div>
  <div class="xz-tracker__day"><h3>Today</h3><span>Total <span class="xz-tracker__total"></span></span></div>
  <ol class="xz-tracker__entries" data-empty="Nothing tracked today yet.">
    <li data-seconds="4500" data-task="Festive menu, second round" data-project="bakery"><span class="xz-tracker__what"><span class="xz-tracker__name">Festive menu, second round</span><span class="xz-tracker__tag" style="--_c: var(--xz-viz-1)">Bakery menu cards</span></span><span class="xz-tracker__when">11:40 am to 12:55 pm</span><span class="xz-tracker__length">1 h 15 min</span><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-tracker__again" type="button" aria-label="Start Festive menu, second round again"><i data-xz-icon="play" data-size="sm"></i></button></li>
    <li data-seconds="6300" data-task="Class booking flow" data-project="gym"><span class="xz-tracker__what"><span class="xz-tracker__name">Class booking flow</span><span class="xz-tracker__tag" style="--_c: var(--xz-viz-2)">Gym app screens</span></span><span class="xz-tracker__when">9:30 am to 11:15 am</span><span class="xz-tracker__length">1 h 45 min</span><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-tracker__again" type="button" aria-label="Start Class booking flow again"><i data-xz-icon="play" data-size="sm"></i></button></li>
  </ol>
</section>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-tracker` + `data-xz-tracker="name"` | The tracker. The name keeps a running timer on this device; use one name per tracker. |
| `__bar`, `__task`, `__project`, `__clock`, `__toggle` | The bar: what, which project (`data-color="viz-2"` on an option picks its dot), the clock and the button. Put the words in `.xz-tracker__label` inside the button so it can say Start or Stop. |
| `__day`, `__total`, `ol.__entries` | Today's heading and total, and the entries. Each `li` gives its length in `data-seconds`, and `data-task` and `data-project` for starting again; `data-empty` on the list says what shows when it has none. |
| `__what`, `__name`, `__tag`, `__when`, `__length`, `__again` | The parts of an entry. |
| `element.xzTracker` | `start(task, project)`, `stop()` and `running`. |
| `xz:tracker` | Fires with `state` (`start` or `stop`), `task`, `project`, `start`, `end` and `seconds`. Cancel the stop to keep the entry out of the list, for example while your server saves it. |

- **Keyboard:** type what you are doing and press Enter to start. The button is a toggle with `aria-pressed`.
- **Accessibility:** the clock is a timer that is not read out every second; starting and stopping are said once ("Timer stopped: 1 h 15 min on Festive menu").
