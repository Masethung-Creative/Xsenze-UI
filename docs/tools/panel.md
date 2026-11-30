# Panel

Tools › Layout. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/panel.html

A box of rows with hairlines between them, for settings, side inspectors and tool screens. Each row puts a label at the start and its control or value at the end, so a long list of settings still scans in one line of sight. It is CSS only.

## Rows and cells

Any child after the first gets a hairline above it. Put rows side by side in `xz-panel__cells`; on phones they stack.

```html
<section class="xz-panel" aria-labelledby="pn-appearance" style="flex: 1 1 19rem; max-width: 26rem">
  <header class="xz-panel__head">
    <i data-xz-icon="sliders-horizontal" data-size="sm"></i>
    <h4 class="xz-panel__title" id="pn-appearance">Appearance</h4>
    <div class="xz-panel__tools"><a class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" href="#panel--rows" aria-label="All appearance settings" data-xz-tooltip="All settings"><i data-xz-icon="arrow-up-right" data-size="sm"></i></a></div>
  </header>
  <p class="xz-panel__label" id="pn-theme-label">Theme</p>
  <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-labelledby="pn-theme-label">
    <label><input type="radio" name="pn-theme" value="light"><span>Light</span></label>
    <label><input type="radio" name="pn-theme" value="dark" checked><span>Dark</span></label>
    <label><input type="radio" name="pn-theme" value="auto"><span>Auto</span></label>
  </div>
  <div class="xz-panel__row">
    <label for="pn-size">Text size</label>
    <input class="xz-slider xz-slider--fader" id="pn-size" type="range" min="12" max="20" value="15" data-xz-suffix=" px">
    <output class="xz-panel__value" for="pn-size">15 px</output>
  </div>
  <label class="xz-panel__row xz-toggle"><span><span class="xz-panel__key">Motion</span><span class="xz-panel__hint">Moving parts on landing pages</span></span><input type="checkbox" role="switch" checked></label>
  <label class="xz-panel__row xz-toggle"><span class="xz-panel__key">Sounds</span><input type="checkbox" role="switch"></label>
  <div class="xz-panel__row">
    <label for="pn-lang">Language</label>
    <select class="xz-select xz-select--sm" id="pn-lang"><option>English</option><option lang="hi">हिन्दी</option><option lang="ta">தமிழ்</option></select>
  </div>
</section>
<section class="xz-panel" aria-labelledby="pn-class" style="flex: 1 1 19rem; max-width: 26rem">
  <header class="xz-panel__head"><i data-xz-icon="video" data-size="sm"></i><h4 class="xz-panel__title" id="pn-class">Live class</h4></header>
  <div class="xz-panel__cells">
    <label class="xz-panel__row xz-toggle"><span>Camera</span><input type="checkbox" role="switch" checked></label>
    <label class="xz-panel__row xz-toggle"><span>Microphone</span><input type="checkbox" role="switch"></label>
    <div class="xz-panel__row"><span>Starts</span><span class="xz-panel__value">6:30 <small>pm</small></span></div>
    <div class="xz-panel__row"><span>Length</span><span class="xz-panel__value">90 <small>min</small></span></div>
  </div>
  <div class="xz-panel__cells">
    <div class="xz-panel__row"><label class="xz-sr-only" for="pn-from">From</label><select class="xz-select xz-select--sm" id="pn-from" style="max-width: none; width: 100%"><option>Batch B-14</option><option>Batch B-15</option></select></div>
    <div class="xz-panel__row"><label class="xz-sr-only" for="pn-to">To</label><i data-xz-icon="arrow-right" data-size="sm" style="flex: none"></i><select class="xz-select xz-select--sm" id="pn-to" style="max-width: none; width: 100%"><option>Room 2</option><option>Online only</option></select></div>
  </div>
  <div class="xz-panel__row"><span>Recording</span><span class="xz-status xz-status--off">Stopped</span></div>
  <div class="xz-panel__actions">
    <button class="xz-panel__action" type="button">Test audio</button>
    <button class="xz-panel__action xz-panel__action--primary" type="button">Go live</button>
  </div>
</section>
```

## Option cells

> See also: Part of the [choices family](https://xsenze-ui.vercel.app/docs/forms/choices.html#choices--family): every choice control side by side.

A single choice that fills the width, the chosen cell solid. Use it for two to five short options; past that, use a select.

```html
<div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-label="Report period" style="max-width: 32rem">
  <label><input type="radio" name="oc-period" value="week"><span>Week</span></label>
  <label><input type="radio" name="oc-period" value="month" checked><span>Month</span></label>
  <label><input type="radio" name="oc-period" value="term"><span>Term</span></label>
  <label><input type="radio" name="oc-period" value="year"><span>Year</span></label>
</div>
```

## Fader

> See also: Part of the [sliders family](https://xsenze-ui.vercel.app/docs/forms/slider.html#slider--family): every slider side by side.

A slider drawn as a filled bar, for levels people judge by eye. The kit's slider script keeps the fill and the linked `output` up to date.

```html
<div class="xz-panel" style="max-width: 28rem">
  <div class="xz-panel__row"><label for="fd-pass">Pass mark</label><input class="xz-slider xz-slider--fader" id="fd-pass" type="range" min="0" max="100" step="5" value="60" data-xz-suffix="%"><output class="xz-panel__value" for="fd-pass">60%</output></div>
  <div class="xz-panel__row"><label for="fd-vol">Class volume</label><input class="xz-slider xz-slider--fader" id="fd-vol" type="range" min="0" max="100" value="35" data-xz-suffix="%"><output class="xz-panel__value" for="fd-vol">35%</output></div>
</div>
```

## Number field

> See also: Part of the [number inputs family](https://xsenze-ui.vercel.app/docs/forms/stepper.html#stepper--family): every number input side by side.

The kit's stepper with the unit beside the number. The `--big` form puts one large number between the buttons, for the main setting on a screen.

```html
<div class="xz-panel" style="flex: 1 1 19rem; max-width: 26rem">
  <div class="xz-panel__row">
    <label for="nf-seats">Seats</label>
    <div class="xz-stepper xz-numfield" data-xz-stepper>
      <button class="xz-stepper__btn" type="button" data-xz-step="-1" aria-label="One seat fewer"><i data-xz-icon="minus" data-size="sm"></i></button>
      <span class="xz-numfield__box"><input class="xz-numfield__input" id="nf-seats" type="number" min="1" max="120" value="40" aria-describedby="nf-seats-unit"><span class="xz-numfield__unit" id="nf-seats-unit">seats</span></span>
      <button class="xz-stepper__btn" type="button" data-xz-step="1" aria-label="One seat more"><i data-xz-icon="plus" data-size="sm"></i></button>
    </div>
  </div>
  <div class="xz-panel__row">
    <label for="nf-gap">Line spacing</label>
    <div class="xz-stepper xz-numfield" data-xz-stepper>
      <button class="xz-stepper__btn" type="button" data-xz-step="-1" aria-label="Less spacing"><i data-xz-icon="minus" data-size="sm"></i></button>
      <span class="xz-numfield__box"><input class="xz-numfield__input" id="nf-gap" type="number" min="1" max="3" step="0.5" value="1.5" aria-describedby="nf-gap-unit"><span class="xz-numfield__unit" id="nf-gap-unit">lines</span></span>
      <button class="xz-stepper__btn" type="button" data-xz-step="1" aria-label="More spacing"><i data-xz-icon="plus" data-size="sm"></i></button>
    </div>
  </div>
</div>
<div class="xz-panel" style="flex: 1 1 14rem; max-width: 18rem">
  <p class="xz-panel__label" id="nf-q-label">Questions in the test</p>
  <div class="xz-stepper xz-numfield xz-numfield--big" data-xz-stepper>
    <button class="xz-stepper__btn" type="button" data-xz-step="-1" aria-label="One question fewer"><i data-xz-icon="minus"></i></button>
    <span class="xz-numfield__box"><input class="xz-numfield__input" type="number" min="5" max="100" value="25" aria-labelledby="nf-q-label"><span class="xz-numfield__unit" aria-hidden="true">questions</span></span>
    <button class="xz-stepper__btn" type="button" data-xz-step="1" aria-label="One question more"><i data-xz-icon="plus"></i></button>
  </div>
</div>
```

## Status and value lines

> See also: Part of the [status family](https://xsenze-ui.vercel.app/docs/components/badges.html#badges--family): every status mark side by side.

A status says a state in one or two words, with a dot for a quick scan; the words carry the meaning, so it reads the same without colour. A value line shows something people copy, such as a code or a link.

```html
<div class="xz-panel" style="flex: 1 1 18rem; max-width: 24rem">
  <p class="xz-panel__label">Permissions for the test</p>
  <div class="xz-panel__row"><span>Camera</span><span class="xz-status xz-status--success">Allowed</span></div>
  <div class="xz-panel__row"><span>Microphone</span><span class="xz-status xz-status--danger">Blocked</span></div>
  <div class="xz-panel__row"><span>Screen sharing</span><span class="xz-status xz-status--off">Not asked yet</span></div>
</div>
<div class="xz-valuelines" style="flex: 1 1 18rem; max-width: 26rem">
  <div class="xz-valueline"><span class="xz-valueline__label">Batch</span><code class="xz-valueline__value">B-14-2026</code><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-copy="B-14-2026" aria-label="Copy batch code"><i data-xz-icon="copy" data-size="sm"></i></button></div>
  <div class="xz-valueline"><span class="xz-valueline__label">UPI</span><code class="xz-valueline__value">xsenze.fees@upi</code><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-copy="xsenze.fees@upi" aria-label="Copy UPI ID"><i data-xz-icon="copy" data-size="sm"></i></button></div>
  <div class="xz-valueline xz-valueline--stack"><span class="xz-valueline__label">Join link</span><code class="xz-valueline__value">https://meet.example.com/b14-pivot-tables</code><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-copy="https://meet.example.com/b14-pivot-tables" aria-label="Copy join link"><i data-xz-icon="copy" data-size="sm"></i></button></div>
</div>
```

## File field

> See also: Part of the [upload family](https://xsenze-ui.vercel.app/docs/forms/upload.html#upload--family): every way to add a file.

A compact file picker for one setting, such as a logo or a signature. Until the script runs, the browser's own file input shows; after, the row shows the file's name.

```html
<div class="xz-panel" style="max-width: 26rem">
  <label class="xz-filefield" data-xz-filefield><span class="xz-filefield__label" id="ff-logo-label">School logo</span><span class="xz-filefield__name" id="ff-logo-name">None</span><span class="xz-filefield__btn" aria-hidden="true">Choose</span><input type="file" name="logo" accept="image/png, image/svg+xml" aria-labelledby="ff-logo-label" aria-describedby="ff-logo-name"></label>
  <label class="xz-filefield" data-xz-filefield><span class="xz-filefield__label" id="ff-sign-label">Principal's signature</span><span class="xz-filefield__name" id="ff-sign-name">None</span><span class="xz-filefield__btn" aria-hidden="true">Choose</span><input type="file" name="signature" accept="image/*" aria-labelledby="ff-sign-label" aria-describedby="ff-sign-name"></label>
</div>
```

## Actions, stages and empty rows

Actions fill the panel's last row; give the main one `--primary`. A stage holds a preview or a readout. An empty row says what will appear, and how.

```html
<section class="xz-panel" aria-labelledby="pn-waitlist" style="flex: 1 1 18rem; max-width: 24rem">
  <header class="xz-panel__head"><i data-xz-icon="users" data-size="sm"></i><h4 class="xz-panel__title" id="pn-waitlist">Waiting list</h4></header>
  <p class="xz-panel__empty">No one is waiting for Batch B-15 yet.</p>
  <div class="xz-panel__actions">
    <button class="xz-panel__action" type="button"><i data-xz-icon="upload" data-size="sm"></i>Import</button>
    <button class="xz-panel__action xz-panel__action--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add learner</button>
  </div>
  <p class="xz-panel__foot">Learners join from the list when a seat opens.</p>
</section>
<section class="xz-panel" aria-labelledby="pn-zoom" style="flex: 1 1 18rem; max-width: 24rem">
  <header class="xz-panel__head"><i data-xz-icon="image" data-size="sm"></i><h4 class="xz-panel__title" id="pn-zoom">Photo</h4></header>
  <div class="xz-panel__stage"><img src="media/cover-campus.svg" alt="Campus drawing" style="width: 100%; max-width: 16rem"></div>
  <div class="xz-panel__row">
    <span><span class="xz-panel__key">Zoom</span><span class="xz-panel__hint">50% to 400%</span></span>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Zoom out" data-xz-tooltip="Zoom out"><i data-xz-icon="minus" data-size="sm"></i></button>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Zoom in" data-xz-tooltip="Zoom in"><i data-xz-icon="plus" data-size="sm"></i></button>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Fit to the frame" data-xz-tooltip="Fit"><i data-xz-icon="maximize" data-size="sm"></i></button>
  </div>
</section>
```

| Class | What it does |
| --- | --- |
| `xz-panel` | The box. `--compact` for shorter rows, `--flat` for no corners or side borders, such as a full-height side panel. |
| `xz-panel__head`, `__title`, `__tools` | The title bar: an icon, the title (a heading) and small buttons or a link at the end. |
| `xz-panel__label` | A small heading row for a group of rows. |
| `xz-panel__row` | A label at the start and a control at the end. A `label` element works as a row; add `xz-toggle` to make the whole row a switch. |
| `xz-panel__key`, `__hint`, `__value` | A row's name, a line of help under it, and a value in mono at the end (an `output` for values that change). |
| `xz-panel__cells` | Rows side by side, two to a line; set `--xz-cols` for more. They stack under 480px unless you add `xz-panel__cells--keep`. |
| `xz-panel__stage` | A large area for a preview. `--plain` keeps the panel's colour. |
| `xz-panel__actions`, `__action` | A strip of full-width buttons. `--primary` for the main one, `--danger` for a risky one; `aria-pressed` for a toggle. |
| `xz-panel__empty`, `__foot` | An empty state inside the panel, and a small note at the bottom. |
| `xz-segmented--cells` | Option cells: the kit's segmented control as full-width cells. |
| `xz-slider--fader` | Fader: add to an `xz-slider`. Set `--xz-fader-track` to draw your own track. |
| `xz-numfield`, `--big` | Number field: on an `xz-stepper` with `data-xz-stepper`. Inside: `__box` holding `__input` and `__unit`. Point the input's `aria-describedby` at the unit. |
| `xz-status` | `--success`, `--warning`, `--danger`, `--info`, or `--off` for a hollow dot. |
| `xz-valueline`, `xz-valuelines` | `__label`, `__value` and a copy button with `data-xz-copy`. `--stack` puts a long value under its label. `xz-valuelines` frames a list of them. |
| `xz-filefield` + `data-xz-filefield` | A `label` with `__label`, `__name`, `__btn` and a file input. Shows the chosen file's name, or "3 files". |
