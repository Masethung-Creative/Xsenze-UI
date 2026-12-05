# Presence

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/presence.html

Who else is looking at the same thing right now: overlapping faces with a green dot, amber for away and a beating dot for someone typing, then the words "Rehana and 3 others are here". Past a set number of faces, the rest fold into "+3". Feed it from your live connection and people fade in and out as they come and go.

```html
<div class="xz-presence" id="presence-demo" data-xz-presence data-max="4">
  <span class="xz-presence__faces"><span class="xz-avatar xz-avatar--sm xz-avatar--round" data-name="Rehana Kapoor">RK</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" data-name="Yash Thakkar">YT</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" data-name="Lin Wei" data-state="idle">LW</span></span>
  <span class="xz-presence__text"></span>
</div>
<div class="xz-row" role="group" aria-label="Try it">
  <button class="xz-btn xz-btn--sm" type="button" data-presence="join">Someone joins</button>
  <button class="xz-btn xz-btn--sm" type="button" data-presence="type">Yash types</button>
  <button class="xz-btn xz-btn--sm" type="button" data-presence="leave">Someone leaves</button>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-presence` + `data-xz-presence` | The row. `data-max` is the most faces before "+N" (4 unless set); `data-me` is your own id, left out of the words. |
| `__faces`, `__text` | The avatars and the words. Each avatar has `data-name` and may have `data-state`: `active`, `idle` or `typing`. |
| `element.xzPresence` | `set(people)` with `[{ id, name, initials, avatar, state }]`, `join(person)`, `leave(id)`, `people`. |
| `xz:presence` | Fires with `people` after each change. |

- **Accessibility:** the group is named with the sentence and every name, so the faces are not read one by one. The dots repeat what the words say.
