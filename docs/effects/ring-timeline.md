# Ring timeline

Effects › Parts for pages. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/ring-timeline.html

Steps placed around a circle, such as a school year or a process that repeats. The chosen step shows its words in the middle; the arrow keys move between steps. With too little room it goes back to a list.

```html
<div data-xz-ringline style="width: 100%">
  <ol>
    <li data-label="Jan"><h4>Applications</h4><p class="xz-small xz-text-muted">Forms open online and at the office.</p></li>
    <li data-label="Feb"><h4>Visits</h4><p class="xz-small xz-text-muted">Families see the school on Saturdays.</p></li>
    <li data-label="Mar"><h4>Offers</h4><p class="xz-small xz-text-muted">Letters go out by email and SMS.</p></li>
    <li data-label="Apr"><h4>Fees</h4><p class="xz-small xz-text-muted">Pay the first term to keep the seat.</p></li>
    <li data-label="Jun"><h4>First day</h4><p class="xz-small xz-text-muted">Classes start on 9 June.</p></li>
  </ol>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-ringline` | On the holder of an ordered list, three steps or more. |
| `data-label` | On each step: the short label in its circle (its number if left out). |
| `--xz-ring-size` | Width of the circle (22rem). |

Without the script it is a plain ordered list. The steps work as tabs, and the words in the middle are announced when they change.
