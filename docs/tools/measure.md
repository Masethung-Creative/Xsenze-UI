# Measure and paper

Tools › Print. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/measure.html

For print set-ups and previews: certificates, report cards, ID cards and slides.

## Measure lines

Width and height lines around a box. Set the box's shape with `--xz-ratio`.

```html
<figure class="xz-measure xz-measure--fit" style="--xz-measure-width: 17rem">
  <span class="xz-measure__x">85.6 mm</span>
  <span class="xz-measure__y"><span>54 mm</span></span>
  <div class="xz-measure__box" style="--xz-ratio: 85.6 / 54; justify-items: start; padding: var(--xz-space-3); text-align: start">
    <span class="xz-avatar xz-avatar--accent" aria-hidden="true">AI</span>
    <span class="xz-small"><strong>Ananya Iyer</strong><br><span class="xz-text-muted">Batch B-14 · Roll 23</span></span>
  </div>
</figure>
```

## Paper size

Size and orientation choices that reshape the preview and fill in the sizes. It knows A3, A4, A5, Letter, Legal and ID card; give any other choice `data-mm="100x150"`. The stage keeps one size: the page is fitted inside it and changes shape smoothly, so nothing around it moves.

```html
<section class="xz-panel xz-paper" data-xz-paper aria-labelledby="pp-title" style="flex: 0 1 26rem">
  <header class="xz-panel__head"><i data-xz-icon="ruler" data-size="sm"></i><h4 class="xz-panel__title" id="pp-title">Certificate paper</h4></header>
  <div class="xz-paper__stage">
    <figure class="xz-measure">
      <span class="xz-measure__x">210 mm</span>
      <span class="xz-measure__y"><span>297 mm</span></span>
      <div class="xz-measure__box" style="--xz-ratio: 210 / 297"><i data-xz-icon="award" data-size="xl"></i></div>
    </figure>
  </div>
  <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-label="Paper size">
    <label><input type="radio" name="pp-size" value="A5"><span>A5</span></label>
    <label><input type="radio" name="pp-size" value="A4" checked><span>A4</span></label>
    <label><input type="radio" name="pp-size" value="A3"><span>A3</span></label>
    <label><input type="radio" name="pp-size" value="Letter"><span>Letter</span></label>
  </div>
  <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-label="Orientation">
    <label><input type="radio" name="pp-turn" value="portrait" checked><span>Portrait</span></label>
    <label><input type="radio" name="pp-turn" value="landscape"><span>Landscape</span></label>
  </div>
  <div class="xz-panel__cells">
    <div class="xz-panel__row"><span>Width</span><output class="xz-panel__value" data-xz-paper-out="width">210 mm</output></div>
    <div class="xz-panel__row"><span>Height</span><output class="xz-panel__value" data-xz-paper-out="height">297 mm</output></div>
  </div>
  <p class="xz-panel__foot">On screen: <span data-xz-paper-out="pixels">794 × 1123 px</span> at 96 dpi</p>
</section>
```

## Page strip

Thumbnails of pages to pick from. It is built on radio buttons, so it needs no script and the arrow keys move along it.

```html
<fieldset class="xz-pagestrip" style="max-width: 36rem; background: var(--xz-surface-2); border-radius: var(--xz-radius-surface)">
  <legend>Certificate pages</legend>
  <label class="xz-pagestrip__page" style="--xz-page-width: 7.5rem"><input type="radio" name="ps-page" value="front" checked><span class="xz-pagestrip__sheet" style="--xz-ratio: 297 / 210"><img src="media/cover-campus.svg" alt=""></span><span class="xz-pagestrip__num">1</span><span class="xz-pagestrip__caption">Front</span></label>
  <label class="xz-pagestrip__page" style="--xz-page-width: 7.5rem"><input type="radio" name="ps-page" value="back"><span class="xz-pagestrip__sheet" style="--xz-ratio: 297 / 210">Back</span><span class="xz-pagestrip__num">2</span><span class="xz-pagestrip__caption">Back</span></label>
  <label class="xz-pagestrip__page"><input type="radio" name="ps-page" value="marks"><span class="xz-pagestrip__sheet xz-pagestrip__sheet--stack">3 pages</span><span class="xz-pagestrip__num">3–5</span><span class="xz-pagestrip__caption">Marks sheets</span></label>
  <label class="xz-pagestrip__page" style="--xz-page-width: 7.5rem"><input type="radio" name="ps-page" value="id"><span class="xz-pagestrip__sheet" style="--xz-ratio: 85.6 / 54">ID</span><span class="xz-pagestrip__num">6</span><span class="xz-pagestrip__caption">ID card</span></label>
</fieldset>
```

## Stage

A preview area with a bar for its name and size. `--checker` shows the transparent parts of a picture.

```html
<figure class="xz-stage" style="flex: 0 1 24rem">
  <figcaption class="xz-stage__bar"><span>School logo</span><span class="xz-stage__size">512 × 512</span></figcaption>
  <div class="xz-stage__view xz-stage__view--checker" style="--xz-ratio: 16 / 9"><img src="../dist/brand/logo.svg" alt="Xsenze logo" style="width: 45%"></div>
</figure>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-measure` | A `figure` with `__x` (the width label), `__y` (a `span` inside holds the height label) and `__box`. `--fit` centres it at `--xz-measure-width`. |
| `data-xz-paper` | Around radio buttons for the size (value `A4`, or `data-mm="100x150"`) and the orientation (`portrait`, `landscape`), and an `xz-measure` to reshape. |
| `data-xz-paper-out` | `width`, `height` (in mm), `pixels` (at 96 dpi) or `name`: filled in as the choice changes. |
| `xz:paper` | Fires on a change, with `size`, `orientation`, `mm` and `px`. |
| `xz-paper__stage` | Holds the `xz-measure`. It keeps its height (`--xz-paper-stage`) and the script fits the page inside it. Set `--xz-paper-scale` on it to draw the page smaller, as a zoom. |
| `element.xzPaper` | `fit()` fits the page again after you change the stage's size or `--xz-paper-scale`; `update()` reads the choices again. |
| `xz-pagestrip` | A `fieldset` with a `legend` (read by screen readers only) and a `label.xz-pagestrip__page` per page holding a radio, `__sheet`, `__num` and `__caption`. `__sheet--stack` shows several pages. |
| `xz-stage` | `__bar` with the name and `__size`, then `__view` (`--checker`, `--fill`) shaped by `--xz-ratio`. |
