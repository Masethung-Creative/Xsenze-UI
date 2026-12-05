# Charts

Components › Data. Needs xsenze-charts.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/charts.html

Bar, line, area, donut, pie, radar and radial charts, and for business screens bars with a line, funnel, waterfall, gauge, heatmap and cohort, calendar, scatter and bubble, treemap and sankey, drawn from a table in the page. The table stays for screen readers and behind a "Show table" link, so the numbers are never only in a picture. Hover a chart, or Tab to it and use the arrow keys. Charts are an optional file: add `xsenze-charts.min.js` after the main script on pages that show them.

## Bar

```html
<figure class="xz-chart" data-xz-chart="bar" data-xz-chart-format="inr">
  <figcaption>Fees by month</figcaption>
  <table>
    <thead><tr><th>Month</th><th>Collected</th><th>Due</th></tr></thead>
    <tbody>
      <tr><th scope="row">Jun</th><td>1240000</td><td>310000</td></tr>
      <tr><th scope="row">Jul</th><td>1385000</td><td>280000</td></tr>
      <tr><th scope="row">Aug</th><td>1190000</td><td>365000</td></tr>
      <tr><th scope="row">Sep</th><td>1520000</td><td>240000</td></tr>
      <tr><th scope="row">Oct</th><td>1610000</td><td>205000</td></tr>
      <tr><th scope="row">Nov</th><td>1745000</td><td>190000</td></tr>
    </tbody>
  </table>
</figure>
```

## Line and area

```html
<figure class="xz-chart" data-xz-chart="line" data-xz-chart-curve="smooth" data-xz-chart-zero="false">
  <figcaption>New learners each month</figcaption>
  <table>
    <thead><tr><th>Month</th><th>Online</th><th>Classroom</th></tr></thead>
    <tbody>
      <tr><th scope="row">Jun</th><td>128</td><td>96</td></tr>
      <tr><th scope="row">Jul</th><td>142</td><td>101</td></tr>
      <tr><th scope="row">Aug</th><td>139</td><td>117</td></tr>
      <tr><th scope="row">Sep</th><td>171</td><td>124</td></tr>
      <tr><th scope="row">Oct</th><td>188</td><td>131</td></tr>
      <tr><th scope="row">Nov</th><td>205</td><td>149</td></tr>
    </tbody>
  </table>
</figure>
```

## Donut

```html
<figure class="xz-chart" data-xz-chart="donut" style="--xz-chart-height: 14rem">
  <figcaption>Learners by course</figcaption>
  <table>
    <thead><tr><th>Course</th><th>Learners</th></tr></thead>
    <tbody>
      <tr><th scope="row">Data Analytics</th><td>420</td></tr>
      <tr><th scope="row">Full Stack</th><td>310</td></tr>
      <tr><th scope="row">Python</th><td>260</td></tr>
      <tr><th scope="row">UX Design</th><td>180</td></tr>
      <tr><th scope="row">Sales</th><td>90</td></tr>
    </tbody>
  </table>
</figure>
```

## Radar

One spoke per category and one shape per series, for scores across several skills. Arrow keys move round the spokes; Up and Down move between series.

```html
<figure class="xz-chart" data-xz-chart="radar" data-xz-chart-max="100" style="--xz-chart-height: 18rem">
  <figcaption>Skills after 12 weeks, Batch B-14</figcaption>
  <table>
    <thead><tr><th>Skill</th><th>Batch average</th><th>Ananya</th></tr></thead>
    <tbody>
      <tr><th scope="row">Excel</th><td>82</td><td>94</td></tr>
      <tr><th scope="row">SQL</th><td>68</td><td>88</td></tr>
      <tr><th scope="row">Power BI</th><td>74</td><td>79</td></tr>
      <tr><th scope="row">Statistics</th><td>61</td><td>72</td></tr>
      <tr><th scope="row">Python</th><td>55</td><td>64</td></tr>
      <tr><th scope="row">Storytelling</th><td>70</td><td>90</td></tr>
    </tbody>
  </table>
</figure>
```

## Radial bars

One ring per category, filled to its share of the largest value, or of `data-xz-chart-max`, such as 100 for percentages. With one ring it reads like a progress ring with its share in the middle.

```html
<div class="xz-grid xz-grid--auto" style="--xz-grid-min: 16rem">
  <figure class="xz-chart" data-xz-chart="radial" data-xz-chart-max="100" style="--xz-chart-height: 14rem">
    <figcaption>Course completion</figcaption>
    <table>
      <thead><tr><th>Course</th><th>Completed, %</th></tr></thead>
      <tbody>
        <tr><th scope="row">Data Analytics</th><td>86</td></tr>
        <tr><th scope="row">Full Stack</th><td>71</td></tr>
        <tr><th scope="row">UX Design</th><td>64</td></tr>
        <tr><th scope="row">Python</th><td>52</td></tr>
      </tbody>
    </table>
  </figure>
  <figure class="xz-chart" data-xz-chart="radial" data-xz-chart-max="100" data-xz-chart-legend="off" style="--xz-chart-height: 14rem">
    <figcaption>Attendance this month</figcaption>
    <table>
      <thead><tr><th>Batch</th><th>Attendance, %</th></tr></thead>
      <tbody><tr><th scope="row">Batch B-14</th><td>92</td></tr></tbody>
    </table>
  </figure>
</div>
```

## Steps, 100% stacks and fades

`data-xz-chart-curve="step"` draws lines and areas in steps, for values that change at set times, such as fees. `data-xz-chart-expand` stacks each category to 100%, so the bars or areas show shares; the tooltip still gives the amounts. `data-xz-chart-gradient` fades an area towards the axis.

```html
<div class="xz-grid xz-grid--auto" style="--xz-grid-min: 20rem">
  <figure class="xz-chart" data-xz-chart="area" data-xz-chart-curve="step" data-xz-chart-gradient data-xz-chart-format="inr" style="--xz-chart-height: 13rem">
    <figcaption>Monthly fee for a new learner</figcaption>
    <table>
      <thead><tr><th>Month</th><th>Fee</th></tr></thead>
      <tbody>
        <tr><th scope="row">Jun</th><td>2499</td></tr>
        <tr><th scope="row">Jul</th><td>2499</td></tr>
        <tr><th scope="row">Aug</th><td>2999</td></tr>
        <tr><th scope="row">Sep</th><td>2999</td></tr>
        <tr><th scope="row">Oct</th><td>2799</td></tr>
        <tr><th scope="row">Nov</th><td>3299</td></tr>
      </tbody>
    </table>
  </figure>
  <figure class="xz-chart" data-xz-chart="bar" data-xz-chart-expand style="--xz-chart-height: 13rem">
    <figcaption>How learners pay</figcaption>
    <table>
      <thead><tr><th>Month</th><th>UPI</th><th>Card</th><th>Net banking</th></tr></thead>
      <tbody>
        <tr><th scope="row">Sep</th><td>412</td><td>188</td><td>96</td></tr>
        <tr><th scope="row">Oct</th><td>468</td><td>171</td><td>88</td></tr>
        <tr><th scope="row">Nov</th><td>531</td><td>160</td><td>74</td></tr>
      </tbody>
    </table>
  </figure>
</div>
```

## Bars with a line

Bars and a line on one chart, such as revenue with its growth. A line marked `data-xz-axis="end"` gets its own scale on the end side, in its own format.

```html
<figure class="xz-chart" data-xz-chart="combo" data-xz-chart-format="inr">
  <figcaption>Revenue and growth by month</figcaption>
  <table>
    <thead><tr><th>Month</th><th>Revenue</th><th data-xz-type="line" data-xz-axis="end" data-xz-chart-format="percent">Growth</th></tr></thead>
    <tbody>
      <tr><th scope="row">Jun</th><td>1240000</td><td>4%</td></tr>
      <tr><th scope="row">Jul</th><td>1385000</td><td>11.7%</td></tr>
      <tr><th scope="row">Aug</th><td>1190000</td><td>-14.1%</td></tr>
      <tr><th scope="row">Sep</th><td>1520000</td><td>27.7%</td></tr>
      <tr><th scope="row">Oct</th><td>1610000</td><td>5.9%</td></tr>
      <tr><th scope="row">Nov</th><td>1745000</td><td>8.4%</td></tr>
    </tbody>
  </table>
</figure>
```

## Forecast, target and budget

Three marks for plans. `data-xz-chart-forecast="3"` treats the last three categories as a forecast: they sit in a shaded stretch, lines turn dashed and bars pale. `data-xz-chart-target` draws a line across at one value, named at its end. In a bar chart, a series headed `data-xz-type="budget"` becomes a wide, pale bar behind the actual one; an actual bar past its budget turns red, and the tooltip says by how much. For goals where more is better, such as sales, use `data-xz-type="target"`: the bars keep their colour.

```html
<figure class="xz-chart" data-xz-chart="area" data-xz-chart-gradient data-xz-chart-forecast="3" data-xz-chart-target="5200" data-xz-chart-target-label="Monthly target">
  <figcaption>Cold-store pallets moved, with the next quarter forecast</figcaption>
  <table>
    <thead><tr><th>Month</th><th>Pallets</th></tr></thead>
    <tbody>
      <tr><th scope="row">Jun</th><td>3980</td></tr>
      <tr><th scope="row">Jul</th><td>4310</td></tr>
      <tr><th scope="row">Aug</th><td>4150</td></tr>
      <tr><th scope="row">Sep</th><td>4620</td></tr>
      <tr><th scope="row">Oct</th><td>4870</td></tr>
      <tr><th scope="row">Nov</th><td>5040</td></tr>
      <tr><th scope="row">Dec (forecast)</th><td>5310</td></tr>
      <tr><th scope="row">Jan (forecast)</th><td>5480</td></tr>
      <tr><th scope="row">Feb (forecast)</th><td>5390</td></tr>
    </tbody>
  </table>
</figure>
```

```html
<figure class="xz-chart" data-xz-chart="bar" data-xz-chart-format="inr">
  <figcaption>Spend against budget by team, November</figcaption>
  <table>
    <thead><tr><th>Team</th><th data-xz-type="budget" data-xz-color="var(--xz-text-subtle)">Budget</th><th data-xz-color="viz-1">Spent</th></tr></thead>
    <tbody>
      <tr><th scope="row">Field service</th><td>840000</td><td>792000</td></tr>
      <tr><th scope="row">Warehouse</th><td>620000</td><td>671500</td></tr>
      <tr><th scope="row">Fleet</th><td>1150000</td><td>1024000</td></tr>
      <tr><th scope="row">Marketing</th><td>480000</td><td>356000</td></tr>
      <tr><th scope="row">Support</th><td>310000</td><td>298400</td></tr>
    </tbody>
  </table>
</figure>
```

## Funnel

Stages in order, each as a share of the first and of the one before: visits to sign-ups to paying customers.

```html
<figure class="xz-chart" data-xz-chart="funnel" style="--xz-chart-height: 15rem">
  <figcaption>From visit to paid, November</figcaption>
  <table>
    <thead><tr><th>Stage</th><th>People</th></tr></thead>
    <tbody>
      <tr><th scope="row">Visited the site</th><td>48200</td></tr>
      <tr><th scope="row">Started sign-up</th><td>9640</td></tr>
      <tr><th scope="row">Verified phone</th><td>7120</td></tr>
      <tr><th scope="row">Started a trial</th><td>3380</td></tr>
      <tr><th scope="row">Paid</th><td>1240</td></tr>
    </tbody>
  </table>
</figure>
```

## Waterfall

How a number moves from a start to an end: money in and out, step by step. Rows marked `data-xz-total` show the running total; leave the value empty to have it worked out.

```html
<figure class="xz-chart" data-xz-chart="waterfall" data-xz-chart-format="inr">
  <figcaption>Cash this quarter</figcaption>
  <table>
    <thead><tr><th>Item</th><th>Amount</th></tr></thead>
    <tbody>
      <tr data-xz-total><th scope="row">Opening balance</th><td>₹42,00,000</td></tr>
      <tr><th scope="row">New admissions</th><td>₹18,50,000</td></tr>
      <tr><th scope="row">Renewals</th><td>₹9,20,000</td></tr>
      <tr><th scope="row">Refunds</th><td>-₹3,10,000</td></tr>
      <tr><th scope="row">Salaries</th><td>-₹21,40,000</td></tr>
      <tr><th scope="row">Rent and power</th><td>-₹6,80,000</td></tr>
      <tr data-xz-total><th scope="row">Closing balance</th><td></td></tr>
    </tbody>
  </table>
</figure>
```

## Gauge

One value against its range on a half circle, for a score or a target. Each row is a gauge; `data-xz-chart-bands` colours the range as poor, fair and good.

```html
<figure class="xz-chart" data-xz-chart="gauge" data-xz-chart-max="100" data-xz-chart-bands="50,75" style="--xz-chart-height: 11rem">
  <figcaption>This term against 100</figcaption>
  <table>
    <thead><tr><th>Measure</th><th>Score</th></tr></thead>
    <tbody>
      <tr><th scope="row">Fee collection</th><td>78</td></tr>
      <tr><th scope="row">Attendance</th><td>91</td></tr>
      <tr><th scope="row">Parent rating</th><td>64</td></tr>
    </tbody>
  </table>
</figure>
```

## Heatmap and cohort

Rows by columns, each cell shaded by its value. Arrow keys move along a row; Up and Down move between rows. A retention table by month of joining is a heatmap of shares, with empty cells for months still to come.

```html
<figure class="xz-chart" data-xz-chart="heatmap" style="--xz-chart-height: 15rem">
  <figcaption>Lessons watched by day and time</figcaption>
  <table>
    <thead><tr><th>Day</th><th>8 am</th><th>10 am</th><th>12 pm</th><th>2 pm</th><th>4 pm</th><th>6 pm</th><th>8 pm</th></tr></thead>
    <tbody>
      <tr><th scope="row">Mon</th><td>66</td><td>100</td><td>107</td><td>103</td><td>86</td><td>78</td><td>47</td></tr>
      <tr><th scope="row">Tue</th><td>71</td><td>86</td><td>110</td><td>105</td><td>90</td><td>66</td><td>37</td></tr>
      <tr><th scope="row">Wed</th><td>76</td><td>89</td><td>95</td><td>90</td><td>93</td><td>71</td><td>44</td></tr>
      <tr><th scope="row">Thu</th><td>64</td><td>75</td><td>97</td><td>93</td><td>79</td><td>59</td><td>52</td></tr>
      <tr><th scope="row">Fri</th><td>68</td><td>79</td><td>82</td><td>95</td><td>83</td><td>64</td><td>42</td></tr>
      <tr><th scope="row">Sat</th><td>56</td><td>82</td><td>85</td><td>80</td><td>69</td><td>69</td><td>49</td></tr>
    </tbody>
  </table>
</figure>
```

```html
<figure class="xz-chart" data-xz-chart="heatmap" data-xz-chart-format="percent" data-xz-chart-min="0" style="--xz-chart-height: 15rem">
  <figcaption>Learners still active, by month of joining</figcaption>
  <table>
    <thead><tr><th>Joined</th><th>Month 0</th><th>Month 1</th><th>Month 2</th><th>Month 3</th><th>Month 4</th><th>Month 5</th></tr></thead>
    <tbody>
      <tr><th scope="row">Jun 2026</th><td>100%</td><td>62%</td><td>53%</td><td>46%</td><td>39%</td><td>34%</td></tr>
      <tr><th scope="row">Jul 2026</th><td>100%</td><td>65%</td><td>56%</td><td>48%</td><td>41%</td><td></td></tr>
      <tr><th scope="row">Aug 2026</th><td>100%</td><td>68%</td><td>58%</td><td>50%</td><td></td><td></td></tr>
      <tr><th scope="row">Sep 2026</th><td>100%</td><td>62%</td><td>53%</td><td></td><td></td><td></td></tr>
      <tr><th scope="row">Oct 2026</th><td>100%</td><td>65%</td><td></td><td></td><td></td><td></td></tr>
      <tr><th scope="row">Nov 2026</th><td>100%</td><td></td><td></td><td></td><td></td><td></td></tr>
    </tbody>
  </table>
</figure>
```

## Calendar

One square per day with weeks across, for activity over months. Rows hold the date (YYYY-MM-DD) and its value; the arrow keys move a week, Up and Down a day.

```html
<figure class="xz-chart" data-xz-chart="calendar" style="--xz-chart-height: 9rem">
  <figcaption>Lessons done, September to November</figcaption>
  <table>
    <thead><tr><th>Day</th><th>Lessons done</th></tr></thead>
    <tbody>
      <tr><th scope="row">2026-09-01</th><td>2</td></tr>
      <tr><th scope="row">2026-09-02</th><td>5</td></tr>
      <tr><th scope="row">2026-09-03</th><td>8</td></tr>
      <tr><th scope="row">2026-09-04</th><td>2</td></tr>
      <tr><th scope="row">2026-09-05</th><td>1</td></tr>
      <tr><th scope="row">2026-09-06</th><td>0</td></tr>
      <tr><th scope="row">2026-09-07</th><td>2</td></tr>
      <tr><th scope="row">2026-09-08</th><td>5</td></tr>
      <tr><th scope="row">2026-09-09</th><td>8</td></tr>
      <tr><th scope="row">2026-09-10</th><td>2</td></tr>
      <tr><th scope="row">2026-09-11</th><td>5</td></tr>
      <tr><th scope="row">2026-09-12</th><td>2</td></tr>
      <tr><th scope="row">2026-09-13</th><td>0</td></tr>
      <tr><th scope="row">2026-09-14</th><td>5</td></tr>
      <tr><th scope="row">2026-09-15</th><td>8</td></tr>
      <tr><th scope="row">2026-09-16</th><td>2</td></tr>
      <tr><th scope="row">2026-09-17</th><td>5</td></tr>
      <tr><th scope="row">2026-09-18</th><td>8</td></tr>
      <tr><th scope="row">2026-09-19</th><td>0</td></tr>
      <tr><th scope="row">2026-09-20</th><td>0</td></tr>
      <tr><th scope="row">2026-09-21</th><td>8</td></tr>
      <tr><th scope="row">2026-09-22</th><td>2</td></tr>
      <tr><th scope="row">2026-09-23</th><td>5</td></tr>
      <tr><th scope="row">2026-09-24</th><td>8</td></tr>
      <tr><th scope="row">2026-09-25</th><td>2</td></tr>
      <tr><th scope="row">2026-09-26</th><td>1</td></tr>
      <tr><th scope="row">2026-09-27</th><td>0</td></tr>
      <tr><th scope="row">2026-09-28</th><td>2</td></tr>
      <tr><th scope="row">2026-09-29</th><td>5</td></tr>
      <tr><th scope="row">2026-09-30</th><td>8</td></tr>
      <tr><th scope="row">2026-10-01</th><td>5</td></tr>
      <tr><th scope="row">2026-10-02</th><td>8</td></tr>
      <tr><th scope="row">2026-10-03</th><td>0</td></tr>
      <tr><th scope="row">2026-10-04</th><td>0</td></tr>
      <tr><th scope="row">2026-10-05</th><td>8</td></tr>
      <tr><th scope="row">2026-10-06</th><td>2</td></tr>
      <tr><th scope="row">2026-10-07</th><td>5</td></tr>
      <tr><th scope="row">2026-10-08</th><td>8</td></tr>
      <tr><th scope="row">2026-10-09</th><td>2</td></tr>
      <tr><th scope="row">2026-10-10</th><td>1</td></tr>
      <tr><th scope="row">2026-10-11</th><td>0</td></tr>
      <tr><th scope="row">2026-10-12</th><td>2</td></tr>
      <tr><th scope="row">2026-10-13</th><td>5</td></tr>
      <tr><th scope="row">2026-10-14</th><td>8</td></tr>
      <tr><th scope="row">2026-10-15</th><td>2</td></tr>
      <tr><th scope="row">2026-10-16</th><td>5</td></tr>
      <tr><th scope="row">2026-10-17</th><td>2</td></tr>
      <tr><th scope="row">2026-10-18</th><td>0</td></tr>
      <tr><th scope="row">2026-10-19</th><td>5</td></tr>
      <tr><th scope="row">2026-10-20</th><td>8</td></tr>
      <tr><th scope="row">2026-10-21</th><td>2</td></tr>
      <tr><th scope="row">2026-10-22</th><td>5</td></tr>
      <tr><th scope="row">2026-10-23</th><td>8</td></tr>
      <tr><th scope="row">2026-10-24</th><td>0</td></tr>
      <tr><th scope="row">2026-10-25</th><td>0</td></tr>
      <tr><th scope="row">2026-10-26</th><td>8</td></tr>
      <tr><th scope="row">2026-10-27</th><td>2</td></tr>
      <tr><th scope="row">2026-10-28</th><td>5</td></tr>
      <tr><th scope="row">2026-10-29</th><td>8</td></tr>
      <tr><th scope="row">2026-10-30</th><td>2</td></tr>
      <tr><th scope="row">2026-10-31</th><td>1</td></tr>
      <tr><th scope="row">2026-11-01</th><td>0</td></tr>
      <tr><th scope="row">2026-11-02</th><td>3</td></tr>
      <tr><th scope="row">2026-11-03</th><td>6</td></tr>
      <tr><th scope="row">2026-11-04</th><td>0</td></tr>
      <tr><th scope="row">2026-11-05</th><td>3</td></tr>
      <tr><th scope="row">2026-11-06</th><td>6</td></tr>
      <tr><th scope="row">2026-11-07</th><td>0</td></tr>
      <tr><th scope="row">2026-11-08</th><td>0</td></tr>
      <tr><th scope="row">2026-11-09</th><td>6</td></tr>
      <tr><th scope="row">2026-11-10</th><td>0</td></tr>
      <tr><th scope="row">2026-11-11</th><td>3</td></tr>
      <tr><th scope="row">2026-11-12</th><td>6</td></tr>
      <tr><th scope="row">2026-11-13</th><td>0</td></tr>
      <tr><th scope="row">2026-11-14</th><td>1</td></tr>
      <tr><th scope="row">2026-11-15</th><td>0</td></tr>
      <tr><th scope="row">2026-11-16</th><td>0</td></tr>
      <tr><th scope="row">2026-11-17</th><td>3</td></tr>
      <tr><th scope="row">2026-11-18</th><td>6</td></tr>
      <tr><th scope="row">2026-11-19</th><td>0</td></tr>
      <tr><th scope="row">2026-11-20</th><td>3</td></tr>
      <tr><th scope="row">2026-11-21</th><td>2</td></tr>
      <tr><th scope="row">2026-11-22</th><td>0</td></tr>
      <tr><th scope="row">2026-11-23</th><td>3</td></tr>
      <tr><th scope="row">2026-11-24</th><td>6</td></tr>
      <tr><th scope="row">2026-11-25</th><td>0</td></tr>
      <tr><th scope="row">2026-11-26</th><td>3</td></tr>
      <tr><th scope="row">2026-11-27</th><td>6</td></tr>
      <tr><th scope="row">2026-11-28</th><td>0</td></tr>
      <tr><th scope="row">2026-11-29</th><td>0</td></tr>
      <tr><th scope="row">2026-11-30</th><td>6</td></tr>
    </tbody>
  </table>
</figure>
```

## Scatter and bubble

Each row is a point: the first column across, the second up, and a third, if there is one, sizes it as a bubble.

```html
<figure class="xz-chart" data-xz-chart="scatter" style="--xz-chart-height: 18rem">
  <figcaption>Hours studied and scores, by batch</figcaption>
  <table>
    <thead><tr><th>Batch</th><th>Hours studied</th><th>Average score</th><th>Learners</th></tr></thead>
    <tbody>
      <tr><th scope="row">B-11</th><td>42</td><td>61</td><td>28</td></tr>
      <tr><th scope="row">B-12</th><td>55</td><td>68</td><td>34</td></tr>
      <tr><th scope="row">B-13</th><td>38</td><td>57</td><td>22</td></tr>
      <tr><th scope="row">B-14</th><td>71</td><td>79</td><td>40</td></tr>
      <tr><th scope="row">B-15</th><td>64</td><td>74</td><td>31</td></tr>
      <tr><th scope="row">B-16</th><td>80</td><td>86</td><td>26</td></tr>
      <tr><th scope="row">B-17</th><td>49</td><td>66</td><td>38</td></tr>
      <tr><th scope="row">B-18</th><td>58</td><td>70</td><td>19</td></tr>
    </tbody>
  </table>
</figure>
```

## Treemap

Parts of a whole as tiles sized by value, for many parts where a donut would be crowded.

```html
<figure class="xz-chart" data-xz-chart="treemap" data-xz-chart-format="inr">
  <figcaption>Fees by course this year</figcaption>
  <table>
    <thead><tr><th>Course</th><th>Fees</th></tr></thead>
    <tbody>
      <tr><th scope="row">Data Analytics</th><td>₹48,20,000</td></tr>
      <tr><th scope="row">Full Stack Web</th><td>₹39,60,000</td></tr>
      <tr><th scope="row">Python</th><td>₹21,40,000</td></tr>
      <tr><th scope="row">UX Design</th><td>₹16,80,000</td></tr>
      <tr><th scope="row">Digital Marketing</th><td>₹12,10,000</td></tr>
      <tr><th scope="row">Spoken English</th><td>₹6,40,000</td></tr>
      <tr><th scope="row">Tally and GST</th><td>₹4,90,000</td></tr>
    </tbody>
  </table>
</figure>
```

## Sankey

Flows between stages, such as where enquiries come from and where they end up. Each row is from, to and an amount; arrow keys read one flow at a time.

```html
<figure class="xz-chart" data-xz-chart="sankey" style="--xz-chart-height: 18rem">
  <figcaption>Enquiries this term</figcaption>
  <table>
    <thead><tr><th>From</th><th>To</th><th>People</th></tr></thead>
    <tbody>
      <tr><td>Instagram</td><td>Enquiry</td><td>1800</td></tr>
      <tr><td>Google</td><td>Enquiry</td><td>2400</td></tr>
      <tr><td>Referral</td><td>Enquiry</td><td>900</td></tr>
      <tr><td>Enquiry</td><td>Demo class</td><td>2600</td></tr>
      <tr><td>Enquiry</td><td>No reply</td><td>2500</td></tr>
      <tr><td>Demo class</td><td>Enrolled</td><td>1150</td></tr>
      <tr><td>Demo class</td><td>Not now</td><td>1450</td></tr>
    </tbody>
  </table>
</figure>
```

## Sparkline and progress ring

Two small pieces in the main file, for stat cards and table cells. They need no chart file.

```html
<span class="xz-sparkline" data-xz-sparkline="12 18 9 24 31 28 40" data-xz-sparkline-area aria-label="Enrolments, rising over seven weeks"></span>
<div class="xz-ring" role="progressbar" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" aria-label="Course completion" style="--xz-ring: 72">72%</div>
<div class="xz-ring xz-ring--sm xz-ring--success" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100" aria-label="Attendance" style="--xz-ring: 90">90</div>
```

## Reference

| Attribute or option | What it does |
| --- | --- |
| `data-xz-chart="bar"` | On a `figure.xz-chart` with a `figcaption` and a `table`. Types: `bar`, `line`, `area`, `combo`, `donut`, `pie`, `radar`, `radial`, `funnel`, `waterfall`, `gauge`, `heatmap`, `calendar`, `scatter`, `treemap`, `sankey`. Header cells name the series; the first cell of each row names the category. Donut, pie and radial read the first series. |
| `data-xz-chart-format` | How numbers read: `number`, `inr`, `inr-compact`, `compact` or `percent` (values as fractions). Axes use the short form, such as ₹10 L. |
| `data-xz-chart-stacked` `-horizontal` `-curve="smooth"` `-curve="step"` | Stack the series, lay bars sideways, smooth the lines (without overshooting the data) or draw them in steps. |
| `data-xz-chart-expand` `-gradient` | Stack each category to 100% so it shows shares; fade areas towards the axis (`--xz-chart-fade` sets how strong). |
| `data-xz-chart-values` `-patterns` `-legend="off"` | Write values on bars, add patterns and line dashes so series differ by more than colour, hide the legend. |
| `data-xz-chart-zero="false"` `-min` `-max` `-empty` | Let a line chart's axis start near the data, fix the axis ends, and change the text shown when there is no data. |
| `th[data-xz-type="line"]` `data-xz-axis="end"` `data-xz-chart-format` | In a `combo` chart: draw this series as a line, on its own scale at the end side, in its own number format. |
| `data-xz-chart-forecast="3"` `-forecast-label` | The last three categories are a forecast: a shaded stretch named "Forecast" (or your label), dashed lines and pale bars. Screen readers hear it in the chart's name and in each point. |
| `data-xz-chart-target="5200"` `-target-label` | A dashed line across the plot at that value, named at its end ("Target" unless set). The axis stretches to show it. |
| `th[data-xz-type="budget"]` | In a bar chart: this series is a wide, pale bar behind the others. With one actual series, a bar past its budget turns red and the tooltip says how much is over or left. |
| `th[data-xz-type="target"]` | The same pale bar, for a goal where going past it is good, such as sales: bars keep their colour and the tooltip says how far above or short of the target each one is. |
| `tr[data-xz-total]` `data-xz-chart-bands="50,75"` | A waterfall row that shows the running total (empty to work it out); the edges between poor, fair and good on a gauge. |
| Sankey rows | Three cells each: from, to and the amount. `Xsenze.chart(el, { type: 'sankey', data: { links: [{ from, to, value }] } })` from a script. |
| `th[data-xz-color="viz-3"]` | Pick a chart colour for a series. Colours come from the theme's `--xz-viz-1` to `--xz-viz-8`. |
| `--xz-chart-height` `-radius` `-line` `-donut` `-area` `-grid-dash` | The look: height (16rem, 12rem on phones), bar corners, line width, donut thickness, area fill and grid dashes. |
| `Xsenze.chart(el, options)` | Draw from JavaScript: `{ type, labels, series: [{ name, values, color }], format, stacked, expand, gradient, curve }`. Returns `{ update(data), destroy() }`; `update()` with no data reads the table again. |
| `xz:legend` `xz:point` | A series was shown or hidden; the focused or hovered point changed. |
| `data-xz-sparkline="1 4 2 8"` | A small trend line. Add `data-xz-sparkline-area` for a fill and an `aria-label` that says what the trend means. |
| `xz-ring` + `style="--xz-ring: 72"` | A progress ring from 0 to 100. Sizes `--sm`, `--lg`; colours `--success`, `--warning`, `--danger`. Give it `role="progressbar"` and the `aria-value` attributes. |
