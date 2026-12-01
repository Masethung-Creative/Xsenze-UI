# Contact 2

Sections › Contact. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/contact-2.html

Phone, email and address in a list beside a short enquiry form with a +91 mobile field and a class to choose.

```html
<section class="xz-band" aria-labelledby="contact-2-title">
  <div class="xz-container">
    <div class="xz-grid" style="align-items: start">
      <div class="xz-col-12 xz-col-lg-5 xz-stack xz-gap-4">
        <p class="xz-overline">Contact</p>
        <h2 class="xz-h2" id="contact-2-title">Talk to the admissions office</h2>
        <p class="xz-text-muted">We reply the same working day. For a visit, choose a Saturday below.</p>
        <ul class="xz-list" aria-label="Ways to reach us">
          <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="phone"></i></span><div class="xz-list__body"><div class="xz-list__title">+91 20 2500 0000</div><div class="xz-list__text">Monday to Saturday, 9 am to 4 pm</div></div></li>
          <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="mail"></i></span><div class="xz-list__body"><div class="xz-list__title">admissions@example.com</div><div class="xz-list__text">Replies within a day</div></div></li>
          <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="map-pin"></i></span><div class="xz-list__body"><div class="xz-list__title">Paud Road, Kothrud, Pune 411038</div><div class="xz-list__text"><a class="xz-link" href="#">Open in maps</a></div></div></li>
        </ul>
      </div>
      <form class="xz-card xz-col-12 xz-col-lg-7" action="#" method="post" data-xz-validate>
        <div class="xz-card__body xz-stack xz-gap-4">
          <div class="xz-grid"><div class="xz-field xz-col-12 xz-col-md-6"><label class="xz-label" for="ct2-name">Parent's name</label><input class="xz-input" id="ct2-name" name="name" autocomplete="name" required></div><div class="xz-field xz-col-12 xz-col-md-6"><label class="xz-label" for="ct2-mobile">Mobile</label><div class="xz-input-group"><span class="xz-input-group__addon">+91</span><input class="xz-input" id="ct2-mobile" name="mobile" type="tel" inputmode="numeric" autocomplete="tel-national" pattern="[0-9]{10}" required></div></div></div>
          <div class="xz-field"><label class="xz-label" for="ct2-class">Class for admission</label><select class="xz-select" id="ct2-class" name="class"><option>Nursery</option><option>Class 1 to 5</option><option>Class 6 to 10</option><option>Class 11 and 12</option></select></div>
          <div class="xz-field"><label class="xz-label" for="ct2-note">Your question <span class="xz-label__optional">(optional)</span></label><textarea class="xz-textarea" id="ct2-note" name="message" rows="4"></textarea></div>
          <button class="xz-btn xz-btn--primary" type="submit">Send</button>
        </div>
      </form>
    </div>
  </div>
</section>
```

**Built from** [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html), [inputs](https://xsenze-ui.vercel.app/docs/forms/inputs.html), [form validation](https://xsenze-ui.vercel.app/docs/forms/validation.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/more.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
