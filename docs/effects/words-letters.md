# Words and letters

Effects › Text. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/words-letters.html

A heading whose words or letters arrive in turn when it comes on screen: rising, or coming into focus from a blur. Letters can also bob under the pointer.

```html
<div class="xz-stack xz-gap-4" style="text-align: center">
  <h3 class="xz-h2" style="margin: 0" data-xz-words>Every child is known by name</h3>
  <h3 class="xz-h2" style="margin: 0" data-xz-letters="blur">Results day</h3>
  <a class="xz-h3 xz-link xz-link--quiet" href="#words-letters" data-xz-letters="wave">Hover over me</a>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-words` | Splits into words. `"blur"` brings them into focus instead of rising. |
| `data-xz-letters` | Splits into letters: `"rise"`, `"blur"` or `"wave"` (bob under the pointer). |
| `--xz-words-step` | The time between pieces (45ms). |

Screen readers hear the whole line, read from the `aria-label` the script adds. Keep it to short headings. With less motion the text shows at once.
