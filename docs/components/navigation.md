# Navigation

Components › Navigation. Page with live previews: https://xsenze-ui.vercel.app/docs/components/navigation.html

Use the top navbar for a handful of top-level sections and the sidebar when a product has many. Mark the current page with `aria-current="page"` in both.

## Every way to move around

- [Navbar](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--top-navbar)Components
- [Sidebar](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--sidebar)Components
- [Sidebar that folds to icons](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--rail)Components
- [Sidebar groups](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--groups)Components
- [Collapsible](https://xsenze-ui.vercel.app/docs/components/accordion.html#accordion--collapsible)Components › Accordion
- [Bottom navigation](https://xsenze-ui.vercel.app/docs/components/bottom-nav.html)Components
- [Breadcrumbs](https://xsenze-ui.vercel.app/docs/components/wayfinding.html#wayfinding--breadcrumbs)Components
- [Pagination](https://xsenze-ui.vercel.app/docs/components/wayfinding.html#wayfinding--pagination)Components
- [Tabs](https://xsenze-ui.vercel.app/docs/components/tabs.html)Components
- [Mega menu](https://xsenze-ui.vercel.app/docs/components/mega-menu.html)Components
- [Wizard steps](https://xsenze-ui.vercel.app/docs/components/wizard.html)Components
- [Overlay navbar](https://xsenze-ui.vercel.app/docs/blocks.html#navbar)Blocks
- [Expanding tabs](https://xsenze-ui.vercel.app/docs/blocks.html#tabs-expand)Blocks
- [Index menu](https://xsenze-ui.vercel.app/docs/components/index-menu.html)Effects
- [Index list](https://xsenze-ui.vercel.app/docs/components/index-list.html)Effects
- [Footer](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--footer)Components

## Top navbar

The navbar sticks to the top of the page. `xz-navbar--static` turns that off, as in this example. Below 768px the links hide; put them in a left drawer opened by a menu button.

```html
<header class="xz-navbar xz-navbar--static">
  <a class="xz-logo" href="#navigation">Xsenze</a>
  <nav aria-label="Example main">
    <ul class="xz-navbar__nav">
      <li><a class="xz-navbar__link" href="#navigation" aria-current="page">Dashboard</a></li>
      <li><a class="xz-navbar__link" href="#navigation">Courses</a></li>
      <li><a class="xz-navbar__link" href="#navigation">Learners</a></li>
      <li><a class="xz-navbar__link" href="#navigation">Fees</a></li>
    </ul>
  </nav>
  <span class="xz-navbar__spacer"></span>
  <div class="xz-navbar__actions">
    <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-label="Notifications, 3 unread" data-xz-tooltip="Notifications"><i data-xz-icon="bell"></i></button>
    <span class="xz-avatar xz-avatar--sm xz-avatar--accent" role="img" aria-label="Ananya Krishnan">AK</span>
  </div>
</header>
```

## Name with a tag

A short word after the name, such as Beta or Labs, set small and in italic: `xz-logo__tag` inside the logo. Here the bar has only a sign-in link and one button, as on a launch page.

```html
<header class="xz-navbar xz-navbar--static">
  <a class="xz-logo" href="#navigation">Fleetline <span class="xz-logo__tag">Beta</span></a>
  <span class="xz-navbar__spacer"></span>
  <div class="xz-navbar__actions">
    <a class="xz-link" href="#navigation">Sign in</a>
    <a class="xz-btn xz-btn--sm" href="#navigation" style="border-radius: 999px">Join the list</a>
  </div>
</header>
```

## Sidebar

Inside `xz-shell` the sidebar fills the viewport height and hides below 1024px. On its own it takes the height you give it.

```html
<nav class="xz-sidebar" aria-label="Example sidebar" style="height: 28rem">
  <div class="xz-sidebar__header">
    <a class="xz-logo" href="#navigation">Xsenze</a>
  </div>
  <div class="xz-sidebar__section">
    <ul class="xz-sidebar__nav">
      <li><a class="xz-sidebar__link" href="#navigation" aria-current="page"><i data-xz-icon="layout-dashboard" data-size="sm"></i>Dashboard</a></li>
      <li><a class="xz-sidebar__link" href="#navigation"><i data-xz-icon="book-open" data-size="sm"></i>Courses</a></li>
      <li><a class="xz-sidebar__link" href="#navigation"><i data-xz-icon="users" data-size="sm"></i>Learners <span class="xz-badge xz-badge--count">24</span></a></li>
      <li><a class="xz-sidebar__link" href="#navigation"><i data-xz-icon="calendar" data-size="sm"></i>Attendance</a></li>
    </ul>
  </div>
  <div class="xz-sidebar__section">
    <div class="xz-sidebar__heading">Finance</div>
    <ul class="xz-sidebar__nav">
      <li><a class="xz-sidebar__link" href="#navigation"><i data-xz-icon="indian-rupee" data-size="sm"></i>Fees</a></li>
      <li><a class="xz-sidebar__link" href="#navigation"><i data-xz-icon="receipt" data-size="sm"></i>Invoices</a></li>
    </ul>
  </div>
  <div class="xz-sidebar__footer">
    <div class="xz-row xz-row--nowrap">
      <span class="xz-avatar xz-avatar--sm" aria-hidden="true">AK</span>
      <div class="xz-grow">
        <div class="xz-small xz-truncate"><strong>Ananya Krishnan</strong></div>
        <div class="xz-caption xz-truncate">Admin</div>
      </div>
    </div>
  </div>
</nav>
```

## Sidebar that folds to icons

A button with `data-xz-sidebar-toggle` folds the sidebar to a rail of icons and back, and the width changes smoothly. In the rail each link shows its name as a tooltip, and screen readers still read the whole name. With `data-xz-sidebar="name"` on the sidebar, the choice is kept on this device. Inside `xz-shell` the page widens with it. For a sidebar that always stays narrow, as on tool screens, add `xz-sidebar--rail` yourself.

```html
<nav class="xz-sidebar" aria-label="Folding sidebar example" style="height: 24rem">
  <div class="xz-sidebar__header">
    <a class="xz-logo" href="#navigation--rail">Xsenze</a>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-sidebar__toggle" type="button" data-xz-sidebar-toggle aria-label="Collapse the menu" data-xz-tooltip="Collapse the menu" data-xz-tooltip-place="end"><i data-xz-icon="panel-left" data-size="sm"></i></button>
  </div>
  <div class="xz-sidebar__section">
    <ul class="xz-sidebar__nav">
      <li><a class="xz-sidebar__link" href="#navigation--rail" aria-current="page"><i data-xz-icon="layout-dashboard" data-size="sm"></i>Dashboard</a></li>
      <li><a class="xz-sidebar__link" href="#navigation--rail"><i data-xz-icon="book-open" data-size="sm"></i>Courses</a></li>
      <li><a class="xz-sidebar__link" href="#navigation--rail"><i data-xz-icon="users" data-size="sm"></i>Learners <span class="xz-badge xz-badge--count">24</span></a></li>
    </ul>
  </div>
  <div class="xz-sidebar__section">
    <div class="xz-sidebar__heading">Finance</div>
    <ul class="xz-sidebar__nav">
      <li><a class="xz-sidebar__link" href="#navigation--rail"><i data-xz-icon="indian-rupee" data-size="sm"></i>Fees</a></li>
      <li><a class="xz-sidebar__link" href="#navigation--rail"><i data-xz-icon="receipt" data-size="sm"></i>Invoices</a></li>
    </ul>
  </div>
</nav>
```

## Groups with sub-pages

A link that opens a list of sub-pages is a `details.xz-sidebar__group`: its `summary` is the link, and a `ul.xz-sidebar__sub` holds the sub-pages. It works without the script, and opening a group while the sidebar is folded widens the sidebar first.

```html
<nav class="xz-sidebar" aria-label="Sidebar with groups" style="height: 22rem">
  <div class="xz-sidebar__section">
    <ul class="xz-sidebar__nav">
      <li><a class="xz-sidebar__link" href="#navigation--groups"><i data-xz-icon="layout-dashboard" data-size="sm"></i>Dashboard</a></li>
      <li>
        <details class="xz-sidebar__group" open>
          <summary class="xz-sidebar__link"><i data-xz-icon="book-open" data-size="sm"></i>Courses</summary>
          <ul class="xz-sidebar__sub">
            <li><a class="xz-sidebar__link" href="#navigation--groups">All courses</a></li>
            <li><a class="xz-sidebar__link" href="#navigation--groups" aria-current="page">Data analytics</a></li>
            <li><a class="xz-sidebar__link" href="#navigation--groups">Full stack web</a></li>
          </ul>
        </details>
      </li>
      <li>
        <details class="xz-sidebar__group">
          <summary class="xz-sidebar__link"><i data-xz-icon="users" data-size="sm"></i>Learners</summary>
          <ul class="xz-sidebar__sub">
            <li><a class="xz-sidebar__link" href="#navigation--groups">All learners</a></li>
            <li><a class="xz-sidebar__link" href="#navigation--groups">Waiting list</a></li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</nav>
```

## Footer

```html
<footer class="xz-footer">
  <div class="xz-footer__grid">
    <div>
      <a class="xz-logo" href="#navigation">Xsenze</a>
      <p class="xz-caption" style="margin-top: var(--xz-space-3)">Training and business software, built in India.</p>
    </div>
    <div>
      <h4 class="xz-footer__heading">Product</h4>
      <ul class="xz-footer__links">
        <li><a href="#navigation">Courses</a></li>
        <li><a href="#navigation">Pricing</a></li>
        <li><a href="#navigation">What is new</a></li>
      </ul>
    </div>
    <div>
      <h4 class="xz-footer__heading">Company</h4>
      <ul class="xz-footer__links">
        <li><a href="#navigation">About</a></li>
        <li><a href="#navigation">Careers</a></li>
        <li><a href="#navigation">Contact</a></li>
      </ul>
    </div>
    <div>
      <h4 class="xz-footer__heading">Legal</h4>
      <ul class="xz-footer__links">
        <li><a href="#navigation">Terms of use</a></li>
        <li><a href="#navigation">Privacy policy</a></li>
        <li><a href="#navigation">Refund policy</a></li>
      </ul>
    </div>
  </div>
  <div class="xz-footer__bottom">
    <span>© 2026 Xsenze. All rights reserved.</span>
    <span>Chennai, Tamil Nadu</span>
  </div>
</footer>
```

```html
<footer class="xz-footer xz-footer--simple">
  <div class="xz-footer__bottom">
    <span>© 2026 Xsenze</span>
    <span><a class="xz-link xz-link--quiet" href="#navigation">Privacy</a> · <a class="xz-link xz-link--quiet" href="#navigation">Terms</a></span>
  </div>
</footer>
```

| Class | What it does |
| --- | --- |
| `xz-navbar` | Sticky top bar. Parts: `__nav`, `__link`, `__spacer`, `__actions`, `__title`. |
| `xz-navbar--raise` | The bar gains a shadow once the page scrolls under it, timed by the scroll with no script. Browsers that cannot keep the plain line. |
| `xz-shell` | Page layout: sidebar plus `xz-shell__main` and `xz-shell__content`. |
| `xz-sidebar` | Parts: `__header`, `__section`, `__heading`, `__nav`, `__link`, `__footer`. |
| `data-xz-sidebar-toggle` | On a button (with `xz-sidebar__toggle` in the header): folds the sidebar to a rail and back. Give it a selector to fold another sidebar. Fires `xz:sidebar` with `collapsed`. |
| `data-xz-sidebar="name"` | Keeps the folded or open choice on this device. |
| `xz-sidebar--rail` | The rail: icons only, names in tooltips. Set it in the markup for a sidebar that stays narrow. |
| `details.xz-sidebar__group` + `xz-sidebar__sub` | A link that opens a list of sub-pages. |
| `xz-drawer--nav` | A left drawer sized to hold the sidebar on small screens. |
| `xz-footer` | Parts: `__grid`, `__heading`, `__links`, `__bottom`. `--simple` is one line. |
| `xz-logo` | The name as text. `xz-logo--lg` for auth pages. `xz-logo__mark` is the slot for a logo image. |
