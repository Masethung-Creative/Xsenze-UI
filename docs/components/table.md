# Table

Components › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/components/table.html

Use a table to compare rows of the same kind of data. Right-align numbers so digits line up, keep one line per cell where you can, and put row actions in the last column.

## Sorting, search, pagination and row actions

Add `data-xz-table` and the script handles the rest. Sorting reads `data-value` when a cell has one, so "₹1,24,999" sorts as 124999 and "15 Nov 2026" sorts as a date.

```html
<div class="xz-table-toolbar">
  <div class="xz-input-group" style="max-width: 20rem">
    <i data-xz-icon="search" data-size="sm" class="xz-input-group__icon"></i>
    <input class="xz-input" id="tb-search" type="search" placeholder="Search learners" aria-label="Search learners">
  </div>
  <div class="xz-row">
    <button class="xz-btn" type="button"><i data-xz-icon="download" data-size="sm"></i>Export CSV</button>
    <button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Add learner</button>
  </div>
</div>
<div class="xz-table-wrap">
  <table class="xz-table" data-xz-table data-xz-page-size="5" data-xz-pagination="#tb-pager" data-xz-search="#tb-search" data-xz-empty="#tb-empty">
    <caption class="xz-sr-only">Learners, with city, fee status, amount paid and joining date</caption>
    <thead>
      <tr>
        <th scope="col" data-xz-sort="text">Learner</th>
        <th scope="col" data-xz-sort="text">City</th>
        <th scope="col" data-xz-sort="text">Status</th>
        <th scope="col" class="xz-table__num" data-xz-sort="number">Fee paid</th>
        <th scope="col" data-xz-sort="date">Joined</th>
        <th scope="col" class="xz-table__actions"><span class="xz-sr-only">Actions</span></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td data-value="Aarav Sharma"><span class="xz-table__primary">Aarav Sharma</span><span class="xz-table__secondary">aarav.sharma@example.com</span></td>
        <td>Jaipur</td>
        <td><span class="xz-badge xz-badge--success">Paid</span></td>
        <td class="xz-table__num" data-value="24999">₹24,999</td>
        <td data-value="2026-11-15">15 Nov 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Aarav Sharma"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Bhavna Patel"><span class="xz-table__primary">Bhavna Patel</span><span class="xz-table__secondary">bhavna.patel@example.com</span></td>
        <td>Ahmedabad</td>
        <td><span class="xz-badge xz-badge--warning">Due</span></td>
        <td class="xz-table__num" data-value="12500">₹12,500</td>
        <td data-value="2026-11-09">9 Nov 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Bhavna Patel"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Chitra Subramanian"><span class="xz-table__primary">Chitra Subramanian</span><span class="xz-table__secondary">chitra.s@example.com</span></td>
        <td>Chennai</td>
        <td><span class="xz-badge xz-badge--success">Paid</span></td>
        <td class="xz-table__num" data-value="124999">₹1,24,999</td>
        <td data-value="2026-10-28">28 Oct 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Chitra Subramanian"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Dev Malhotra"><span class="xz-table__primary">Dev Malhotra</span><span class="xz-table__secondary">dev.malhotra@example.com</span></td>
        <td>Delhi</td>
        <td><span class="xz-badge xz-badge--danger">Overdue</span></td>
        <td class="xz-table__num" data-value="0">₹0</td>
        <td data-value="2026-09-02">2 Sep 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Dev Malhotra"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Esha Banerjee"><span class="xz-table__primary">Esha Banerjee</span><span class="xz-table__secondary">esha.banerjee@example.com</span></td>
        <td>Kolkata</td>
        <td><span class="xz-badge xz-badge--success">Paid</span></td>
        <td class="xz-table__num" data-value="49999">₹49,999</td>
        <td data-value="2026-10-14">14 Oct 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Esha Banerjee"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Farhan Sheikh"><span class="xz-table__primary">Farhan Sheikh</span><span class="xz-table__secondary">farhan.sheikh@example.com</span></td>
        <td>Mumbai</td>
        <td><span class="xz-badge xz-badge--info">In review</span></td>
        <td class="xz-table__num" data-value="18750">₹18,750</td>
        <td data-value="2026-11-03">3 Nov 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Farhan Sheikh"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Gurpreet Kaur"><span class="xz-table__primary">Gurpreet Kaur</span><span class="xz-table__secondary">gurpreet.kaur@example.com</span></td>
        <td>Chandigarh</td>
        <td><span class="xz-badge xz-badge--success">Paid</span></td>
        <td class="xz-table__num" data-value="24999">₹24,999</td>
        <td data-value="2026-08-21">21 Aug 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Gurpreet Kaur"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Harish Gowda"><span class="xz-table__primary">Harish Gowda</span><span class="xz-table__secondary">harish.gowda@example.com</span></td>
        <td>Bengaluru</td>
        <td><span class="xz-badge xz-badge--warning">Due</span></td>
        <td class="xz-table__num" data-value="8333">₹8,333</td>
        <td data-value="2026-11-11">11 Nov 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Harish Gowda"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Ishita Joshi"><span class="xz-table__primary">Ishita Joshi</span><span class="xz-table__secondary">ishita.joshi@example.com</span></td>
        <td>Pune</td>
        <td><span class="xz-badge xz-badge--success">Paid</span></td>
        <td class="xz-table__num" data-value="74999">₹74,999</td>
        <td data-value="2026-07-30">30 Jul 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Ishita Joshi"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Jacob Thomas"><span class="xz-table__primary">Jacob Thomas</span><span class="xz-table__secondary">jacob.thomas@example.com</span></td>
        <td>Kochi</td>
        <td><span class="xz-badge">Draft</span></td>
        <td class="xz-table__num" data-value="0">₹0</td>
        <td data-value="2026-11-14">14 Nov 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Jacob Thomas"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Kavya Reddy"><span class="xz-table__primary">Kavya Reddy</span><span class="xz-table__secondary">kavya.reddy@example.com</span></td>
        <td>Hyderabad</td>
        <td><span class="xz-badge xz-badge--success">Paid</span></td>
        <td class="xz-table__num" data-value="250000">₹2,50,000</td>
        <td data-value="2026-06-18">18 Jun 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Kavya Reddy"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td data-value="Lakshmi Menon"><span class="xz-table__primary">Lakshmi Menon</span><span class="xz-table__secondary">lakshmi.menon@example.com</span></td>
        <td>Coimbatore</td>
        <td><span class="xz-badge xz-badge--danger">Overdue</span></td>
        <td class="xz-table__num" data-value="6250">₹6,250</td>
        <td data-value="2026-09-25">25 Sep 2026</td>
        <td class="xz-table__actions">
          <div class="xz-menu xz-menu--end" data-xz-menu>
            <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Lakshmi Menon"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
            <ul class="xz-menu__list">
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="eye" data-size="sm"></i>View profile</button></li>
              <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="mail" data-size="sm"></i>Send reminder</button></li>
              <li class="xz-menu__separator" role="separator"></li>
              <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Remove learner</button></li>
            </ul>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
<div class="xz-empty" id="tb-empty" hidden>
  <div class="xz-empty__icon"><i data-xz-icon="search" data-size="lg"></i></div>
  <h4 class="xz-empty__title">No learners match your search</h4>
  <p class="xz-empty__text">Check the spelling, or search by city or fee status.</p>
</div>
<div class="xz-table-footer">
  <div class="xz-grow" id="tb-pager"></div>
</div>
```

## Compact and striped

Compact suits dense admin screens. Stripes help the eye follow wide rows. The two combine.

```html
<div class="xz-table-wrap">
  <table class="xz-table xz-table--compact xz-table--striped">
    <caption>Fee collection by course, FY 2026-27</caption>
    <thead>
      <tr>
        <th scope="col">Course</th>
        <th scope="col" class="xz-table__num">Learners</th>
        <th scope="col" class="xz-table__num">Collected</th>
        <th scope="col" class="xz-table__num">Pending</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row" class="xz-table__primary">Data Analytics</th><td class="xz-table__num">412</td><td class="xz-table__num">₹1,02,99,588</td><td class="xz-table__num">₹4,12,000</td></tr>
      <tr><th scope="row" class="xz-table__primary">Spoken English</th><td class="xz-table__num">1,280</td><td class="xz-table__num">₹63,98,720</td><td class="xz-table__num">₹1,85,500</td></tr>
      <tr><th scope="row" class="xz-table__primary">Tally with GST</th><td class="xz-table__num">596</td><td class="xz-table__num">₹44,69,404</td><td class="xz-table__num">₹96,250</td></tr>
      <tr><th scope="row" class="xz-table__primary">Digital Marketing</th><td class="xz-table__num">338</td><td class="xz-table__num">₹50,69,662</td><td class="xz-table__num">₹2,40,000</td></tr>
    </tbody>
  </table>
</div>
```

## Selection, filters, columns and export

Tick rows to act on several at once. Shift-click ticks a range, and "Select all" reaches rows on other pages. Filters combine with search, the Columns menu remembers what each person hides, and Export saves the filtered rows as a CSV file that spreadsheet apps open with ₹ and Indian names intact. The row boxes are real form fields, so the bulk buttons also work as a plain form post.

```html
<form action="#table" method="post" id="tb-bulk-form">
  <div class="xz-table-toolbar">
    <div class="xz-table-filters">
      <select class="xz-select xz-select--sm" data-xz-filter="#tb-learners" data-xz-column="city" data-xz-options="auto" aria-label="City">
        <option value="">All cities</option>
      </select>
      <div role="group" aria-label="Status" class="xz-row xz-gap-1" data-xz-filter="#tb-learners" data-xz-column="status">
        <button type="button" class="xz-chip" aria-pressed="false" value="Paid">Paid</button>
        <button type="button" class="xz-chip" aria-pressed="false" value="Due">Due</button>
        <button type="button" class="xz-chip" aria-pressed="false" value="Overdue">Overdue</button>
      </div>
    </div>
    <div class="xz-row xz-gap-2">
      <div data-xz-columns="#tb-learners"></div>
      <button type="button" class="xz-btn xz-btn--sm" data-xz-export="#tb-learners" data-xz-filename="learners.csv"><i data-xz-icon="download" data-size="sm"></i>Export</button>
    </div>
  </div>
  <div class="xz-table-bulk" data-xz-bulk="#tb-learners">
    <span data-xz-bulk-count></span>
    <button type="button" class="xz-btn xz-btn--sm xz-btn--ghost" data-xz-bulk-all hidden>Select all results</button>
    <button type="submit" class="xz-btn xz-btn--sm" data-xz-bulk-action="remind" name="action" value="remind">Send reminder</button>
    <button type="button" class="xz-btn xz-btn--sm xz-btn--ghost" data-xz-bulk-clear>Clear</button>
  </div>
  <div class="xz-table-wrap">
    <table class="xz-table" id="tb-learners" data-xz-table="docs-learners" data-xz-page-size="4" data-xz-pagination="#tb-learners-pager">
      <thead>
        <tr>
          <th class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select-all aria-label="Select all rows on this page"></label></th>
          <th data-xz-sort data-xz-fixed>Learner</th>
          <th data-xz-sort data-xz-key="city">City</th>
          <th data-xz-key="status">Status</th>
          <th data-xz-sort="number" class="xz-table__num">Fee paid</th>
          <th class="xz-table__actions"><span class="xz-sr-only">Details</span></th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="101" aria-label="Select Aarav Sharma"></label></td><td class="xz-table__primary">Aarav Sharma</td><td>Pune</td><td>Paid</td><td class="xz-table__num" data-value="24999">₹24,999</td><td class="xz-table__actions"><button type="button" class="xz-table__expand" data-xz-expand aria-label="Details for Aarav Sharma"><i data-xz-icon="chevron-down" data-size="sm"></i></button></td></tr>
        <tr class="xz-table__detail"><td colspan="6">Batch B-14, Data Analytics. Mentor: Meenakshi Sundaram.</td></tr>
        <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="102" aria-label="Select Bhavna Patel"></label></td><td class="xz-table__primary">Bhavna Patel</td><td>Ahmedabad</td><td>Due</td><td class="xz-table__num" data-value="0">₹0</td><td class="xz-table__actions"><button type="button" class="xz-table__expand" data-xz-expand aria-label="Details for Bhavna Patel"><i data-xz-icon="chevron-down" data-size="sm"></i></button></td></tr>
        <tr class="xz-table__detail"><td colspan="6">Batch B-12, UX Design. First instalment due on 30 Nov.</td></tr>
        <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="103" aria-label="Select Chitra Subramanian"></label></td><td class="xz-table__primary">Chitra Subramanian</td><td>Chennai</td><td>Overdue</td><td class="xz-table__num" data-value="-4500">−₹4,500</td><td class="xz-table__actions"></td></tr>
        <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="104" aria-label="Select Dev Malhotra"></label></td><td class="xz-table__primary">Dev Malhotra</td><td>Delhi</td><td>Paid</td><td class="xz-table__num" data-value="125000">₹1,25,000</td><td class="xz-table__actions"></td></tr>
        <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="105" aria-label="Select Esha Banerjee"></label></td><td class="xz-table__primary">Esha Banerjee</td><td>Kolkata</td><td>Paid</td><td class="xz-table__num" data-value="18500">₹18,500</td><td class="xz-table__actions"></td></tr>
        <tr><td class="xz-table__check"><label class="xz-check"><input type="checkbox" data-xz-select name="ids[]" value="106" aria-label="Select Farhan Khan"></label></td><td class="xz-table__primary">Farhan Khan</td><td>Mumbai</td><td>Due</td><td class="xz-table__num" data-value="6250">₹6,250</td><td class="xz-table__actions"></td></tr>
      </tbody>
    </table>
  </div>
  <div class="xz-table-footer"><div id="tb-learners-pager"></div></div>
</form>
```

## Reference

| Class, attribute or event | Where | What it does |
| --- | --- | --- |
| `xz-table-wrap` | Wrapper | Border and horizontal scroll on narrow screens. Add `xz-table-wrap--scroll` to give it a height (`--xz-table-height`, 70vh by default) so a sticky header stays in view. |
| `data-xz-table="name"` | `table` | The name is used to remember hidden columns on this device. Give the table an `id` so filters, bulk bars and buttons can point at it. |
| `input[data-xz-select]` `[data-xz-select-all]` | Row and header boxes | Row selection. The header box ticks the rows on this page and shows a dash when only some are ticked. Shift-click ticks a range. |
| `data-xz-bulk="#id"` | Bar | Shown while rows are ticked. Inside: `[data-xz-bulk-count]`, `[data-xz-bulk-all]` (select every result), `[data-xz-bulk-clear]` and `[data-xz-bulk-action="name"]` buttons, which fire `xz:bulk`. |
| `data-xz-filter="#id"` `data-xz-column="key"` | `select` or a group of chips | Shows only rows whose cell matches. `data-xz-options="auto"` fills a select with the column's values. Chips in one group mean "any of these". |
| `data-xz-key` `data-xz-fixed` `data-xz-hidden` | `th` | The column's name for filters and the column menu, a column that cannot be hidden, and a column hidden at first. |
| `data-xz-columns="#id"` | Empty element | Becomes the Columns menu. |
| `tr.xz-table__detail` + `[data-xz-expand]` | Row after a row | A detail row, opened by the button in the row above. |
| `data-xz-export="#id"` | Button or link | Saves a CSV file. `data-xz-rows="filtered\|selected\|all"`, `data-xz-filename`. As a link with an `href`, it still downloads your server's file without the script. |
| `table.xzTable` | Script | `refresh()` picks up rows added later, `replace(rowsOrHtml)` swaps them all, plus `sort`, `search`, `filter`, `select`, `selected()`, `columns.hide()`, `csv()` and `download()`. Add `data-xz-table-live` to refresh by itself. |
| `xz:selection` `xz:bulk` `xz:expand` `xz:columns` | Events on `table` | Selection changed (`count`, `ids`), a bulk button was pressed (cancelable), a detail row opened or closed, a column was shown or hidden. |
| `xz-table` | `table` | Base style. Modifiers: `--compact`, `--striped`, `--sticky` (sticky header). |
| `data-xz-table` | `table` | Turns on the script features below. |
| `data-xz-sort="text"` | `th` | Makes the column sortable. Types: `text`, `number`, `date`. |
| `data-value` | `td` | Raw value to sort by: a plain number, or an ISO date such as 2026-11-15. |
| `data-xz-page-size="5"` | `table` | Rows per page. Leave out to show all rows. |
| `data-xz-pagination="#id"` | `table` | Element that receives the page buttons and the "Showing 1 to 5 of 12" text. |
| `data-xz-search="#id"` | `table` | Input that filters rows as the person types. |
| `data-xz-empty="#id"` | `table` | Element shown in place of the table when nothing matches. |
| `xz-table__num` | `th`, `td` | Right-aligned, tabular figures. |
| `xz-table__primary` `__secondary` | Inside a cell | Main line and a smaller second line. |
| `xz-table__actions` | Last column | Narrow, right-aligned cell for a row menu. |
| `xz-table-toolbar` `xz-table-footer` | Before and after the wrapper | Bars that join the table's border. |
| `aria-selected="true"` | `tr` | Highlights a selected row. Rows with a ticked box are highlighted by themselves. |
| `xz:table` | Event on `table` | Fires after each update. `event.detail` has `total`, `page`, `pages`, `query`, `filters`, `sort` and `selected`. |
