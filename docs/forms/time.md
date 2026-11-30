# Time picker

Forms › Dates and times. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/time.html

A list of times at a fixed step. People can also type a time such as 2:30 pm, 230pm or 14:30. The hidden field holds 24-hour HH:MM.

```html
<div class="xz-field" style="max-width: 14rem">
  <label class="xz-label" for="tp-class">Class time</label>
  <div class="xz-timepicker" data-xz-timepicker data-xz-step="30" data-xz-min="08:00" data-xz-max="20:00">
    <div class="xz-input-group xz-input-group--action">
      <input class="xz-input" id="tp-class" type="text" placeholder="hh:mm am">
      <button type="button" class="xz-input-group__action" aria-label="Choose a time" tabindex="-1"><i data-xz-icon="clock" data-size="sm"></i></button>
    </div>
    <input type="hidden" name="class_time" value="18:30">
  </div>
</div>
```

| Attribute | What it does |
| --- | --- |
| `data-xz-step` | Minutes between the times in the list. The default is 30. |
| `data-xz-min`, `data-xz-max` | First and last time, as HH:MM in 24-hour form. |
| `xz:time` event | Fires on the wrapper with `event.detail.value`. |
