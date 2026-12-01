# Projects 1

Sections › Work and projects. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/projects-1.html

Every project on a strip seen through a wide lens, with filters by kind and a switch to a grid whose pictures roll away as it scrolls.

```html
<section class="pf-section pf-projects" id="projects" aria-labelledby="pf-projects">
  <h2 class="xz-sr-only" id="pf-projects">All projects</h2>
<div class="xz-strip" data-xz-strip aria-labelledby="pf-projects" style="--xz-strip-height: min(44rem, 80svh)">
  <div class="xz-strip__bar">
    <div class="xz-strip__group" role="group" aria-label="Show">
      <button type="button" data-xz-filter="all" aria-pressed="true">All</button>
      <button type="button" data-xz-filter="web" aria-pressed="false">Web</button>
      <button type="button" data-xz-filter="motion" aria-pressed="false">Motion</button>
    </div>
    <div class="xz-strip__group" role="group" aria-label="View">
      <button type="button" data-xz-view="strip" aria-pressed="true"><i data-xz-icon="columns-3" data-size="sm"></i><span class="xz-sr-only">As a strip</span></button>
      <button type="button" data-xz-view="grid" aria-pressed="false"><i data-xz-icon="layout-grid" data-size="sm"></i><span class="xz-sr-only">As a grid</span></button>
    </div>
  </div>
  <div class="xz-strip__stage">
  <ul class="xz-strip__list">
    <li data-kind="web"><a href="project.html?p=1"><img src="../docs/assets/photos/night-street.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="../docs/assets/photos/lane.jpg" alt="" loading="lazy"><span class="xz-strip__title">Night school</span><span class="xz-strip__sub">Website and timetable</span></a></li>
    <li data-kind="web"><a href="project.html?p=2"><img src="../docs/assets/photos/lantern-alley.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="../docs/assets/photos/alley.jpg" alt="" loading="lazy"><span class="xz-strip__title">Lantern lane</span><span class="xz-strip__sub">Restaurant booking</span></a></li>
    <li data-kind="motion"><a href="project.html?p=3"><img src="../docs/assets/photos/circuit.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="../docs/assets/photos/apartment.jpg" alt="" loading="lazy"><span class="xz-strip__title">Electronics lab</span><span class="xz-strip__sub">Course film</span></a></li>
    <li data-kind="web"><a href="project.html?p=4"><img src="../docs/assets/photos/alley.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="../docs/assets/photos/lantern-alley.jpg" alt="" loading="lazy"><span class="xz-strip__title">Old town walks</span><span class="xz-strip__sub">Booking site</span></a></li>
    <li data-kind="motion"><a href="project.html?p=5"><img src="../docs/assets/photos/bust.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="../docs/assets/photos/circuit.jpg" alt="" loading="lazy"><span class="xz-strip__title">Museum night</span><span class="xz-strip__sub">Opening titles</span></a></li>
    <li data-kind="web"><a href="project.html?p=6"><img src="../docs/assets/photos/lane.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="../docs/assets/photos/night-street.jpg" alt="" loading="lazy"><span class="xz-strip__title">Garden quarter</span><span class="xz-strip__sub">Residents' app</span></a></li>
    <li data-kind="motion"><a href="project.html?p=7"><img src="../docs/assets/photos/apartment.jpg" alt="" loading="lazy"><img class="xz-strip__peek" src="../docs/assets/photos/bust.jpg" alt="" loading="lazy"><span class="xz-strip__title">Brick house</span><span class="xz-strip__sub">Show reel</span></a></li>
  </ul>
  </div>
</div>
</section>
```

**Built from** [project strip](https://xsenze-ui.vercel.app/docs/effects/strip.html), [roll-away pictures](https://xsenze-ui.vercel.app/docs/effects/roll.html).

From the [studio portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio). It needs the [effects file](https://xsenze-ui.vercel.app/docs/effects/add-effects.html) as well as the main files, and the page's own few lines of layout in its `<style>`.
