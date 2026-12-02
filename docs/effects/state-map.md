# State map

Effects › Maps and globes. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/state-map.html

India's states and union territories as tiles in roughly their places, shaded by a number, for learners, branches or sales by state. Pointing at a tile names it and its figure.

```html
<div data-xz-statemap=" learners" style="width: 100%">
  <table class="xz-table">
    <caption>Learners by state, 2026</caption>
    <thead><tr><th scope="col">State</th><th scope="col" class="xz-table__num">Learners</th></tr></thead>
    <tbody>
      <tr data-state="KA"><th scope="row">Karnataka</th><td class="xz-table__num">1,240</td></tr>
      <tr data-state="MH"><th scope="row">Maharashtra</th><td class="xz-table__num">980</td></tr>
      <tr data-state="TN"><th scope="row">Tamil Nadu</th><td class="xz-table__num">760</td></tr>
      <tr data-state="TG"><th scope="row">Telangana</th><td class="xz-table__num">640</td></tr>
      <tr data-state="KL"><th scope="row">Kerala</th><td class="xz-table__num">410</td></tr>
      <tr data-state="DL"><th scope="row">Delhi</th><td class="xz-table__num">520</td></tr>
      <tr data-state="UP"><th scope="row">Uttar Pradesh</th><td class="xz-table__num">330</td></tr>
      <tr data-state="WB"><th scope="row">West Bengal</th><td class="xz-table__num">290</td></tr>
      <tr data-state="GJ"><th scope="row">Gujarat</th><td class="xz-table__num">260</td></tr>
      <tr data-state="RJ"><th scope="row">Rajasthan</th><td class="xz-table__num">120</td></tr>
      <tr data-state="AP"><th scope="row">Andhra Pradesh</th><td class="xz-table__num">450</td></tr>
      <tr data-state="OD"><th scope="row">Odisha</th><td class="xz-table__num">90</td></tr>
      <tr data-state="AS"><th scope="row">Assam</th><td class="xz-table__num">60</td></tr>
      <tr data-state="PB"><th scope="row">Punjab</th><td class="xz-table__num">140</td></tr>
      <tr data-state="HR"><th scope="row">Haryana</th><td class="xz-table__num">210</td></tr>
      <tr data-state="MP"><th scope="row">Madhya Pradesh</th><td class="xz-table__num">170</td></tr>
      <tr data-state="BR"><th scope="row">Bihar</th><td class="xz-table__num">80</td></tr>
      <tr data-state="GA"><th scope="row">Goa</th><td class="xz-table__num">40</td></tr>
    </tbody>
  </table>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-statemap` | On the holder of a table. Its value is a unit shown after each figure, such as " learners". |
| `tr[data-state]` | Each row, with the two-letter code of its state or union territory (KA, MH, DL and so on). The number is in the last cell. |

Built from the table, which stays for screen readers, and a Show as a table button brings it back for everyone. Tiles with no row stay grey. The tiles are drawn in the kit, with no map service and no download.
