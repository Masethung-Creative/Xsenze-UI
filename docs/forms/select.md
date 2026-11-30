# Select and combobox

Forms › Fields. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/select.html

Use a native select for up to about ten options. Past that, use the searchable combobox so people can type to filter. For two or three options, radios are quicker.

> See also: Part of the [inputs family](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--family): every input side by side.

## Native select

```html
<div class="xz-field">
  <label class="xz-label" for="sel-role">Role</label>
  <select class="xz-select" id="sel-role">
    <option value="">Select a role</option>
    <option value="admin">Admin</option>
    <option value="trainer">Trainer</option>
    <option value="learner">Learner</option>
  </select>
</div>
```

## Sizes and states

```html
<div class="xz-field">
  <label class="xz-label" for="sel-sm">Small</label>
  <select class="xz-select xz-select--sm" id="sel-sm"><option>10 per page</option><option>25 per page</option><option>50 per page</option></select>
</div>
<div class="xz-field">
  <label class="xz-label" for="sel-lg">Large</label>
  <select class="xz-select xz-select--lg" id="sel-lg"><option>English</option><option>हिन्दी</option><option>தமிழ்</option><option>ಕನ್ನಡ</option></select>
</div>
<div class="xz-field">
  <label class="xz-label" for="sel-invalid">Invalid</label>
  <select class="xz-select" id="sel-invalid" aria-invalid="true" aria-describedby="sel-invalid-error">
    <option value="">Select a batch</option>
    <option>Morning, 7:00 am</option>
    <option>Evening, 6:30 pm</option>
  </select>
  <p class="xz-error" id="sel-invalid-error">Select a batch</p>
</div>
<div class="xz-field">
  <label class="xz-label" for="sel-disabled">Disabled</label>
  <select class="xz-select" id="sel-disabled" disabled><option>FY 2026-27</option></select>
</div>
```

## Searchable combobox

Wrap a normal select in `data-xz-combobox`. Without script it stays a working select; with it, people can type to filter, move with the arrow keys and choose with Enter. The select keeps the value, so forms submit as usual.

```html
<div class="xz-field">
  <label class="xz-label" for="sel-state">State</label>
  <div data-xz-combobox data-empty="No state matches. Check the spelling.">
    <select class="xz-select" id="sel-state" name="state">
      <option value="">Search states</option>
      <option value="AP">Andhra Pradesh</option>
      <option value="AS">Assam</option>
      <option value="BR">Bihar</option>
      <option value="DL">Delhi</option>
      <option value="GA">Goa</option>
      <option value="GJ">Gujarat</option>
      <option value="HR">Haryana</option>
      <option value="KA">Karnataka</option>
      <option value="KL">Kerala</option>
      <option value="MP">Madhya Pradesh</option>
      <option value="MH">Maharashtra</option>
      <option value="MN">Manipur</option>
      <option value="OD">Odisha</option>
      <option value="PB">Punjab</option>
      <option value="RJ">Rajasthan</option>
      <option value="TN" selected>Tamil Nadu</option>
      <option value="TS">Telangana</option>
      <option value="UP">Uttar Pradesh</option>
      <option value="UK">Uttarakhand</option>
      <option value="WB">West Bengal</option>
    </select>
  </div>
  <p class="xz-help">Used to work out GST on your invoice.</p>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-select` | Styled native select. Sizes: `xz-select--sm`, `xz-select--lg`. |
| `data-xz-combobox` | On a wrapper around the select. Turns it into a searchable list. |
| `option value=""` | Its text becomes the combobox placeholder. |
| `data-empty` | Message shown when nothing matches. |
| `change` event | Fires on the select when the choice changes. |
