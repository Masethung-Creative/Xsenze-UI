# Book a demo 1

Sections › Product company. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/demo-1.html

What the demo shows beside a short form: name, work email, mobile, organisation, size, a day and a time slot.

```html
<section class="xz-band xz-band--muted" aria-labelledby="demo-1-title">
  <div class="xz-container">
    <div class="xz-grid" style="align-items: start">
      <div class="xz-col-12 xz-col-lg-5 xz-stack xz-gap-4">
        <p class="xz-overline">Book a demo</p>
        <h2 class="xz-h2" id="demo-1-title" style="margin: 0">See it with your own school's numbers</h2>
        <p class="xz-text-muted" style="margin: 0">A 30-minute call in English, Hindi or Tamil. No slides: we set up your classes and fees while you watch.</p>
        <ul class="xz-stack xz-gap-2" style="margin: 0; padding: 0; list-style: none">
          <li class="xz-row xz-row--nowrap"><i data-xz-icon="check" data-size="sm" class="xz-text-success"></i>Your fee plan, built live</li>
          <li class="xz-row xz-row--nowrap"><i data-xz-icon="check" data-size="sm" class="xz-text-success"></i>What moving from spreadsheets takes</li>
          <li class="xz-row xz-row--nowrap"><i data-xz-icon="check" data-size="sm" class="xz-text-success"></i>A price for your number of students</li>
        </ul>
        <p class="xz-small xz-text-muted" style="margin: 0">“The demo was our first setup session.” · Rahul Iyer, Bright Minds Coaching</p>
      </div>
      <form class="xz-card xz-col-12 xz-col-lg-7" action="#" method="post">
        <div class="xz-card__body xz-stack xz-gap-4">
          <div class="xz-grid">
            <div class="xz-field xz-col-12 xz-col-sm-6"><label class="xz-label" for="dm-name">Your name</label><input class="xz-input" id="dm-name" name="name" autocomplete="name" required></div>
            <div class="xz-field xz-col-12 xz-col-sm-6"><label class="xz-label" for="dm-email">Work email</label><input class="xz-input" id="dm-email" name="email" type="email" autocomplete="email" required></div>
            <div class="xz-field xz-col-12 xz-col-sm-6"><label class="xz-label" for="dm-phone">Mobile</label><input class="xz-input" id="dm-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="98765 43210" required></div>
            <div class="xz-field xz-col-12 xz-col-sm-6"><label class="xz-label" for="dm-org">School or company</label><input class="xz-input" id="dm-org" name="organisation" autocomplete="organization" required></div>
            <div class="xz-field xz-col-12 xz-col-sm-6"><label class="xz-label" for="dm-size">Students</label><select class="xz-select" id="dm-size" name="students"><option>Under 500</option><option>500 to 2,000</option><option>2,000 to 10,000</option><option>Over 10,000</option></select></div>
            <div class="xz-field xz-col-12 xz-col-sm-6"><label class="xz-label" for="dm-day">Day</label><input class="xz-input" id="dm-day" name="day" type="date" required></div>
          </div>
          <div class="xz-field">
            <span class="xz-label" id="dm-time">Time</span>
            <div class="xz-segmented xz-segmented--block" role="radiogroup" aria-labelledby="dm-time">
              <label><input type="radio" name="time" value="morning" checked><span>10 am to 1 pm</span></label>
              <label><input type="radio" name="time" value="afternoon"><span>2 pm to 5 pm</span></label>
              <label><input type="radio" name="time" value="evening"><span>6 pm to 8 pm</span></label>
            </div>
          </div>
          <button class="xz-btn xz-btn--primary xz-btn--block" type="submit">Book my demo</button>
          <p class="xz-help" style="margin: 0">We confirm by email and WhatsApp within a working day.</p>
        </div>
      </form>
    </div>
  </div>
</section>
```

**Built from** [inputs](https://xsenze-ui.vercel.app/docs/forms/inputs.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/product.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
