# Checkbox, radio, toggle

Forms › Choices. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/choices.html

Use checkboxes to pick any number of options, radios to pick exactly one, and a toggle for a setting that takes effect straight away. The whole label is the click target.

## Every choice control

## Checkbox

The indeterminate state can only be set from script: `input.indeterminate = true`. Use it for a "select all" box when some rows are selected.

```html
<label class="xz-check"><input type="checkbox" name="ch-a"><span>Email me the weekly progress report</span></label>
<label class="xz-check"><input type="checkbox" name="ch-b" checked><span>Send payment reminders on WhatsApp</span></label>
<label class="xz-check"><input type="checkbox" name="ch-c" id="ch-indeterminate"><span>Select all learners (some selected)</span></label>
<label class="xz-check">
  <input type="checkbox" name="ch-d">
  <span>Issue certificates automatically
    <span class="xz-check__hint">Learners get a certificate as soon as they pass the final quiz.</span>
  </span>
</label>
<label class="xz-check"><input type="checkbox" name="ch-e" disabled><span>Disabled</span></label>
<label class="xz-check"><input type="checkbox" name="ch-f" checked disabled><span>Disabled and checked</span></label>
```

## Radio group

Group related choices in a `fieldset` with a `legend`, so screen readers announce the question with each option.

```html
<fieldset class="xz-fieldset">
  <legend>How do you want to pay?</legend>
  <div class="xz-stack xz-gap-3">
    <label class="xz-radio"><input type="radio" name="rd-pay" value="upi" checked><span>UPI</span></label>
    <label class="xz-radio"><input type="radio" name="rd-pay" value="card"><span>Credit or debit card</span></label>
    <label class="xz-radio">
      <input type="radio" name="rd-pay" value="emi">
      <span>No-cost EMI
        <span class="xz-check__hint">3 or 6 months, on orders above ₹10,000.</span>
      </span>
    </label>
    <label class="xz-radio"><input type="radio" name="rd-pay" value="cod" disabled><span>Cash (not available for online courses)</span></label>
  </div>
</fieldset>
```

## Toggle

```html
<label class="xz-toggle"><input type="checkbox" role="switch" name="tg-a"><span>Dark theme</span></label>
<label class="xz-toggle"><input type="checkbox" role="switch" name="tg-b" checked><span>Attendance reminders</span></label>
<label class="xz-toggle">
  <input type="checkbox" role="switch" name="tg-c" checked>
  <span>Show amounts in lakh and crore
    <span class="xz-check__hint">₹12,50,000 is shown as ₹12.5 L.</span>
  </span>
</label>
<label class="xz-toggle"><input type="checkbox" role="switch" name="tg-d" disabled><span>Disabled</span></label>
```

## Choice cards

When each option needs a line of detail, such as a plan or a batch, put the radio or checkbox in a card: add `xz-choice-card` to the `xz-radio` or `xz-check` label. The whole card is the click target, and `xz-choice-cards` lays them out in a grid.

```html
<fieldset class="xz-fieldset">
  <legend>Choose a batch</legend>
  <div class="xz-choice-cards">
    <label class="xz-radio xz-choice-card"><input type="radio" name="cc-batch" value="weekday" checked><span class="xz-choice-card__body"><span class="xz-choice-card__title">Weekday evenings <span class="xz-badge xz-badge--success">8 seats</span></span><span class="xz-choice-card__text">Mon to Fri, 7 to 9 pm. Starts 2 Dec.</span></span></label>
    <label class="xz-radio xz-choice-card"><input type="radio" name="cc-batch" value="weekend"><span class="xz-choice-card__body"><span class="xz-choice-card__title">Weekends</span><span class="xz-choice-card__text">Sat and Sun, 10 am to 1 pm. Starts 7 Dec.</span></span></label>
    <label class="xz-radio xz-choice-card"><input type="radio" name="cc-batch" value="fast" disabled><span class="xz-choice-card__body"><span class="xz-choice-card__title">Fast track <span class="xz-badge">Full</span></span><span class="xz-choice-card__text">Daily for four weeks. Join the waiting list.</span></span></label>
  </div>
</fieldset>
<fieldset class="xz-fieldset">
  <legend>Add to the course</legend>
  <div class="xz-choice-cards">
    <label class="xz-check xz-choice-card"><input type="checkbox" name="cc-add" value="mentor" checked><span class="xz-choice-card__body"><span class="xz-choice-card__title">Mentor hours <span>₹1,999</span></span><span class="xz-choice-card__text">Four one-to-one calls with a working analyst.</span></span></label>
    <label class="xz-check xz-choice-card"><input type="checkbox" name="cc-add" value="print"><span class="xz-choice-card__body"><span class="xz-choice-card__title">Printed certificate <span>₹499</span></span><span class="xz-choice-card__text">Posted to your address in 7 days.</span></span></label>
  </div>
</fieldset>
```

| Class | What it does |
| --- | --- |
| `xz-choice-card` | With `xz-radio` or `xz-check` on the label: the option in a card. Inside: `__body` with `__title` and `__text`. `xz-choice-cards` is the grid. |
| `xz-check` | Label wrapping a checkbox and its text. |
| `xz-radio` | Label wrapping a radio and its text. |
| `xz-toggle` | Label wrapping a checkbox with `role="switch"`. |
| `xz-check__hint` | Second line under the label text. Works in all three. |
| `xz-fieldset` | Unstyled `fieldset` with a styled `legend`. |
