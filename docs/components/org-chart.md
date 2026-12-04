# Org chart

Components › Data. Needs xsenze-data.min.css and xsenze-data.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/org-chart.html

Who reports to whom, as a tree of cards from the top down. Write a nested list; the stylesheet draws the lines, and the script adds a button to fold away each person's team. On phones it becomes an indented list that reads top to bottom.

```html
<ul class="xz-org" data-xz-org aria-label="Academy team" style="width: 100%">
  <li>
    <div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">MI</span><strong>Meera Iyer</strong><span>Founder</span></div>
    <ul>
      <li>
        <div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">RV</span><strong>Rahul Verma</strong><span>Head of sales</span></div>
        <ul>
          <li><div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">NJ</span><strong>Neha Joshi</strong><span>Counsellor</span></div></li>
          <li><div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">IK</span><strong>Imran Khan</strong><span>Counsellor</span></div></li>
        </ul>
      </li>
      <li>
        <div class="xz-org__card is-you"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">KS</span><strong>Kabir Singh</strong><span>Head of teaching</span></div>
        <ul>
          <li><div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">PD</span><strong>Priya Das</strong><span>Trainer, Excel</span></div></li>
          <li><div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">JT</span><strong>Joseph Thomas</strong><span>Trainer, Python</span></div></li>
          <li><div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">HK</span><strong>Harpreet Kaur</strong><span>Trainer, English</span></div></li>
        </ul>
      </li>
      <li data-collapsed>
        <div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">LR</span><strong>Lakshmi Rao</strong><span>Accounts</span></div>
        <ul>
          <li><div class="xz-org__card"><span class="xz-avatar xz-avatar--sm" aria-hidden="true">SP</span><strong>Sanjay Patel</strong><span>Fees desk</span></div></li>
        </ul>
      </li>
    </ul>
  </li>
</ul>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-org` + `data-xz-org` | On the top `ul`, with an `aria-label`. Each `li` holds a card and, for a person with a team, a nested `ul`. |
| `xz-org__card` | The person: an `xz-avatar`, the name in `strong` and the role in a `span`. `is-you` or `aria-current` marks one. |
| `xz-org__toggle` | Added by the script to each card with a team: how many report to them, and a button to fold the team away. |
| `li data-collapsed` | Starts that team folded. |
| `xz:toggle` | Fires on the `li` with `open`. |

Wide trees scroll sideways. For a large company, show one or two levels and link each card to that person's own chart.
