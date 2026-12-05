# Idea board

App screens › Working together. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/idea-board.html

Ideas from across a company, each with a vote at its side, sorted by the most votes or the newest, with their stage and how ideas move from new to done.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Ideas</h1><p class="xz-page-header__text">Bus company · ideas from drivers, conductors and the depot</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Share an idea</button></div>
    </div>
    <div class="xz-row xz-row--between" style="gap: var(--xz-space-3)">
      <div class="xz-segmented" role="radiogroup" aria-label="Sort ideas" data-xz-vote-sort="#ib-list"><label><input type="radio" name="ib-sort" value="top" checked><span>Top</span></label><label><input type="radio" name="ib-sort" value="new"><span>New</span></label></div>
      <div class="xz-row"><select class="xz-select" aria-label="Status" style="width: auto"><option>Any status</option><option>New</option><option>Looking at it</option><option>Planned</option><option>Done</option></select><select class="xz-select" aria-label="Area" style="width: auto"><option>All areas</option><option>Routes</option><option>Tickets</option><option>Depot</option><option>Safety</option></select></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <ol class="xz-stack xz-gap-3 xz-col-12 xz-col-lg-8" id="ib-list" style="margin: 0; padding: 0; list-style: none">
        <li data-date="2026-11-12"><article class="xz-idea"><button class="xz-vote xz-vote--stack" type="button" data-xz-vote="screen-ib-1"><i data-xz-icon="arrow-up"></i><span class="xz-vote__count">214</span></button><div class="xz-idea__body"><h2 class="xz-idea__title">UPI on every conductor's ticket machine</h2><p class="xz-idea__text">Half the change problems on route 335E would go away. The machines on two depots already take it.</p><div class="xz-idea__meta"><span class="xz-badge xz-badge--success">Planned</span><span><i data-xz-icon="tag"></i>Tickets</span><span><i data-xz-icon="message-square"></i>36</span><span>Shivakumar, conductor · 12 Nov</span></div></div></article></li>
        <li data-date="2026-12-03"><article class="xz-idea"><button class="xz-vote xz-vote--stack" type="button" data-xz-vote="screen-ib-2"><i data-xz-icon="arrow-up"></i><span class="xz-vote__count">58</span></button><div class="xz-idea__body"><h2 class="xz-idea__title">Shade and water at the Silk Board stop</h2><p class="xz-idea__text">People wait 20 minutes in the sun at peak hour. A roof and a water cooler would do.</p><div class="xz-idea__meta"><span class="xz-badge xz-badge--info">Looking at it</span><span><i data-xz-icon="tag"></i>Routes</span><span><i data-xz-icon="message-square"></i>9</span><span>Mary D'Souza, depot · 3 Dec</span></div></div></article></li>
        <li data-date="2026-11-25"><article class="xz-idea"><button class="xz-vote xz-vote--stack" type="button" data-xz-vote="screen-ib-3"><i data-xz-icon="arrow-up"></i><span class="xz-vote__count">121</span></button><div class="xz-idea__body"><h2 class="xz-idea__title">Live bus position in Kannada and English</h2><p class="xz-idea__text">The app shows English only, and many of our riders read Kannada first.</p><div class="xz-idea__meta"><span class="xz-badge xz-badge--success">Planned</span><span><i data-xz-icon="tag"></i>Routes</span><span><i data-xz-icon="message-square"></i>22</span><span>Yamuna H., control room · 25 Nov</span></div></div></article></li>
        <li data-date="2026-12-05"><article class="xz-idea"><button class="xz-vote xz-vote--stack" type="button" data-xz-vote="screen-ib-4"><i data-xz-icon="arrow-up"></i><span class="xz-vote__count">7</span></button><div class="xz-idea__body"><h2 class="xz-idea__title">Rest room at the Electronic City terminus</h2><p class="xz-idea__text">Drivers on the night run have nowhere to sit between trips.</p><div class="xz-idea__meta"><span class="xz-badge">New</span><span><i data-xz-icon="tag"></i>Depot</span><span><i data-xz-icon="message-square"></i>2</span><span>Pradeep N., driver · yesterday</span></div></div></article></li>
      </ol>
      <aside class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-4">
        <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
          <h2 style="margin: 0; font-size: var(--xz-font-size-md)">How ideas move</h2>
          <ol class="xz-milestones" aria-label="Stages of an idea">
            <li class="is-done"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">New</span><span class="xz-milestones__date">38</span></li>
            <li class="is-done"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Looking at it</span><span class="xz-milestones__date">12</span></li>
            <li class="is-next"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Planned</span><span class="xz-milestones__date">6</span></li>
            <li><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Done</span><span class="xz-milestones__date">19</span></li>
          </ol>
        </div></div>
        <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-2"><h2 style="margin: 0; font-size: var(--xz-font-size-md)">You have 3 votes left this month</h2><p class="xz-small xz-text-muted" style="margin: 0">Votes come back on the 1st. Spend them on what would help riders most.</p></div></div>
      </aside>
    </div>
  </div>
</div>
```

**Built from** [votes and idea cards](https://xsenze-ui.vercel.app/docs/components/votes.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html), [milestones](https://xsenze-ui.vercel.app/docs/components/milestones.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/together.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/mentions.html).
