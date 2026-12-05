# Radial map

Components › Data. Needs xsenze-data.min.css and xsenze-data.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/radial-map.html

Many items in a few groups, set in rings around a middle, each group in its own slice and colour and joined to its hub by curved lines: the apps a store connects to, the skills in a team, the products in a catalogue. Point at or focus an item to enlarge it, see its name and light its group. In a narrow space, and without the script, it is a list of groups with their items as chips.

```html
<div class="xz-radial xz-dotgrid" data-xz-radial id="radial-demo" style="width: 100%">
  <ul class="xz-radial__groups" aria-label="What the store connects to">
    <li class="xz-radial__group">
      <h3 class="xz-radial__hub"><i data-xz-icon="credit-card"></i><span>Payments</span></h3>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="smartphone"></i><span class="xz-radial__label">UPI</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="credit-card"></i><span class="xz-radial__label">Cards</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="building-2"></i><span class="xz-radial__label">Net banking</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="wallet"></i><span class="xz-radial__label">Wallets</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="calendar-range"></i><span class="xz-radial__label">Pay later</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="indian-rupee"></i><span class="xz-radial__label">Cash on delivery</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="receipt"></i><span class="xz-radial__label">Payment links</span></a></li>
      </ul>
    </li>
    <li class="xz-radial__group">
      <h3 class="xz-radial__hub"><i data-xz-icon="package"></i><span>Shipping</span></h3>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="package"></i><span class="xz-radial__label">Courier</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="zap"></i><span class="xz-radial__label">Same day</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="map-pin"></i><span class="xz-radial__label">Pickup points</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="rotate-ccw"></i><span class="xz-radial__label">Returns</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="printer"></i><span class="xz-radial__label">Labels</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="globe"></i><span class="xz-radial__label">Abroad</span></a></li>
      </ul>
    </li>
    <li class="xz-radial__group">
      <h3 class="xz-radial__hub"><i data-xz-icon="message-square"></i><span>Messages</span></h3>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="mail"></i><span class="xz-radial__label">Email</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="message-square"></i><span class="xz-radial__label">SMS</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="send"></i><span class="xz-radial__label">Chat apps</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="bell"></i><span class="xz-radial__label">Push</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="phone"></i><span class="xz-radial__label">Calls</span></a></li>
      </ul>
    </li>
    <li class="xz-radial__group">
      <h3 class="xz-radial__hub"><i data-xz-icon="file-text"></i><span>Accounts</span></h3>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="receipt"></i><span class="xz-radial__label">Invoices</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="file-text"></i><span class="xz-radial__label">GST returns</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="users"></i><span class="xz-radial__label">Payroll</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="table-2"></i><span class="xz-radial__label">Ledger</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="briefcase"></i><span class="xz-radial__label">Expenses</span></a></li>
      </ul>
    </li>
    <li class="xz-radial__group">
      <h3 class="xz-radial__hub"><i data-xz-icon="chart-column"></i><span>Reports</span></h3>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="layout-dashboard"></i><span class="xz-radial__label">Dashboards</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="filter"></i><span class="xz-radial__label">Funnels</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="chart-line"></i><span class="xz-radial__label">Trends</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map"><i data-xz-icon="download"></i><span class="xz-radial__label">Exports</span></a></li>
      </ul>
    </li>
  </ul>
</div>
```

## Flowing lines

Each line is strong at its hub and fades towards its item, and a trunk joins every hub to the middle. Lighting a group sends sparks along its lines. With `xz-radial--flow` the sparks keep running along every line, slowly, so the map feels alive on a launch page; give it a pause button, as here. Sparks never run when motion is reduced or turned off.

```html
<div style="position: relative; width: 100%">
  <div class="xz-radial xz-radial--flow xz-dotgrid" data-xz-radial id="radial-flow-demo" style="--xz-radial-ratio: 16 / 10">
  <ul class="xz-radial__groups" aria-label="What the clinic runs on">
    <li class="xz-radial__group">
      <h4 class="xz-radial__hub"><i data-xz-icon="users"></i><span>Patients</span></h4>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="calendar"></i><span class="xz-radial__label">Appointments</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="clipboard-list"></i><span class="xz-radial__label">Check-in</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="bell"></i><span class="xz-radial__label">Reminders</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="message-square"></i><span class="xz-radial__label">Messages</span></a></li>
      </ul>
    </li>
    <li class="xz-radial__group">
      <h4 class="xz-radial__hub"><i data-xz-icon="heart"></i><span>Care</span></h4>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="file-text"></i><span class="xz-radial__label">Records</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="shield-check"></i><span class="xz-radial__label">Consent</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="timer"></i><span class="xz-radial__label">Wait times</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="book-open"></i><span class="xz-radial__label">Care plans</span></a></li>
      </ul>
    </li>
    <li class="xz-radial__group">
      <h4 class="xz-radial__hub"><i data-xz-icon="receipt"></i><span>Billing</span></h4>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="credit-card"></i><span class="xz-radial__label">Payments</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="wallet"></i><span class="xz-radial__label">Insurance</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="indian-rupee"></i><span class="xz-radial__label">Refunds</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="chart-column"></i><span class="xz-radial__label">Day totals</span></a></li>
      </ul>
    </li>
    <li class="xz-radial__group">
      <h4 class="xz-radial__hub"><i data-xz-icon="briefcase"></i><span>Staff</span></h4>
      <ul class="xz-radial__items">
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="user"></i><span class="xz-radial__label">Doctors</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="clock"></i><span class="xz-radial__label">Shifts</span></a></li>
        <li><a class="xz-radial__item" href="#radial-map--flow"><i data-xz-icon="award"></i><span class="xz-radial__label">Training</span></a></li>
      </ul>
    </li>
  </ul>
  </div>
  <button class="xz-pause--corner" type="button" data-xz-pause="#radial-flow-demo" aria-label="Pause the moving lines"></button>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-radial` + `data-xz-radial` | The map. Inside, `ul.xz-radial__groups` with an `aria-label`, one `li.xz-radial__group` per group. |
| `xz-radial__hub` | The group's heading, with an icon and its name in a `span`. In rings it becomes a round badge near the middle. |
| `xz-radial__item` + `__label` | A link or button per item, with an icon or a picture and its name. In rings the name shows when the item is pointed at or focused. |
| `--xz-radial-color` | On a group: its colour. By default groups take the chart colours in order. |
| `xz-radial--photos` | Square items, for pictures. |
| `xz-radial--flow` | Sparks keep running along every line. Pair it with a pause button (`data-xz-pause`). |
| `data-xz-radial-min` `--xz-radial-size` `--xz-radial-ratio` | The width in pixels from which it shows rings (560); the item size (2.5rem); the map's shape (4 / 3). |
| `is-ring` `is-lit` `is-focus` | States the script sets: in rings; the lit item and group; one group lit while the rest fade back. |
| `xz:radial` | Fires when an item or hub is lit, with `{ group, item }`. |

- **Size:** it reads well with 3 to 8 groups and up to about 60 items. For more, link each hub to its own page.
- **Accessibility:** keyboards reach every item in list order, group by group. The lines and colours repeat what the headings already say.
