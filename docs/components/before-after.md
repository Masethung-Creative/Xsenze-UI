# Before and after

Components › Media. Needs xsenze-tools.min.css and xsenze-tools.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/before-after.html

Two pictures in one frame with a line between them: a scan before and after clean-up, a photo before and after a filter, a design before and after feedback. Drag anywhere on the picture, or focus it and use the arrow keys, Home and End. Without the script the two pictures sit side by side.

> See also: Compares two pictures. To compare options, such as plans or prices, use [Compare](https://xsenze-ui.vercel.app/docs/blocks.html#compare) in Blocks.

```html
<figure class="xz-beforeafter" data-xz-beforeafter data-xz-before="Scanned" data-xz-after="Cleaned" aria-label="Answer sheet, scanned and cleaned" style="max-width: 40rem">
  <img src="media/scan-before.svg" alt="Answer sheet as scanned: yellowed paper and faint pencil">
  <img src="media/scan-after.svg" alt="The same sheet cleaned: white paper and dark ink">
  <figcaption>Drag the line, or focus the picture and use the arrow keys.</figcaption>
</figure>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-beforeafter` + `data-xz-beforeafter` | On a `figure` with two pictures (`img`, `picture`, `video` or `svg`) of the same shape, and an optional `figcaption`. Give it an `aria-label`. |
| `data-xz-before`, `data-xz-after` | The two tags. "Before" and "After" unless set. |
| `data-xz-start="30"` | Where the line starts, in per cent. 50 unless set. |
| `xz:compare` | Fires as the line moves, with `event.detail.position`. |
| `element.xzBeforeafter` | `set(30)` and `get()`. |
