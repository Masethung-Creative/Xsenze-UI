# Waitlist 2

Sections › Waitlist. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/waitlist-2.html

What early users get as a checklist, beside a short form for name, school and size.

```html
<section class="xz-band xz-band--muted" aria-labelledby="waitlist-2-title">
  <div class="xz-container">
    <div class="xz-grid" style="align-items: center">
      <div class="xz-col-12 xz-col-lg-6 xz-stack xz-gap-4">
        <p class="xz-overline">Early access</p>
        <h2 class="xz-h2" id="waitlist-2-title">Try exams online before everyone else</h2>
        <ol class="xz-checklist" aria-label="What you get">
          <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="clipboard-list"></i></span>question banks for every board</li>
          <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="timer"></i></span>timed tests that save as they go</li>
          <li class="xz-checklist__item is-done"><span class="xz-checklist__icon"><i data-xz-icon="award"></i></span>results and report cards in one click</li>
        </ol>
      </div>
      <form class="xz-card xz-col-12 xz-col-lg-6" action="#" method="post">
        <div class="xz-card__body xz-stack xz-gap-4">
          <div class="xz-field"><label class="xz-label" for="wl2-name">Your name</label><input class="xz-input" id="wl2-name" name="name" autocomplete="name" required></div>
          <div class="xz-field"><label class="xz-label" for="wl2-school">School or college</label><input class="xz-input" id="wl2-school" name="school" autocomplete="organization" required></div>
          <div class="xz-field"><label class="xz-label" for="wl2-students">Students</label><select class="xz-select" id="wl2-students" name="students"><option>Under 500</option><option>500 to 2,000</option><option>Over 2,000</option></select></div>
          <button class="xz-btn xz-btn--primary xz-btn--block" type="submit">Ask for early access</button>
          <p class="xz-help" style="margin: 0">We open 50 schools a month, in the order they asked.</p>
        </div>
      </form>
    </div>
  </div>
</section>
```

**Built from** [checklist](https://xsenze-ui.vercel.app/docs/blocks.html#checklist), [inputs](https://xsenze-ui.vercel.app/docs/forms/inputs.html), [select](https://xsenze-ui.vercel.app/docs/forms/select.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/waitlist.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
