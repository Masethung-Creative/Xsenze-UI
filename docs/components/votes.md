# Votes

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/votes.html

A button that adds your vote and takes it back on a second press, with a count that rolls up or down. Your vote is kept on the device. A select or a pair of radio buttons sorts a list by the most votes or the newest, and items glide to their new places.

```html
<div class="xz-stack xz-gap-3" style="width: 100%; max-width: 38rem">
  <div class="xz-row xz-row--between"><strong>Menu ideas for the winter</strong><div class="xz-segmented" role="radiogroup" aria-label="Sort ideas" data-xz-vote-sort="#vote-list"><label><input type="radio" name="vote-sort" value="top" checked><span>Top</span></label><label><input type="radio" name="vote-sort" value="new"><span>New</span></label></div></div>
  <ol class="xz-stack xz-gap-3" id="vote-list" style="margin: 0; padding: 0; list-style: none">
    <li data-date="2026-11-20"><article class="xz-idea"><button class="xz-vote xz-vote--stack" type="button" data-xz-vote="docs-idea-1"><i data-xz-icon="arrow-up"></i><span class="xz-vote__count">42</span></button><div class="xz-idea__body"><h3 class="xz-idea__title">Millet khichdi bowl at lunch</h3><p class="xz-idea__text">Lighter than the thali, and the office crowd keeps asking.</p><div class="xz-idea__meta"><span><i data-xz-icon="message-square"></i>8</span><span class="xz-badge xz-badge--info">Trying out</span></div></div></article></li>
    <li data-date="2026-12-04"><article class="xz-idea"><button class="xz-vote xz-vote--stack" type="button" data-xz-vote="docs-idea-2"><i data-xz-icon="arrow-up"></i><span class="xz-vote__count">17</span></button><div class="xz-idea__body"><h3 class="xz-idea__title">Ginger jaggery tea in a flask for two</h3><p class="xz-idea__text">For delivery orders after 7 pm.</p><div class="xz-idea__meta"><span><i data-xz-icon="message-square"></i>3</span><span class="xz-badge">New</span></div></div></article></li>
    <li data-date="2026-11-28"><article class="xz-idea"><button class="xz-vote xz-vote--stack" type="button" data-xz-vote="docs-idea-3"><i data-xz-icon="arrow-up"></i><span class="xz-vote__count">29</span></button><div class="xz-idea__body"><h3 class="xz-idea__title">Sarson ka saag on weekends only</h3><p class="xz-idea__text">Greens are best in January; keep it small so nothing goes to waste.</p><div class="xz-idea__meta"><span><i data-xz-icon="message-square"></i>11</span><span class="xz-badge xz-badge--success">Planned</span></div></div></article></li>
  </ol>
  <p class="xz-row" style="gap: var(--xz-space-3)"><span class="xz-small xz-text-muted">On one line:</span><button class="xz-vote" type="button" data-xz-vote="docs-idea-inline" data-label="Late-night biryani"><i data-xz-icon="arrow-up"></i><span class="xz-vote__count">9</span></button></p>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `button.xz-vote` + `data-xz-vote="id"` | The vote. The id keeps your vote on this device. `.xz-vote__count` holds the count; `aria-pressed="true"` if you had already voted. |
| `xz-vote--stack` | The count under the arrow, for the side of a card. |
| `data-label` | What the vote is for, if there is no heading near it. The button reads "Vote for Late-night biryani, 9 votes". |
| `data-xz-vote-sort="#list"` | On a `select` or radio group with the values `top`, `new` or `old`. Items give their date in `data-date`. |
| `xz-idea`, `__body`, `__title`, `__text`, `__meta` | A card with the vote at its side. |
| `button.xzVote`, `list.xzVoteSort(by)` | `set(on)`, `count`, `voted`; sort a list from your own code. |
| `xz:vote` | Fires with `id`, `voted` and `count`. Cancel it to refuse (for example, someone not signed in). |

- **Accessibility:** a toggle button with `aria-pressed` and its count in its name. Sorting moves the items in the page, so reading order follows what you see.
- Count votes on your server; the device only remembers your own.
