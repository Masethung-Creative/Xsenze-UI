# Links and dividers

Components › Actions. Page with live previews: https://xsenze-ui.vercel.app/docs/components/links.html

Links take people somewhere; they are underlined so they do not depend on colour. Dividers separate groups of content when spacing alone is not enough.

## Links

```html
<p class="xz-body">Read the <a class="xz-link" href="#links">refund policy</a> before you cancel a batch.</p>
<p class="xz-body xz-text-muted">Need help? <a class="xz-link xz-link--quiet" href="#links">Contact support</a>, Monday to Saturday.</p>
<p><a class="xz-link xz-link--standalone" href="#links">View all courses <i data-xz-icon="arrow-right" data-size="sm"></i></a></p>
<p><a class="xz-link xz-link--standalone" href="#links" target="_blank" rel="noopener">GST portal <i data-xz-icon="external-link" data-size="sm"></i><span class="xz-sr-only">(opens in a new tab)</span></a></p>
<p><a class="xz-link" aria-disabled="true">Download certificate</a> <span class="xz-caption">Available after you finish the course</span></p>
```

## Dividers

```html
<hr class="xz-divider">
<hr class="xz-divider xz-divider--strong">
<div class="xz-divider xz-divider--label" role="separator">or</div>
<div class="xz-row">
  <span class="xz-small">12 lessons</span>
  <span class="xz-divider xz-divider--vertical" role="separator" aria-orientation="vertical"></span>
  <span class="xz-small">6 hours</span>
  <span class="xz-divider xz-divider--vertical" role="separator" aria-orientation="vertical"></span>
  <span class="xz-small">Certificate included</span>
</div>
```

| Class | What it does |
| --- | --- |
| `xz-link` | Brand-coloured, underlined link. |
| `xz-link--quiet` | Takes the text colour. For links inside muted text. |
| `xz-link--standalone` | No underline until hover. For a link on its own line, with an icon. |
| `xz-divider` | Horizontal rule. Variants: `--strong`, `--vertical`, `--label`. |
