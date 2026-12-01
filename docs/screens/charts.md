# Charts

App screens › Data. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/charts.html

A revenue chart, a course mix ring and an enrolments chart in cards, each drawn from a table inside it, so the numbers are still there without the script.

```html
<div class="xz-grid">
  <section class="xz-card xz-col-lg-8" aria-label="Revenue">
    <div class="xz-card__body">
      <figure class="xz-chart" data-xz-chart="bar" data-xz-chart-format="inr">
        <figcaption>Revenue by month</figcaption>
        <table>
          <thead><tr><th>Month</th><th>Collected</th><th>Due</th></tr></thead>
          <tbody>
            <tr><th scope="row">Jun</th><td>1240000</td><td>310000</td></tr>
            <tr><th scope="row">Jul</th><td>1385000</td><td>280000</td></tr>
            <tr><th scope="row">Aug</th><td>1190000</td><td>365000</td></tr>
            <tr><th scope="row">Sep</th><td>1520000</td><td>240000</td></tr>
            <tr><th scope="row">Oct</th><td>1610000</td><td>205000</td></tr>
            <tr><th scope="row">Nov</th><td>1840000</td><td>320000</td></tr>
          </tbody>
        </table>
      </figure>
    </div>
  </section>
  <section class="xz-card xz-col-lg-4" aria-label="Course mix">
    <div class="xz-card__body">
      <figure class="xz-chart" data-xz-chart="donut">
        <figcaption>Learners by course</figcaption>
        <table>
          <thead><tr><th>Course</th><th>Learners</th></tr></thead>
          <tbody>
            <tr><th scope="row">Data Analytics</th><td>820</td></tr>
            <tr><th scope="row">Python</th><td>610</td></tr>
            <tr><th scope="row">Full Stack</th><td>540</td></tr>
            <tr><th scope="row">Sales</th><td>300</td></tr>
            <tr><th scope="row">Leadership</th><td>210</td></tr>
          </tbody>
        </table>
      </figure>
    </div>
  </section>
  <section class="xz-card xz-col-12" aria-label="Enrolments">
    <div class="xz-card__body">
      <figure class="xz-chart" data-xz-chart="area" data-xz-chart-curve="smooth" style="--xz-chart-height: 12rem">
        <figcaption>New learners each week</figcaption>
        <table>
          <thead><tr><th>Week</th><th>Online</th><th>Classroom</th></tr></thead>
          <tbody>
            <tr><th scope="row">29 Sep</th><td>38</td><td>22</td></tr>
            <tr><th scope="row">6 Oct</th><td>41</td><td>25</td></tr>
            <tr><th scope="row">13 Oct</th><td>36</td><td>27</td></tr>
            <tr><th scope="row">20 Oct</th><td>47</td><td>24</td></tr>
            <tr><th scope="row">27 Oct</th><td>52</td><td>29</td></tr>
            <tr><th scope="row">3 Nov</th><td>49</td><td>31</td></tr>
            <tr><th scope="row">10 Nov</th><td>58</td><td>34</td></tr>
          </tbody>
        </table>
      </figure>
    </div>
  </section>
</div>
```

**Built from** [charts](https://xsenze-ui.vercel.app/docs/components/charts.html), [cards](https://xsenze-ui.vercel.app/docs/components/cards.html).

From the [dashboard template](https://xsenze-ui.vercel.app/docs/templates.html#dashboard). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html) for its charts.
