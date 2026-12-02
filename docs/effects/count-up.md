# Count-up

Effects › Text. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/count-up.html

A number that counts up to its value when it comes on screen, in Indian grouping. The real number is in the markup, so it reads right without the script.

```html
<dl class="xz-row xz-gap-6" style="flex-wrap: wrap; margin: 0">
  <div><dt class="xz-small xz-text-muted">Students</dt><dd class="xz-h2" style="margin: 0" data-xz-countup>1,240</dd></div>
  <div><dt class="xz-small xz-text-muted">Fees collected</dt><dd class="xz-h2" style="margin: 0" data-xz-countup>₹12,50,000</dd></div>
  <div><dt class="xz-small xz-text-muted">Pass rate</dt><dd class="xz-h2" style="margin: 0" data-xz-countup>98.4%</dd></div>
  <div><dt class="xz-small xz-text-muted">Founded</dt><dd class="xz-h2" style="margin: 0" data-xz-countup>1998</dd></div>
</dl>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-countup` | On the element holding the number: how long to count, in milliseconds (1400). |

Screen readers read the final number once. With less motion the number shows at once.
