# Staff and roles

App screens › Settings and admin. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/staff-roles.html

People in a table with a role to choose in each row, their status and an invite button.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Staff and roles</h1><p class="xz-page-header__text">24 people · 3 invited</p></div><div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="mail" data-size="sm"></i>Invite</button></div>
    </div>
    <div class="xz-table-wrap"><table class="xz-table">
      <caption class="xz-sr-only">Staff</caption>
      <thead><tr><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="xz-sr-only">Actions</span></th></tr></thead>
      <tbody>
        <tr><td class="xz-table__primary"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">MI</span>Meera Iyer<br></span></td><td><select class="xz-select" aria-label="Role for Meera Iyer" style="width: auto"><option selected>Admin</option><option>Accounts</option><option>Teacher</option></select></td><td><span class="xz-badge xz-badge--success">Active</span></td><td><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="More for Meera Iyer"><i data-xz-icon="ellipsis" data-size="sm"></i></button></td></tr>
        <tr><td class="xz-table__primary"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">RD</span>Rohan Deshmukh</span></td><td><select class="xz-select" aria-label="Role for Rohan Deshmukh" style="width: auto"><option>Admin</option><option selected>Accounts</option><option>Teacher</option></select></td><td><span class="xz-badge xz-badge--success">Active</span></td><td><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="More for Rohan Deshmukh"><i data-xz-icon="ellipsis" data-size="sm"></i></button></td></tr>
        <tr><td class="xz-table__primary"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">TM</span>tara.menon@example.com</span></td><td><select class="xz-select" aria-label="Role for Tara Menon" style="width: auto"><option>Admin</option><option>Accounts</option><option selected>Teacher</option></select></td><td><span class="xz-badge xz-badge--warning">Invited</span></td><td><button class="xz-btn xz-btn--link xz-btn--sm" type="button">Resend</button></td></tr>
      </tbody>
    </table></div>
  </div>
</div>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [select](https://xsenze-ui.vercel.app/docs/forms/select.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/admin.html). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
