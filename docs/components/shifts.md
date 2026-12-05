# Shifts and load

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/shifts.html

Pieces for rosters and planning people's time. **Shifts** are blocks with their times, coloured by part of the day. A **roster** lays them out by person and day, marks a shift short of people with a dashed amber box, and counts who is on against who is needed in its foot. **Load** cells colour how full someone is, deeper as they fill and red past 100%. CSS only.

```html
<div class="xz-table-wrap" style="width: 100%"><table class="xz-table xz-roster" aria-label="Kitchen roster, 8 to 12 December">
  <thead><tr><th scope="col">Cook</th><th scope="col">Mon <small>8</small></th><th scope="col" class="is-today">Tue <small>9 · today</small></th><th scope="col">Wed <small>10</small></th><th scope="col">Thu <small>11</small></th><th scope="col">Fri <small>12</small></th></tr></thead>
  <tbody>
    <tr><th scope="row">Imran Qureshi</th><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 am to 2 pm</small></span></td><td class="is-today"><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 am to 2 pm</small></span></td><td><span class="xz-shift xz-shift--off">Off</span></td><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10 pm</small></span></td><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10 pm</small></span></td></tr>
    <tr><th scope="row">Lalitha Subramanian</th><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10 pm</small></span></td><td class="is-today"><span class="xz-shift xz-shift--leave"><b>Leave</b><small>Approved</small></span></td><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 am to 2 pm</small></span></td><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 am to 2 pm</small></span></td><td><span class="xz-shift xz-shift--off">Off</span></td></tr>
    <tr><th scope="row">Dev Malhotra</th><td><span class="xz-shift xz-shift--night"><b>Night prep</b><small>10 pm to 4 am</small></span></td><td class="is-today is-gap"><span class="xz-shift xz-shift--off">Off</span><span class="xz-sr-only">, evening is one cook short</span></td><td><span class="xz-shift xz-shift--evening"><b>Evening</b><small>2 to 10 pm</small></span></td><td><span class="xz-shift xz-shift--night"><b>Night prep</b><small>10 pm to 4 am</small></span></td><td><span class="xz-shift xz-shift--morning"><b>Morning</b><small>6 am to 2 pm</small></span></td></tr>
  </tbody>
  <tfoot><tr><th scope="row">Evening cover</th><td><span class="xz-cover">1 of 1</span></td><td class="is-today"><span class="xz-cover is-short">0 of 1</span></td><td><span class="xz-cover">1 of 1</span></td><td><span class="xz-cover">1 of 1</span></td><td><span class="xz-cover">1 of 1</span></td></tr></tfoot>
</table></div>
```

## Load

```html
<div class="xz-stack xz-gap-3" style="width: 100%">
  <div class="xz-table-wrap"><table class="xz-table" aria-label="Load by week" style="min-width: 32rem">
    <thead><tr><th scope="col">Consultant</th><th scope="col">8 Dec</th><th scope="col">15 Dec</th><th scope="col">22 Dec</th><th scope="col">29 Dec</th></tr></thead>
    <tbody>
      <tr><th scope="row">Meghna Bose</th><td class="xz-load" style="--load: 60">60%</td><td class="xz-load is-high" style="--load: 95">95%</td><td class="xz-load is-over" style="--load: 120">120%</td><td class="xz-load is-free" style="--load: 20">20%</td></tr>
      <tr><th scope="row">Tenzin Norbu</th><td class="xz-load is-high" style="--load: 85">85%</td><td class="xz-load" style="--load: 70">70%</td><td class="xz-load" style="--load: 40">40%</td><td class="xz-load is-free" style="--load: 0">Leave</td></tr>
    </tbody>
  </table></div>
  <div class="xz-load-legend" aria-hidden="true"><span><i class="xz-load" style="--load: 20"></i>Free</span><span><i class="xz-load" style="--load: 60"></i>Busy</span><span><i class="xz-load" style="--load: 100"></i>Full</span><span><i class="xz-load is-over"></i>Over</span></div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-shift` | A shift: `b` for its name and `small` for the times. `--morning`, `--day`, `--evening`, `--night`, `--off`, `--leave`. |
| `xz-roster` | On an `xz-table` of people by days; the names stay in place as the days scroll. `is-today` on a day's cells shades it; `is-gap` on a cell marks a shift short of people. |
| `xz-cover`, `is-short` | Who is on against who is needed, for the foot; amber with a mark when short. |
| `xz-load`, `style="--load: 85"` | A cell coloured by how full, in per cent. Add `is-high` from about 80 (an edge, for nearly full), `is-over` past 100 and `is-free` for little or none. `xz-load-legend` is a key. |

- **Accessibility:** write the shift, the per cent and the shortage in words, as above; the colours repeat what the words say. A gap with no words of its own needs a hidden line, as in the roster.
