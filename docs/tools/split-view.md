# Split view

Tools › Layout. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/split-view.html

Two panes with a handle between them: a list and its detail, a question and its answer, a form and its preview. Drag the handle, or focus it and use the arrow keys; Shift moves further, Home and End go to the limits, and Enter folds the first pane away and back. A name remembers the size on this device. On phones the panes stack.

```html
<div class="xz-split" data-xz-split="docs-lessons" data-xz-label="Resize the lesson list" style="--xz-split: 34%; height: 17rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <nav class="xz-split__pane" aria-label="Lessons">
    <ul class="xz-sidebar__nav" style="padding-block: var(--xz-space-2)">
      <li><a class="xz-sidebar__link" href="#split-view">1. Cells and ranges</a></li>
      <li><a class="xz-sidebar__link" href="#split-view" aria-current="page">2. Formulas</a></li>
      <li><a class="xz-sidebar__link" href="#split-view">3. Pivot tables</a></li>
      <li><a class="xz-sidebar__link" href="#split-view">4. Lookups</a></li>
      <li><a class="xz-sidebar__link" href="#split-view">5. Charts</a></li>
    </ul>
  </nav>
  <article class="xz-split__pane" style="padding: var(--xz-space-5)">
    <h4 class="xz-h5" style="margin-top: 0">2. Formulas</h4>
    <p class="xz-small">Start every formula with an equals sign. <code class="xz-code">=SUM(B2:B9)</code> adds the fees in B2 to B9, and <code class="xz-code">=AVERAGE(C2:C9)</code> gives the batch's average mark.</p>
    <p class="xz-small xz-text-muted">Drag the line on the left to give this lesson more room.</p>
  </article>
</div>
```

Add `xz-split--rows` to put the panes one above the other.

```html
<div class="xz-split xz-split--rows" data-xz-split data-xz-label="Resize the question" style="--xz-split: 45%; height: 16rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <div class="xz-split__pane" style="padding: var(--xz-space-4)"><p class="xz-small" style="margin: 0"><strong>Question 4.</strong> A batch of 40 learners pays ₹12,500 each. How much is collected? Show your working.</p></div>
  <div class="xz-split__pane" style="padding: var(--xz-space-4)"><label class="xz-label" for="sv-answer">Your working</label><textarea class="xz-textarea" id="sv-answer" rows="3">40 × 12,500 = 5,00,000</textarea></div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-split` + `data-xz-split="name"` | Around two `xz-split__pane` elements. The script adds the handle between them. The name remembers the size; leave it empty to start fresh each time. |
| `--xz-split` | The first pane's starting size, such as `34%`. |
| `data-xz-min`, `data-xz-max` | The limits, in per cent. 15 and 85 unless set. |
| `data-xz-label` | The handle's name for screen readers, such as "Resize the lesson list". |
| `xz-split--rows` | Panes one above the other. |
| `xz-split--keep` | Keeps two panes side by side on phones too. |
| `xz:resize` | Fires as the size changes, with `event.detail.size` and `collapsed`. |
| `element.xzSplit` | `set(40)`, `get()`, `collapse()`, `restore()` and `toggle()`. |
