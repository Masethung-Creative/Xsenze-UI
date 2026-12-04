# Tree view

Components › Data. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/tree-view.html

It lives in the apps files, with the chat and the quiz: load `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script, on the pages that use it. Without it, the markup still works as nested lists, all open.

Folders that open and close: course modules and lessons, departments and teams, files. Write nested lists; the script adds the arrows and the keys people know from file managers. Without it every level shows.

```html
<ul class="xz-tree" data-xz-tree="docs-modules" aria-label="Course modules" style="max-width: 24rem">
  <li><span><i data-xz-icon="folder" data-size="sm"></i>Module 1: Spreadsheets<span class="xz-tree__meta">3 lessons</span></span>
    <ul>
      <li><a href="#tree-view"><i data-xz-icon="file-text" data-size="sm"></i>Cells and ranges</a></li>
      <li><a href="#tree-view" aria-current="page"><i data-xz-icon="file-text" data-size="sm"></i>Formulas</a></li>
      <li><a href="#tree-view"><i data-xz-icon="play" data-size="sm"></i>Pivot tables</a></li>
    </ul>
  </li>
  <li><span><i data-xz-icon="folder" data-size="sm"></i>Module 2: SQL<span class="xz-tree__meta">2 lessons</span></span>
    <ul>
      <li><a href="#tree-view"><i data-xz-icon="file-text" data-size="sm"></i>Select and filter</a></li>
      <li><a href="#tree-view"><i data-xz-icon="file-text" data-size="sm"></i>Joins</a></li>
      <li><span><i data-xz-icon="folder" data-size="sm"></i>Practice sets</span>
        <ul>
          <li><a href="#tree-view"><i data-xz-icon="file" data-size="sm"></i>Set A: Sales</a></li>
          <li><a href="#tree-view"><i data-xz-icon="file" data-size="sm"></i>Set B: Admissions</a></li>
        </ul>
      </li>
    </ul>
  </li>
  <li><a href="#tree-view"><i data-xz-icon="badge-check" data-size="sm"></i>Final test</a></li>
</ul>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-tree="name"` | On the top `ul`, with an `aria-label`. The name remembers open folders on this device; leave the value empty to start closed each time. |
| `li` | Its first child is the label: a link for a page, or a `span` for a folder. A nested `ul` makes it a folder. |
| `data-open` | On an `li`: the folder starts open. |
| `aria-current="page"` | On the link to the page you are on. It is marked, and its folders open. |
| `xz-tree__meta` | Small text at the end of a label, such as a count. |
| `xz:toggle` | Fires when a folder opens or closes, with `event.detail.item` and `event.detail.open`. |
| `xz:select` | Fires when an item is chosen by click, Enter or Space, with `event.detail.item` and `event.detail.label`. Call `preventDefault()` to stop a link opening. |
| `element.xzTree` | `open(label)`, `close(label)`, `expandAll()` and `collapseAll()`. |
