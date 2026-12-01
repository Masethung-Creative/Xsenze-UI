# Hero 2

Sections › Hero. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/hero-2.html

A full-screen portrait built from small cubes on an old-TV screen, with a glitching headline, a short line and a hint to scroll.

```html
<section class="pf-hero xz-crt xz-crt--cover xz-crt--tape" data-xz-voxels="portrait" aria-labelledby="pf-title">
  <img src="../docs/assets/photos/bust.jpg" alt="">
  <div class="xz-crt__over">
    <div>
      <p class="xz-overline" style="margin: 0 0 var(--xz-space-3)">Independent design and code</p>
      <h1 class="pf-hero-title xz-crt--fringe" id="pf-title" data-xz-glitch="auto">Websites people<br>remember</h1>
    </div>
    <p class="pf-hero__lead">A small studio building fast, memorable websites for founders and artists</p>
    <a class="pf-hint" href="#projects">Scroll to see the work<i data-xz-icon="arrow-down" data-size="sm"></i></a>
  </div>
</section>
```

**Built from** [voxel portrait](https://xsenze-ui.vercel.app/docs/effects/voxels-portrait.html), [old-TV screen](https://xsenze-ui.vercel.app/docs/effects/crt.html), [glitch](https://xsenze-ui.vercel.app/docs/effects/glitch.html).

From the [studio portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio). It needs the [effects file](https://xsenze-ui.vercel.app/docs/effects/add-effects.html) as well as the main files, and the page's own few lines of layout in its `<style>`.
