# Stats 2

Sections › Numbers. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/stats-2.html

Results beside their source: a short claim with facts on one side, progress bars with counts on the other.

```html
<section class="xz-band" aria-labelledby="stats-2-title">
  <div class="xz-container">
    <div class="xz-grid" style="align-items: center">
      <div class="xz-col-12 xz-col-lg-5 xz-stack xz-gap-4">
        <p class="xz-overline">Results, batch of 2026</p>
        <h2 class="xz-h2" id="stats-2-title">What our students went on to do</h2>
        <p class="xz-text-muted">Counted six months after the course ended, from 412 students who answered out of 460.</p>
        <ul class="xz-facts"><li><b>₹4.8 L</b> median first salary</li><li><b>38</b> hiring partners</li></ul>
      </div>
      <div class="xz-col-12 xz-col-lg-7 xz-stack xz-gap-6">
        <div class="xz-stack xz-gap-2">
          <div class="xz-row xz-row--between"><span>Placed in a job</span><strong class="xz-num">86%</strong></div>
          <div class="xz-progress xz-progress--success" role="progressbar" aria-label="Placed in a job" aria-valuenow="86" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar" style="width: 86%"></div></div>
          <span class="xz-small xz-text-muted">354 of 412 students</span>
        </div>
        <div class="xz-stack xz-gap-2">
          <div class="xz-row xz-row--between"><span>Started their own work</span><strong class="xz-num">7%</strong></div>
          <div class="xz-progress" role="progressbar" aria-label="Started their own work" aria-valuenow="7" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar" style="width: 7%"></div></div>
          <span class="xz-small xz-text-muted">29 students, mostly design and video</span>
        </div>
        <div class="xz-stack xz-gap-2">
          <div class="xz-row xz-row--between"><span>Went on to further study</span><strong class="xz-num">5%</strong></div>
          <div class="xz-progress" role="progressbar" aria-label="Went on to further study" aria-valuenow="5" aria-valuemin="0" aria-valuemax="100"><div class="xz-progress__bar" style="width: 5%"></div></div>
          <span class="xz-small xz-text-muted">21 students</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Built from** [progress](https://xsenze-ui.vercel.app/docs/components/loading.html), [facts](https://xsenze-ui.vercel.app/docs/blocks.html#facts).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/stats.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
