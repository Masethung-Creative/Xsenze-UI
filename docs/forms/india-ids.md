# Indian ID fields

Forms › India. Needs xsenze-india.min.css and xsenze-india.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/india-ids.html

Fields for PAN, GSTIN, Aadhaar, IFSC and PIN code that take the right case and spacing as people type, check the number when it is complete and say what they read. A GSTIN shows its state and the PAN inside it; an Aadhaar number is checked against its last digit, shown in groups of four and posted as 12 digits. The message travels through the browser's own check, so a form with `data-xz-validate` shows it like any other error.

```html
<form class="xz-form" data-xz-validate novalidate action="#india-ids" style="max-width: 36rem">
  <div class="xz-grid xz-grid--auto" style="--xz-grid-min: 14rem">
    <div class="xz-field">
      <label class="xz-label" for="id-pan">PAN</label>
      <input class="xz-input" id="id-pan" name="pan" data-xz-id="pan" value="ABCPS4321R">
    </div>
    <div class="xz-field">
      <label class="xz-label" for="id-gstin">GSTIN</label>
      <input class="xz-input" id="id-gstin" name="gstin" data-xz-id="gstin" value="29AABCX1234M1Z3">
    </div>
    <div class="xz-field">
      <label class="xz-label" for="id-aadhaar">Aadhaar number</label>
      <input class="xz-input" id="id-aadhaar" name="aadhaar" data-xz-id="aadhaar" data-xz-mask>
      <p class="xz-help" id="id-aadhaar-help">Try 2345 6789 0124. Only the last four show once you leave the field.</p>
    </div>
    <div class="xz-field">
      <label class="xz-label" for="id-ifsc">IFSC</label>
      <input class="xz-input" id="id-ifsc" name="ifsc" data-xz-id="ifsc">
    </div>
    <div class="xz-field">
      <label class="xz-label" for="id-pin">PIN code</label>
      <input class="xz-input" id="id-pin" name="pin" data-xz-id="pin" autocomplete="postal-code">
    </div>
    <div class="xz-field">
      <label class="xz-label" for="id-state">State</label>
      <select class="xz-select" id="id-state" name="state" data-xz-states data-value="Karnataka"><option value="">Choose a state</option></select>
    </div>
  </div>
  <div class="xz-row"><button class="xz-btn xz-btn--primary" type="submit">Check</button></div>
</form>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-id="pan"` | Five letters, four digits and a letter. Says whose PAN it is from the fourth letter: a person, a company, a firm, a trust and so on. |
| `data-xz-id="gstin"` | 15 characters. Checks the state code and the last character, and says the state and the PAN inside it. |
| `data-xz-id="aadhaar"` | 12 digits, shown in groups of four and posted without spaces. Checks the last digit. Add `data-xz-mask` to show only the last four when the field is not in use. |
| `data-xz-id="ifsc"` and `"pin"` | The bank code and branch of an IFSC; the region of a six-digit PIN code. |
| `select[data-xz-states]` | Fills an empty select with the 36 states and union territories in order. `data-value` chooses one. Each option's value is the name. |
| The line under the field | Made by the script, with `xz-help xz-id__info` and `aria-live`, and joined to the field with `aria-describedby`. A form without `data-xz-validate` also shows errors here. |
| `xz:id` | Fires when a number is complete or cleared, with `kind`, `value`, `valid`, `info`, and `state` and `pan` for a GSTIN. |
| `Xsenze.india.check(kind, value)` | The same check in your own code, for example on the server's answer: `{ ok, info, msg, value }`. `Xsenze.india.states` lists the states with their GST codes. |

These checks catch typing mistakes. They do not prove a PAN, GSTIN or Aadhaar number was issued to this person; check that on the server with the official service.
