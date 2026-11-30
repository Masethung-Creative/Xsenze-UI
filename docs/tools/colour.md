# Colour

Tools › Colour, maths and text. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/colour.html

For brand colours, themes and anything people colour in: a field that takes any colour, swatches, shades worked out from one colour, a contrast check and a full picker. The maths runs in OKLCH, so shades step evenly to the eye.

## Colour field

> See also: Part of the [inputs family](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--family): every input side by side.

A swatch that opens the system picker, a box that takes any CSS colour (hex, `rgb()`, `hsl()`, `oklch()` or a name) and, in browsers that have one, an eyedropper. Set the value it writes with `data-xz-color="oklch"`.

```html
<div class="xz-field" style="flex: 1 1 16rem; max-width: 20rem">
  <label class="xz-label" for="cf-brand">Brand colour</label>
  <div class="xz-colorfield" data-xz-color id="cf-brand-wrap"><input type="color" value="#ff6300" aria-label="Pick the brand colour"><input class="xz-input" id="cf-brand" name="brand" value="#FF6300" spellcheck="false" autocomplete="off"></div>
</div>
<div class="xz-field" style="flex: 1 1 16rem; max-width: 20rem">
  <label class="xz-label" for="cf-ink">Certificate ink</label>
  <div class="xz-colorfield" data-xz-color="oklch"><input type="color" value="#1e3a8a" aria-label="Pick the ink colour"><input class="xz-input" id="cf-ink" name="ink" value="oklch(37.9% 0.138 265.5)" spellcheck="false" autocomplete="off"></div>
</div>
```

## Swatches

Colours side by side; each one copies its value. The script picks black or white text for each, whichever reads better.

```html
<ul class="xz-swatches" aria-label="Batch colours" style="max-width: 36rem">
  <li><button class="xz-swatch" type="button" style="--xz-swatch: #db5200" data-xz-copy="#DB5200"><span class="xz-swatch__name">B-12</span><span>#DB5200</span></button></li>
  <li><button class="xz-swatch" type="button" style="--xz-swatch: #2563eb" data-xz-copy="#2563EB"><span class="xz-swatch__name">B-13</span><span>#2563EB</span></button></li>
  <li><button class="xz-swatch" type="button" style="--xz-swatch: #16a34a" data-xz-copy="#16A34A"><span class="xz-swatch__name">B-14</span><span>#16A34A</span></button></li>
  <li><button class="xz-swatch" type="button" style="--xz-swatch: #facc15" data-xz-copy="#FACC15"><span class="xz-swatch__name">B-15</span><span>#FACC15</span></button></li>
  <li><button class="xz-swatch" type="button" style="--xz-swatch: #9333ea" data-xz-copy="#9333EA"><span class="xz-swatch__name">B-16</span><span>#9333EA</span></button></li>
</ul>
```

## Shades

Eleven steps from 50 to 950 worked out from one colour, with the colour itself marked at its step. This one follows the brand colour field above; the hue fader turns the whole set.

```html
<div data-xz-shades="#ff6300" data-xz-shades-for="#cf-brand-wrap" aria-label="Shades of the brand colour" style="max-width: 44rem">
  <div class="xz-panel__row"><label for="sh-hue">Hue</label><input class="xz-slider xz-slider--fader" id="sh-hue" type="range" min="0" max="360" data-xz-shades-hue data-xz-suffix="°"><output class="xz-panel__value" for="sh-hue"></output></div>
</div>
```

## Contrast check

Text on a background, the WCAG contrast ratio, and the levels it passes. Body text needs AA (4.5 to 1); large text and parts of the interface need 3 to 1. White on this orange passes for large text only.

```html
<div class="xz-contrast" data-xz-contrast style="max-width: 36rem">
  <div class="xz-contrast__sample"><span class="xz-contrast__aa" aria-hidden="true">Aa</span><p class="xz-contrast__ratio"><strong>4.02</strong><small> : 1</small></p></div>
  <div class="xz-contrast__fields">
    <div><label class="xz-label" for="ct-text">Text</label><div class="xz-colorfield" data-xz-color><input type="color" value="#ffffff" aria-label="Pick the text colour"><input class="xz-input" id="ct-text" value="#FFFFFF" spellcheck="false" autocomplete="off"></div></div>
    <div><label class="xz-label" for="ct-bg">Background</label><div class="xz-colorfield" data-xz-color><input type="color" value="#db5200" aria-label="Pick the background colour"><input class="xz-input" id="ct-bg" value="#DB5200" spellcheck="false" autocomplete="off"></div></div>
  </div>
  <ul class="xz-contrast__marks"><li>WCAG 2.2</li><li data-level="3">AA large text</li><li data-level="4.5">AA</li><li data-level="7">AAA</li></ul>
</div>
```

## Colour picker

A model (RGB, HSL or OKLCH), a fader for each channel with its number, and every notation to copy. The swatch at the top opens the system picker. The form sends the colour as hex, from the colour input's `name`.

```html
<div data-xz-colorpicker data-xz-model="oklch" style="max-width: 30rem">
  <input type="color" name="theme" value="#2563eb" aria-label="Theme colour">
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-color` | Colour field: around a colour input and a text input. The value (`hex`, `rgb`, `hsl`, `oklch`) sets the notation it writes; hex unless set. |
| `xz:color` | Fires from colour fields and pickers, with `hex`, `rgb`, `hsl`, `oklch` and `color` (the channels). |
| `element.xzColor` | `get()` and `set('#2563eb')`. |
| `xz-swatches`, `xz-swatch` | A list of buttons, each with `--xz-swatch` and `data-xz-copy`. `__name` for a name; `is-base` marks one; `xz-swatches--tall` stands the words on end. |
| `data-xz-shades="#ff6300"` | Draws eleven shades. `data-xz-shades-for="#field"` follows a colour field; a range input with `data-xz-shades-hue` inside turns the hue. Fires `xz:shades`; `element.xzShades.set(colour)`. |
| `data-xz-contrast` | Around two colour fields, text first, then background. Fills `__ratio strong`, colours `__sample`, and marks each `[data-level]` as passing or failing in words too. Fires `xz:contrast` with `ratio` and `pass`. |
| `data-xz-colorpicker` | Around a colour input. `data-xz-model` picks the first model; OKLCH unless set. `element.xzColorpicker` has `get()` and `set()`. |
| `Xsenze.tools.color` | `parse()`, `toHex()`, `toOklch()`, `fromOklch()`, `toHsl()`, `contrast(a, b)`, `readable(c)`, `shades(c)` and `formats`. |
