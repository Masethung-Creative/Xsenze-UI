# Newsletter 1

Sections › Newsletter. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/newsletter-1.html

One line and an email field with a button, in a ruled strip that fits between other sections.

```html
<section class="xz-band xz-band--tight xz-band--ruled" aria-labelledby="newsletter-1-title">
  <div class="xz-container">
    <div class="xz-row xz-row--between" style="align-items: center; gap: var(--xz-space-6)">
      <div class="xz-stack xz-gap-2" style="flex: 1 1 22rem">
        <h2 class="xz-h4" id="newsletter-1-title" style="margin: 0">One useful letter a month</h2>
        <p class="xz-text-muted" style="margin: 0">Fee rules, exam dates and what other schools are trying. No sales mail.</p>
      </div>
      <form class="xz-row xz-row--nowrap" action="#" method="post" style="flex: 1 1 22rem">
        <label class="xz-sr-only" for="nl1-email">Email</label>
        <input class="xz-input" style="flex: 1; min-width: 0" id="nl1-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
        <button class="xz-btn xz-btn--primary" type="submit">Subscribe</button>
      </form>
    </div>
  </div>
</section>
```

**Built from** [input](https://xsenze-ui.vercel.app/docs/forms/inputs.html), [button](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/newsletter.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
