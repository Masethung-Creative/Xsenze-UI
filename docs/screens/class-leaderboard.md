# Class leaderboard

App screens › Learning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/class-leaderboard.html

A batch's leaderboard for the week, term or all time, beside the learner's own standing, the points to the next place, and how points are earned.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Leaderboard</h1><p class="xz-page-header__text">Batch B-14 · Data Analytics · 32 learners</p></div>
      <div class="xz-page-header__actions">
        <div class="xz-segmented" role="radiogroup" aria-label="Period">
          <label><input type="radio" name="lb-period" value="week"><span>This week</span></label>
          <label><input type="radio" name="lb-period" value="term" checked><span>This term</span></label>
          <label><input type="radio" name="lb-period" value="all"><span>All time</span></label>
        </div>
      </div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-col-12 xz-col-lg-8">
        <ol class="xz-leaderboard" aria-label="Batch B-14, points this term">
          <li class="xz-leaderboard__row"><span class="xz-leaderboard__rank">1</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">PN</span><span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Priya Nair</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 98%"></span></span></span><span class="xz-leaderboard__points">980<span class="xz-leaderboard__change is-up">▲ 2<span class="xz-sr-only"> places up</span></span></span></li>
          <li class="xz-leaderboard__row"><span class="xz-leaderboard__rank">2</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">AM</span><span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Arjun Mehta</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 94%"></span></span></span><span class="xz-leaderboard__points">940<span class="xz-leaderboard__change">No change</span></span></li>
          <li class="xz-leaderboard__row"><span class="xz-leaderboard__rank">3</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">AI</span><span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Ananya Iyer</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 91%"></span></span></span><span class="xz-leaderboard__points">910<span class="xz-leaderboard__change is-down">▼ 1<span class="xz-sr-only"> place down</span></span></span></li>
          <li class="xz-leaderboard__row is-you" aria-current="true"><span class="xz-leaderboard__rank">4</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">RK</span><span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Rohan Kulkarni (you)</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 87%"></span></span></span><span class="xz-leaderboard__points">870<span class="xz-leaderboard__change is-up">▲ 3<span class="xz-sr-only"> places up</span></span></span></li>
          <li class="xz-leaderboard__row"><span class="xz-leaderboard__rank">5</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">MP</span><span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Myra Pillai</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 82%"></span></span></span><span class="xz-leaderboard__points">820<span class="xz-leaderboard__change is-down">▼ 2<span class="xz-sr-only"> places down</span></span></span></li>
          <li class="xz-leaderboard__row"><span class="xz-leaderboard__rank">6</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">KS</span><span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Kabir Singh</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 76%"></span></span></span><span class="xz-leaderboard__points">760<span class="xz-leaderboard__change">No change</span></span></li>
          <li class="xz-leaderboard__row"><span class="xz-leaderboard__rank">7</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">ST</span><span class="xz-leaderboard__who"><span class="xz-leaderboard__name">Sara Thomas</span><span class="xz-leaderboard__bar" aria-hidden="true"><span style="--xz-points: 71%"></span></span></span><span class="xz-leaderboard__points">710<span class="xz-leaderboard__change is-up">▲ 1<span class="xz-sr-only"> place up</span></span></span></li>
        </ol>
      </div>
      <div class="xz-col-12 xz-col-lg-4 xz-stack xz-gap-4">
        <section class="xz-card" aria-labelledby="lb-you">
          <div class="xz-card__body xz-stack xz-gap-3">
            <h2 class="xz-h6" id="lb-you" style="margin: 0">Your standing</h2>
            <div class="xz-row xz-row--between"><span class="xz-h3" style="margin: 0">4th <span class="xz-small xz-text-muted">of 32</span></span><span class="xz-badge xz-badge--success">▲ 3 this week</span></div>
            <div class="xz-stack xz-gap-1"><span class="xz-small xz-text-muted">40 points to 3rd place</span><div class="xz-progress xz-progress--sm" role="progressbar" aria-label="Points towards 3rd place" aria-valuenow="870" aria-valuemin="820" aria-valuemax="910" style="--xz-progress: 56%"><div class="xz-progress__bar"></div></div></div>
          </div>
        </section>
        <section class="xz-card" aria-labelledby="lb-how">
          <div class="xz-card__body xz-stack xz-gap-2">
            <h2 class="xz-h6" id="lb-how" style="margin: 0">How points work</h2>
            <ul class="xz-list xz-list--sm" aria-label="Points">
              <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="circle-check"></i></span><div class="xz-list__body">A lesson done</div><span class="xz-list__meta">+10</span></li>
              <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="list-checks"></i></span><div class="xz-list__body">A quiz, by score</div><span class="xz-list__meta">up to +50</span></li>
              <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="calendar"></i></span><div class="xz-list__body">Present for a live class</div><span class="xz-list__meta">+5</span></li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  </div>
</div>
```

**Built from** [leaderboard](https://xsenze-ui.vercel.app/docs/components/leaderboard.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html), [progress bar](https://xsenze-ui.vercel.app/docs/components/loading.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/learning.html). It needs the main files.
