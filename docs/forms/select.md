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

## Options with icons

Where the browser lets a select be styled, its list opens in the kit's look: rounded rows, a tick beside the chosen one, and options that can hold an icon or a small picture next to their words. Put `<button><selectedcontent></selectedcontent></button>` first inside the select to show the chosen icon in the box too. Other browsers show their own list with the same words, so make the words complete on their own. No script is needed.

```html
<div class="xz-field" style="max-width: 22rem">
  <label class="xz-label" for="sel-pay">Pay with</label>
  <select class="xz-select" id="sel-pay" name="pay">
    <button><selectedcontent></selectedcontent></button>
    <option value="upi" selected><i data-xz-icon="smartphone" data-size="sm"></i>UPI</option>
    <option value="card"><i data-xz-icon="credit-card" data-size="sm"></i>Debit or credit card</option>
    <option value="netbanking"><i data-xz-icon="building-2" data-size="sm"></i>Net banking</option>
    <option value="emi"><i data-xz-icon="calendar-range" data-size="sm"></i>EMI over 3 to 12 months</option>
  </select>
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

## Multi-select

Put a `select multiple` in the combobox to choose several items from a long list. The choices show as chips in the box, each with its own remove button; the list stays open while people pick, Enter or a click adds or removes the item under the cursor, and Backspace in the empty box removes the last chip. Each change is said aloud. The select keeps every choice, so the form posts them all, and without the script it is the browser's own multiple select.

```html
<div class="xz-field" style="max-width: 28rem">
  <label class="xz-label" for="sel-skills">Skills taught</label>
  <div data-xz-combobox data-empty="No skill matches.">
    <select class="xz-select" id="sel-skills" name="skills" multiple aria-describedby="sel-skills-help">
      <option value="">Search skills</option>
      <option value="excel" selected>Excel</option>
      <option value="tally" selected>Tally Prime</option>
      <option value="gst">GST filing</option>
      <option value="python">Python</option>
      <option value="sql">SQL</option>
      <option value="powerbi">Power BI</option>
      <option value="english">Spoken English</option>
      <option value="design">Graphic design</option>
      <option value="marketing">Digital marketing</option>
      <option value="accounts">Accounts basics</option>
    </select>
  </div>
  <p class="xz-help" id="sel-skills-help">Choose all that apply.</p>
</div>
```

## People picker

Use `data-xz-combobox="people"` to choose a person: each option shows an avatar (a picture from `data-avatar`, or their initials) and a line under the name from `data-meta`, such as their team. With `select multiple`, the chosen people show as chips with their avatars. People can search by name as usual.

```html
<div class="xz-field" style="max-width: 22rem">
  <label class="xz-label" for="sel-assignee">Assignee</label>
  <div data-xz-combobox="people" data-empty="Nobody by that name in this team.">
    <select class="xz-select" id="sel-assignee" name="assignee">
      <option value="">Search people</option>
      <option value="kavya" data-meta="Payments · Bengaluru" selected>Kavya Rao</option>
      <option value="arjun" data-meta="Mobile app · Pune">Arjun Mehta</option>
      <option value="fatima" data-meta="Design · Mumbai">Fatima Shaikh</option>
      <option value="rohan" data-meta="Quality · Kolkata">Rohan Das</option>
      <option value="gurpreet" data-meta="Support · Chandigarh">Gurpreet Kaur</option>
    </select>
  </div>
</div>
<div class="xz-field" style="max-width: 28rem">
  <label class="xz-label" for="sel-reviewers">Reviewers</label>
  <div data-xz-combobox="people" data-empty="Nobody by that name in this team.">
    <select class="xz-select" id="sel-reviewers" name="reviewers" multiple>
      <option value="">Add reviewers</option>
      <option value="kavya" data-meta="Payments" selected>Kavya Rao</option>
      <option value="arjun" data-meta="Mobile app">Arjun Mehta</option>
      <option value="fatima" data-meta="Design" selected>Fatima Shaikh</option>
      <option value="rohan" data-meta="Quality">Rohan Das</option>
      <option value="gurpreet" data-meta="Support">Gurpreet Kaur</option>
    </select>
  </div>
  <p class="xz-help">Each reviewer gets an email when the work is ready.</p>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-select` | Styled native select. Sizes: `xz-select--sm`, `xz-select--lg`. Where the browser allows, its list is styled too, and options can hold icons. |
| `button > selectedcontent` | First inside the select: the box shows the chosen option with its icon. |
| `data-xz-combobox` | On a wrapper around the select. Turns it into a searchable list. |
| `option value=""` | Its text becomes the combobox placeholder. |
| `data-empty` | Message shown when nothing matches. |
| `select multiple` | Inside `data-xz-combobox`: a multi-select, below. |
| `data-xz-combobox="people"` | A people picker: options show an avatar (`data-avatar` for a picture, or initials) and `data-meta` under the name. |
| `change` event | Fires on the select when the choice changes. |
