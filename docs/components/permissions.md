# Permissions

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/permissions.html

Who may do what: roles across the top, actions down the side, grouped by area. A box in a role's heading switches the whole column, one in a group's row switches that area for the role, and each shows "some" when only part of what it covers is on. Actions can need others: allowing someone to approve claims also lets them see claims, and taking away "see" takes away what depends on it. Changed cells stay marked until saved. Without the script, it is a form of checkboxes.

```html
<form class="xz-stack xz-gap-3" style="width: 100%" action="#" method="post" onsubmit="return false" id="perm-demo">
  <div class="xz-table-wrap"><table class="xz-table xz-permissions" id="perm-table" data-xz-permissions aria-label="What each role may do">
    <thead><tr>
      <th scope="col">Action</th>
      <th scope="col"><span class="xz-permissions__role">Owner<small>2 people</small></span></th>
      <th scope="col"><span class="xz-permissions__role">Finance<small>4 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
      <th scope="col"><span class="xz-permissions__role">Manager<small>11 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
      <th scope="col"><span class="xz-permissions__role">Driver<small>86 people</small></span><label class="xz-check"><input type="checkbox" class="xz-permissions__all"></label></th>
    </tr></thead>
    <tbody>
      <tr class="xz-permissions__group"><th scope="rowgroup">Expense claims</th><td></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox"></label></td></tr>
      <tr data-key="claims-see"><th scope="row"><span class="xz-permissions__name">See claims</span><span class="xz-permissions__about">Their own, or their team's for managers</span></th><td><label class="xz-check"><input type="checkbox" name="perm[owner][]" value="claims-see" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" name="perm[finance][]" value="claims-see" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[manager][]" value="claims-see" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[driver][]" value="claims-see" checked></label></td></tr>
      <tr data-key="claims-add" data-needs="claims-see"><th scope="row"><span class="xz-permissions__name">Make a claim</span><span class="xz-permissions__about">Fuel, tolls, meals on the road</span></th><td><label class="xz-check"><input type="checkbox" name="perm[owner][]" value="claims-add" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" name="perm[finance][]" value="claims-add" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[manager][]" value="claims-add" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[driver][]" value="claims-add" checked></label></td></tr>
      <tr data-key="claims-approve" data-needs="claims-see"><th scope="row"><span class="xz-permissions__name">Approve claims</span><span class="xz-permissions__about">Up to their limit</span></th><td><label class="xz-check"><input type="checkbox" name="perm[owner][]" value="claims-approve" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" name="perm[finance][]" value="claims-approve" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[manager][]" value="claims-approve" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[driver][]" value="claims-approve"></label></td></tr>
      <tr data-key="claims-pay" data-needs="claims-approve"><th scope="row"><span class="xz-permissions__name">Pay claims</span><span class="xz-permissions__about">Sends money to the bank</span></th><td><label class="xz-check"><input type="checkbox" name="perm[owner][]" value="claims-pay" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" name="perm[finance][]" value="claims-pay" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[manager][]" value="claims-pay"></label></td><td><label class="xz-check"><input type="checkbox" name="perm[driver][]" value="claims-pay"></label></td></tr>
      <tr class="xz-permissions__group"><th scope="rowgroup">Fleet</th><td></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox"></label></td><td><label class="xz-check"><input type="checkbox"></label></td></tr>
      <tr data-key="fleet-see"><th scope="row"><span class="xz-permissions__name">See trucks and routes</span></th><td><label class="xz-check"><input type="checkbox" name="perm[owner][]" value="fleet-see" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" name="perm[finance][]" value="fleet-see"></label></td><td><label class="xz-check"><input type="checkbox" name="perm[manager][]" value="fleet-see" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[driver][]" value="fleet-see" checked></label></td></tr>
      <tr data-key="fleet-edit" data-needs="fleet-see"><th scope="row"><span class="xz-permissions__name">Change routes</span></th><td><label class="xz-check"><input type="checkbox" name="perm[owner][]" value="fleet-edit" checked disabled></label></td><td><label class="xz-check"><input type="checkbox" name="perm[finance][]" value="fleet-edit"></label></td><td><label class="xz-check"><input type="checkbox" name="perm[manager][]" value="fleet-edit" checked></label></td><td><label class="xz-check"><input type="checkbox" name="perm[driver][]" value="fleet-edit"></label></td></tr>
    </tbody>
  </table></div>
  <div class="xz-permissions-bar"><span class="xz-permissions__changes" aria-live="polite"></span><div class="xz-row"><button class="xz-btn xz-btn--sm" type="button" id="perm-reset">Undo changes</button><button class="xz-btn xz-btn--primary xz-btn--sm" type="button" id="perm-save">Save</button></div></div>
</form>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-permissions` + `data-xz-permissions` | On an `xz-table`. Each role is a `th` in the head (with `.xz-permissions__role` for its name and a `small` line); each action is a row whose `th` holds `__name` and an optional `__about`, then a checkbox per role. |
| `.xz-permissions__all` | A checkbox in a role's heading: switches the role's whole column. |
| `tr.xz-permissions__group` | A heading row for an area; a checkbox in its cells switches that area for each role. |
| `.xz-permissions__row` | A checkbox in an action's heading: switches the action for every role. |
| `data-key`, `data-needs="claims-see"` | Names a row, and says which rows it needs (space or comma between several). Switching on brings what it needs; switching off takes away what depends on it. |
| `disabled` | A fixed cell: a lock when allowed, a dash when not. |
| `.xz-permissions__changes`, `xz-permissions-bar` | Counts the changes not yet saved; the bar holds it and your buttons. |
| `element.xzPermissions` | `value()` (each role's allowed keys), `changes()`, `reset()`, and `save()` to take the current boxes as saved. |
| `xz:permissions` | Fires with `role`, `key`, `on` and `changes`. |

- **Keyboard:** the grid is one Tab stop; the arrow keys move between boxes, Home and End go to the ends of a row, and Space switches a box.
- **Accessibility:** each box is named "Manager: Approve claims", and switches say what they cover ("Everything for Finance"). Mixed switches are announced as mixed.
- Check permissions on your server as well; this grid only sets them.
