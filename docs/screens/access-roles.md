# Roles and access

App screens › People and time. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/access-roles.html

What each role may see and do, by area, with whole columns and areas switched at once, actions that need others, and the changes counted until saved.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-6" action="#" method="post">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Roles and access</h1><p class="xz-page-header__text">Diagnostic lab chain · what each role may see and do</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="plus" data-size="sm"></i>New role</button></div>
    </div>
    <div class="xz-table-wrap"><table class="xz-table xz-permissions" data-xz-permissions aria-label="What each role may do">
      <thead><tr>
        <th scope="col">Action</th>
        <th scope="col"><span class="xz-permissions__role">Admin<small>3 people</small></span></th>
        <th scope="col"><span class="xz-permissions__role">Pathologist<small>8 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
        <th scope="col"><span class="xz-permissions__role">Front desk<small>21 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
        <th scope="col"><span class="xz-permissions__role">Home collection<small>40 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
      </tr></thead>
      <tbody>
        <tr class="xz-permissions__group"><th scope="rowgroup">Patients</th><td></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox"></label></td></tr>
        <tr data-key="pt-see"><th scope="row"><span class="xz-permissions__name">See patient details</span><span class="xz-permissions__about">Name, age, phone, address</span></th><td><label class="xz-check"><input type="checkbox" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td></tr>
        <tr data-key="pt-book" data-needs="pt-see"><th scope="row"><span class="xz-permissions__name">Book tests</span></th><td><label class="xz-check"><input type="checkbox" checked disabled></label></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td></tr>
        <tr data-key="pt-refund" data-needs="pt-book"><th scope="row"><span class="xz-permissions__name">Give refunds</span><span class="xz-permissions__about">Up to ₹5,000 without a second person</span></th><td><label class="xz-check"><input type="checkbox" checked disabled></label></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox"></label></td></tr>
        <tr class="xz-permissions__group"><th scope="rowgroup">Reports</th><td></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox"></label></td></tr>
        <tr data-key="rp-see"><th scope="row"><span class="xz-permissions__name">See results</span></th><td><label class="xz-check"><input type="checkbox" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox"></label></td></tr>
        <tr data-key="rp-sign" data-needs="rp-see"><th scope="row"><span class="xz-permissions__name">Sign reports</span><span class="xz-permissions__about">Only registered doctors</span></th><td><label class="xz-check"><input type="checkbox" disabled></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox" disabled></label></td><td><label class="xz-check"><input type="checkbox" disabled></label></td></tr>
        <tr data-key="rp-send" data-needs="rp-see"><th scope="row"><span class="xz-permissions__name">Send reports on WhatsApp</span></th><td><label class="xz-check"><input type="checkbox" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox" checked></label></td><td><label class="xz-check"><input type="checkbox"></label></td></tr>
      </tbody>
    </table></div>
    <div class="xz-permissions-bar"><span class="xz-permissions__changes" aria-live="polite"></span><div class="xz-row"><button class="xz-btn" type="reset">Undo changes</button><button class="xz-btn xz-btn--primary" type="submit">Save</button></div></div>
  </form>
</div>
```

**Built from** [permissions](https://xsenze-ui.vercel.app/docs/components/permissions.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/people.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/timesheet.html).
