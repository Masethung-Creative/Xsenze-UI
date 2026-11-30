# Scroll area

Components › Panels. Page with live previews: https://xsenze-ui.vercel.app/docs/components/scroll-area.html

A box with its own thin scrollbar, for a long list inside a card, a menu or a side panel, so the page around it stays put. Name it with `aria-label`: the script makes it a region and lets keyboard users reach it with Tab when it scrolls, then scroll it with the arrow keys. `xz-scroll--fade` softens the edges that have more to scroll to, and `xz-scroll--x` scrolls sideways.

```html
<div class="xz-card" style="max-width: 22rem">
  <div class="xz-card__header"><span class="xz-card__title">Batch B-14</span><span class="xz-badge">32 learners</span></div>
  <div class="xz-scroll xz-scroll--fade" aria-label="Learners in Batch B-14" style="--xz-scroll-height: 13rem">
    <ul class="xz-list xz-list--sm" style="padding-inline: var(--xz-space-4)">
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">AI</span><div class="xz-list__body">Ananya Iyer</div><span class="xz-list__meta">92%</span></li>
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">AM</span><div class="xz-list__body">Arjun Mehta</div><span class="xz-list__meta">88%</span></li>
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">DS</span><div class="xz-list__body">Divya Shah</div><span class="xz-list__meta">85%</span></li>
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">KR</span><div class="xz-list__body">Kavya Reddy</div><span class="xz-list__meta">81%</span></li>
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">MI</span><div class="xz-list__body">Meera Iyer</div><span class="xz-list__meta">79%</span></li>
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">PN</span><div class="xz-list__body">Priya Nair</div><span class="xz-list__meta">77%</span></li>
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">RK</span><div class="xz-list__body">Rohan Kulkarni</div><span class="xz-list__meta">76%</span></li>
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">SB</span><div class="xz-list__body">Siddharth Bose</div><span class="xz-list__meta">71%</span></li>
      <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">TJ</span><div class="xz-list__body">Tanvi Joshi</div><span class="xz-list__meta">68%</span></li>
    </ul>
  </div>
</div>
```

```html
<div class="xz-scroll xz-scroll--x xz-scroll--fade" aria-label="Upcoming classes">
  <div class="xz-row xz-row--nowrap" style="width: max-content; padding-block-end: var(--xz-space-2)">
    <div class="xz-card" style="width: 12rem"><div class="xz-card__body"><p class="xz-overline">Mon 7 pm</p><p class="xz-small"><strong>Lookups</strong></p></div></div>
    <div class="xz-card" style="width: 12rem"><div class="xz-card__body"><p class="xz-overline">Wed 7 pm</p><p class="xz-small"><strong>Pivot tables</strong></p></div></div>
    <div class="xz-card" style="width: 12rem"><div class="xz-card__body"><p class="xz-overline">Fri 7 pm</p><p class="xz-small"><strong>Charts</strong></p></div></div>
    <div class="xz-card" style="width: 12rem"><div class="xz-card__body"><p class="xz-overline">Sat 10 am</p><p class="xz-small"><strong>Quiz 3</strong></p></div></div>
    <div class="xz-card" style="width: 12rem"><div class="xz-card__body"><p class="xz-overline">Mon 7 pm</p><p class="xz-small"><strong>Power BI</strong></p></div></div>
    <div class="xz-card" style="width: 12rem"><div class="xz-card__body"><p class="xz-overline">Wed 7 pm</p><p class="xz-small"><strong>Dashboards</strong></p></div></div>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-scroll` or `data-xz-scroll` | A box with its own thin scrollbar. `--xz-scroll-height` sets the height (16rem). Give it an `aria-label`. |
| `xz-scroll--x` | Scrolls sideways, for a row of cards. |
| `xz-scroll--fade` | Fades the edges that have more to scroll to. The script sets `has-before` and `has-after`. |
