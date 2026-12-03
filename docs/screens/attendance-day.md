# Attendance day

App screens › Learning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/attendance-day.html

A class teacher's attendance for the week so far: today's numbers, a warning for students not yet marked, the grid to mark them, and the students to follow up with a call.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-6" action="#" onsubmit="return false">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Class 8 B attendance</h1><p class="xz-page-header__text">Week of 1 December 2026 · Class teacher Meera Nair</p></div>
      <div class="xz-page-header__actions">
        <div class="xz-btn-group" role="group" aria-label="Week">
          <a class="xz-btn xz-btn--icon" href="#" aria-label="Last week"><i data-xz-icon="chevron-left" data-size="sm"></i></a>
          <a class="xz-btn xz-btn--icon" href="#" aria-label="Next week"><i data-xz-icon="chevron-right" data-size="sm"></i></a>
        </div>
        <button class="xz-btn xz-btn--primary" type="button" data-xz-toast="Attendance for Wednesday saved"><i data-xz-icon="save" data-size="sm"></i>Save</button>
      </div>
    </div>
    <div class="xz-grid">
      <div class="xz-stat xz-col-sm-6 xz-col-lg-3"><div class="xz-stat__label">Present today</div><div class="xz-stat__value">29 of 32</div></div>
      <div class="xz-stat xz-col-sm-6 xz-col-lg-3"><div class="xz-stat__label">Absent today</div><div class="xz-stat__value">2</div></div>
      <div class="xz-stat xz-col-sm-6 xz-col-lg-3"><div class="xz-stat__label">Late today</div><div class="xz-stat__value">1</div></div>
      <div class="xz-stat xz-col-sm-6 xz-col-lg-3"><div class="xz-stat__label">This week</div><div class="xz-stat__value">94%</div></div>
    </div>
    <div class="xz-alert xz-alert--warning" role="status"><i data-xz-icon="triangle-alert"></i><div class="xz-alert__body"><p class="xz-alert__title">Two students not marked for Wednesday</p><p class="xz-alert__text">Mark Kabir and Sara before the first period ends.</p></div></div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-col-12 xz-col-lg-8">
        <div class="xz-table-wrap">
          <table class="xz-table" data-xz-attendance>
            <caption>Class 8 B, 1 to 3 December</caption>
            <thead><tr><th scope="col">Student</th><th scope="col" data-date="2026-12-01">Mon 1</th><th scope="col" data-date="2026-12-02">Tue 2</th><th scope="col" data-date="2026-12-03">Wed 3</th><th scope="col" class="xz-table__num">Present</th></tr></thead>
            <tbody>
            <tr data-student="8b-01"><th scope="row">Aarav Kulkarni</th><td data-date="2026-12-01">P</td><td data-date="2026-12-02">P</td><td data-date="2026-12-03">P</td><td class="xz-table__num xz-attendance__total"></td></tr>
            <tr data-student="8b-02"><th scope="row">Diya Sharma</th><td data-date="2026-12-01">P</td><td data-date="2026-12-02">L</td><td data-date="2026-12-03">P</td><td class="xz-table__num xz-attendance__total"></td></tr>
            <tr data-student="8b-03"><th scope="row">Ishaan Verma</th><td data-date="2026-12-01">A</td><td data-date="2026-12-02">A</td><td data-date="2026-12-03">A</td><td class="xz-table__num xz-attendance__total"></td></tr>
            <tr data-student="8b-04"><th scope="row">Kabir Singh</th><td data-date="2026-12-01">P</td><td data-date="2026-12-02">P</td><td data-date="2026-12-03"></td><td class="xz-table__num xz-attendance__total"></td></tr>
            <tr data-student="8b-05"><th scope="row">Myra Pillai</th><td data-date="2026-12-01">P</td><td data-date="2026-12-02">P</td><td data-date="2026-12-03">L</td><td class="xz-table__num xz-attendance__total"></td></tr>
            <tr data-student="8b-06"><th scope="row">Sara Thomas</th><td data-date="2026-12-01">P</td><td data-date="2026-12-02">P</td><td data-date="2026-12-03"></td><td class="xz-table__num xz-attendance__total"></td></tr>
            </tbody>
          </table>
        </div>
        <p class="xz-attendance__legend"><span><strong>P</strong> Present</span><span><strong>A</strong> Absent</span><span><strong>L</strong> Late</span><span>Click a cell or type P, A or L.</span></p>
      </div>
      <section class="xz-card xz-col-12 xz-col-lg-4" aria-labelledby="ad-absent">
        <div class="xz-card__body xz-stack xz-gap-3">
          <h2 class="xz-h6" id="ad-absent" style="margin: 0">Absent three days running</h2>
          <ul class="xz-list xz-list--sm" aria-label="Students to follow up">
            <li class="xz-list__item"><span class="xz-list__media"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">IV</span></span><div class="xz-list__body"><div class="xz-list__title">Ishaan Verma</div><div class="xz-list__text">No note from home</div></div><div class="xz-list__actions"><a class="xz-btn xz-btn--sm" href="#"><i data-xz-icon="phone" data-size="sm"></i>Call parent</a></div></li>
          </ul>
          <p class="xz-small xz-text-muted" style="margin: 0">Parents of absent students get an SMS at 10 am.</p>
        </div>
      </section>
    </div>
  </form>
</div>
```

**Built from** [attendance grid](https://xsenze-ui.vercel.app/docs/components/attendance.html), [stat cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [alert](https://xsenze-ui.vercel.app/docs/components/alerts.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/learning.html). It needs the main files and the [apps file](https://xsenze-ui.vercel.app/docs/components/chat.html).
