# Data table

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/data-table.html

Recent enrolments as one card: a toolbar with search and filters, a table that sorts, selects and pages, and a message when a search finds nothing.

```html
<section class="xz-col-lg-8" aria-labelledby="enrol-title">
  <div class="xz-table-toolbar">
    <h2 class="xz-card__title" id="enrol-title">Recent enrolments</h2>
    <div class="xz-input-group" style="width: 16rem; max-width: 100%">
      <i class="xz-input-group__icon" data-xz-icon="search" data-size="sm"></i>
      <label class="xz-sr-only" for="enrol-search">Search enrolments</label>
      <input class="xz-input" id="enrol-search" type="search" placeholder="Search by name, course or city">
    </div>
  </div>
  <div class="xz-table-wrap">
    <!-- Sort, search and paging are handled by the kit. In PHP, print one <tr> per record. -->
    <table class="xz-table" data-xz-table data-xz-page-size="5" data-xz-search="#enrol-search" data-xz-pagination="#enrol-pages" data-xz-empty="#enrol-empty">
      <thead>
        <tr>
          <th scope="col" data-xz-sort="text">Learner</th>
          <th scope="col" data-xz-sort="text">Course</th>
          <th scope="col" data-xz-sort="date">Enrolled</th>
          <th scope="col" data-xz-sort="number" class="xz-table__num">Fee</th>
          <th scope="col" data-xz-sort="text">Status</th>
          <th scope="col" class="xz-table__actions"><span class="xz-sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><span class="xz-table__primary">Aarav Sharma</span><span class="xz-table__secondary">Pune</span></td>
          <td>Advanced Excel for Finance</td>
          <td data-value="2026-11-15">15 Nov 2026</td>
          <td class="xz-table__num" data-value="24500">₹24,500</td>
          <td><span class="xz-badge xz-badge--success xz-badge--dot">Paid</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Aarav Sharma"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Priya Nair</span><span class="xz-table__secondary">Kochi</span></td>
          <td>Data Analytics with Python</td>
          <td data-value="2026-11-14">14 Nov 2026</td>
          <td class="xz-table__num" data-value="125000">₹1,25,000</td>
          <td><span class="xz-badge xz-badge--warning xz-badge--dot">Pending</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Priya Nair"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Rohan Mehta</span><span class="xz-table__secondary">Ahmedabad</span></td>
          <td>Sales Leadership</td>
          <td data-value="2026-11-13">13 Nov 2026</td>
          <td class="xz-table__num" data-value="48000">₹48,000</td>
          <td><span class="xz-badge xz-badge--success xz-badge--dot">Paid</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Rohan Mehta"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Ananya Iyer</span><span class="xz-table__secondary">Chennai</span></td>
          <td>Business Communication</td>
          <td data-value="2026-11-12">12 Nov 2026</td>
          <td class="xz-table__num" data-value="18000">₹18,000</td>
          <td><span class="xz-badge xz-badge--danger xz-badge--dot">Overdue</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Ananya Iyer"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send reminder</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Vikram Reddy</span><span class="xz-table__secondary">Hyderabad</span></td>
          <td>Project Management Basics</td>
          <td data-value="2026-11-11">11 Nov 2026</td>
          <td class="xz-table__num" data-value="32000">₹32,000</td>
          <td><span class="xz-badge xz-badge--success xz-badge--dot">Paid</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Vikram Reddy"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Sneha Kulkarni</span><span class="xz-table__secondary">Nagpur</span></td>
          <td>Advanced Excel for Finance</td>
          <td data-value="2026-11-10">10 Nov 2026</td>
          <td class="xz-table__num" data-value="24500">₹24,500</td>
          <td><span class="xz-badge xz-badge--info xz-badge--dot">Trial</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Sneha Kulkarni"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Arjun Singh</span><span class="xz-table__secondary">Chandigarh</span></td>
          <td>Leadership for New Managers</td>
          <td data-value="2026-11-08">8 Nov 2026</td>
          <td class="xz-table__num" data-value="210000">₹2,10,000</td>
          <td><span class="xz-badge xz-badge--success xz-badge--dot">Paid</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Arjun Singh"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Kavya Menon</span><span class="xz-table__secondary">Bengaluru</span></td>
          <td>Data Analytics with Python</td>
          <td data-value="2026-11-07">7 Nov 2026</td>
          <td class="xz-table__num" data-value="125000">₹1,25,000</td>
          <td><span class="xz-badge xz-badge--warning xz-badge--dot">Pending</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Kavya Menon"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Imran Khan</span><span class="xz-table__secondary">Lucknow</span></td>
          <td>Sales Leadership</td>
          <td data-value="2026-11-06">6 Nov 2026</td>
          <td class="xz-table__num" data-value="48000">₹48,000</td>
          <td><span class="xz-badge xz-badge--success xz-badge--dot">Paid</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Imran Khan"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Divya Pillai</span><span class="xz-table__secondary">Coimbatore</span></td>
          <td>Business Communication</td>
          <td data-value="2026-11-04">4 Nov 2026</td>
          <td class="xz-table__num" data-value="18000">₹18,000</td>
          <td><span class="xz-badge xz-badge--success xz-badge--dot">Paid</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Divya Pillai"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send invoice</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
        <tr>
          <td><span class="xz-table__primary">Siddharth Joshi</span><span class="xz-table__secondary">Indore</span></td>
          <td>Project Management Basics</td>
          <td data-value="2026-11-02">2 Nov 2026</td>
          <td class="xz-table__num" data-value="32000">₹32,000</td>
          <td><span class="xz-badge xz-badge--danger xz-badge--dot">Overdue</span></td>
          <td class="xz-table__actions">
            <div class="xz-menu xz-menu--end" data-xz-menu>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Actions for Siddharth Joshi"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
              <ul class="xz-menu__list">
                <li role="none"><button class="xz-menu__item" type="button">View learner</button></li>
                <li role="none"><button class="xz-menu__item" type="button">Send reminder</button></li>
                <li role="none" class="xz-menu__separator"></li>
                <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button">Cancel enrolment</button></li>
              </ul>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <!-- Shown by the kit when a search has no matches. -->
  <div class="xz-card" id="enrol-empty" hidden>
    <div class="xz-empty">
      <span class="xz-empty__icon"><i data-xz-icon="search" data-size="lg"></i></span>
      <h3 class="xz-empty__title">No enrolments match your search</h3>
      <p class="xz-empty__text">Check the spelling, or search by a different name, course or city.</p>
    </div>
  </div>
  <div class="xz-table-footer">
    <div class="xz-w-full" id="enrol-pages"></div>
  </div>
</section>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [empty states](https://xsenze-ui.vercel.app/docs/components/empty-states.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [dashboard template](https://xsenze-ui.vercel.app/docs/templates.html#dashboard). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html) for its charts.
