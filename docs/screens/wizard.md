# Wizard

App screens › Workflows. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/wizard.html

A three-step form with the steps across the top and Back and Next under each part.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 40rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">New admission</h1><p class="xz-page-header__text">Three steps; you can go back at any time.</p></div>
    </div>
    <form class="xz-wizard" data-xz-wizard action="#">
      <ol class="xz-wizard__steps"><li>Student</li><li>Class and fees</li><li>Confirm</li></ol>
      <fieldset class="xz-wizard__panel xz-form">
        <legend class="xz-wizard__title">Student details</legend>
        <div class="xz-field"><label class="xz-label" for="wz2-name">Full name</label><input class="xz-input" id="wz2-name" name="name" autocomplete="name" required></div>
        <div class="xz-field"><label class="xz-label" for="wz2-dob">Date of birth</label><input class="xz-input" id="wz2-dob" name="dob" type="date" required></div>
      </fieldset>
      <fieldset class="xz-wizard__panel xz-form">
        <legend class="xz-wizard__title">Class and fees</legend>
        <div class="xz-field"><label class="xz-label" for="wz2-class">Class</label><select class="xz-select" id="wz2-class" name="class" required><option value="">Choose a class</option><option>Class 1</option><option>Class 6</option><option>Class 9</option></select></div>
        <label class="xz-check"><input type="checkbox" name="transport"><span>School bus, ₹1,800 a month</span></label>
      </fieldset>
      <fieldset class="xz-wizard__panel xz-form">
        <legend class="xz-wizard__title">Confirm</legend>
        <p>Check the details. The family gets an SMS with the fee link when you press Finish.</p>
      </fieldset>
    </form>
  </div>
</div>
```

**Built from** [wizard](https://xsenze-ui.vercel.app/docs/components/wizard.html), [inputs](https://xsenze-ui.vercel.app/docs/forms/inputs.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/work.html). It needs the main files.
