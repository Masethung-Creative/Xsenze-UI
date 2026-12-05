# Milestones

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/milestones.html

The points a project has to pass, in order along a line: done ones are filled, the next one is ringed and a late one turns red with its date. On phones it becomes a column. It is an ordered list, so it reads in order without the styles. CSS only.

```html
<ol class="xz-milestones" aria-label="Clinic fit-out milestones" style="width: 100%">
  <li class="is-done"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Site handed over</span><span class="xz-milestones__date">4 Sep</span></li>
  <li class="is-done"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Walls and wiring</span><span class="xz-milestones__date">18 Oct</span></li>
  <li class="is-next is-late"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Fire safety check</span><span class="xz-milestones__date">Due 28 Nov · 7 days late</span></li>
  <li><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Equipment in</span><span class="xz-milestones__date">15 Dec</span></li>
  <li><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Opening day</span><span class="xz-milestones__date">12 Jan</span></li>
</ol>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-milestones` | On an `ol`. Each `li` holds `__dot`, `__name` and `__date`. |
| `is-done` `is-next` `is-late` | Passed (filled, and the line on to the next is filled); the next one (ringed); late (red, with the delay in its date). |

- **Accessibility:** say the state in words where it matters, as "7 days late" above; the fill alone is not enough.
