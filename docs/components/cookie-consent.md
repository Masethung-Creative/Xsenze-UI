# Cookie consent

Components › Messages. Page with live previews: https://xsenze-ui.vercel.app/docs/components/cookie-consent.html

Asks once which cookies a visitor allows, keeps the answer on their device, and stays out of the way after that. Accept and Reject are equal buttons, and nothing optional is ticked before the visitor chooses. A "Cookie settings" link anywhere on the site brings it back.

```html
<section class="xz-consent xz-consent--inline" data-xz-consent="docs-consent" aria-labelledby="cc-title">
  <h2 class="xz-consent__title" id="cc-title">Cookies on this site</h2>
  <p style="margin: 0">We use cookies to keep you signed in. With your yes, we also count visits to improve the site. <a class="xz-link" href="#cookie-consent">Cookie policy</a></p>
  <details>
    <summary class="xz-link">Choose cookies</summary>
    <div class="xz-stack xz-gap-2" style="margin-top: var(--xz-space-3)">
      <label class="xz-toggle"><input type="checkbox" role="switch" name="necessary" checked disabled><span>Needed for the site to work</span></label>
      <label class="xz-toggle"><input type="checkbox" role="switch" name="analytics"><span>Counting visits</span></label>
      <label class="xz-toggle"><input type="checkbox" role="switch" name="marketing"><span>Adverts on other sites</span></label>
      <button class="xz-btn xz-btn--sm" type="button" data-xz-consent-save style="align-self: flex-start">Save my choice</button>
    </div>
  </details>
  <div class="xz-consent__actions">
    <button class="xz-btn xz-btn--primary" type="button" data-xz-consent-accept>Accept all</button>
    <button class="xz-btn" type="button" data-xz-consent-reject>Reject all</button>
  </div>
</section>
<p class="xz-small xz-text-muted" id="cc-said" role="status" style="margin: var(--xz-space-3) 0 0">No choice yet.</p>
```

| Class or attribute | Use |
| --- | --- |
| `xz-consent` + `data-xz-consent` | The banner, fixed at the bottom of the screen. The value names the saved choice (default `xz-consent`). `--inline` keeps it in the page, as here. |
| `input[type=checkbox][name]` | Each kind of cookie, by name. A box that is `disabled` and `checked` is always on. |
| `data-xz-consent-accept` `-reject` `-save` | Allow everything, only what is needed, or what is ticked. The banner then hides. |
| `data-xz-consent-open` | On a link anywhere, such as "Cookie settings" in the footer: shows the banner again. |
| `xz:consent` · `Xsenze.consent.get()` | Event with `{ choices }` when a choice is saved; read the saved choice later (or `.reset()` it). Load analytics only once it says yes. |

The banner is a region with its own heading, not a dialog, so it never traps focus or blocks the page. Keep the words short and the two main buttons the same size.
