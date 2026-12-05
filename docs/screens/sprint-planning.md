# Sprint planning

App screens › Projects and planning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/sprint-planning.html

The next sprint and the backlog side by side: drag work into the sprint and its load counts itself again, warning past what the team usually finishes.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Plan the next sprint</h1><p class="xz-page-header__text">Investing app · Team Orbit · 5 people, 32 points a sprint on average</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button">Save draft</button><button class="xz-btn xz-btn--primary" type="button">Start sprint</button></div>
    </div>
    <section class="xz-backlog-group" aria-labelledby="sp2-sprint">
      <div class="xz-backlog-group__head">
        <h2 id="sp2-sprint">Sprint 22</h2>
        <span class="xz-text-muted xz-small">8 Dec to 19 Dec · Goal: let people start a SIP in under a minute</span>
        <div class="xz-capacity" data-xz-sum="#sp2-sprint-list" data-xz-sum-max="32" data-xz-sum-unit="points"><span class="xz-capacity__label">Load</span><span class="xz-capacity__value"></span><span class="xz-capacity__bar"></span></div>
      </div>
      <ol class="xz-sortable--rows xz-backlog" id="sp2-sprint-list" data-xz-sortable="invest" aria-labelledby="sp2-sprint" data-empty="Drag work here to plan the sprint">
        <li data-points="13"><button type="button" data-xz-handle aria-label="Move INV-301"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--story" title="Story"><i data-xz-icon="book-open"></i></span><span class="xz-backlog__key">INV-301</span><span class="xz-backlog__title">Start a SIP from the fund page in three steps</span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--high">High</span><span class="xz-points" aria-label="13 points">13</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Tanvi Shah">TS</span></span></li>
        <li data-points="8"><button type="button" data-xz-handle aria-label="Move INV-305"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--story" title="Story"><i data-xz-icon="book-open"></i></span><span class="xz-backlog__key">INV-305</span><span class="xz-backlog__title">UPI mandate for the monthly amount</span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--high">High</span><span class="xz-points" aria-label="8 points">8</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Varun Pillai">VP</span></span></li>
        <li data-points="3"><button type="button" data-xz-handle aria-label="Move INV-311"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--bug" title="Bug"><i data-xz-icon="circle-alert"></i></span><span class="xz-backlog__key">INV-311</span><span class="xz-backlog__title">NAV date shows a day late on weekends</span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--urgent">Urgent</span><span class="xz-points" aria-label="3 points">3</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Neha Bansal">NB</span></span></li>
      </ol>
    </section>
    <section class="xz-backlog-group" aria-labelledby="sp2-backlog">
      <div class="xz-backlog-group__head">
        <h2 id="sp2-backlog">Backlog</h2>
        <div class="xz-capacity" data-xz-sum="#sp2-backlog-list" data-xz-sum-unit="points"><span class="xz-capacity__label">Waiting</span><span class="xz-capacity__value"></span></div>
      </div>
      <ol class="xz-sortable--rows xz-backlog" id="sp2-backlog-list" data-xz-sortable="invest" aria-labelledby="sp2-backlog">
        <li data-points="8"><button type="button" data-xz-handle aria-label="Move INV-288"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--story" title="Story"><i data-xz-icon="book-open"></i></span><span class="xz-backlog__key">INV-288</span><span class="xz-backlog__title">Tax statement for the financial year as a PDF</span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--medium">Medium</span><span class="xz-points" aria-label="8 points">8</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Neha Bansal">NB</span></span></li>
        <li data-points="5"><button type="button" data-xz-handle aria-label="Move INV-296"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--task" title="Task"><i data-xz-icon="square-check"></i></span><span class="xz-backlog__key">INV-296</span><span class="xz-backlog__title">Move price alerts to the new message service</span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--low">Low</span><span class="xz-points" aria-label="5 points">5</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Varun Pillai">VP</span></span></li>
        <li data-points="13"><button type="button" data-xz-handle aria-label="Move INV-299"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--story" title="Story"><i data-xz-icon="book-open"></i></span><span class="xz-backlog__key">INV-299</span><span class="xz-backlog__title">Goals: save towards a house or a wedding</span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--medium">Medium</span><span class="xz-points" aria-label="13 points">13</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Tanvi Shah">TS</span></span></li>
        <li data-points="2"><button type="button" data-xz-handle aria-label="Move INV-314"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--bug" title="Bug"><i data-xz-icon="circle-alert"></i></span><span class="xz-backlog__key">INV-314</span><span class="xz-backlog__title">Hindi labels cut off on small phones</span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--medium">Medium</span><span class="xz-points" aria-label="2 points">2</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Omkar Joshi">OJ</span></span></li>
      </ol>
    </section>
  </div>
</div>
```

**Built from** [backlog and capacity](https://xsenze-ui.vercel.app/docs/components/backlog.html), [lists in order](https://xsenze-ui.vercel.app/docs/components/board.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/projects.html). It needs the main files, the [data file](https://xsenze-ui.vercel.app/docs/components/board.html) and the [work file](https://xsenze-ui.vercel.app/docs/components/task-panel.html).
