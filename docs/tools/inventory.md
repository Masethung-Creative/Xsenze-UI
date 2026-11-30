# Inventory

Tools › Start here. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/inventory.html

Every part a full tool kit needs, and where each one lives in Xsenze. **New** parts are in the tools pack on this page. **In the kit** parts were already in the main files; follow the link to their page. A few parts are **left out**, with the reason and what to use instead.

## Layout

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Row | A label at the start, a control or value at the end | [`xz-panel__row`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--rows) | New |
| Rows | Rows stacked with hairlines between them | [`xz-panel`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--rows) | New |
| Panel heading | A small label row that names a group | [`xz-panel__label`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--rows) | New |
| Jump heading | A title bar with a link onward | [`xz-panel__head`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--rows) and `__tools` | New |
| Stage | A large area for a preview or a readout | [`xz-panel__stage`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--actions) | New |
| Empty row | "Nothing here" inside a panel | [`xz-panel__empty`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--actions) | New |
| Action grid | Full-width buttons in cells, and icon actions in a row | [`xz-panel__actions`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--actions) | New |
| Level bar | A thin bar for a level inside a row | [`meter.xz-meter`](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--meter) | New |
| Split | Two panes with a handle to resize them | [`data-xz-split`](https://xsenze-ui.vercel.app/docs/tools/split-view.html) | New |
| Page | Plain, scrolling and centred page layouts | [`xz-shell`](https://xsenze-ui.vercel.app/docs/templates.html#dashboard), `xz-container` | In the kit |
| Rule | A divider with words on it | [`xz-divider--label`](https://xsenze-ui.vercel.app/docs/components/links.html) | In the kit |

## Controls

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Option cells | A full-width single choice, the chosen cell filled | [`xz-segmented--cells`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--cells) | New |
| Fader | A slider drawn as a filled bar with its value | [`xz-slider--fader`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--fader) | New |
| Number field | A number with its unit and − and + buttons | [`xz-numfield`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--number) | New |
| Decimal field | The same with a decimal step | [`xz-numfield`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--number) with `step="0.5"` | New |
| Big number field | A large number between the buttons | [`xz-numfield--big`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--number) | New |
| Figure | A large read-only number that follows a control | [`xz-readings`](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--readings), `output.xz-panel__value` | New |
| Status | A short state with a dot: Allowed, Blocked, Stopped | [`xz-status`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--status) | New |
| Text cell and menu cell | A text box or a select at the end of a row | [`xz-panel__row`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--rows) with `xz-input` or `xz-select` | New |
| From and to | Two choices with an arrow between them | [`xz-panel__cells`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--rows) with two selects | New |
| File cell | A compact "None / Choose" file picker | [`xz-filefield`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--file) | New |
| Dual list | Pick items into a second list and order them | [`data-xz-duallist`](https://xsenze-ui.vercel.app/docs/forms/dual-list.html) | New |
| Pixel loader | Nine cells that light up in a pattern | [`xz-loader`](https://xsenze-ui.vercel.app/docs/components/loaders.html) | New |
| Button | Actions | [`xz-btn`](https://xsenze-ui.vercel.app/docs/components/buttons.html) | In the kit |
| Switch | On and off | [`xz-toggle`](https://xsenze-ui.vercel.app/docs/forms/choices.html) | In the kit |
| Segmented | A compact single choice | [`xz-segmented`](https://xsenze-ui.vercel.app/docs/forms/segmented.html) | In the kit |
| Slider | A level on a track | [`xz-slider`](https://xsenze-ui.vercel.app/docs/forms/slider.html) | In the kit |
| Stepper | A number with buttons | [`data-xz-stepper`](https://xsenze-ui.vercel.app/docs/forms/stepper.html) | In the kit |
| Text area | Long text | [`xz-textarea`](https://xsenze-ui.vercel.app/docs/forms/inputs.html) | In the kit |
| Drop zone | Drop or choose files | [`data-xz-dropzone`](https://xsenze-ui.vercel.app/docs/forms/upload.html) | In the kit |

## Text

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Code block | Code with its language and a copy button | [`xz-codeblock`](https://xsenze-ui.vercel.app/docs/tools/text-tools.html#text-tools--code) | New |
| Text input | A text box with paste, clear and a live count | [`xz-textbox`](https://xsenze-ui.vercel.app/docs/tools/text-tools.html#text-tools--box), `data-xz-paste`, `data-xz-clear`, `data-xz-count` | New |
| Text output | A result with copy and share | [`xz-textbox__output`](https://xsenze-ui.vercel.app/docs/tools/text-tools.html#text-tools--box), `data-xz-share` | New |
| Glyph tiles | Each letter on its own tile | [`data-xz-glyphs`](https://xsenze-ui.vercel.app/docs/tools/text-tools.html#text-tools--glyphs) | New |

## Colour

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Colour well | A swatch that opens the system picker, with its value | [`data-xz-color`](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--field) | New |
| Notation input | Takes any CSS colour; eyedropper where the browser has one | [`data-xz-color`](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--field) | New |
| Colour controls | A model (RGB, HSL, OKLCH) and a fader per channel | [`data-xz-colorpicker`](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--picker) | New |
| Colour card | One colour with every notation to copy | [`data-xz-colorpicker`](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--picker) value lines | New |
| Value line | A label, a value and a copy button | [`xz-valueline`](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--status) | New |
| Swatch and colour strip | Colours side by side, each one copies | [`xz-swatches`](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--swatches) | New |
| Palette card | Shades from light to dark, with a hue fader | [`data-xz-shades`](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--shades) | New |
| Contrast check | The WCAG ratio and the levels it passes | [`data-xz-contrast`](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--contrast) | New |
| Colour solid | A 3D colour cube to turn | The [colour picker](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--picker) faders | Left out: a 3D drawing is heavy and hard to use with keys |
| Detent wheel | A spinning wheel to pick an option | [Option cells](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--cells) | Left out: cells show every choice at once and work with keys |
| Detent wheel row | Several wheels side by side | [Option cells](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--cells) | Left out: same reason |
| Loupe | A magnifier to pick a pixel | The eyedropper in the [colour field](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--field) | Left out: the browser's eyedropper does this job |

## Maths

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Maths view | Typed maths shown as real notation | [`data-xz-math`](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--text) | New |
| Maths field | A text box with the notation drawn as you type | [`data-xz-mathfield`](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field) | New |
| Maths input | The field with a button that opens the keypad | [`data-xz-mathpad-toggle`](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field) | New |
| Maths editor | Field, preview and keypad together | [`xz-mathfield`](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field) | New |
| Maths keypad | Keys that type into the field | [`data-xz-mathpad`](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field) | New |
| Maths tabs | Key sets: numbers, functions, sums, letters | [`xz-mathpad__tabs`](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field) | New |
| Maths key | One key | [`xz-mathpad__key`](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field) | New |
| Maths rail | Move, delete, clear and done | [The keypad's last row](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field) | New |

## Display

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Timecode | Numbers drawn as lit segments | [`data-xz-readout`](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--readout), [`data-xz-timer`](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--timer) | New |
| Readout band | A readout over a picture | [`xz-readout`](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--readout) on an `xz-stage` | New |
| Lamps | Lights for live states | [`xz-lamps`](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--lamps) | New |
| Tiles | Small labelled measurements | [`xz-readings`](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--readings) | New |
| Compression scale | A before and after amount with the change | [`xz-delta`](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--change) | New |
| Dimension line | Width and height lines around a box | [`xz-measure`](https://xsenze-ui.vercel.app/docs/tools/measure.html#measure--lines) | New |
| Page strip | Page thumbnails to pick from | [`xz-pagestrip`](https://xsenze-ui.vercel.app/docs/tools/measure.html#measure--strip) | New |
| Preview panel | A preview area with its name and size | [`xz-stage`](https://xsenze-ui.vercel.app/docs/tools/measure.html#measure--stage) | New |
| Image compare | Two pictures with a line to drag | [`data-xz-beforeafter`](https://xsenze-ui.vercel.app/docs/components/before-after.html) | New |
| Icon | Line icons | [`data-xz-icon`](https://xsenze-ui.vercel.app/docs/foundations/icons.html) | In the kit |
| Toast | A short message after an action | [`Xsenze.toast()`](https://xsenze-ui.vercel.app/docs/components/overlays.html) | In the kit |

## Overlays, menus and shell

| Part | What it does | In Xsenze | Status |
| --- | --- | --- | --- |
| Menu bar | File, Edit and View menus | [`data-xz-menubar`](https://xsenze-ui.vercel.app/docs/components/menu-bar.html) | New |
| Menu with ticks and submenus | Tick items, dot items, submenus and key labels | [`menuitemcheckbox`, `menuitemradio`](https://xsenze-ui.vercel.app/docs/components/menu-bar.html) | New |
| Sidebar rail | The sidebar as a column of icons | [`xz-sidebar--rail`](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--rail) | In the kit since 0.10.0 |
| Sidebar row | A row with a coloured edge for a live state | [`data-tone`](https://xsenze-ui.vercel.app/docs/components/rail.html) | New |
| Window | An app frame with a menu bar and a sidebar | [Certificate maker template](https://xsenze-ui.vercel.app/docs/tools/screens.html) | New |
| Command | Search and run anything | [Command palette](https://xsenze-ui.vercel.app/docs/components/command-palette.html) | In the kit |
| Jump grid | A grid of places to jump to | [Command palette](https://xsenze-ui.vercel.app/docs/components/command-palette.html) with groups | In the kit |
| Dialog | A modal question | [`xz-modal`](https://xsenze-ui.vercel.app/docs/components/overlays.html) | In the kit |
| Sheet | A panel from the side or the bottom | [`xz-drawer`](https://xsenze-ui.vercel.app/docs/components/overlays.html), [`xz-sheet`](https://xsenze-ui.vercel.app/docs/components/bottom-sheet.html) | In the kit |
| Context menu | A right-click menu | [`data-xz-context-menu`](https://xsenze-ui.vercel.app/docs/components/context-menu.html) | In the kit |
| Menu | A dropdown of actions | [`data-xz-menu`](https://xsenze-ui.vercel.app/docs/components/menu.html) | In the kit |
| Popover | A small panel by a button | [`data-xz-popover`](https://xsenze-ui.vercel.app/docs/components/popover.html) | In the kit |
| Tooltip | A name for an icon button | [`data-xz-tooltip`](https://xsenze-ui.vercel.app/docs/components/tooltips.html) | In the kit |

## Patterns and screens

Patterns are parts working together. Each one below is a demo on this page or a template.

| Pattern | Built from | Where |
| --- | --- | --- |
| Settings screen | Panel, option cells, fader, switches, number field, meter, status | [Settings template](https://xsenze-ui.vercel.app/docs/tools/screens.html) |
| Print set-up and export job | Menu bar, split view, paper size, colour fields, contrast check, page strip, readings | [Certificate maker template](https://xsenze-ui.vercel.app/docs/tools/screens.html) |
| Paper | Option cells, measure lines, outputs | [Paper size](https://xsenze-ui.vercel.app/docs/tools/measure.html#measure--paper) |
| Equation | Maths field, keypad, maths view | [Maths field and keypad](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field) |
| Contrast | Two colour fields, ratio, pass marks | [Contrast check](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--contrast) |
| Palette | Shades and a hue fader | [Shades](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--shades) |
| Swatch | Colour field, swatches, value lines | [Colour picker](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--picker) |
| Timecode | Readout, timer buttons | [Timer](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--timer) |
| Lamps | Lamps and switches | [Lamps](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--lamps) |
| Columns | Dual list | [Dual list](https://xsenze-ui.vercel.app/docs/forms/dual-list.html) |
| Compare | Before and after, option cells | [Before and after](https://xsenze-ui.vercel.app/docs/components/before-after.html) |
| Glyphs and text tool | Text box, option cells, output, letter tiles | [Text box](https://xsenze-ui.vercel.app/docs/tools/text-tools.html#text-tools--box) |
| Loaders | Pixel loaders and their options | [Pixel loaders](https://xsenze-ui.vercel.app/docs/components/loaders.html) |
| Drop slot | Drop zone, file field | [Upload](https://xsenze-ui.vercel.app/docs/forms/upload.html), [File field](https://xsenze-ui.vercel.app/docs/tools/panel.html#panel--file) |
| Unit converter | Number field and readings | [Readings](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--readings) |
| Colour cube, shape halves | 3D and decorative drawings | Left out: decoration without a job in school and business screens |
| Tone player and media editor | Sound waves and audio editing | Left out: the kit's [player](https://xsenze-ui.vercel.app/docs/components/player.html) covers audio; an editor needs sound code outside a UI kit |
