# Citations

Components › AI. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/citations.html

Small numbers in an answer that point at its sources, so people can check where each fact came from. Pointing at a number, or tabbing to it, lights up its source under the reply; following it goes there.

```html
<div class="xz-message xz-message--assistant" style="max-width: 40rem">
  <span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span>
  <div class="xz-message__body">
    <div class="xz-message__bubble xz-prose xz-prose--sm"><p>The final test is on 12 December at 10 am<a class="xz-cite" href="#cite-src-1" aria-label="Source 1: Exam timetable">1</a>. You need 75% attendance to sit it<a class="xz-cite" href="#cite-src-2" aria-label="Source 2: Batch rules">2</a>, and the pass mark is 60%<a class="xz-cite" href="#cite-src-2" aria-label="Source 2: Batch rules">2</a>.</p></div>
    <ol class="xz-sources" aria-label="Sources">
      <li><a id="cite-src-1" href="#citations">Exam timetable, Batch B-14</a></li>
      <li><a id="cite-src-2" href="#citations">Batch rules 2026</a></li>
    </ol>
  </div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `a.xz-cite` | The number in the text. Its `href` is the source's `id`. Give it an `aria-label` such as "Source 1: Exam timetable", because a number alone says little to a screen reader. |
| `xz-sources` | The sources under the reply, numbered in order. Put the `id` on each link. |
| `is-cited` | Set by the script on a citation and its source while one of them is pointed at or focused. |
