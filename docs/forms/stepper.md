# Number stepper

Forms › Numbers and ranges. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/stepper.html

For small whole numbers that people adjust by one or two, such as seats or copies. The buttons stop at the minimum and maximum.

## Every number input

```html
<div class="xz-field">
  <label class="xz-label" for="st-seats">Seats</label>
  <div class="xz-stepper" data-xz-stepper>
    <button type="button" class="xz-stepper__btn" data-xz-step="-1" aria-label="One seat fewer"><i data-xz-icon="minus" data-size="sm"></i></button>
    <input class="xz-input" id="st-seats" name="seats" type="number" min="1" max="10" step="1" value="2">
    <button type="button" class="xz-stepper__btn" data-xz-step="1" aria-label="One seat more"><i data-xz-icon="plus" data-size="sm"></i></button>
  </div>
</div>
```
