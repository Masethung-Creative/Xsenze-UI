# Appearance panel

App screens › Settings and admin. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/appearance.html

A settings panel with a theme choice in cells and rows of switches and fields, each with its label on the left.

```html
<section class="xz-panel" aria-labelledby="st-appearance">
  <header class="xz-panel__head"><i data-xz-icon="sliders-horizontal" data-size="sm"></i><h2 class="xz-panel__title" id="st-appearance">Appearance</h2></header>
  <p class="xz-panel__label" id="st-theme-label">Theme</p>
  <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-labelledby="st-theme-label" id="st-theme">
    <label><input type="radio" name="theme" value="light" checked><span>Light</span></label>
    <label><input type="radio" name="theme" value="dark"><span>Dark</span></label>
    <label><input type="radio" name="theme" value="auto"><span>Auto</span></label>
  </div>
  <div class="xz-panel__row">
    <label for="st-text">Text size</label>
    <input class="xz-slider xz-slider--fader" id="st-text" name="text_size" type="range" min="14" max="18" value="16" data-xz-suffix=" px">
    <output class="xz-panel__value" for="st-text">16 px</output>
  </div>
  <label class="xz-panel__row xz-toggle"><span><span class="xz-panel__key">Motion</span><span class="xz-panel__hint">Moving parts on the landing page</span></span><input type="checkbox" role="switch" name="motion" checked></label>
  <div class="xz-panel__row">
    <label for="st-lang">Language</label>
    <select class="xz-select xz-select--sm" id="st-lang" name="language"><option value="en">English</option><option value="hi" lang="hi">हिन्दी</option><option value="ta" lang="ta">தமிழ்</option><option value="kn" lang="kn">ಕನ್ನಡ</option></select>
  </div>
</section>
```

**Built from** [panel](https://xsenze-ui.vercel.app/docs/tools/panel.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html), [switch](https://xsenze-ui.vercel.app/docs/forms/choices.html).

From the [settings template](https://xsenze-ui.vercel.app/docs/templates.html#tool-screens). It needs the [tools files](https://xsenze-ui.vercel.app/docs/tools/add-tools.html) as well as the main files.
