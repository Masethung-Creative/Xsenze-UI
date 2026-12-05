# Roadmap

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/roadmap.html

What a team will build and roughly when: columns for Now, Next and Later (or for quarters), and a card for each piece of work, marked with the colour of its theme, how far along it is and who leads it. Cards move between columns by drag or keyboard, as on any board. Keep dates loose in the later columns; promise only what is in Now.

```html
<div class="xz-stack xz-gap-4" style="width: 100%">
  <ul class="xz-roadmap__legend" aria-label="Themes">
    <li style="--xz-lane: var(--xz-viz-1)">Tracking</li>
    <li style="--xz-lane: var(--xz-viz-2)">Payments</li>
    <li style="--xz-lane: var(--xz-viz-3)">Warehouse</li>
    <li style="--xz-lane: var(--xz-viz-4)">Drivers' app</li>
  </ul>
  <div class="xz-board xz-roadmap" role="group" aria-label="Delivery app roadmap">
    <section class="xz-board__column">
      <div class="xz-board__head"><h3 id="rm-now">Now<span class="xz-roadmap__when">October to December</span></h3><span class="xz-board__count">3</span></div>
      <ul class="xz-board__list" data-xz-sortable="roadmap" aria-labelledby="rm-now">
        <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-1)"><span class="xz-roadmap__theme">Tracking</span><p class="xz-board__title">Live map for every parcel</p><div class="xz-progress" role="progressbar" aria-label="Live map progress" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 80%"><div class="xz-progress__bar"></div></div><div class="xz-board__meta"><span>80%</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Priya Nair">PN</span></div></li>
        <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-2)"><span class="xz-roadmap__theme">Payments</span><p class="xz-board__title">Cash on delivery by UPI QR</p><div class="xz-progress" role="progressbar" aria-label="UPI QR progress" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 45%"><div class="xz-progress__bar"></div></div><div class="xz-board__meta"><span>45%</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Aman Khurana">AK</span></div></li>
        <li class="xz-board__card xz-roadmap__card is-shipped" style="--xz-lane: var(--xz-viz-4)"><span class="xz-roadmap__theme">Drivers' app</span><p class="xz-board__title">Proof of delivery photo</p><div class="xz-board__meta"><span class="xz-badge xz-badge--success">Shipped</span></div></li>
      </ul>
    </section>
    <section class="xz-board__column">
      <div class="xz-board__head"><h3 id="rm-next">Next<span class="xz-roadmap__when">January to March</span></h3><span class="xz-board__count">2</span></div>
      <ul class="xz-board__list" data-xz-sortable="roadmap" aria-labelledby="rm-next">
        <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-3)"><span class="xz-roadmap__theme">Warehouse</span><p class="xz-board__title">Scan a whole order in one go</p><div class="xz-board__meta"><span>Planned</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Deepa Kulkarni">DK</span></div></li>
        <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-1)"><span class="xz-roadmap__theme">Tracking</span><p class="xz-board__title">Delivery window to the half hour</p><div class="xz-board__meta"><span>Planned</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Priya Nair">PN</span></div></li>
      </ul>
    </section>
    <section class="xz-board__column">
      <div class="xz-board__head"><h3 id="rm-later">Later<span class="xz-roadmap__when">After March</span></h3><span class="xz-board__count">2</span></div>
      <ul class="xz-board__list" data-xz-sortable="roadmap" aria-labelledby="rm-later">
        <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-2)"><span class="xz-roadmap__theme">Payments</span><p class="xz-board__title">Pay for several orders at once</p><div class="xz-board__meta"><span>Idea</span></div></li>
        <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-4)"><span class="xz-roadmap__theme">Drivers' app</span><p class="xz-board__title">Routes that avoid flooded roads</p><div class="xz-board__meta"><span>Idea</span></div></li>
      </ul>
    </section>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-roadmap` | On an `xz-board` (data pack): columns share the width and scroll sideways on narrow screens. Put `__when` in a column's heading for its time. |
| `xz-roadmap__card` + `--xz-lane` | On a board card: a stripe and a bar in the theme's colour. Use the chart colours (`var(--xz-viz-1)` to `8`) so themes stay apart in both themes. |
| `__theme` | The theme's name, with a dot in its colour. |
| `is-shipped` | Done work: faded and struck through, with its badge. |
| `xz-roadmap__legend` | A list of the themes, each with `--xz-lane`. |

- **Accessibility:** the theme is always written on the card, not only shown by colour, and each bar is a progress bar with its own label.
