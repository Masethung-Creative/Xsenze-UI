# Navigation 1

Sections › Navigation. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/navigation-1.html

A bar that sits over the hero and turns frosted as the page scrolls, with a reading-progress line, a motion button and a theme button. On phones its links fold away and the actions stay.

```html
<div data-xz-scroll-progress></div>
<header class="xz-navbar xz-navbar--overlay" data-xz-navbar="adapt">
  <a class="xz-logo" href="#top">Xsenze</a>
  <nav aria-label="Main">
    <ul class="xz-navbar__nav">
      <li><a class="xz-navbar__link" href="#modules">Modules</a></li>
      <li><a class="xz-navbar__link" href="#why">Why Xsenze</a></li>
      <li><a class="xz-navbar__link" href="#pricing">Pricing</a></li>
      <li><a class="xz-navbar__link" href="#customers">Customers</a></li>
    </ul>
  </nav>
  <span class="xz-navbar__spacer"></span>
  <div class="xz-navbar__actions">
    <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-motion-toggle aria-label="Pause animations" data-xz-tooltip="Pause animations" data-xz-tooltip-place="bottom"><i data-xz-icon="pause"></i></button>
    <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-theme-toggle aria-label="Switch between light and dark theme" data-xz-tooltip="Switch theme" data-xz-tooltip-place="bottom"><i data-xz-icon="moon"></i></button>
    <a class="xz-btn xz-btn--ghost xz-hide-mobile" href="./login.html">Sign in</a>
    <a class="xz-btn xz-btn--primary" href="./signup.html">Start free</a>
  </div>
</header>
```

**Built from** [overlay navbar](https://xsenze-ui.vercel.app/docs/blocks.html#navbar), [scroll progress](https://xsenze-ui.vercel.app/docs/blocks.html#progress), [motion button](https://xsenze-ui.vercel.app/docs/blocks.html#motion-button), [buttons](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [landing page template](https://xsenze-ui.vercel.app/docs/templates.html#landing). Copy it from the Code view and paste it into your page; it needs only the main files.
