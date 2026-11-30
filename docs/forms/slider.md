# Slider

Forms › Numbers and ranges. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/slider.html

Use a slider when the rough position matters more than the exact number, such as a budget or a pass mark. Link an `output` to show the value.

## Every slider

```html
<div class="xz-field" style="max-width: 24rem">
  <div class="xz-slider-head">
    <label class="xz-label" for="sl-pass">Pass mark</label>
    <output class="xz-slider__value" for="sl-pass"></output>
  </div>
  <input class="xz-slider" id="sl-pass" name="pass_mark" type="range" min="0" max="100" step="5" value="60" data-xz-suffix="%">
  <div class="xz-slider-scale" aria-hidden="true"><span>0%</span><span>100%</span></div>
</div>
<div class="xz-field" style="max-width: 24rem">
  <div class="xz-slider-head">
    <label class="xz-label" for="sl-fee">Maximum fee</label>
    <output class="xz-slider__value" for="sl-fee"></output>
  </div>
  <input class="xz-slider" id="sl-fee" name="max_fee" type="range" min="5000" max="200000" step="5000" value="125000" data-xz-prefix="₹">
</div>
```
