# Product roadmap

App screens › Projects and planning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/product-roadmap.html

A roadmap by quarter with a column for what has shipped: cards in their theme colours, with progress and a lead, that move between quarters.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-5">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Product roadmap</h1><p class="xz-page-header__text">Hospital records system · Shared with the board on 1 Dec</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export</button><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add item</button></div>
    </div>
    <ul class="xz-roadmap__legend" aria-label="Themes">
      <li style="--xz-lane: var(--xz-viz-1)">Patients</li>
      <li style="--xz-lane: var(--xz-viz-2)">Billing</li>
      <li style="--xz-lane: var(--xz-viz-3)">Lab</li>
      <li style="--xz-lane: var(--xz-viz-5)">Compliance</li>
    </ul>
    <div class="xz-board xz-roadmap" role="group" aria-label="Roadmap by quarter">
      <section class="xz-board__column"><div class="xz-board__head"><h2 id="rp-q4">Oct to Dec<span class="xz-roadmap__when">This quarter</span></h2><span class="xz-board__count">3</span></div>
        <ul class="xz-board__list" data-xz-sortable="hospital-roadmap" aria-labelledby="rp-q4">
          <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-1)"><span class="xz-roadmap__theme">Patients</span><p class="xz-board__title">Discharge summary in Hindi and Marathi</p><div class="xz-progress" role="progressbar" aria-label="Discharge summary progress" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 90%"><div class="xz-progress__bar"></div></div><div class="xz-board__meta"><span>90%</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Pooja Deshmukh">PD</span></div></li>
          <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-2)"><span class="xz-roadmap__theme">Billing</span><p class="xz-board__title">Cashless claims with insurers</p><div class="xz-progress" role="progressbar" aria-label="Cashless claims progress" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 40%"><div class="xz-progress__bar"></div></div><div class="xz-board__meta"><span>40%</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Manoj Tiwari">MT</span></div></li>
          <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-5)"><span class="xz-roadmap__theme">Compliance</span><p class="xz-board__title">Health ID on every record</p><div class="xz-progress" role="progressbar" aria-label="Health ID progress" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 65%"><div class="xz-progress__bar"></div></div><div class="xz-board__meta"><span>65%</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Ayesha Siddiqui">AS</span></div></li>
        </ul></section>
      <section class="xz-board__column"><div class="xz-board__head"><h2 id="rp-q1">Jan to Mar<span class="xz-roadmap__when">Next quarter</span></h2><span class="xz-board__count">2</span></div>
        <ul class="xz-board__list" data-xz-sortable="hospital-roadmap" aria-labelledby="rp-q1">
          <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-3)"><span class="xz-roadmap__theme">Lab</span><p class="xz-board__title">Reports on the patient's phone</p><div class="xz-board__meta"><span>Planned</span></div></li>
          <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-1)"><span class="xz-roadmap__theme">Patients</span><p class="xz-board__title">Book a bed from the emergency desk</p><div class="xz-board__meta"><span>Planned</span></div></li>
        </ul></section>
      <section class="xz-board__column"><div class="xz-board__head"><h2 id="rp-q2">Apr to Jun<span class="xz-roadmap__when">Later</span></h2><span class="xz-board__count">1</span></div>
        <ul class="xz-board__list" data-xz-sortable="hospital-roadmap" aria-labelledby="rp-q2">
          <li class="xz-board__card xz-roadmap__card" style="--xz-lane: var(--xz-viz-2)"><span class="xz-roadmap__theme">Billing</span><p class="xz-board__title">One bill for a family's visits</p><div class="xz-board__meta"><span>Idea</span></div></li>
        </ul></section>
      <section class="xz-board__column"><div class="xz-board__head"><h2 id="rp-done">Shipped<span class="xz-roadmap__when">Since July</span></h2><span class="xz-board__count">1</span></div>
        <ul class="xz-board__list" data-xz-sortable="hospital-roadmap" aria-labelledby="rp-done">
          <li class="xz-board__card xz-roadmap__card is-shipped" style="--xz-lane: var(--xz-viz-3)"><span class="xz-roadmap__theme">Lab</span><p class="xz-board__title">Barcode on every sample</p><div class="xz-board__meta"><span class="xz-badge xz-badge--success">Shipped</span></div></li>
        </ul></section>
    </div>
  </div>
</div>
```

**Built from** [roadmap](https://xsenze-ui.vercel.app/docs/components/roadmap.html), [board](https://xsenze-ui.vercel.app/docs/components/board.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/projects.html). It needs the main files, the [data file](https://xsenze-ui.vercel.app/docs/components/board.html) and the [work file](https://xsenze-ui.vercel.app/docs/components/task-panel.html).
