# Navigation 2

Sections › Navigation. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/navigation-2.html

A thin bar for a studio site over dark pictures: the name on the left, and on the right a "Let's talk" link with a live dot and a Menu word that opens the full-screen menu.

```html
<header class="pf-bar">
  <a class="pf-name" href="#main">Xsenze Studio</a>
  <div class="pf-actions">
    <a class="xz-closeword pf-talk" href="#contact">Let's talk<span class="xz-livedot" aria-hidden="true"></span><span class="xz-sr-only">, taking new work</span></a>
    <button class="xz-closeword" type="button" data-xz-open="#pf-menu">Menu<i data-xz-icon="menu" data-size="sm"></i></button>
  </div>
</header>
```

**Built from** [live dot](https://xsenze-ui.vercel.app/docs/components/live-dot.html), [close words](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [studio portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio). It needs the [effects file](https://xsenze-ui.vercel.app/docs/effects/add-effects.html) as well as the main files, and the page's own few lines of layout in its `<style>`.
