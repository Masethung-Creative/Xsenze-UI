# Inputs

Forms › Fields. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/inputs.html

> See also: dates, times, numbers, ratings, codes, tags, rich text and file upload are on the [Forms](https://xsenze-ui.vercel.app/docs/forms.html) page.

Use an input for short free text and a textarea for longer answers. Every input has a visible label above it. Placeholder text is a hint, never the label.

## Every input in the kit

- [Text and password](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--text)Components
- [Textarea](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--textarea)Components
- [Words and a bar in the box](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--box)Components
- [Side-by-side field](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--row)Components
- [Select and combobox](https://xsenze-ui.vercel.app/docs/forms/select.html)Components
- [Search with suggestions](https://xsenze-ui.vercel.app/docs/forms/search.html)Components
- [Date, range and calendar](https://xsenze-ui.vercel.app/docs/forms/date.html)Forms
- [Time](https://xsenze-ui.vercel.app/docs/forms/time.html)Forms
- [One-time code](https://xsenze-ui.vercel.app/docs/forms/otp.html)Forms
- [Tags](https://xsenze-ui.vercel.app/docs/forms/tags.html)Forms
- [Rich text](https://xsenze-ui.vercel.app/docs/forms/editor.html)Forms
- [Number stepper](https://xsenze-ui.vercel.app/docs/forms/stepper.html)Forms
- [Slider](https://xsenze-ui.vercel.app/docs/forms/slider.html)Forms
- [File upload](https://xsenze-ui.vercel.app/docs/forms/upload.html)Forms
- [Colour field](https://xsenze-ui.vercel.app/docs/tools/colour.html#colour--field)Tools
- [Maths answer](https://xsenze-ui.vercel.app/docs/tools/maths.html#maths--field)Tools
- [Text box](https://xsenze-ui.vercel.app/docs/tools/text-tools.html#text-tools--box)Tools

## Text

```html
<div class="xz-field">
  <label class="xz-label" for="in-name">Full name</label>
  <input class="xz-input" id="in-name" type="text" placeholder="As on your Aadhaar card" autocomplete="name" aria-describedby="in-name-help">
  <p class="xz-help" id="in-name-help">This name is printed on your certificate.</p>
</div>
```

## Password

```html
<div class="xz-field">
  <label class="xz-label" for="in-password">Password</label>
  <div class="xz-input-group xz-input-group--action">
    <input class="xz-input" id="in-password" type="password" autocomplete="current-password">
    <button class="xz-input-group__action" type="button" data-xz-password-toggle aria-label="Show password" aria-pressed="false"><i data-xz-icon="eye" data-size="sm"></i></button>
  </div>
</div>
```

## Number with an addon

```html
<div class="xz-field">
  <label class="xz-label" for="in-fee">Course fee</label>
  <div class="xz-input-group">
    <span class="xz-input-group__addon">₹</span>
    <input class="xz-input" id="in-fee" type="number" inputmode="decimal" min="0" step="1" value="24999">
    <span class="xz-input-group__addon">per learner</span>
  </div>
</div>
```

## Search

```html
<div class="xz-field">
  <label class="xz-label" for="in-search">Search courses</label>
  <div class="xz-input-group">
    <i data-xz-icon="search" data-size="sm" class="xz-input-group__icon"></i>
    <input class="xz-input" id="in-search" type="search" placeholder="Course name or code">
    <kbd class="xz-kbd xz-input-group__kbd">Ctrl K</kbd>
  </div>
</div>
```

## Textarea

```html
<div class="xz-field">
  <label class="xz-label" for="in-notes">Notes for the trainer <span class="xz-label__optional">(optional)</span></label>
  <textarea class="xz-textarea" id="in-notes" rows="4" placeholder="Anything the trainer should know before the first session"></textarea>
</div>
```

## Text that grows

`xz-textarea--grow` starts at two lines and grows with the text up to ten, then scrolls. Set `--xz-rows-min` and `--xz-rows-max` to change that. The browser does the growing, with no script; a browser that cannot keeps a two-line box that people can drag taller.

```html
<div class="xz-field" style="max-width: 32rem">
  <label class="xz-label" for="in-reply">Reply to the learner</label>
  <textarea class="xz-textarea xz-textarea--grow" id="in-reply" style="--xz-rows-max: 6" placeholder="Write a reply"></textarea>
</div>
```

## Words, buttons and a bar inside the box

With `xz-input-group--box` the group draws the border, so words such as ₹ or https://, an icon, a button or a bar of tools sit inside the box with the field. The whole box shows focus and errors. Add `--area` for a text area with a bar under it.

```html
<div class="xz-field">
  <label class="xz-label" for="in-box-fee">Monthly fee</label>
  <div class="xz-input-group xz-input-group--box">
    <span class="xz-input-group__text">₹</span>
    <input class="xz-input" id="in-box-fee" type="number" inputmode="decimal" min="0" value="2499">
    <span class="xz-input-group__text">per month</span>
  </div>
</div>
<div class="xz-field">
  <label class="xz-label" for="in-box-link">Class link</label>
  <div class="xz-input-group xz-input-group--box">
    <span class="xz-input-group__text">https://</span>
    <input class="xz-input" id="in-box-link" type="text" value="meet.xsenze.in/b14" readonly>
    <button class="xz-btn xz-btn--sm" type="button" data-xz-copy="https://meet.xsenze.in/b14">Copy</button>
  </div>
</div>
<div class="xz-field">
  <label class="xz-label" for="in-box-reply">Reply to the batch</label>
  <div class="xz-input-group xz-input-group--box xz-input-group--area">
    <textarea class="xz-textarea" id="in-box-reply" rows="3" placeholder="Write to all 32 learners" aria-describedby="in-box-count"></textarea>
    <div class="xz-input-group__bar">
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Attach a file" data-xz-tooltip="Attach a file"><i data-xz-icon="paperclip" data-size="sm"></i></button>
      <span class="xz-caption" id="in-box-count">Up to 500 characters</span>
      <button class="xz-btn xz-btn--primary xz-btn--sm" type="button"><i data-xz-icon="send" data-size="sm"></i>Post</button>
    </div>
  </div>
</div>
```

## Side-by-side fields

On settings pages the label and its help can sit beside the control: add `xz-field--row` and put the words in `xz-field__text`. Below 640px the field stacks again. A switch or a checkbox sits at the end of the row.

```html
<form class="xz-form" style="max-width: 42rem">
  <div class="xz-field xz-field--row">
    <div class="xz-field__text"><label class="xz-label" for="in-row-name">Institute name</label><p class="xz-help" id="in-row-name-help">Printed on certificates and receipts.</p></div>
    <input class="xz-input" id="in-row-name" type="text" value="Saffron Learning Institute" aria-describedby="in-row-name-help">
  </div>
  <div class="xz-field xz-field--row">
    <div class="xz-field__text"><label class="xz-label" for="in-row-lang">Language of emails</label></div>
    <select class="xz-select" id="in-row-lang"><option>English</option><option lang="hi">हिन्दी</option><option lang="ta">தமிழ்</option></select>
  </div>
  <div class="xz-field xz-field--row">
    <div class="xz-field__text"><span class="xz-label" id="in-row-sms">SMS reminders</span><p class="xz-help" id="in-row-sms-help">A text the evening before each class.</p></div>
    <label class="xz-toggle"><input type="checkbox" role="switch" checked aria-labelledby="in-row-sms" aria-describedby="in-row-sms-help"></label>
  </div>
</form>
```

## Sizes

```html
<div class="xz-field">
  <label class="xz-label" for="in-size-sm">Small</label>
  <input class="xz-input xz-input--sm" id="in-size-sm" type="text" placeholder="32px">
</div>
<div class="xz-field">
  <label class="xz-label" for="in-size-md">Medium</label>
  <input class="xz-input" id="in-size-md" type="text" placeholder="40px">
</div>
<div class="xz-field">
  <label class="xz-label" for="in-size-lg">Large</label>
  <input class="xz-input xz-input--lg" id="in-size-lg" type="text" placeholder="48px">
</div>
```

## Labels and helper text

Mark the less common case. If most fields are required, mark only the optional ones.

```html
<div class="xz-field">
  <label class="xz-label" for="in-mobile">Mobile number <span class="xz-label__required" aria-hidden="true">*</span></label>
  <div class="xz-input-group">
    <span class="xz-input-group__addon">+91</span>
    <input class="xz-input" id="in-mobile" type="tel" inputmode="numeric" autocomplete="tel-national" required aria-describedby="in-mobile-help">
  </div>
  <p class="xz-help" id="in-mobile-help">We send the OTP to this number.</p>
</div>
<div class="xz-field">
  <label class="xz-label" for="in-gstin">GSTIN <span class="xz-label__optional">(optional)</span></label>
  <input class="xz-input" id="in-gstin" type="text" placeholder="22AAAAA0000A1Z5">
</div>
```

## States

An error message says what went wrong and how to fix it. Link it to the input with `aria-describedby` and set `aria-invalid="true"`.

```html
<div class="xz-field">
  <label class="xz-label" for="in-st-hover">Hover</label>
  <input class="xz-input is-hover" id="in-st-hover" type="text" value="Priya Nair">
</div>
<div class="xz-field">
  <label class="xz-label" for="in-st-focus">Focus</label>
  <input class="xz-input is-focus" id="in-st-focus" type="text" value="Priya Nair">
</div>
<div class="xz-field">
  <label class="xz-label" for="in-st-invalid">Invalid</label>
  <input class="xz-input" id="in-st-invalid" type="email" value="priya.nair@" aria-invalid="true" aria-describedby="in-st-invalid-error">
  <p class="xz-error" id="in-st-invalid-error"><i data-xz-icon="circle-alert" data-size="sm"></i>Enter an email address like name@example.com</p>
</div>
<div class="xz-field">
  <label class="xz-label" for="in-st-valid">Valid</label>
  <input class="xz-input is-valid" id="in-st-valid" type="text" value="XSENZE25" aria-describedby="in-st-valid-msg">
  <p class="xz-success-text" id="in-st-valid-msg">Coupon applied. You save ₹2,500.</p>
</div>
<div class="xz-field">
  <label class="xz-label" for="in-st-disabled">Disabled</label>
  <input class="xz-input" id="in-st-disabled" type="text" value="Not available on this plan" disabled>
</div>
<div class="xz-field">
  <label class="xz-label" for="in-st-readonly">Read only</label>
  <input class="xz-input" id="in-st-readonly" type="text" value="INV-2026-00482" readonly>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-field` | Stacks label, control, helper text and error. |
| `xz-label` `xz-help` `xz-error` | Label, helper text, error message. |
| `xz-input` `xz-textarea` | The control. Sizes: `xz-input--sm`, `xz-input--lg`. |
| `xz-textarea--grow` | A text box that grows with its text, from `--xz-rows-min` (2) to `--xz-rows-max` (10) lines. |
| `xz-input-group` | Wraps an input with `__icon`, `__addon`, `__action` or `__kbd`. Add `--action` when there is a trailing button. |
| `xz-input-group--box` | The group draws the border. Inside: `__text` (words such as ₹), an icon, a button. `--area` with a text area and `__bar` under it. |
| `xz-field--row` + `xz-field__text` | Label and help beside the control from 640px up. |
| `data-xz-password-toggle` | On the trailing button. Shows or hides the password and updates its label. |
| `aria-invalid="true"` | Error outline. `is-valid` gives the success outline. |
