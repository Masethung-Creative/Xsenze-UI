# Waitlist 1

Sections › Waitlist. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/waitlist-1.html

A centred launch note on a fine dot field: a badge with the date, the promise, an email field and how many are waiting.

```html
<section class="xz-band" aria-labelledby="waitlist-1-title">
  <div class="xz-dotfield xz-dotfield--fine"></div>
  <div class="xz-container xz-container--sm xz-stack xz-gap-6" style="text-align: center; justify-items: center">
    <span class="xz-badge xz-badge--accent">Opening in January</span>
    <h2 class="xz-h1" id="waitlist-1-title">The parent app is almost here</h2>
    <p class="xz-lead xz-text-muted">Fees, attendance and homework on one screen, in eight languages. Join the list and we will tell your school first.</p>
    <form class="xz-row xz-row--nowrap" action="#" method="post" style="width: min(100%, 28rem)">
      <label class="xz-sr-only" for="wl1-email">Work email</label>
      <input class="xz-input xz-input--lg" style="flex: 1; min-width: 0" id="wl1-email" name="email" type="email" autocomplete="email" placeholder="you@school.edu.in" required>
      <button class="xz-btn xz-btn--primary xz-btn--lg" type="submit">Join the list</button>
    </form>
    <div class="xz-row" style="justify-content: center"><div class="xz-avatar-group" aria-hidden="true"><span class="xz-avatar xz-avatar--sm">MI</span><span class="xz-avatar xz-avatar--sm xz-avatar--accent">RD</span><span class="xz-avatar xz-avatar--sm">SQ</span></div><span class="xz-small xz-text-muted">2,340 schools are waiting</span></div>
  </div>
</section>
```

**Built from** [dot field](https://xsenze-ui.vercel.app/docs/blocks.html#dotfield), [input](https://xsenze-ui.vercel.app/docs/forms/inputs.html), [avatar group](https://xsenze-ui.vercel.app/docs/components/avatars.html).

From the [section library](https://xsenze-ui.vercel.app/templates/sections/waitlist.html) ([every section](https://xsenze-ui.vercel.app/docs/sections.html)). It needs only the main files.
