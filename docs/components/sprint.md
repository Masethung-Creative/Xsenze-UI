# Sprint

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/sprint.html

The header of a sprint in progress: its name and dates, its goal, how far through the time it is, what was taken on and what is left, and a burndown chart. The burndown is a line chart (charts file) with a second, dashed series for the ideal line: add `data-xz-style="dashed"` to that series' heading.

```html
<section class="xz-sprint" aria-labelledby="sp-name" style="width: 100%">
  <div class="xz-sprint__head">
    <div>
      <h3 class="xz-sprint__name" id="sp-name">Sprint 9: Warehouse scanner <span class="xz-badge xz-badge--info">Day 7 of 10</span></h3>
      <p class="xz-sprint__dates">24 Nov to 5 Dec 2026 · 3 working days left</p>
    </div>
    <div class="xz-sprint__actions">
      <button class="xz-btn xz-btn--sm" type="button"><i data-xz-icon="layout-grid" data-size="sm"></i>Board</button>
      <button class="xz-btn xz-btn--sm xz-btn--primary" type="button">Finish sprint</button>
    </div>
  </div>
  <p class="xz-sprint__goal"><i data-xz-icon="flag" data-size="sm"></i><span><b>Goal:</b> pickers scan a whole order without going back to the desk.</span></p>
  <div class="xz-sprint__time">
    <div><span>Time used</span><span>70%</span></div>
    <div class="xz-progress xz-progress--sm" role="progressbar" aria-label="Time used" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 70%"><div class="xz-progress__bar"></div></div>
  </div>
  <dl class="xz-sprint__stats">
    <div><dt>Taken on</dt><dd>40 <small>points</small></dd></div>
    <div><dt>Done</dt><dd>26 <small>points</small></dd></div>
    <div><dt>Left</dt><dd>14 <small>points</small></dd></div>
    <div><dt>Added since start</dt><dd>3 <small>points</small></dd></div>
  </dl>
  <figure class="xz-chart" data-xz-chart="line" style="--xz-chart-height: 13rem">
    <figcaption>Points left each day</figcaption>
    <table>
      <thead><tr><th>Day</th><th>Left</th><th data-xz-style="dashed" data-xz-color="var(--xz-text-subtle)">Ideal</th></tr></thead>
      <tbody>
        <tr><th scope="row">24 Nov</th><td>40</td><td>40</td></tr>
        <tr><th scope="row">25 Nov</th><td>38</td><td>36</td></tr>
        <tr><th scope="row">26 Nov</th><td>35</td><td>32</td></tr>
        <tr><th scope="row">27 Nov</th><td>33</td><td>28</td></tr>
        <tr><th scope="row">28 Nov</th><td>27</td><td>24</td></tr>
        <tr><th scope="row">1 Dec</th><td>22</td><td>20</td></tr>
        <tr><th scope="row">2 Dec</th><td>14</td><td>16</td></tr>
        <tr><th scope="row">3 Dec</th><td>–</td><td>12</td></tr>
        <tr><th scope="row">4 Dec</th><td>–</td><td>8</td></tr>
        <tr><th scope="row">5 Dec</th><td>–</td><td>0</td></tr>
      </tbody>
    </table>
  </figure>
</section>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-sprint` | The header, as a card. Inside: `__head` with `__name`, `__dates` and `__actions`; `__goal`; `__time` with a progress bar; `__stats`, a `dl` of figures. |
| `th data-xz-style="dashed"` | In a line chart's table: that series is drawn dashed and without points, for an ideal line, a target or a forecast. `data-xz-color` sets its colour. |
| A dash (`–`) in a cell | No value yet: the line stops there. |

- **Accessibility:** the chart keeps its table for screen readers, and the figures above it say the same in words.
