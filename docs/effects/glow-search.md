# Glowing search

Effects › Buttons and fields. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/glow-search.html

A search box that lights up softly while it has focus, and types out examples of what to search for while it is empty.

```html
<form class="xz-searchglow" role="search" action="#glow-search" style="width: min(100%, 28rem)">
  <div class="xz-input-group">
    <i data-xz-icon="search" data-size="sm" class="xz-input-group__icon"></i>
    <label class="xz-sr-only" for="gs-q">Search the school site</label>
    <input class="xz-input" id="gs-q" type="search" placeholder="Search for " data-xz-hints="fees for Class 6|bus routes|the exam timetable|holiday list">
  </div>
</form>
```

| Class or attribute | Use |
| --- | --- |
| `xz-searchglow` | On the form or box around the search field. |
| `data-xz-hints` | On the input: examples separated by `\|`. They are typed after its placeholder. |

The examples only change the placeholder, and stop while the field has focus or text. With less motion the placeholder stays still.
