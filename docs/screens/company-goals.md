# Company goals

App screens › Projects and planning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/company-goals.html

The goals for a quarter, each with its score and results; the last goal takes weekly check-ins that move its bars as people type.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Company goals</h1><p class="xz-page-header__text">October to December 2026 · Updated every Friday</p></div>
      <div class="xz-page-header__actions">
        <select class="xz-select" aria-label="Quarter" style="width: auto"><option>Oct to Dec 2026</option><option>Jul to Sep 2026</option></select>
        <button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>New goal</button>
      </div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <section class="xz-okr xz-col-12 xz-col-lg-6" data-xz-okr aria-labelledby="g-1">
        <div class="xz-okr__head"><div class="xz-okr__ring"><span class="xz-okr__score"></span></div><div><h2 class="xz-okr__title" id="g-1">Win back small restaurants</h2><p class="xz-okr__meta">Sales · Owner: Rajesh Iyer</p></div><span class="xz-okr__state"></span></div>
        <ul class="xz-okr__results">
          <li class="xz-okr__kr" data-start="410" data-target="600" data-value="532" data-unit="restaurants"><span class="xz-okr__name">Restaurants ordering every week</span><span class="xz-okr__value"></span><div class="xz-progress"><div class="xz-progress__bar"></div></div></li>
          <li class="xz-okr__kr" data-start="14" data-target="8" data-value="9" data-format="percent"><span class="xz-okr__name">Restaurants who leave in a month</span><span class="xz-okr__value"></span><div class="xz-progress"><div class="xz-progress__bar"></div></div></li>
        </ul>
      </section>
      <section class="xz-okr xz-col-12 xz-col-lg-6" data-xz-okr aria-labelledby="g-2">
        <div class="xz-okr__head"><div class="xz-okr__ring"><span class="xz-okr__score"></span></div><div><h2 class="xz-okr__title" id="g-2">Deliver fresh produce faster</h2><p class="xz-okr__meta">Operations · Owner: Sunita Rawat</p></div><span class="xz-okr__state"></span></div>
        <ul class="xz-okr__results">
          <li class="xz-okr__kr" data-start="6" data-target="3" data-value="5" data-unit="hours"><span class="xz-okr__name">Farm to kitchen</span><span class="xz-okr__value"></span><div class="xz-progress"><div class="xz-progress__bar"></div></div></li>
          <li class="xz-okr__kr" data-start="0" data-target="12" data-value="4" data-unit="cold rooms"><span class="xz-okr__name">Cold rooms in the hubs</span><span class="xz-okr__value"></span><div class="xz-progress"><div class="xz-progress__bar"></div></div></li>
          <li class="xz-okr__kr" data-start="2500000" data-target="1500000" data-value="2200000" data-format="inr"><span class="xz-okr__name">Produce thrown away each month</span><span class="xz-okr__value"></span><div class="xz-progress"><div class="xz-progress__bar"></div></div></li>
        </ul>
      </section>
      <section class="xz-okr xz-col-12 xz-col-lg-6" data-xz-okr aria-labelledby="g-3">
        <div class="xz-okr__head"><div class="xz-okr__ring"><span class="xz-okr__score"></span></div><div><h2 class="xz-okr__title" id="g-3">Happier delivery partners</h2><p class="xz-okr__meta">People · Owner: Zoya Khan</p></div><span class="xz-okr__state"></span></div>
        <ul class="xz-okr__results">
          <li class="xz-okr__kr" data-start="3.6" data-target="4.4" data-value="4.3"><span class="xz-okr__name">Partner rating of the app, out of 5</span><span class="xz-okr__value"></span><div class="xz-progress"><div class="xz-progress__bar"></div></div><label class="xz-okr__checkin">This week <input class="xz-input xz-input--sm xz-okr__input" type="number" step="0.1" min="1" max="5" value="4.3" aria-label="Partner rating this week, out of 5"></label></li>
          <li class="xz-okr__kr" data-start="0" data-target="100" data-value="88" data-format="percent"><span class="xz-okr__name">Partners paid the same day</span><span class="xz-okr__value"></span><div class="xz-progress"><div class="xz-progress__bar"></div></div><label class="xz-okr__checkin">This week <input class="xz-input xz-input--sm xz-okr__input" type="number" min="0" max="100" value="88" aria-label="Partners paid the same day this week, in percent"></label></li>
        </ul>
      </section>
    </div>
  </div>
</div>
```

**Built from** [goals and key results](https://xsenze-ui.vercel.app/docs/components/goals.html), [select](https://xsenze-ui.vercel.app/docs/forms/select.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/projects.html). It needs the main files, the [data file](https://xsenze-ui.vercel.app/docs/components/board.html) and the [work file](https://xsenze-ui.vercel.app/docs/components/task-panel.html).
