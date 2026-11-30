# One-time code

Forms › Text entry. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/otp.html

One box per digit. Typing moves to the next box, Backspace moves back, and a pasted or auto-filled code fills every box. The hidden field holds the full code.

```html
<div class="xz-field">
  <span class="xz-label" id="otp-label">Enter the 6-digit code sent to +91 98765 43210</span>
  <div class="xz-otp" data-xz-otp role="group" aria-labelledby="otp-label">
    <input class="xz-input xz-otp__cell" type="text" inputmode="numeric" autocomplete="one-time-code" aria-label="Digit 1">
    <input class="xz-input xz-otp__cell" type="text" inputmode="numeric" aria-label="Digit 2">
    <input class="xz-input xz-otp__cell" type="text" inputmode="numeric" aria-label="Digit 3">
    <input class="xz-input xz-otp__cell" type="text" inputmode="numeric" aria-label="Digit 4">
    <input class="xz-input xz-otp__cell" type="text" inputmode="numeric" aria-label="Digit 5">
    <input class="xz-input xz-otp__cell" type="text" inputmode="numeric" aria-label="Digit 6">
    <input type="hidden" name="otp">
  </div>
  <p class="xz-help">Did not get it? <a class="xz-link" href="#otp">Send the code again</a></p>
</div>
```

The wrapper fires `xz:otp-complete` with `event.detail.value` when every box is filled, so you can submit the form at once.
