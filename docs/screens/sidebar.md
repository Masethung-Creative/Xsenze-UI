# Sidebar

App screens › App shell. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/sidebar.html

The app sidebar on its own: the product name, grouped links with counts and the signed-in person at the foot.

```html
<aside class="xz-sidebar" data-xz-sidebar="dashboard">
  <div class="xz-sidebar__header">
    <a class="xz-logo" href="./dashboard.html">Xsenze</a>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-sidebar__toggle" type="button" data-xz-sidebar-toggle aria-label="Collapse the menu" data-xz-tooltip="Collapse the menu" data-xz-tooltip-place="end"><i data-xz-icon="panel-left" data-size="sm"></i></button>
  </div>
  <nav aria-label="Main">
    <div class="xz-sidebar__section">
      <div class="xz-sidebar__heading" id="nav-overview">Overview</div>
      <ul class="xz-sidebar__nav" aria-labelledby="nav-overview">
        <li><a class="xz-sidebar__link" href="./dashboard.html" aria-current="page"><i data-xz-icon="layout-dashboard"></i> Dashboard</a></li>
        <li>
          <details class="xz-sidebar__group">
            <summary class="xz-sidebar__link"><i data-xz-icon="book-open"></i> Courses</summary>
            <ul class="xz-sidebar__sub">
              <li><a class="xz-sidebar__link" href="#">All courses</a></li>
              <li><a class="xz-sidebar__link" href="#">Data analytics</a></li>
              <li><a class="xz-sidebar__link" href="#">Full stack web</a></li>
            </ul>
          </details>
        </li>
        <li><a class="xz-sidebar__link" href="#"><i data-xz-icon="users"></i> Learners <span class="xz-badge xz-badge--count">48</span></a></li>
        <li><a class="xz-sidebar__link" href="#"><i data-xz-icon="graduation-cap"></i> Batches</a></li>
      </ul>
    </div>
    <div class="xz-sidebar__section">
      <div class="xz-sidebar__heading" id="nav-finance">Finance</div>
      <ul class="xz-sidebar__nav" aria-labelledby="nav-finance">
        <li><a class="xz-sidebar__link" href="#"><i data-xz-icon="receipt"></i> Invoices</a></li>
        <li><a class="xz-sidebar__link" href="#"><i data-xz-icon="wallet"></i> Payments</a></li>
      </ul>
    </div>
    <div class="xz-sidebar__section">
      <ul class="xz-sidebar__nav">
        <li><a class="xz-sidebar__link" href="#"><i data-xz-icon="settings"></i> Settings</a></li>
      </ul>
    </div>
  </nav>
  <div class="xz-sidebar__footer">
    <div class="xz-row xz-row--nowrap">
      <span class="xz-avatar xz-avatar--accent" aria-hidden="true">MR</span>
      <div class="xz-grow">
        <div class="xz-small xz-truncate"><strong>Meera Raghavan</strong></div>
        <div class="xz-caption xz-truncate">Admin</div>
      </div>
    </div>
  </div>
</aside>
```

**Built from** [sidebar](https://xsenze-ui.vercel.app/docs/components/navigation.html), [avatar](https://xsenze-ui.vercel.app/docs/components/avatars.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [dashboard template](https://xsenze-ui.vercel.app/docs/templates.html#dashboard). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html) for its charts.
