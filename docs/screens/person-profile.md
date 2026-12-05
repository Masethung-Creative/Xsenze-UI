# Person profile

App screens › People and time. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/person-profile.html

One person: who they are and how to reach them, their manager and reports, and the leave they have left, in tabs.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <nav aria-label="Breadcrumb"><ol class="xz-breadcrumbs"><li><a href="#">People</a></li><li><a href="#">Operations</a></li><li aria-current="page">Rekha Kamath</li></ol></nav>
    <div class="xz-row xz-row--between" style="align-items: center">
      <div class="xz-row xz-row--nowrap" style="gap: var(--xz-space-4)"><span class="xz-avatar xz-avatar--xl xz-avatar--round xz-avatar--accent" aria-hidden="true">RK</span><div class="xz-stack xz-gap-1"><h1 style="margin: 0; font-size: var(--xz-font-size-2xl)">Rekha Kamath</h1><span class="xz-text-muted">Head of operations · Mumbai · with us since 2019</span><span class="xz-row"><span class="xz-badge xz-badge--success">At work</span><span class="xz-badge">Full time</span></span></div></div>
      <div class="xz-row"><a class="xz-btn" href="#"><i data-xz-icon="mail" data-size="sm"></i>Email</a><a class="xz-btn" href="#"><i data-xz-icon="phone" data-size="sm"></i>Call</a><button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-label="More"><i data-xz-icon="ellipsis" data-size="sm"></i></button></div>
    </div>
    <div class="xz-tabs" data-xz-tabs>
      <div class="xz-tabs__list" role="tablist" aria-label="About Rekha"><button class="xz-tabs__tab" role="tab" type="button">Overview</button><button class="xz-tabs__tab" role="tab" type="button">Time off</button><button class="xz-tabs__tab" role="tab" type="button">Documents</button></div>
      <div class="xz-tabs__panel" role="tabpanel">
        <div class="xz-grid" style="align-items: start">
          <div class="xz-card xz-col-12 xz-col-lg-7"><div class="xz-card__body xz-stack xz-gap-4">
            <h2 style="margin: 0; font-size: var(--xz-font-size-md)">Work</h2>
            <dl class="xz-task__props">
              <div class="xz-task__prop"><dt>Team</dt><dd>Operations</dd></div>
              <div class="xz-task__prop"><dt>Reports to</dt><dd><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">VS</span>Vivek Shenoy, COO</dd></div>
              <div class="xz-task__prop"><dt>Employee ID</dt><dd><code class="xz-code">FR-00412</code></dd></div>
              <div class="xz-task__prop"><dt>Work hours</dt><dd>9:30 am to 6:30 pm, Mon to Sat</dd></div>
              <div class="xz-task__prop"><dt>Languages</dt><dd>Konkani, Marathi, Hindi, English</dd></div>
            </dl>
            <h2 style="margin: 0; font-size: var(--xz-font-size-md)">Reports · 14</h2>
            <div class="xz-avatar-group"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">GS</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">BD</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">MP</span><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">+11</span></div>
          </div></div>
          <div class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-5">
            <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
              <h2 style="margin: 0; font-size: var(--xz-font-size-md)">Leave left this year</h2>
              <div class="xz-capacity" style="--xz-fill: 58%"><span class="xz-capacity__label">Earned</span><span class="xz-capacity__value">7 of 12 days</span><span class="xz-capacity__bar"></span></div>
              <div class="xz-capacity" style="--xz-fill: 33%"><span class="xz-capacity__label">Sick</span><span class="xz-capacity__value">2 of 6 days</span><span class="xz-capacity__bar"></span></div>
            </div></div>
            <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
              <h2 style="margin: 0; font-size: var(--xz-font-size-md)">Contact</h2>
              <p style="margin: 0" class="xz-small"><i data-xz-icon="mail" data-size="sm"></i> rekha.kamath@example.com</p>
              <p style="margin: 0" class="xz-small"><i data-xz-icon="phone" data-size="sm"></i> +91 98200 41275</p>
              <p style="margin: 0" class="xz-small"><i data-xz-icon="map-pin" data-size="sm"></i> Bhiwandi hub, desk 2-14</p>
            </div></div>
          </div>
        </div>
      </div>
      <div class="xz-tabs__panel" role="tabpanel"><p>Diwali leave, 20 to 24 October, approved by Vivek Shenoy. Next: 26 to 31 December, waiting.</p></div>
      <div class="xz-tabs__panel" role="tabpanel"><p>Offer letter, PAN card and the latest appraisal are on file.</p></div>
    </div>
  </div>
</div>
```

**Built from** [tabs](https://xsenze-ui.vercel.app/docs/components/tabs.html), [facts list](https://xsenze-ui.vercel.app/docs/components/task-panel.html), [capacity bars](https://xsenze-ui.vercel.app/docs/components/backlog.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/people.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
