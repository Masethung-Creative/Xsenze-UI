# People directory

App screens › People and time. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/people-directory.html

Everyone in the company as cards, with their role, team, city and whether they are at work now, and a search with filters.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">People</h1><p class="xz-page-header__text">Freight company · 312 people in 9 cities</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export</button><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add person</button></div>
    </div>
    <div class="xz-row" style="gap: var(--xz-space-3)">
      <div class="xz-input-group" style="flex: 1 1 16rem"><span class="xz-input-group__addon"><i data-xz-icon="search" data-size="sm"></i></span><input class="xz-input" type="search" aria-label="Search people" placeholder="Name, role or city"></div>
      <select class="xz-select" aria-label="Team" style="width: auto"><option>All teams</option><option>Operations</option><option>Drivers</option><option>Finance</option><option>Sales</option></select>
      <select class="xz-select" aria-label="City" style="width: auto"><option>All cities</option><option>Mumbai</option><option>Nagpur</option><option>Guwahati</option><option>Vizag</option></select>
    </div>
    <div class="xz-grid">
      <article class="xz-person xz-col-12 xz-col-md-6 xz-col-lg-4"><span class="xz-avatar xz-avatar--lg xz-avatar--round xz-avatar--accent" aria-hidden="true">RK<span class="xz-avatar__status"></span></span><a class="xz-person__name" href="#">Rekha Kamath</a><span class="xz-person__role">Head of operations</span><ul class="xz-person__facts"><li><i data-xz-icon="building-2"></i>Operations</li><li><i data-xz-icon="map-pin"></i>Mumbai</li><li><i data-xz-icon="users"></i>14 reports</li></ul></article>
      <article class="xz-person xz-col-12 xz-col-md-6 xz-col-lg-4"><span class="xz-avatar xz-avatar--lg xz-avatar--round" aria-hidden="true">GS<span class="xz-avatar__status xz-avatar__status--away"></span></span><a class="xz-person__name" href="#">Gurdeep Singh</a><span class="xz-person__role">Fleet supervisor</span><ul class="xz-person__facts"><li><i data-xz-icon="building-2"></i>Drivers</li><li><i data-xz-icon="map-pin"></i>Nagpur</li><li><i data-xz-icon="phone"></i>On the road</li></ul></article>
      <article class="xz-person xz-col-12 xz-col-md-6 xz-col-lg-4"><span class="xz-avatar xz-avatar--lg xz-avatar--round" aria-hidden="true">BD<span class="xz-avatar__status"></span></span><a class="xz-person__name" href="#">Bitopan Das</a><span class="xz-person__role">Hub manager</span><ul class="xz-person__facts"><li><i data-xz-icon="building-2"></i>Operations</li><li><i data-xz-icon="map-pin"></i>Guwahati</li><li><i data-xz-icon="users"></i>22 reports</li></ul></article>
      <article class="xz-person xz-col-12 xz-col-md-6 xz-col-lg-4"><span class="xz-avatar xz-avatar--lg xz-avatar--round" aria-hidden="true">SN<span class="xz-avatar__status xz-avatar__status--offline"></span></span><a class="xz-person__name" href="#">Swathi Naidu</a><span class="xz-person__role">Accounts payable</span><ul class="xz-person__facts"><li><i data-xz-icon="building-2"></i>Finance</li><li><i data-xz-icon="map-pin"></i>Vizag</li><li><i data-xz-icon="calendar"></i>On leave till 15 Dec</li></ul></article>
      <article class="xz-person xz-col-12 xz-col-md-6 xz-col-lg-4"><span class="xz-avatar xz-avatar--lg xz-avatar--round" aria-hidden="true">JF<span class="xz-avatar__status"></span></span><a class="xz-person__name" href="#">Joel Fernandes</a><span class="xz-person__role">Key accounts</span><ul class="xz-person__facts"><li><i data-xz-icon="building-2"></i>Sales</li><li><i data-xz-icon="map-pin"></i>Mumbai</li><li><i data-xz-icon="briefcase"></i>9 clients</li></ul></article>
      <article class="xz-person xz-col-12 xz-col-md-6 xz-col-lg-4"><span class="xz-avatar xz-avatar--lg xz-avatar--round" aria-hidden="true">MP<span class="xz-avatar__status"></span></span><a class="xz-person__name" href="#">Mahesh Patil</a><span class="xz-person__role">Warehouse lead</span><ul class="xz-person__facts"><li><i data-xz-icon="building-2"></i>Operations</li><li><i data-xz-icon="map-pin"></i>Nagpur</li><li><i data-xz-icon="clock"></i>Night shift</li></ul></article>
    </div>
    <p class="xz-small xz-text-muted" style="margin: 0">Showing 6 of 312 · Green is at work now, amber is away.</p>
  </div>
</div>
```

**Built from** [person cards](https://xsenze-ui.vercel.app/docs/components/shifts.html), [avatars with status](https://xsenze-ui.vercel.app/docs/components/avatars.html), [search field](https://xsenze-ui.vercel.app/docs/forms/search.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/people.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
