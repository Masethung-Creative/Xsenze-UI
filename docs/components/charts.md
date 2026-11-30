# Charts

Components › Data. Needs xsenze-charts.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/charts.html

Bar, line, area, donut, pie, radar and radial charts, drawn from a table in the page. The table stays for screen readers and behind a "Show table" link, so the numbers are never only in a picture. Hover a chart, or Tab to it and use the arrow keys. Charts are an optional file: add `xsenze-charts.min.js` after the main script on pages that show them.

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
| `data-xz-chart="bar"` | On a `figure.xz-chart` with a `figcaption` and a `table`. Types: `bar`, `line`, `area`, `donut`, `pie`, `radar`, `radial`. Header cells name the series; the first cell of each row names the category. Donut, pie and radial read the first series. |
| `data-xz-chart-format` | How numbers read: `number`, `inr`, `inr-compact`, `compact` or `percent` (values as fractions). Axes use the short form, such as ₹10 L. |
| `data-xz-chart-stacked` `-horizontal` `-curve="smooth"` `-curve="step"` | Stack the series, lay bars sideways, smooth the lines (without overshooting the data) or draw them in steps. |
| `data-xz-chart-expand` `-gradient` | Stack each category to 100% so it shows shares; fade areas towards the axis (`--xz-chart-fade` sets how strong). |
| `data-xz-chart-values` `-patterns` `-legend="off"` | Write values on bars, add patterns and line dashes so series differ by more than colour, hide the legend. |
| `data-xz-chart-zero="false"` `-min` `-max` `-empty` | Let a line chart's axis start near the data, fix the axis ends, and change the text shown when there is no data. |
| `th[data-xz-color="viz-3"]` | Pick a chart colour for a series. Colours come from the theme's `--xz-viz-1` to `--xz-viz-8`. |
| `--xz-chart-height` `-radius` `-line` `-donut` `-area` `-grid-dash` | The look: height (16rem, 12rem on phones), bar corners, line width, donut thickness, area fill and grid dashes. |
| `Xsenze.chart(el, options)` | Draw from JavaScript: `{ type, labels, series: [{ name, values, color }], format, stacked, expand, gradient, curve }`. Returns `{ update(data), destroy() }`; `update()` with no data reads the table again. |
| `xz:legend` `xz:point` | A series was shown or hidden; the focused or hovered point changed. |
| `data-xz-sparkline="1 4 2 8"` | A small trend line. Add `data-xz-sparkline-area` for a fill and an `aria-label` that says what the trend means. |
| `xz-ring` + `style="--xz-ring: 72"` | A progress ring from 0 to 100. Sizes `--sm`, `--lg`; colours `--success`, `--warning`, `--danger`. Give it `role="progressbar"` and the `aria-value` attributes. |
