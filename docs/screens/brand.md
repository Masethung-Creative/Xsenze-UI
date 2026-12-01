# Brand panel

App screens › Settings and admin. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/brand.html

A logo, a brand colour with its shades, and the institute code and UPI id.

```html
<section class="xz-panel" aria-labelledby="st-brand">
  <header class="xz-panel__head"><i data-xz-icon="palette" data-size="sm"></i><h2 class="xz-panel__title" id="st-brand">Brand</h2></header>
  <label class="xz-filefield" data-xz-filefield><span class="xz-filefield__label" id="st-logo-label">Logo</span><span class="xz-filefield__name" id="st-logo-name">saffron-logo.svg</span><span class="xz-filefield__btn" aria-hidden="true">Change</span><input type="file" name="logo" accept="image/png, image/svg+xml" aria-labelledby="st-logo-label" aria-describedby="st-logo-name"></label>
  <div class="xz-panel__row">
    <label for="st-colour">Brand colour</label>
    <div class="xz-colorfield" data-xz-color id="st-colour-field"><input type="color" value="#db5200" aria-label="Pick the brand colour"><input class="xz-input" id="st-colour" name="brand_colour" value="#DB5200" spellcheck="false" autocomplete="off"></div>
  </div>
  <div data-xz-shades="#db5200" data-xz-shades-for="#st-colour-field" aria-label="Shades of the brand colour"></div>
  <div class="xz-valueline"><span class="xz-valueline__label">Code</span><code class="xz-valueline__value">SLI-BLR-0042</code><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-copy="SLI-BLR-0042" aria-label="Copy institute code"><i data-xz-icon="copy" data-size="sm"></i></button></div>
  <div class="xz-valueline"><span class="xz-valueline__label">UPI</span><code class="xz-valueline__value">saffron.fees@upi</code><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-copy="saffron.fees@upi" aria-label="Copy UPI ID"><i data-xz-icon="copy" data-size="sm"></i></button></div>
</section>
```

**Built from** [panel](https://xsenze-ui.vercel.app/docs/tools/panel.html), [colour field and shades](https://xsenze-ui.vercel.app/docs/tools/colour.html).

From the [settings template](https://xsenze-ui.vercel.app/docs/templates.html#tool-screens). It needs the [tools files](https://xsenze-ui.vercel.app/docs/tools/add-tools.html) as well as the main files.
