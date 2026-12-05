# Project overview

App screens › Projects and planning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/project-overview.html

One project at a glance: its health and lead, four numbers, the milestones along a line, the risks with their priority and the team with their load.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div>
        <p class="xz-small xz-text-muted" style="margin: 0">Operations · Project</p>
        <h1 class="xz-page-header__title">Move the Thane warehouse to Bhiwandi</h1>
        <p class="xz-page-header__text"><span class="xz-health xz-health--at-risk">At risk</span> · Lead: Deepa Kulkarni · 1 Sep 2026 to 31 Jan 2027</p>
      </div>
      <div class="xz-page-header__actions">
        <button class="xz-btn" type="button"><i data-xz-icon="share-2" data-size="sm"></i>Share</button>
        <button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add task</button>
      </div>
    </div>
    <div class="xz-grid">
      <div class="xz-card xz-col-12 xz-col-sm-6 xz-col-lg-3"><div class="xz-card__body xz-stat"><p class="xz-stat__label">Done</p><p class="xz-stat__value">58%</p><div class="xz-progress xz-progress--sm" role="progressbar" aria-label="Project done" aria-valuenow="58" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 58%"><div class="xz-progress__bar"></div></div></div></div>
      <div class="xz-card xz-col-12 xz-col-sm-6 xz-col-lg-3"><div class="xz-card__body xz-stat"><p class="xz-stat__label">Budget used</p><p class="xz-stat__value">₹1.42 Cr</p><p class="xz-stat__meta">of ₹2.1 Cr · 68%</p></div></div>
      <div class="xz-card xz-col-12 xz-col-sm-6 xz-col-lg-3"><div class="xz-card__body xz-stat"><p class="xz-stat__label">Open tasks</p><p class="xz-stat__value">37</p><p class="xz-stat__meta">6 overdue</p></div></div>
      <div class="xz-card xz-col-12 xz-col-sm-6 xz-col-lg-3"><div class="xz-card__body xz-stat"><p class="xz-stat__label">Go-live</p><p class="xz-stat__value">57 days</p><p class="xz-stat__meta">31 Jan 2027</p></div></div>
    </div>
    <section class="xz-card" aria-labelledby="po-ms"><div class="xz-card__body xz-stack xz-gap-4">
      <h2 class="xz-h6" id="po-ms" style="margin: 0">Milestones</h2>
      <ol class="xz-milestones" aria-labelledby="po-ms">
        <li class="is-done"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Lease signed</span><span class="xz-milestones__date">12 Sep</span></li>
        <li class="is-done"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Racks installed</span><span class="xz-milestones__date">30 Oct</span></li>
        <li class="is-next is-late"><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Scanners and Wi-Fi</span><span class="xz-milestones__date">Due 1 Dec · 4 days late</span></li>
        <li><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Stock moved</span><span class="xz-milestones__date">10 Jan</span></li>
        <li><span class="xz-milestones__dot"></span><span class="xz-milestones__name">Go-live</span><span class="xz-milestones__date">31 Jan</span></li>
      </ol>
    </div></section>
    <div class="xz-grid" style="align-items: start">
      <section class="xz-card xz-col-12 xz-col-lg-7" aria-labelledby="po-risks"><div class="xz-card__body xz-stack xz-gap-3">
        <div class="xz-row xz-row--between"><h2 class="xz-h6" id="po-risks" style="margin: 0">Risks</h2><span class="xz-badge xz-badge--count">3</span></div>
        <ul class="xz-list">
          <li class="xz-list__item"><div class="xz-list__body"><div class="xz-list__title">Wi-Fi vendor short of access points</div><div class="xz-list__text">Delays scanner set-up by about two weeks. Asked a second vendor for a quote.</div></div><span class="xz-priority xz-priority--high">High</span></li>
          <li class="xz-list__item"><div class="xz-list__body"><div class="xz-list__title">Monsoon-damaged access road</div><div class="xz-list__text">Trucks over 20 tonnes cannot use it until the council repairs it.</div></div><span class="xz-priority xz-priority--medium">Medium</span></li>
          <li class="xz-list__item"><div class="xz-list__body"><div class="xz-list__title">Two shift leads leaving in January</div><div class="xz-list__text">Hiring has started; training overlaps the move.</div></div><span class="xz-priority xz-priority--low">Low</span></li>
        </ul>
      </div></section>
      <section class="xz-card xz-col-12 xz-col-lg-5" aria-labelledby="po-team"><div class="xz-card__body xz-stack xz-gap-3">
        <h2 class="xz-h6" id="po-team" style="margin: 0">Team</h2>
        <ul class="xz-list">
          <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">DK</span><div class="xz-list__body"><div class="xz-list__title">Deepa Kulkarni</div><div class="xz-list__text">Project lead</div></div><span class="xz-text-muted xz-small">14 tasks</span></li>
          <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">IA</span><div class="xz-list__body"><div class="xz-list__title">Irfan Ansari</div><div class="xz-list__text">Facilities</div></div><span class="xz-text-muted xz-small">9 tasks</span></li>
          <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">LM</span><div class="xz-list__body"><div class="xz-list__title">Lakshmi Menon</div><div class="xz-list__text">IT and scanners</div></div><span class="xz-text-muted xz-small">8 tasks</span></li>
          <li class="xz-list__item"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">HS</span><div class="xz-list__body"><div class="xz-list__title">Harpreet Sandhu</div><div class="xz-list__text">Transport</div></div><span class="xz-text-muted xz-small">6 tasks</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
```

**Built from** [milestones](https://xsenze-ui.vercel.app/docs/components/milestones.html), [health and priority](https://xsenze-ui.vercel.app/docs/components/backlog.html), [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/projects.html). It needs the main files, the [data file](https://xsenze-ui.vercel.app/docs/components/board.html) and the [work file](https://xsenze-ui.vercel.app/docs/components/task-panel.html).
