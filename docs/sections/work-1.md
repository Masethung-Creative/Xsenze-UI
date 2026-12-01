# Work 1

Sections › Work and projects. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/work-1.html

Selected work on a curved screen: a numbered list of projects on one side, and the picture of the chosen one on a bulging glass screen that glitches as it changes.

```html
<section class="pf-section" id="work" aria-labelledby="pf-work">
  <div class="xz-showcase" data-xz-showcase data-xz-autoplay="6000">
    <nav aria-labelledby="pf-work">
      <h2 class="xz-index__title" id="pf-work">Selected work</h2>
      <ol class="xz-index">
        <li><button class="xz-index__item" type="button" aria-pressed="true" aria-controls="pf-s1">Night school</button></li>
        <li><button class="xz-index__item" type="button" aria-pressed="false" aria-controls="pf-s2">Old town walks</button></li>
        <li><button class="xz-index__item" type="button" aria-pressed="false" aria-controls="pf-s3">Electronics lab</button></li>
        <li><button class="xz-index__item" type="button" aria-pressed="false" aria-controls="pf-s4">Garden quarter</button></li>
      </ol>
    </nav>
    <div class="xz-showcase__screen xz-crt xz-crt--curve" data-xz-glitch="manual">
      <figure class="xz-showcase__slide is-current" id="pf-s1"><img src="../docs/assets/photos/night-street.jpg" alt="A street under neon signs"><figcaption>Night school · Website and timetable</figcaption></figure>
      <figure class="xz-showcase__slide" id="pf-s2"><img src="../docs/assets/photos/alley.jpg" alt="A stone alley at night"><figcaption>Old town walks · Booking site</figcaption></figure>
      <figure class="xz-showcase__slide" id="pf-s3"><img src="../docs/assets/photos/circuit.jpg" alt="A hand-etched circuit board"><figcaption>Electronics lab · Course pages</figcaption></figure>
      <figure class="xz-showcase__slide" id="pf-s4"><img src="../docs/assets/photos/lane.jpg" alt="A tree-lined lane at night"><figcaption>Garden quarter · Residents' app</figcaption></figure>
    </div>
  </div>
</section>
```

**Built from** [showcase](https://xsenze-ui.vercel.app/docs/effects/showcase.html), [index menu](https://xsenze-ui.vercel.app/docs/components/index-menu.html), [old-TV screen](https://xsenze-ui.vercel.app/docs/effects/crt.html).

From the [studio portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio). It needs the [effects file](https://xsenze-ui.vercel.app/docs/effects/add-effects.html) as well as the main files, and the page's own few lines of layout in its `<style>`.
