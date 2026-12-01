# Upgrade prompt

App screens › App basics. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/upgrade.html

A card that explains what a higher plan adds, with the price on the button and a link to compare.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 28rem">
    <article class="xz-card xz-card--raised">
      <div class="xz-card__body xz-stack xz-gap-4" style="text-align: center; justify-items: center; padding: var(--xz-space-8)">
        <span class="xz-avatar xz-avatar--lg xz-avatar--round xz-avatar--accent" aria-hidden="true"><i data-xz-icon="crown"></i></span>
        <span class="xz-badge xz-badge--highlight">School plan</span>
        <h1 class="xz-h3" style="margin: 0">Collect fees by UPI</h1>
        <p class="xz-text-muted" style="margin: 0">Your Starter plan keeps attendance and notes. Move to School to send payment links, receipts and GST invoices.</p>
        <ul class="xz-stack xz-gap-2" style="list-style: none; margin: 0; padding: 0; text-align: start">
          <li class="xz-row xz-row--nowrap"><i data-xz-icon="check" data-size="sm" class="xz-text-success"></i>Payment links by SMS and WhatsApp</li>
          <li class="xz-row xz-row--nowrap"><i data-xz-icon="check" data-size="sm" class="xz-text-success"></i>Receipts and GST invoices on their own</li>
          <li class="xz-row xz-row--nowrap"><i data-xz-icon="check" data-size="sm" class="xz-text-success"></i>Instalments and late fees</li>
        </ul>
        <a class="xz-btn xz-btn--primary xz-btn--lg xz-btn--block" href="#">Move to School, ₹18 per student</a>
        <a class="xz-link xz-small" href="#">Compare plans</a>
      </div>
    </article>
  </div>
</div>
```

**Built from** [card](https://xsenze-ui.vercel.app/docs/components/cards.html), [badge](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/basics.html). It needs the main files.
