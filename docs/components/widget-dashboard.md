# Widget dashboard

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/widget-dashboard.html

A home page each person arranges for themselves. Press Edit layout: each card gets a handle to drag it, a switch for small, medium or large, and a button to hide it. Hidden cards wait in a tray and come back with one press. The layout is kept on the device under the dashboard's name, and Reset puts the first one back. From the keyboard, focus a handle, press Space to pick the card up, the arrow keys to move it and Space to put it down.

```html
<section class="xz-widgets" data-xz-widgets="docs-dispatch" aria-label="Dispatch home" style="width: 100%">
  <div class="xz-widgets__bar">
    <h2>Good morning, Kavya</h2>
    <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-widgets-reset hidden><i data-xz-icon="rotate-ccw"></i>Reset</button>
    <button class="xz-btn xz-btn--sm" type="button" data-xz-widgets-edit><i data-xz-icon="layout-grid"></i><span class="xz-widgets__edit-label">Edit layout</span></button>
  </div>
  <ul class="xz-widgets__grid">
    <li class="xz-widget" data-id="orders" data-size="s"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h3 class="xz-card__title">Orders today</h3></header><div class="xz-card__body"><div class="xz-stat__value">1,284</div><p class="xz-small xz-text-muted" style="margin: 0">212 more than last Saturday</p></div></article></li>
    <li class="xz-widget" data-id="on-time" data-size="s"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h3 class="xz-card__title">Out on time</h3></header><div class="xz-card__body"><div class="xz-stat__value">96.2%</div><p class="xz-small xz-text-muted" style="margin: 0">Goal 95%</p></div></article></li>
    <li class="xz-widget" data-id="alerts" data-size="s"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h3 class="xz-card__title">Cold-chain alerts</h3></header><div class="xz-card__body"><div class="xz-stat__value">3</div><p class="xz-small xz-text-muted" style="margin: 0">Reefer TN 09 at 7.4 °C</p></div></article></li>
    <li class="xz-widget" data-id="volume" data-size="m"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h3 class="xz-card__title">Parcels this week</h3></header><div class="xz-card__body">
      <figure class="xz-chart" data-xz-chart="bar" data-xz-chart-legend="off" data-xz-chart-forecast="2" style="--xz-chart-height: 10rem"><figcaption class="xz-sr-only">Parcels by day</figcaption><table><thead><tr><th>Day</th><th>Parcels</th></tr></thead><tbody><tr><th scope="row">Mon</th><td>1120</td></tr><tr><th scope="row">Tue</th><td>1310</td></tr><tr><th scope="row">Wed</th><td>1205</td></tr><tr><th scope="row">Thu</th><td>1388</td></tr><tr><th scope="row">Fri</th><td>1432</td></tr><tr><th scope="row">Sat</th><td>1284</td></tr><tr><th scope="row">Sun</th><td>760</td></tr></tbody></table></figure>
    </div></article></li>
    <li class="xz-widget" data-id="docks" data-size="m"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h3 class="xz-card__title">Docks</h3></header><div class="xz-card__body">
      <ul class="xz-stack xz-gap-2" style="margin: 0; padding: 0; list-style: none">
        <li class="xz-row xz-row--between"><span>Dock 1 · Bengaluru line haul</span><span class="xz-badge xz-badge--success">Loading</span></li>
        <li class="xz-row xz-row--between"><span>Dock 2 · Hosur milk run</span><span class="xz-badge xz-badge--warning">Late 20 min</span></li>
        <li class="xz-row xz-row--between"><span>Dock 3 · Returns</span><span class="xz-badge">Free</span></li>
      </ul>
    </div></article></li>
    <li class="xz-widget" data-id="notes" data-size="l"><article class="xz-card"><header class="xz-card__header xz-widget__head"><h3 class="xz-card__title">Shift notes</h3></header><div class="xz-card__body"><p style="margin: 0">Night shift: scanner 4 is charging slowly, swap the battery before 10 am. Two pallets for Madurai are held for an e-way bill.</p></div></article></li>
  </ul>
</section>
```

| Class or attribute | What it does |
| --- | --- |
| `section.xz-widgets` + `data-xz-widgets="name"` | The dashboard. The name keeps each dashboard's layout apart. `data-xz-widgets-save="off"` keeps nothing on the device, so you can save it yourself. |
| `ul.xz-widgets__grid > li.xz-widget` | The cards, each with `data-id` and `data-size`: `s` (a third), `m` (half) or `l` (the full width). On narrow screens they go two and then one across. Put the title in `.xz-widget__head`; the tools join it. |
| `data-xz-widgets-edit`, `data-xz-widgets-reset` | Buttons for editing (it reads "Done" while on; put the words in `.xz-widgets__edit-label` beside an icon) and for the first layout back. |
| `section.xzWidgets` | `layout()` gives `{ order, size, hidden }`; `set(layout)`, `reset()`, `edit(on)`. |
| `xz:widgets` | Fires with `layout` and `change` (`move`, `size`, `hide`, `show`, `reset`) after each change. |

- **Accessibility:** handles, sizes and hide buttons are named after their card ("Move Docks", "Size of Docks"). Moves, sizes and hiding are said aloud, and focus goes to the next card when one is hidden. The cards keep their order in the page, so what is read matches what is seen.
- Moving cards uses the data pack's lists in order; load it too.
