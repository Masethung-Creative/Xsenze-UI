# Tool screens

Tools › Whole pages. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/screens.html

Whole pages built from these parts, in the `templates` folder. They are also on the [Templates](https://xsenze-ui.vercel.app/docs/templates.html#tool-screens) page, with the other whole pages.

## Settings

Institute settings: appearance, formats, notifications, storage and a danger zone, as panels of rows with a save bar.

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:,">
<title>Settings · Xsenze</title>
<link rel="stylesheet" href="../dist/xsenze.min.css">
<link rel="stylesheet" href="../dist/xsenze-tools.min.css">
<script src="../dist/xsenze.min.js" defer></script>
<script src="../dist/xsenze-tools.min.js" defer></script>
<style>
  /* Page layout only: two columns of panels from 900px, and a save bar that stays in view. */
  .settings { display: grid; gap: var(--xz-space-5); align-items: start; }
  @media (min-width: 900px) { .settings { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .settings__col { display: grid; gap: var(--xz-space-5); min-width: 0; }
  .settings__bar { position: sticky; bottom: 0; z-index: var(--xz-z-sticky); display: flex; flex-wrap: wrap; align-items: center; gap: var(--xz-space-3); margin-top: var(--xz-space-6); padding: var(--xz-space-3) var(--xz-space-4); background: var(--xz-surface); border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface); box-shadow: var(--xz-shadow-md); }
  .settings__bar .xz-status { margin-inline-end: auto; }
</style>
</head>
<body>
<a class="xz-skip-link" href="#main">Skip to content</a>

<header class="xz-navbar">
  <a class="xz-logo" href="./dashboard.html">Xsenze</a>
  <span class="xz-navbar__spacer"></span>
  <div class="xz-navbar__actions">
    <a class="xz-btn xz-btn--ghost" href="./dashboard.html"><i data-xz-icon="arrow-left" data-size="sm"></i>Dashboard</a>
    <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-theme-toggle aria-pressed="false" aria-label="Dark theme" data-xz-tooltip="Switch theme" data-xz-tooltip-place="bottom"><i data-xz-icon="moon"></i></button>
  </div>
</header>

<main class="xz-container" id="main" style="padding-block: var(--xz-space-6) var(--xz-space-10)">
  <div style="margin-bottom: var(--xz-space-6)">
    <p class="xz-overline">Saffron Learning Institute</p>
    <h1 class="xz-h2" style="margin: 0">Settings</h1>
    <p class="xz-text-muted" style="margin: var(--xz-space-2) 0 0">Changes apply to every batch. Save them at the bottom of the page.</p>
  </div>

  <form id="settings-form" action="#" method="post">
    <div class="settings">
      <div class="settings__col">

<!-- section:settings-appearance -->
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
<!-- /section:settings-appearance -->

<!-- section:settings-formats -->
        <section class="xz-panel" aria-labelledby="st-formats">
          <header class="xz-panel__head"><i data-xz-icon="indian-rupee" data-size="sm"></i><h2 class="xz-panel__title" id="st-formats">Formats</h2></header>
          <p class="xz-panel__label" id="st-number-label">Numbers</p>
          <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-labelledby="st-number-label">
            <label><input type="radio" name="numbers" value="indian" checked><span>12,34,567</span></label>
            <label><input type="radio" name="numbers" value="international"><span>1,234,567</span></label>
          </div>
          <p class="xz-panel__label" id="st-date-label">Dates</p>
          <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-labelledby="st-date-label">
            <label><input type="radio" name="dates" value="dmy" checked><span>17/11/2026</span></label>
            <label><input type="radio" name="dates" value="iso"><span>2026-11-17</span></label>
          </div>
          <div class="xz-panel__cells">
            <div class="xz-panel__row"><label for="st-currency">Currency</label><select class="xz-select xz-select--sm" id="st-currency" name="currency"><option>₹ INR</option><option>$ USD</option><option>د.إ AED</option></select></div>
            <div class="xz-panel__row"><label for="st-week">Week starts</label><select class="xz-select xz-select--sm" id="st-week" name="week_start"><option>Monday</option><option>Sunday</option></select></div>
          </div>
        </section>
<!-- /section:settings-formats -->

        <section class="xz-panel" aria-labelledby="st-classes">
          <header class="xz-panel__head"><i data-xz-icon="graduation-cap" data-size="sm"></i><h2 class="xz-panel__title" id="st-classes">Classes</h2></header>
          <div class="xz-panel__row">
            <label for="st-length">Class length</label>
            <div class="xz-stepper xz-numfield" data-xz-stepper>
              <button class="xz-stepper__btn" type="button" data-xz-step="-1" aria-label="Five minutes shorter"><i data-xz-icon="minus" data-size="sm"></i></button>
              <span class="xz-numfield__box"><input class="xz-numfield__input" id="st-length" name="class_length" type="number" min="30" max="180" step="5" value="90" aria-describedby="st-length-unit"><span class="xz-numfield__unit" id="st-length-unit">min</span></span>
              <button class="xz-stepper__btn" type="button" data-xz-step="1" aria-label="Five minutes longer"><i data-xz-icon="plus" data-size="sm"></i></button>
            </div>
          </div>
          <div class="xz-panel__row">
            <label for="st-seats">Seats per batch</label>
            <div class="xz-stepper xz-numfield" data-xz-stepper>
              <button class="xz-stepper__btn" type="button" data-xz-step="-1" aria-label="One seat fewer"><i data-xz-icon="minus" data-size="sm"></i></button>
              <span class="xz-numfield__box"><input class="xz-numfield__input" id="st-seats" name="seats" type="number" min="5" max="120" value="40" aria-describedby="st-seats-unit"><span class="xz-numfield__unit" id="st-seats-unit">seats</span></span>
              <button class="xz-stepper__btn" type="button" data-xz-step="1" aria-label="One seat more"><i data-xz-icon="plus" data-size="sm"></i></button>
            </div>
          </div>
          <div class="xz-panel__row">
            <label for="st-attendance"><span class="xz-panel__key">Attendance rule</span><span class="xz-panel__hint">Below this, the learner is flagged</span></label>
            <input class="xz-slider xz-slider--fader" id="st-attendance" name="attendance_rule" type="range" min="50" max="100" step="5" value="75" data-xz-suffix="%">
            <output class="xz-panel__value" for="st-attendance">75%</output>
          </div>
        </section>
      </div>

      <div class="settings__col">
        <section class="xz-panel" aria-labelledby="st-messages">
          <header class="xz-panel__head"><i data-xz-icon="bell" data-size="sm"></i><h2 class="xz-panel__title" id="st-messages">Messages</h2></header>
          <label class="xz-panel__row xz-toggle"><span><span class="xz-panel__key">Fee reminders by SMS</span><span class="xz-panel__hint">Three days before each due date</span></span><input type="checkbox" role="switch" name="sms_reminders" checked></label>
          <label class="xz-panel__row xz-toggle"><span class="xz-panel__key">Class updates on WhatsApp</span><input type="checkbox" role="switch" name="whatsapp" checked></label>
          <label class="xz-panel__row xz-toggle"><span class="xz-panel__key">Receipts by email</span><input type="checkbox" role="switch" name="email_receipts"></label>
          <p class="xz-panel__label">Channels</p>
          <div class="xz-panel__row"><span>SMS credits</span><span class="xz-status xz-status--success">1,240 left</span></div>
          <div class="xz-panel__row"><span>WhatsApp</span><span class="xz-status xz-status--success">Connected</span></div>
          <div class="xz-panel__row"><span>Email sender</span><span class="xz-status xz-status--warning">Check your inbox to confirm</span></div>
        </section>

<!-- section:settings-brand -->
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
<!-- /section:settings-brand -->

        <section class="xz-panel" aria-labelledby="st-storage">
          <header class="xz-panel__head"><i data-xz-icon="folder" data-size="sm"></i><h2 class="xz-panel__title" id="st-storage">Storage</h2></header>
          <div class="xz-panel__row"><span><span class="xz-panel__key" id="st-used">Used</span><span class="xz-panel__hint">6.4 GB of 10 GB</span></span><meter class="xz-meter" min="0" max="10" low="7" high="9" optimum="0" value="6.4" aria-labelledby="st-used">6.4 GB</meter></div>
          <dl class="xz-readings">
            <div class="xz-readings__item" style="--xz-level: 80%"><dt>Class videos</dt><dd>5.1 GB</dd></div>
            <div class="xz-readings__item" style="--xz-level: 16%"><dt>Notes and papers</dt><dd>1.0 GB</dd></div>
            <div class="xz-readings__item" style="--xz-level: 4%"><dt>Photos</dt><dd>280 MB</dd></div>
          </dl>
          <div class="xz-panel__actions">
            <button class="xz-panel__action" type="button" data-xz-toast="Your data is being packed. We will email the link to the admin address." data-xz-toast-title="Download started"><i data-xz-icon="download" data-size="sm"></i>Download all data</button>
            <button class="xz-panel__action xz-panel__action--danger" type="button" data-xz-open="#st-clear">Delete old videos</button>
          </div>
        </section>
      </div>
    </div>

    <div class="settings__bar">
      <span class="xz-status xz-status--off" id="st-state" role="status">All changes saved</span>
      <button class="xz-btn" type="reset">Undo changes</button>
      <button class="xz-btn xz-btn--primary" type="submit">Save changes</button>
    </div>
  </form>
</main>

<dialog class="xz-modal xz-modal--sm" id="st-clear" aria-labelledby="st-clear-title">
  <div class="xz-modal__header"><h2 class="xz-modal__title" id="st-clear-title">Delete videos older than one year?</h2></div>
  <div class="xz-modal__body"><p>This frees about 3.8 GB. Learners lose the recordings of those classes. Notes and papers stay.</p></div>
  <div class="xz-modal__footer">
    <button class="xz-btn" type="button" data-xz-close>Keep them</button>
    <button class="xz-btn xz-btn--danger" type="button" data-xz-close="delete" data-xz-toast="Old videos deleted. 3.8 GB is free again." data-xz-toast-variant="success">Delete videos</button>
  </div>
</dialog>

<script>
  // The theme choice switches the page at once; Auto follows the device.
  const form = document.getElementById('settings-form');
  const state = document.getElementById('st-state');
  const apply = (value) => {
    const theme = value === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : value;
    window.Xsenze?.theme.set(theme);
  };
  document.getElementById('st-theme').addEventListener('change', (e) => apply(e.target.value));
  addEventListener('DOMContentLoaded', () => {
    const current = window.Xsenze?.theme.get() || 'light';
    const radio = form.querySelector(`input[name="theme"][value="${current}"]`);
    if (radio) radio.checked = true;
  });
  // The save bar says when there is something to save.
  const dirty = (on) => {
    state.textContent = on ? 'Unsaved changes' : 'All changes saved';
    state.className = `xz-status ${on ? 'xz-status--warning' : 'xz-status--off'}`;
  };
  form.addEventListener('input', () => dirty(true));
  form.addEventListener('change', () => dirty(true));
  form.addEventListener('reset', () => setTimeout(() => dirty(false)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    dirty(false);
    window.Xsenze?.toast({ title: 'Settings saved', message: 'Every batch uses the new settings from now on.', variant: 'success' });
  });
</script>
</body>
</html>
```

## Certificate maker

A tool screen: a menu bar, a split view with the set-up panels and a live preview, paper and colour choices with a contrast check, a page strip and an export panel.

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:,">
<title>Certificate maker · Xsenze</title>
<link rel="stylesheet" href="../dist/xsenze.min.css">
<link rel="stylesheet" href="../dist/xsenze-tools.min.css">
<script src="../dist/xsenze.min.js" defer></script>
<script src="../dist/xsenze-tools.min.js" defer></script>
<style>
  /* Page layout: the tool fills the window and each pane scrolls on its own. On phones the page scrolls as one. */
  .maker { display: grid; grid-template-rows: auto auto minmax(0, 1fr); min-height: 100dvh; }
  @media (min-width: 641px) { .maker { height: 100dvh; } }
  .maker__side { display: grid; align-content: start; gap: var(--xz-space-4); padding: var(--xz-space-4); background: var(--xz-bg); }
  .maker__main { display: grid; grid-template-rows: minmax(0, 1fr) auto; background: var(--xz-surface-2); }
  /* The canvas is the paper stage: it keeps its size and the certificate is fitted inside it. */
  .maker__canvas.xz-paper__stage { height: 100%; min-height: 0; padding: var(--xz-space-8) var(--xz-space-6); background: transparent; }
  @media (max-width: 640px) { .maker__canvas.xz-paper__stage { height: 24rem; } }
  .maker .xz-pagestrip { border-top: 1px solid var(--xz-border); background: var(--xz-surface); }
  /* The certificate itself, drawn from the choices on the left. */
  .cert { --cert-ink: #1e3a8a; --cert-paper: #fffdf7; position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; gap: 0.6em; padding: 9% 8%; background: var(--cert-paper); color: var(--cert-ink); font-size: clamp(0.5rem, 2.2cqi, 1.1rem); text-align: center; }
  .xz-measure__box:has(.cert) { container-type: inline-size; }
  .cert::before { content: ""; position: absolute; inset: 4%; border: 0.35em double var(--cert-ink); pointer-events: none; }
  .cert.has-margins::after { content: ""; position: absolute; inset: 9%; border: 1px dashed currentColor; opacity: 0.35; pointer-events: none; }
  .cert__kicker { margin: 0; font-family: var(--xz-font-display); font-size: 0.85em; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; }
  .cert__title { margin: 0; font-family: var(--xz-font-display); font-size: 2.4em; font-weight: 700; line-height: 1.1; }
  .cert__name { margin: 0.2em 0; padding: 0 0.6em 0.1em; border-bottom: 1px solid currentColor; font-family: var(--xz-font-display); font-size: 2em; font-weight: 600; }
  .cert__text { max-width: 30em; margin: 0; font-size: 1em; line-height: 1.5; }
  .cert__foot { display: flex; justify-content: space-between; align-self: end; width: 100%; margin-top: 1.2em; font-size: 0.85em; }
  .cert__sign { display: grid; gap: 0.2em; min-width: 10em; padding-top: 0.4em; border-top: 1px solid currentColor; }
</style>
</head>
<body>
<a class="xz-skip-link" href="#main">Skip to the preview</a>

<div class="maker">
  <header class="xz-navbar xz-navbar--static">
    <a class="xz-logo" href="./dashboard.html">Xsenze</a>
    <span class="xz-navbar__title xz-hide-mobile">Certificate maker</span>
    <span class="xz-badge xz-hide-mobile">Batch B-14 · Data analytics</span>
    <span class="xz-navbar__spacer"></span>
    <div class="xz-navbar__actions">
      <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-theme-toggle aria-pressed="false" aria-label="Dark theme" data-xz-tooltip="Switch theme" data-xz-tooltip-place="bottom"><i data-xz-icon="moon"></i></button>
      <button class="xz-btn xz-btn--primary" type="button" id="mk-export-top"><i data-xz-icon="download" data-size="sm"></i>Export</button>
    </div>
  </header>

  <ul class="xz-menubar" data-xz-menubar aria-label="Certificate maker" id="mk-menu">
    <li>
      <button class="xz-menubar__trigger" type="button">File</button>
      <ul class="xz-menu__list">
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+alt+n">New design</button></li>
        <li>
          <button class="xz-menu__item" type="button">Open recent</button>
          <ul class="xz-menu__list">
            <li><button class="xz-menu__item" type="button">Batch B-13 completion</button></li>
            <li><button class="xz-menu__item" type="button">Hackathon winners</button></li>
          </ul>
        </li>
        <li class="xz-menu__separator"></li>
        <li><button class="xz-menu__item" type="button" data-action="export" data-xz-shortcut="mod+e">Export…</button></li>
        <li><button class="xz-menu__item" type="button" data-action="print" data-xz-shortcut="mod+p">Print</button></li>
      </ul>
    </li>
    <li>
      <button class="xz-menubar__trigger" type="button">Edit</button>
      <ul class="xz-menu__list">
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+z">Undo</button></li>
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+shift+z">Redo</button></li>
        <li class="xz-menu__separator"></li>
        <li><button class="xz-menu__item" type="button" data-action="names">Fill names from the batch list</button></li>
      </ul>
    </li>
    <li>
      <button class="xz-menubar__trigger" type="button">View</button>
      <ul class="xz-menu__list">
        <li><button class="xz-menu__item" type="button" role="menuitemcheckbox" data-action="margins">Show safe margins</button></li>
        <li class="xz-menu__separator"></li>
        <li>
          <ul class="xz-menu__group" aria-label="Zoom">
            <li><button class="xz-menu__item" type="button" role="menuitemradio" aria-checked="true" data-action="zoom-fit">Fit</button></li>
            <li><button class="xz-menu__item" type="button" role="menuitemradio" data-action="zoom-75">75%</button></li>
            <li><button class="xz-menu__item" type="button" role="menuitemradio" data-action="zoom-50">50%</button></li>
          </ul>
        </li>
      </ul>
    </li>
    <li>
      <button class="xz-menubar__trigger" type="button">Help</button>
      <ul class="xz-menu__list">
        <li><button class="xz-menu__item" type="button" data-action="help">Printing tips</button></li>
      </ul>
    </li>
  </ul>

  <div class="xz-split" data-xz-split="certificate-maker" data-xz-label="Resize the set-up panel" data-xz-paper data-xz-min="24" data-xz-max="50" style="--xz-split: 32%; min-height: 0">
    <aside class="xz-split__pane maker__side" aria-label="Set-up">
      <section class="xz-panel" aria-labelledby="mk-paper">
        <header class="xz-panel__head"><i data-xz-icon="ruler" data-size="sm"></i><h2 class="xz-panel__title" id="mk-paper">Paper</h2></header>
        <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-label="Paper size">
          <label><input type="radio" name="size" value="A5"><span>A5</span></label>
          <label><input type="radio" name="size" value="A4" checked><span>A4</span></label>
          <label><input type="radio" name="size" value="A3"><span>A3</span></label>
          <label><input type="radio" name="size" value="Letter"><span>Letter</span></label>
        </div>
        <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-label="Orientation">
          <label><input type="radio" name="orientation" value="portrait"><span>Portrait</span></label>
          <label><input type="radio" name="orientation" value="landscape" checked><span>Landscape</span></label>
        </div>
        <div class="xz-panel__cells">
          <div class="xz-panel__row"><span>Width</span><output class="xz-panel__value" data-xz-paper-out="width">297 mm</output></div>
          <div class="xz-panel__row"><span>Height</span><output class="xz-panel__value" data-xz-paper-out="height">210 mm</output></div>
        </div>
      </section>

      <section class="xz-panel" aria-labelledby="mk-words">
        <header class="xz-panel__head"><i data-xz-icon="type" data-size="sm"></i><h2 class="xz-panel__title" id="mk-words">Words</h2></header>
        <div class="xz-panel__row"><label for="mk-name">Name</label><input class="xz-input xz-input--sm" id="mk-name" value="Ananya Iyer" autocomplete="off" data-cert="name"></div>
        <div class="xz-panel__row"><label for="mk-course">Course</label><input class="xz-input xz-input--sm" id="mk-course" value="Data analytics with Excel and Power BI" autocomplete="off" data-cert="course"></div>
        <div class="xz-panel__row"><label for="mk-date">Date</label><input class="xz-input xz-input--sm" id="mk-date" value="28/11/2026" autocomplete="off" data-cert="date"></div>
        <label class="xz-filefield" data-xz-filefield><span class="xz-filefield__label" id="mk-sign-label">Signature</span><span class="xz-filefield__name" id="mk-sign-name">None</span><span class="xz-filefield__btn" aria-hidden="true">Choose</span><input type="file" name="signature" accept="image/*" aria-labelledby="mk-sign-label" aria-describedby="mk-sign-name"></label>
      </section>

      <section class="xz-panel" aria-labelledby="mk-colours">
        <header class="xz-panel__head"><i data-xz-icon="palette" data-size="sm"></i><h2 class="xz-panel__title" id="mk-colours">Colours</h2></header>
        <div class="xz-contrast" data-xz-contrast id="mk-contrast">
          <div class="xz-contrast__fields">
            <div><label class="xz-label" for="mk-ink">Ink</label><div class="xz-colorfield" data-xz-color id="mk-ink-field"><input type="color" value="#1e3a8a" aria-label="Pick the ink colour"><input class="xz-input" id="mk-ink" value="#1E3A8A" spellcheck="false" autocomplete="off"></div></div>
            <div><label class="xz-label" for="mk-paper-colour">Paper</label><div class="xz-colorfield" data-xz-color id="mk-paper-field"><input type="color" value="#fffdf7" aria-label="Pick the paper colour"><input class="xz-input" id="mk-paper-colour" value="#FFFDF7" spellcheck="false" autocomplete="off"></div></div>
          </div>
          <ul class="xz-contrast__marks"><li>Contrast <strong class="xz-contrast__ratio">–</strong> : 1</li><li data-level="4.5">AA</li><li data-level="7">AAA</li></ul>
        </div>
      </section>

      <section class="xz-panel" aria-labelledby="mk-export">
        <header class="xz-panel__head"><i data-xz-icon="download" data-size="sm"></i><h2 class="xz-panel__title" id="mk-export">Export</h2></header>
        <div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-label="File type">
          <label><input type="radio" name="format" value="pdf" checked><span>PDF</span></label>
          <label><input type="radio" name="format" value="png"><span>PNG</span></label>
        </div>
        <div class="xz-panel__row"><label for="mk-copies">For</label><select class="xz-select xz-select--sm" id="mk-copies"><option>Ananya Iyer only</option><option>All 38 learners in B-14</option></select></div>
        <div class="xz-panel__row" id="mk-progress-row" hidden><span class="xz-loader" role="status" aria-label="Making the file"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><div class="xz-progress" style="flex: 1" role="progressbar" aria-label="Export" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="xz-progress__bar" id="mk-bar" style="width: 0%"></div></div></div>
        <dl class="xz-readings">
          <div class="xz-readings__item"><dt>Pages</dt><dd id="mk-pages">1</dd></div>
          <div class="xz-readings__item"><dt>File size</dt><dd id="mk-size">–</dd></div>
        </dl>
        <div class="xz-panel__actions"><button class="xz-panel__action xz-panel__action--primary" type="button" id="mk-render"><i data-xz-icon="download" data-size="sm"></i>Make the file</button></div>
      </section>
    </aside>

    <main class="xz-split__pane maker__main" id="main">
      <div class="maker__canvas xz-paper__stage">
        <figure class="xz-measure" aria-label="Certificate preview">
          <span class="xz-measure__x">297 mm</span>
          <span class="xz-measure__y"><span>210 mm</span></span>
          <div class="xz-measure__box" style="--xz-ratio: 297 / 210">
            <div class="cert" id="mk-cert">
              <p class="cert__kicker">Saffron Learning Institute</p>
              <p class="cert__title">Certificate of completion</p>
              <p class="cert__text">This certifies that</p>
              <p class="cert__name" data-cert-out="name">Ananya Iyer</p>
              <p class="cert__text">completed <strong data-cert-out="course">Data analytics with Excel and Power BI</strong> with 92% attendance and a final score of 88 out of 100.</p>
              <div class="cert__foot"><span class="cert__sign"><strong>Meera Raghavan</strong>Principal</span><span class="cert__sign"><strong data-cert-out="date">28/11/2026</strong>Date</span></div>
            </div>
          </div>
        </figure>
      </div>
      <fieldset class="xz-pagestrip">
        <legend>Pages</legend>
        <label class="xz-pagestrip__page" style="--xz-page-width: 6.5rem"><input type="radio" name="page" value="front" checked><span class="xz-pagestrip__sheet" style="--xz-ratio: 297 / 210"><i data-xz-icon="award" data-size="lg"></i></span><span class="xz-pagestrip__num">1</span><span class="xz-pagestrip__caption">Front</span></label>
        <label class="xz-pagestrip__page" style="--xz-page-width: 6.5rem"><input type="radio" name="page" value="back"><span class="xz-pagestrip__sheet" style="--xz-ratio: 297 / 210"><i data-xz-icon="list-checks" data-size="lg"></i></span><span class="xz-pagestrip__num">2</span><span class="xz-pagestrip__caption">Marks</span></label>
        <label class="xz-pagestrip__page" style="--xz-page-width: 6.5rem"><input type="radio" name="page" value="card"><span class="xz-pagestrip__sheet" style="--xz-ratio: 85.6 / 54"><i data-xz-icon="user" data-size="lg"></i></span><span class="xz-pagestrip__num">3</span><span class="xz-pagestrip__caption">ID card</span></label>
      </fieldset>
    </main>
  </div>
</div>

<script>
  const cert = document.getElementById('mk-cert');
  // Words: each box fills its place on the certificate.
  for (const input of document.querySelectorAll('[data-cert]')) {
    input.addEventListener('input', () => {
      for (const out of document.querySelectorAll(`[data-cert-out="${input.dataset.cert}"]`)) out.textContent = input.value || ' ';
    });
  }
  // Colours: the ink and the paper of the certificate.
  document.getElementById('mk-ink-field').addEventListener('xz:color', (e) => cert.style.setProperty('--cert-ink', e.detail.hex));
  document.getElementById('mk-paper-field').addEventListener('xz:color', (e) => cert.style.setProperty('--cert-paper', e.detail.hex));
  // Menu bar choices.
  // Zoom draws the certificate at a share of the room it has; the page itself never moves.
  const zoom = { 'zoom-fit': 1, 'zoom-75': 0.75, 'zoom-50': 0.5 };
  document.getElementById('mk-menu').addEventListener('xz:action', (e) => {
    const { action, checked } = e.detail;
    if (action === 'margins') cert.classList.toggle('has-margins', checked);
    else if (zoom[action]) {
      document.querySelector('.maker__canvas').style.setProperty('--xz-paper-scale', zoom[action]);
      document.querySelector('[data-xz-paper]').xzPaper?.fit();
    }
    else if (action === 'export') document.getElementById('mk-render').click();
    else if (action === 'print') window.print();
    else window.Xsenze?.toast({ message: `${action}: not part of this template` });
  });
  // Export: a pretend job with progress, then the readings.
  const row = document.getElementById('mk-progress-row');
  const bar = document.getElementById('mk-bar');
  const render = document.getElementById('mk-render');
  const run = () => {
    if (render.disabled) return;
    const all = document.getElementById('mk-copies').selectedIndex === 1;
    const pdf = document.querySelector('input[name="format"]:checked').value === 'pdf';
    render.disabled = true;
    row.hidden = false;
    let done = 0;
    const tick = setInterval(() => {
      done = Math.min(100, done + 12);
      bar.style.width = `${done}%`;
      bar.parentElement.setAttribute('aria-valuenow', String(done));
      if (done < 100) return;
      clearInterval(tick);
      row.hidden = true;
      render.disabled = false;
      document.getElementById('mk-pages').textContent = all ? '38' : '1';
      document.getElementById('mk-size').textContent = `${((all ? 38 : 1) * (pdf ? 0.18 : 0.62)).toFixed(1)} MB`;
      window.Xsenze?.toast({ title: 'File ready', message: all ? 'Certificates for all 38 learners are in one file.' : 'Ananya Iyer\'s certificate is ready to download.', variant: 'success' });
    }, 180);
  };
  render.addEventListener('click', run);
  document.getElementById('mk-export-top').addEventListener('click', run);
</script>
</body>
</html>
```
