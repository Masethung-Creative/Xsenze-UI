# Path diagram

Components › Data. Needs xsenze-data.min.css and xsenze-data.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/path.html

Steps from a start to a result, joined by curved lines that draw in one after another: how an order reached a customer, how a refund was approved, how a lab report came back. Write an ordered list; the script draws the lines. Without it the steps read as a numbered list, and on phones they line up down the middle.

```html
<div class="xz-tabs" data-xz-tabs style="width: 100%">
  <div class="xz-tabs__list" role="tablist" aria-label="Examples">
    <button class="xz-tabs__tab" role="tab" type="button">Order</button>
    <button class="xz-tabs__tab" role="tab" type="button">Refund</button>
    <button class="xz-tabs__tab" role="tab" type="button">Lab report</button>
  </div>
  <div class="xz-tabs__panel xz-dotgrid" role="tabpanel">
    <ol class="xz-path" data-xz-path aria-label="How order 48213 reached the customer">
      <li><span class="xz-path__dot"><i data-xz-icon="receipt"></i></span><span class="xz-path__label">Ordered</span></li>
      <li><span class="xz-path__tag"><i data-xz-icon="package" data-size="sm"></i>Packed · Pune hub</span></li>
      <li class="is-current"><span class="xz-path__note">2 h ago</span><span class="xz-path__dot"><i data-xz-icon="map-pin"></i></span><span class="xz-path__label">Out for delivery</span></li>
      <li><div class="xz-path__media"><div style="padding: var(--xz-space-3)"><strong class="xz-small">Delivered</strong><div class="xz-caption">Expected by 6 pm</div></div></div></li>
    </ol>
  </div>
  <div class="xz-tabs__panel xz-dotgrid" role="tabpanel">
    <ol class="xz-path xz-path--dashed" data-xz-path aria-label="How a refund is approved">
      <li><span class="xz-path__dot"><i data-xz-icon="rotate-ccw"></i></span><span class="xz-path__label">Return asked</span></li>
      <li><span class="xz-path__tag"><i data-xz-icon="search" data-size="sm"></i>Checked by the store</span></li>
      <li><span class="xz-path__tag"><i data-xz-icon="badge-check" data-size="sm"></i>Approved by finance</span></li>
      <li><span class="xz-path__dot"><i data-xz-icon="wallet"></i></span><span class="xz-path__label">₹2,499 back to UPI</span></li>
    </ol>
  </div>
  <div class="xz-tabs__panel xz-dotgrid" role="tabpanel">
    <ol class="xz-path xz-path--straight" data-xz-path aria-label="How a blood test report comes back">
      <li><span class="xz-path__dot"><i data-xz-icon="calendar"></i></span><span class="xz-path__label">Sample taken</span></li>
      <li><span class="xz-path__tag"><i data-xz-icon="clipboard-list" data-size="sm"></i>Tested · 14 values</span></li>
      <li><span class="xz-path__dot"><i data-xz-icon="file-text"></i></span><span class="xz-path__label">Report signed by the doctor</span></li>
    </ol>
  </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-path` + `data-xz-path` | On an `ol` with an `aria-label`. One `li` per step. |
| `xz-path__dot` `__tag` `__media` | What a step shows: a round icon (`__dot--lg` is larger), a small boxed label, or a picture or small card. The lines join these. |
| `xz-path__label` `__note` | Text under the step, and a small note beside it (under it on phones). |
| `li.is-current` | Tints the step where things are now. Say it in words too, as in "Out for delivery". |
| `xz-path--straight` `--dashed` | Every step in the middle; dashed lines. |
| `--xz-path-x` `--xz-path-color` `--xz-path-gap` | On a step: where it sits across (50% is the middle). On the list: the line colour and the space between steps. |
| `el.xzPath.redraw()` `.replay()` | Draw the lines again after changing the steps; play the drawing again. It replays by itself when its tab is opened. |

- **Accessibility:** the lines are decoration. The order of the list carries the meaning, so write each step so it reads well on its own.
