# Activity log

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/activity-log.html

Who did what and when, grouped by day: changes show the old value struck through beside the new one, comments show as quotes, and anything new arrives at the top with a short glide. Filters for the person, the kind of change and how far back hide what does not match and any day left empty; times from the last week read as "2 hours ago" with the full date in a tooltip. Use it for an audit trail as well as for a feed of recent work.

```html
<section class="xz-activity" id="act-demo" data-xz-activity aria-labelledby="act-title" style="width: 100%; max-width: 40rem">
  <div class="xz-activity__bar">
    <h3 id="act-title" style="margin: 0; font-size: var(--xz-font-size-md)">Claim MC-20419 · two-wheeler, Pune</h3>
  </div>
  <div class="xz-activity__bar">
    <select class="xz-select xz-select--sm" style="width: auto" data-xz-activity-filter="person" aria-label="Person"><option value="">Everyone</option><option value="nandini">Nandini Rao</option><option value="omkar">Omkar Jadhav</option><option value="system">System</option></select>
    <select class="xz-select xz-select--sm" style="width: auto" data-xz-activity-filter="kind" aria-label="Kind of change"><option value="">All changes</option><option value="status">Status</option><option value="comment">Comments</option><option value="file">Files</option><option value="money">Amounts</option></select>
    <span class="xz-activity__count"></span>
  </div>
  <ol class="xz-activity__days">
    <li data-today>
      <h4 class="xz-activity__day">Today</h4>
      <ol class="xz-activity__items">
        <li data-person="nandini" data-kind="status"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">NR</span><p class="xz-activity__text"><b>Nandini Rao</b> changed status <span class="xz-activity__change"><del>Survey done</del><i data-xz-icon="arrow-right"></i><ins>Approved</ins></span></p><time datetime="2026-12-06T10:42">10:42 am</time></li>
        <li data-person="nandini" data-kind="money"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">NR</span><p class="xz-activity__text"><b>Nandini Rao</b> changed the amount to pay <span class="xz-activity__change"><del>₹18,400</del><i data-xz-icon="arrow-right"></i><ins>₹16,950</ins></span></p><time datetime="2026-12-06T10:40">10:40 am</time></li>
      </ol>
    </li>
    <li>
      <h4 class="xz-activity__day">Yesterday</h4>
      <ol class="xz-activity__items">
        <li data-person="omkar" data-kind="comment"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">OJ</span><p class="xz-activity__text"><b>Omkar Jadhav</b> commented</p><time datetime="2026-12-05T17:15">5:15 pm</time><blockquote class="xz-activity__quote">The rear light was already cracked in the policy photos, so it is not part of this claim.</blockquote></li>
        <li data-person="omkar" data-kind="file"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">OJ</span><p class="xz-activity__text"><b>Omkar Jadhav</b> added 6 photos from the garage survey</p><time datetime="2026-12-05T16:58">4:58 pm</time></li>
        <li data-person="system" data-kind="status"><span class="xz-activity__icon xz-activity__icon--info"><i data-xz-icon="bot"></i></span><p class="xz-activity__text"><b>System</b> assigned the survey to <b>Omkar Jadhav</b> by nearest garage</p><time datetime="2026-12-05T09:05">9:05 am</time></li>
      </ol>
    </li>
  </ol>
  <p class="xz-activity__empty" hidden>No changes match these filters.</p>
  <button class="xz-btn xz-btn--sm" type="button" id="act-add" style="justify-self: start"><i data-xz-icon="plus" data-size="sm"></i>Add a change</button>
</section>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-activity` + `data-xz-activity` | The log. Inside, `ol.xz-activity__days` with one `li` per day: a heading (`.xz-activity__day`) and `ol.xz-activity__items`. |
| `data-person`, `data-kind` | On each item, for the filters. An item can have more than one kind, with spaces between. |
| `time[datetime]` | When. Within a week it reads "2 hours ago" and keeps the full date in a tooltip; add `data-fixed` to keep your own words. |
| `__text`, `__change` with `del` and `ins`, `__quote` | The sentence, an old and new value (read as "was" and "now" by screen readers), and a quoted comment. |
| `__icon` (`--success`, `--danger`, `--warning`, `--info`) | An icon in place of a face, for changes made by the system. |
| `data-xz-activity-filter` | On a `select` or a radio group: `person`, `kind` or `since` (days). Empty means everything. |
| `__bar`, `__count`, `__empty` | A row for the filters, how many show ("Showing 2 of 5"), and what shows when none match. |
| `element.xzActivity` | `add({ who, kind, html, person, time })` puts a change at the top of today; `filter({ person, kind, since })`. |
| `xz:activity` | Fires after filtering, with `shown` and `total`. |

- **Accessibility:** days are headed lists in order; each change is a sentence, so it reads well aloud; the count after filtering is in words.
- An audit trail should come from your server and not be editable in the page; this part only shows it.
