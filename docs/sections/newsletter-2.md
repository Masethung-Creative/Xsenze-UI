# Newsletter 2

Sections › Newsletter. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/newsletter-2.html

A card where people choose topics with checkboxes before they give their email.

```html
<section class="xz-band xz-band--muted" aria-labelledby="newsletter-2-title">
  <div class="xz-container xz-container--sm">
    <form class="xz-card" action="#" method="post">
      <div class="xz-card__body xz-stack xz-gap-4">
        <i data-xz-icon="mail" data-size="lg" class="xz-text-accent"></i>
        <h2 class="xz-h3" id="newsletter-2-title" style="margin: 0">Choose what we send you</h2>
        <fieldset class="xz-fieldset xz-stack xz-gap-2" style="border: 0; padding: 0; margin: 0">
          <legend class="xz-label">Topics</legend>
          <label class="xz-check"><input type="checkbox" name="topics" value="fees" checked><span>Fees and GST</span></label>
          <label class="xz-check"><input type="checkbox" name="topics" value="exams" checked><span>Exams and boards</span></label>
          <label class="xz-check"><input type="checkbox" name="topics" value="product"><span>New features</span></label>
        </fieldset>
        <div class="xz-field"><label class="xz-label" for="nl2-email">Email</label><input class="xz-input" id="nl2-email" name="email" type="email" autocomplete="email" required></div>
        <button class="xz-btn xz-btn--primary" type="submit">Subscribe</button>
        <p class="xz-help" style="margin: 0">Once a month. Leave with one click from any letter.</p>
      </div>
    </form>
  </div>
</section>
```

**Built from** [checkboxes](https://xsenze-ui.vercel.app/docs/forms/choices.html), [input](https://xsenze-ui.vercel.app/docs/forms/inputs.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/newsletter.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
