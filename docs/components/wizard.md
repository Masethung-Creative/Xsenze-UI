# Wizard

Components › Flows and apps. Page with live previews: https://xsenze-ui.vercel.app/docs/components/wizard.html

A long form split into short steps. Next checks the fields on the current step before moving on, finished steps can be opened again from the step list, and Enter in a field goes to the next step instead of sending the form early. Every step takes the height of the tallest one, so the buttons stay in place. It is still one form, so the server receives every field in one post.

```html
<form class="xz-wizard" data-xz-wizard id="wizard-demo" action="#wizard">
  <ol class="xz-wizard__steps">
    <li>Learner</li>
    <li>Course</li>
    <li>Payment</li>
  </ol>
  <fieldset class="xz-wizard__panel xz-form">
    <legend class="xz-wizard__title">Learner details</legend>
    <div class="xz-field">
      <label class="xz-label" for="wz-name">Full name</label>
      <input class="xz-input" id="wz-name" name="name" required autocomplete="name">
    </div>
    <div class="xz-field">
      <label class="xz-label" for="wz-phone">Mobile number</label>
      <div class="xz-input-group"><span class="xz-input-group__addon">+91</span><input class="xz-input" id="wz-phone" name="phone" type="tel" inputmode="numeric" pattern="[6-9][0-9]{9}" title="Enter a 10-digit mobile number" required autocomplete="tel-national"></div>
    </div>
  </fieldset>
  <fieldset class="xz-wizard__panel xz-form">
    <legend class="xz-wizard__title">Course and batch</legend>
    <div class="xz-field">
      <label class="xz-label" for="wz-course">Course</label>
      <select class="xz-select" id="wz-course" name="course" required>
        <option value="">Choose a course</option>
        <option>Data Analytics</option>
        <option>UX Design Foundations</option>
        <option>Full Stack Web Development</option>
      </select>
    </div>
    <div class="xz-field">
      <span class="xz-label" id="wz-batch">Batch</span>
      <div class="xz-segmented" role="radiogroup" aria-labelledby="wz-batch">
        <label><input type="radio" name="batch" value="weekday" checked><span>Weekday evenings</span></label>
        <label><input type="radio" name="batch" value="weekend"><span>Weekends</span></label>
      </div>
    </div>
  </fieldset>
  <fieldset class="xz-wizard__panel xz-form">
    <legend class="xz-wizard__title">Payment</legend>
    <div class="xz-field">
      <span class="xz-label" id="wz-plan">How will you pay?</span>
      <div class="xz-segmented" role="radiogroup" aria-labelledby="wz-plan">
        <label><input type="radio" name="plan" value="full" checked><span>Full fee</span></label>
        <label><input type="radio" name="plan" value="3"><span>3 instalments</span></label>
        <label><input type="radio" name="plan" value="6"><span>6 instalments</span></label>
      </div>
    </div>
    <label class="xz-check"><input type="checkbox" name="terms" required> I agree to the fee and refund policy</label>
  </fieldset>
  <div class="xz-wizard__footer">
    <span class="xz-wizard__count" aria-live="polite"></span>
    <button class="xz-btn" type="button" data-xz-wizard-back><i data-xz-icon="arrow-left" data-size="sm"></i>Back</button>
    <button class="xz-btn xz-btn--primary" type="button" data-xz-wizard-next>Next<i data-xz-icon="arrow-right" data-size="sm"></i></button>
    <button class="xz-btn xz-btn--primary" type="submit" data-xz-wizard-submit>Enrol learner</button>
  </div>
</form>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-wizard` | On the `form`. Do not also add `data-xz-validate`; the wizard checks each step itself. |
| `xz-wizard__steps` | An `ol` with one short label per step. |
| `xz-wizard__panel` | One per step, in order. A `fieldset` whose `legend` has `xz-wizard__title`. |
| `data-xz-wizard-back` `-next` `-submit` | The footer buttons. Each shows only when it applies. |
| `xz-wizard__count` | Shows "Step 2 of 3". |
| `xz:step` | Fires with `event.detail.step` and `from`, counted from 0. |
| `form.xzWizard.go(n)` | Move to a step from script. |
