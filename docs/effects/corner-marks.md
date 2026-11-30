# Corner marks

Effects › Notes and marks. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/corner-marks.html

A thin "+" on each corner of a box, like crop marks, to frame a title or a picture without drawing a border. They sit outside the content and never catch the pointer.

```html
<div class="xz-corners" style="padding: var(--xz-space-6) var(--xz-space-8); text-align: center">
  <p class="xz-h3" style="margin: 0; text-transform: uppercase">Let's talk about<br>your next project</p>
</div>
<div class="xz-corners xz-corners--strong xz-corners--lg" style="padding: var(--xz-space-8); margin-inline-start: var(--xz-space-8)">
  <i data-xz-icon="image" data-size="lg"></i>
</div>
```

| Class | Use |
| --- | --- |
| `xz-corners` | On any box. Give it some padding so the marks clear the content. |
| `xz-corners--strong`, `xz-corners--lg` | Marks in the text colour; larger marks. |
