# Form validation

Forms › Fields. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/validation.html

Add `data-xz-validate` to a form to check it on submit with the browser's own rules (`required`, `type`, `minlength`, `pattern`). Errors appear under each field in plain language, focus moves to the first one, and each field re-checks as the person fixes it.

```html
<form class="xz-form" data-xz-validate id="val-form" action="#validation">
  <div class="xz-field">
    <label class="xz-label" for="val-email">Email address</label>
    <input class="xz-input" id="val-email" name="email" type="email" autocomplete="email" required>
  </div>
  <div class="xz-field">
    <label class="xz-label" for="val-password">Password</label>
    <input class="xz-input" id="val-password" name="password" type="password" autocomplete="new-password" required minlength="8" aria-describedby="val-password-help">
    <p class="xz-help" id="val-password-help">At least 8 characters.</p>
  </div>
  <div class="xz-field">
    <label class="xz-check">
      <input type="checkbox" name="terms" required data-xz-msg-valuemissing="Accept the terms to create your account">
      <span>I accept the terms of use</span>
    </label>
  </div>
  <div class="xz-row">
    <button class="xz-btn xz-btn--primary" type="submit">Create account</button>
    <button class="xz-btn xz-btn--ghost" type="reset">Clear form</button>
  </div>
</form>
```

## Custom messages

The default messages cover the common cases. Override one rule, or all of them, per field.

| Attribute | Used when | Default message |
| --- | --- | --- |
| `data-xz-msg-valuemissing` | A required field is empty | Enter your email address |
| `data-xz-msg-typemismatch` | Email or URL is malformed | Enter an email address like name@example.com |
| `data-xz-msg-tooshort` | Shorter than `minlength` | Use at least 8 characters |
| `data-xz-msg-toolong` | Longer than `maxlength` | Use 50 characters or fewer |
| `data-xz-msg-patternmismatch` | Does not match `pattern` | The field's `title`, or "Check the format" |
| `data-xz-msg-rangeunderflow` `-rangeoverflow` | Below `min` or above `max` | Enter 1 or more |
| `data-xz-msg` | Any rule fails | One message for every rule on this field |

## From script

```text
const form = document.querySelector('#val-form');

// Returns true when every field passes. Shows the errors and focuses the first one when not.
if (Xsenze.validate(form)) {
  form.submit();
}
```
