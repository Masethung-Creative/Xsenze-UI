# Goals and key results

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/goals.html

A goal and the measures that show it is being met. Each result says where it started, where it should get to and where it is now; the script fills its bar and words and works out the goal's score, coloured on track (70% and over), at risk or behind. A number field in a result is a check-in: type the new figure and the bar and score move at once.

```html
<div class="xz-grid" style="width: 100%; align-items: start">
  <section class="xz-okr xz-col-12 xz-col-lg-6" data-xz-okr aria-labelledby="okr-1">
    <div class="xz-okr__head">
      <div class="xz-okr__ring" style="--xz-score: 64%"><span class="xz-okr__score">64%</span></div>
      <div><h3 class="xz-okr__title" id="okr-1">Make store pickup the easy choice</h3><p class="xz-okr__meta">Oct to Dec 2026 · Owner: Kavitha Reddy</p></div>
      <span class="xz-okr__state">At risk</span>
    </div>
    <ul class="xz-okr__results">
      <li class="xz-okr__kr" data-start="12" data-target="50" data-value="38" data-unit="stores"><span class="xz-okr__name">Stores with same-day pickup</span><span class="xz-okr__value">38 of 50 stores</span><div class="xz-progress"><div class="xz-progress__bar"></div></div></li>
      <li class="xz-okr__kr" data-start="9" data-target="4" data-value="6" data-unit="minutes"><span class="xz-okr__name">Wait at the pickup desk</span><span class="xz-okr__value">6 minutes, aiming for 4</span><div class="xz-progress"><div class="xz-progress__bar"></div></div></li>
      <li class="xz-okr__kr" data-start="1200000" data-target="5000000" data-value="2100000" data-format="inr"><span class="xz-okr__name">Pickup orders each month</span><span class="xz-okr__value">₹21 L of ₹50 L</span><div class="xz-progress"><div class="xz-progress__bar"></div></div></li>
    </ul>
  </section>
  <section class="xz-okr xz-col-12 xz-col-lg-6" data-xz-okr aria-labelledby="okr-2">
    <div class="xz-okr__head">
      <div class="xz-okr__ring"><span class="xz-okr__score">0%</span></div>
      <div><h3 class="xz-okr__title" id="okr-2">Shorter waits in the outpatient wing</h3><p class="xz-okr__meta">This quarter · Owner: Dr. Sameer Joshi</p></div>
      <span class="xz-okr__state">On track</span>
    </div>
    <ul class="xz-okr__results">
      <li class="xz-okr__kr" data-start="35" data-target="80" data-value="71" data-format="percent"><span class="xz-okr__name">Patients seen within 20 minutes</span><span class="xz-okr__value">71% of 80%</span><div class="xz-progress"><div class="xz-progress__bar"></div></div><label class="xz-okr__checkin">This week <input class="xz-input xz-input--sm xz-okr__input" type="number" min="0" max="100" value="71" aria-label="Patients seen within 20 minutes, this week, in percent"></label></li>
      <li class="xz-okr__kr" data-start="0" data-target="6" data-value="5" data-unit="counters"><span class="xz-okr__name">Self check-in counters open</span><span class="xz-okr__value">5 of 6 counters</span><div class="xz-progress"><div class="xz-progress__bar"></div></div><label class="xz-okr__checkin">Now <input class="xz-input xz-input--sm xz-okr__input" type="number" min="0" max="6" value="5" aria-label="Self check-in counters open now"></label></li>
    </ul>
  </section>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-okr` + `data-xz-okr` | One goal. `__head` holds `__ring` (with `__score`), the title (`__title`) and `__meta`, and `__state`. |
| `__kr` + `data-start` `data-target` `data-value` | One result, with `__name`, `__value` (the words) and an `xz-progress`. A result that should go down starts higher than its target. |
| `data-format` `data-unit` | `inr` (in lakhs and crores), `percent` (values from 0 to 100) or `number`; the unit is said after the target. |
| `__checkin` + `__input` | A number field that updates the result as people type. |
| `data-tone` | Set by the script on the goal and each result: `success`, `warning` or `danger`. Write it yourself to show a goal without the script. |
| `xz:checkin` | Fires on the goal with `{ result, value, pct }` after a check-in. |

- **Accessibility:** each bar is a progress bar named after its result, the score is said with its state, and the state is written as a word next to the colour.
