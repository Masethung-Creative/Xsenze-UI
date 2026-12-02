# Leaderboard

Components › Learning. Page with live previews: https://xsenze-ui.vercel.app/docs/components/leaderboard.html

A ranked list for a class or a quiz: the top three stand out, each row shows the points as a bar and the change since last week, and the learner's own row is marked.

```html
<ol class="xz-leaderboard" aria-label="Batch B-14, points this term" style="width: min(100%, 30rem)">
  <li class="xz-leaderboard__row">
    <span class="xz-leaderboard__rank">1</span>
    <span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">PN</span>
    <span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Priya Nair</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 98%"></span></span></span>
    <span class="xz-leaderboard__points">980<span class="xz-leaderboard__change is-up">▲ 2<span class="xz-sr-only"> places up</span></span></span>
  </li>
  <li class="xz-leaderboard__row">
    <span class="xz-leaderboard__rank">2</span>
    <span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">AM</span>
    <span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Arjun Mehta</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 94%"></span></span></span>
    <span class="xz-leaderboard__points">940<span class="xz-leaderboard__change">No change<span class="xz-sr-only"></span></span></span>
  </li>
  <li class="xz-leaderboard__row">
    <span class="xz-leaderboard__rank">3</span>
    <span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">AI</span>
    <span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Ananya Iyer</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 91%"></span></span></span>
    <span class="xz-leaderboard__points">910<span class="xz-leaderboard__change is-down">▼ 1<span class="xz-sr-only"> places down</span></span></span>
  </li>
  <li class="xz-leaderboard__row is-you" aria-current="true">
    <span class="xz-leaderboard__rank">4</span>
    <span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">RK</span>
    <span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Rohan Kulkarni (you)</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 87%"></span></span></span>
    <span class="xz-leaderboard__points">870<span class="xz-leaderboard__change is-up">▲ 3<span class="xz-sr-only"> places up</span></span></span>
  </li>
  <li class="xz-leaderboard__row">
    <span class="xz-leaderboard__rank">5</span>
    <span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">MI</span>
    <span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Meera Iyer</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 82%"></span></span></span>
    <span class="xz-leaderboard__points">820<span class="xz-leaderboard__change is-down">▼ 2<span class="xz-sr-only"> places down</span></span></span>
  </li>
</ol>
```

| Class or attribute | Use |
| --- | --- |
| `xz-leaderboard` | On an `ol`, with an `aria-label`. |
| `xz-leaderboard__row` | Each row. `is-you` and `aria-current="true"` mark the learner's own. |
| `xz-leaderboard__rank` | The place; the first three get a ring. |
| `xz-leaderboard__name` | The name; long names are cut with an ellipsis. |
| `xz-leaderboard__bar` | The bar, with `--xz-points` as a share of the top score. |
| `xz-leaderboard__points` | The points, with `xz-leaderboard__change` under them: `is-up` or `is-down`. |

CSS only. Say what the points are for and over what time, and keep the change in words for screen readers, as above.
