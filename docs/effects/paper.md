# Paper colours

Effects › Page parts. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/paper.html

> See also: the kit's own palette and tokens are in [Foundations](https://xsenze-ui.vercel.app/docs/foundations/colour.html); light and dark themes in [Get started](https://xsenze-ui.vercel.app/docs/getting-started.html#themes).

Cream paper, dark brown ink and a terracotta accent, for pages that sit beside a dark one, such as a project page or a contact page. Set `data-xz-palette="paper"` on the page or on one section: the kit's colour tokens follow, so buttons, fields, links and focus rings take the new colours. Every pair of text and background meets WCAG AA.

```html
<div data-xz-palette="paper" style="display: grid; gap: var(--xz-space-3); width: 100%; max-width: 30rem; padding: var(--xz-space-6); border-radius: var(--xz-radius-lg)">
  <p class="xz-glow" style="margin: 0; color: var(--xz-accent-text); font-family: var(--xz-font-display); font-size: 2.25rem; font-weight: var(--xz-font-weight-bold); letter-spacing: -0.03em">Making the complex clear</p>
  <p style="margin: 0; color: var(--xz-text-muted)">Body text in the muted ink, with a <a class="xz-link" href="#paper">link</a>.</p>
  <div class="xz-field"><label class="xz-label" for="paper-name">Name</label><input class="xz-input" id="paper-name"></div>
  <div style="display: flex; gap: var(--xz-space-2)"><button class="xz-btn xz-btn--primary" type="button">Get in touch</button><button class="xz-btn" type="button">Later</button></div>
</div>
```

The film frame ([`xz-crt--film`](https://xsenze-ui.vercel.app/docs/effects/crt.html#crt--styles)) and the [photo and dots](https://xsenze-ui.vercel.app/docs/effects/split.html) suit it. See the project and contact pages in the [portfolio template](https://xsenze-ui.vercel.app/docs/templates.html#portfolio).
