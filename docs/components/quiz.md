# Quiz and questionnaire

Components › Flows and apps. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/quiz.html

A test or a survey, one question at a time, with a count, a progress bar, Flag for review and a review grid before submitting. Choose a mode:

> See also: For a countdown on any page, such as an activity timer, use the [timer](https://xsenze-ui.vercel.app/docs/components/readouts.html#readouts--timer) in Tools.

- **Practice** scores in the browser and shows why each answer is right.
- **Exam** sends the answers to your server. The right answers are never in the page.
- **Survey** has no right answers.

Without the script it is one long form that still submits.

```html
<form class="xz-quiz" data-xz-quiz="practice" data-xz-pass="60" data-xz-quiz-save="docs-quiz" action="#quiz" id="quiz-demo">
  <p data-xz-quiz-time="900">15 minutes</p>
  <fieldset class="xz-quiz__question" data-xz-answer="b">
    <legend>1. Which function adds up a column of fees?</legend>
    <label class="xz-quiz__option"><input type="radio" name="q1" value="a"> AVERAGE</label>
    <label class="xz-quiz__option"><input type="radio" name="q1" value="b"> SUM</label>
    <label class="xz-quiz__option"><input type="radio" name="q1" value="c"> COUNT</label>
    <p class="xz-quiz__explain">SUM adds every number in the range. COUNT only counts the cells that hold numbers.</p>
  </fieldset>
  <fieldset class="xz-quiz__question" data-xz-answer="a,c">
    <legend>2. Which of these are chart types? Choose all that apply.</legend>
    <label class="xz-quiz__option"><input type="checkbox" name="q2" value="a"> Bar</label>
    <label class="xz-quiz__option"><input type="checkbox" name="q2" value="b"> Pivot</label>
    <label class="xz-quiz__option"><input type="checkbox" name="q2" value="c"> Line</label>
    <p class="xz-quiz__explain">Bar and line are charts. A pivot table sums up data, but it is a table.</p>
  </fieldset>
  <fieldset class="xz-quiz__question" data-xz-answer="b">
    <legend>3. How do you say ₹12,34,567?</legend>
    <label class="xz-quiz__option"><input type="radio" name="q3" value="a"> One crore, twenty-three lakh, forty-five thousand, six hundred and seventy</label>
    <label class="xz-quiz__option"><input type="radio" name="q3" value="b"> Twelve lakh, thirty-four thousand, five hundred and sixty-seven</label>
    <label class="xz-quiz__option"><input type="radio" name="q3" value="c"> One million, two hundred and thirty-four thousand</label>
    <p class="xz-quiz__explain">Indian grouping puts a comma after every two digits once past the thousands, so 12,34,567 is twelve lakh, thirty-four thousand, five hundred and sixty-seven.</p>
  </fieldset>
  <button class="xz-btn xz-btn--primary" type="submit">Submit</button>
</form>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-quiz` | On the `form`: `practice`, `exam` or `survey`. |
| `fieldset.xz-quiz__question` | One question, with a `legend` and its choices. Number the legend yourself. |
| `xz-quiz__option` | A `label` around a radio button or a checkbox. |
| `data-xz-answer="b"` | Practice only: the right value, or values joined by commas (`a,c`). Leave it out in exam mode; your server marks the answers. |
| `xz-quiz__explain` | Why the answer is right. It shows with the result, when the question has `is-correct` or `is-wrong`. |
| `data-xz-pass="60"` | The pass mark in per cent, for the result badge. |
| `data-xz-quiz-time="900"` | On any element in the form: a countdown in seconds, shown in the header. Or use `data-xz-quiz-deadline` with a date and time from your server. A reload does not reset it. Screen readers hear a warning at 5 minutes and at 1 minute, and the quiz is submitted when time runs out. |
| `data-xz-quiz-save="key"` | Saves answers on this device as people go, so a reload keeps them. |
| `xz:quiz` | Fires before the quiz ends, with `answers`, `reason` (`submit` or `time`) and, in practice mode, `score`, `total` and `percent`. Call `preventDefault()` to stop it. |
| `xz:step` `xz:timeup` | Fire when the question changes and when time runs out. |
| `form.xzQuiz` | `go(index)`, `review()`, `submit()`, `answers()` and `score()`. |
