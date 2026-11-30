# Text scramble

Effects › Text. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/scramble.html

> See also: see also the [glowing heading](https://xsenze-ui.vercel.app/docs/effects/glow.html) and the [odometer](https://xsenze-ui.vercel.app/docs/components/odometer.html).

`data-xz-scramble` on a link or a short word shuffles its letters for a moment when the pointer or focus arrives, then settles back from the start; screen readers always hear the real word.

```html
<ul class="xz-prompts" aria-label="Contact">
  <li><a class="xz-link--prompt" href="#scramble" data-xz-scramble>LinkedIn</a></li>
  <li><a class="xz-link--prompt" href="#scramble" data-xz-scramble>Mail</a></li>
  <li><a class="xz-link--prompt" href="#scramble" data-xz-scramble>Instagram</a></li>
</ul>
```

| Attribute | Use | Default |
| --- | --- | --- |
| `data-xz-scramble` | Letters shuffle on hover and focus. A number sets how many steps it takes. | Length + 4 |

It follows a mouse or pen and keyboard focus, and stands still with less motion.
