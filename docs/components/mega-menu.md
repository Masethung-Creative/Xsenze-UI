# Mega menu

Components › Navigation. Page with live previews: https://xsenze-ui.vercel.app/docs/components/mega-menu.html

A navigation bar item that opens a wide panel of grouped links, for sites with many sections. It opens on click, not hover, so it works the same with a mouse, a keyboard and a touch screen. On phones, put the same links in the menu drawer instead. Shown from 768px.

> See also: Part of the [navigation family](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--family): every way to move around.

```html
<header class="xz-navbar xz-navbar--static">
  <span class="xz-logo">Xsenze Academy</span>
  <ul class="xz-navbar__nav">
    <li>
      <div class="xz-megamenu" data-xz-megamenu>
        <button class="xz-navbar__link" type="button">Courses <i data-xz-icon="chevron-down" data-size="sm"></i></button>
        <div class="xz-megamenu__panel">
          <div class="xz-megamenu__inner">
            <div>
              <p class="xz-megamenu__heading">Data</p>
              <ul class="xz-megamenu__links">
                <li><a class="xz-megamenu__link" href="#mega-menu"><i data-xz-icon="chart-column"></i><span><strong>Data Analytics</strong><span>Excel, SQL and Power BI</span></span></a></li>
                <li><a class="xz-megamenu__link" href="#mega-menu"><i data-xz-icon="code"></i><span><strong>Data Science</strong><span>Python and machine learning</span></span></a></li>
              </ul>
            </div>
            <div>
              <p class="xz-megamenu__heading">Design and development</p>
              <ul class="xz-megamenu__links">
                <li><a class="xz-megamenu__link" href="#mega-menu"><i data-xz-icon="palette"></i><span><strong>UX Design</strong><span>Research to prototype</span></span></a></li>
                <li><a class="xz-megamenu__link" href="#mega-menu"><i data-xz-icon="terminal"></i><span><strong>Full Stack</strong><span>HTML, PHP and MySQL</span></span></a></li>
              </ul>
            </div>
            <div class="xz-megamenu__feature">
              <span class="xz-badge xz-badge--highlight">Starts 1 Dec</span>
              <p class="xz-h5" style="margin: var(--xz-space-3) 0 var(--xz-space-1)">Weekend batch B-15</p>
              <p class="xz-small xz-text-muted">Live classes on Saturday and Sunday mornings.</p>
              <a class="xz-link xz-link--standalone" href="#mega-menu" style="margin-top: var(--xz-space-3)">Reserve a seat</a>
            </div>
          </div>
        </div>
      </div>
    </li>
    <li><a class="xz-navbar__link" href="#mega-menu">Trainers</a></li>
    <li><a class="xz-navbar__link" href="#mega-menu">Fees</a></li>
  </ul>
</header>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-megamenu` | On the wrapper. The first button opens `xz-megamenu__panel` under the navbar, full width. |
| `xz-megamenu__inner` | Centres the columns to the page width. |
| `__heading` `__links` `__link` `__feature` | Column heading, link list, link with icon and description, and a highlighted box. |
