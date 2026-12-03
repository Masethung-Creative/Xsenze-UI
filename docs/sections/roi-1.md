# Savings calculator 1

Sections › Product company. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/roi-1.html

Three sliders for a customer's own numbers and what they would save, updated as the sliders move. The sums are a short script in the section, easy to change.

```html
<section class="xz-band" aria-labelledby="roi-1-title">
  <div class="xz-container">
    <header class="xz-band__header">
      <p class="xz-overline">Savings calculator</p>
      <h2 class="xz-band__title" id="roi-1-title">What it saves <em>your office.</em></h2>
      <p class="xz-band__lead">Move the sliders to your numbers. Estimates use what our schools saved in their first term.</p>
    </header>
    <div class="xz-grid" style="align-items: start" id="roi-1">
      <form class="xz-card xz-col-12 xz-col-lg-7" onsubmit="return false">
        <div class="xz-card__body xz-stack xz-gap-6">
          <div class="xz-field"><label class="xz-label" for="roi-students">Students <output for="roi-students" class="xz-text-muted" data-roi-show="students"></output></label><input class="xz-slider" id="roi-students" name="students" type="range" min="100" max="5000" step="100" value="1200"></div>
          <div class="xz-field"><label class="xz-label" for="roi-hours">Office hours a month on fees and attendance <output for="roi-hours" class="xz-text-muted" data-roi-show="hours"></output></label><input class="xz-slider" id="roi-hours" name="hours" type="range" min="10" max="300" step="5" value="120"></div>
          <div class="xz-field"><label class="xz-label" for="roi-rate">Cost of an office hour, in ₹ <output for="roi-rate" class="xz-text-muted" data-roi-show="rate"></output></label><input class="xz-slider" id="roi-rate" name="rate" type="range" min="100" max="1000" step="50" value="300"></div>
        </div>
      </form>
      <div class="xz-card xz-card--raised xz-col-12 xz-col-lg-5" aria-live="polite">
        <div class="xz-card__body xz-stack xz-gap-4">
          <div class="xz-stat"><div class="xz-stat__label">Hours saved a month</div><div class="xz-stat__value" data-roi-out="saved">84</div></div>
          <div class="xz-stat"><div class="xz-stat__label">Saved a year</div><div class="xz-stat__value" data-roi-out="money">₹3,02,400</div></div>
          <div class="xz-stat"><div class="xz-stat__label">The plan pays for itself in</div><div class="xz-stat__value" data-roi-out="payback">10 months</div></div>
          <a class="xz-btn xz-btn--primary xz-btn--block" href="#">Book a demo with these numbers</a>
        </div>
      </div>
    </div>
  </div>
  <script>
  {
    // Savings: 70% of the office hours go, at the hour's cost; the plan costs ₹18 a student a month.
    const box = document.getElementById('roi-1');
    const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
    const run = () => {
      const v = (name) => Number(box.querySelector(`[name="${name}"]`).value);
      const saved = v('hours') * 0.7;
      const money = saved * v('rate') * 12;
      const plan = v('students') * 18 * 12;
      box.querySelector('[data-roi-show="students"]').textContent = v('students').toLocaleString('en-IN');
      box.querySelector('[data-roi-show="hours"]').textContent = v('hours');
      box.querySelector('[data-roi-show="rate"]').textContent = inr(v('rate'));
      box.querySelector('[data-roi-out="saved"]').textContent = Math.round(saved);
      box.querySelector('[data-roi-out="money"]').textContent = inr(money);
      box.querySelector('[data-roi-out="payback"]').textContent = money > 0 ? `${Math.max(1, Math.ceil((plan / money) * 12))} months` : '–';
    };
    box.addEventListener('input', run);
    run();
  }
  </script>
</section>
```

**Built from** [sliders](https://xsenze-ui.vercel.app/docs/forms/slider.html), [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/product.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files, and the short script inside it.
