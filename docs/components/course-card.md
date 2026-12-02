# Course card

Components › Learning. Page with live previews: https://xsenze-ui.vercel.app/docs/components/course-card.html

A course in a catalogue or on a learner's dashboard: its cover and level, title, trainer, length and lessons, and either the learner's progress with Continue, or the price with Enrol. The whole card opens the course.

```html
<div class="xz-grid xz-grid--auto" style="--xz-grid-min: 17rem; width: 100%">
  <article class="xz-card xz-course">
    <div class="xz-card__media"><img src="media/cover-analytics.svg" alt="" loading="lazy"><span class="xz-badge xz-card__media-badge">Beginner</span></div>
    <div class="xz-course__body">
      <h3 class="xz-course__title"><a href="#course-card">Data Analytics with Excel and Power BI</a></h3>
      <p class="xz-course__trainer"><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">AK</span>Ananya Krishnan</p>
      <ul class="xz-course__facts"><li><i data-xz-icon="clock" data-size="xs"></i>16 weeks</li><li><i data-xz-icon="book-open" data-size="xs"></i>42 lessons</li><li><i data-xz-icon="users" data-size="xs"></i>1,240 learners</li></ul>
    </div>
    <div class="xz-course__foot">
      <div class="xz-course__progress" style="flex: 1"><span>64% done · Lesson 27 of 42</span><div class="xz-progress xz-progress--sm" role="progressbar" aria-label="Course progress" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" style="--xz-progress: 64%"><div class="xz-progress__bar"></div></div></div>
      <a class="xz-btn xz-btn--primary xz-btn--sm" href="#course-card">Continue</a>
    </div>
  </article>
  <article class="xz-card xz-course">
    <div class="xz-card__media"><img src="media/cover-code.svg" alt="" loading="lazy"><span class="xz-badge xz-card__media-badge">Intermediate</span></div>
    <div class="xz-course__body">
      <h3 class="xz-course__title"><a href="#course-card">Full Stack Web, Batch B-21</a></h3>
      <p class="xz-course__trainer"><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">RD</span>Rohan Deshmukh</p>
      <ul class="xz-course__facts"><li><i data-xz-icon="clock" data-size="xs"></i>24 weeks</li><li><i data-xz-icon="book-open" data-size="xs"></i>68 lessons</li><li><i data-xz-icon="calendar" data-size="xs"></i>Starts 5 Jan</li></ul>
    </div>
    <div class="xz-course__foot">
      <span class="xz-course__price">₹34,999<s>₹42,000</s></span>
      <a class="xz-btn xz-btn--sm" href="#course-card">Enrol</a>
    </div>
  </article>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-card xz-course` | On the card. |
| `xz-card__media` | The cover, with the level in `xz-card__media-badge`. |
| `xz-course__title` | The title. Its link covers the whole card. |
| `xz-course__trainer` | The trainer, with a small avatar. |
| `xz-course__facts` | A list of facts with icons: length, lessons, learners, start date. |
| `xz-course__foot` | The foot: progress and Continue, or the price and Enrol. |
| `xz-course__progress` | Progress, with an `xz-progress` bar. |
| `xz-course__price` | The price, with an old price in `<s>`. |

CSS only. The buttons in the foot stay clickable above the card's link. Write the price with GST, and the start date of the next batch.
