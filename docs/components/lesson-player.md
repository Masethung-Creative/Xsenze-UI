# Lesson player

Components › Learning. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/lesson-player.html

A course's lessons beside the video: choose a lesson and it plays, mark it as done, and see how many are done. A lesson watched to the end counts as done and the next one is ready. Progress stays on the learner's device for each course.

It lives in the apps files, with the chat and the quiz: load `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script. Without it, each lesson in the list is a plain link to its own page.

```html
<div data-xz-lesson="docs-data-analytics" style="width: 100%">
  <div class="xz-lesson__main">
    <div data-xz-player data-xz-title="Lesson video">
      <video preload="metadata" playsinline src="media/sample-video.webm"></video>
    </div>
    <div class="xz-lesson__head">
      <h3 class="xz-lesson__title">Reading a sales chart</h3>
      <button class="xz-btn xz-btn--sm" type="button" data-xz-lesson-done aria-pressed="false"><i data-xz-icon="check" data-size="sm"></i>Mark as done</button>
    </div>
    <div class="xz-field"><label class="xz-label" for="ls-notes">Your notes</label><textarea class="xz-textarea" id="ls-notes" rows="3" placeholder="Notes for this lesson"></textarea></div>
  </div>
  <nav class="xz-lesson__side" aria-label="Lessons in Data Analytics">
    <p class="xz-lesson__count">0 of 5 done</p>
    <ol class="xz-lesson__list">
      <li><a href="#lesson-player" data-src="media/sample-video.webm" aria-current="true"><span class="xz-lesson__name">Reading a sales chart</span><span class="xz-lesson__time">4:12</span></a></li>
      <li><a href="#lesson-player" data-src="media/sample-video.webm"><span class="xz-lesson__name">Cells, ranges and formulas</span><span class="xz-lesson__time">9:40</span></a></li>
      <li><a href="#lesson-player" data-src="media/sample-video.webm"><span class="xz-lesson__name">Pivot tables</span><span class="xz-lesson__time">12:05</span></a></li>
      <li><a href="#lesson-player" data-src="media/sample-video.webm"><span class="xz-lesson__name">Lookups</span><span class="xz-lesson__time">8:30</span></a></li>
      <li><a href="#lesson-player" data-src="media/sample-video.webm"><span class="xz-lesson__name">Your first dashboard</span><span class="xz-lesson__time">15:20</span></a></li>
    </ol>
  </nav>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-lesson` | On the holder, with the course id, under which done lessons are kept. |
| `xz-lesson__main` | The player, the title, Mark as done and anything else, such as notes. |
| `data-xz-player` | The kit's video player, from the main script. |
| `xz-lesson__title` | Shows the chosen lesson's name. |
| `data-xz-lesson-done` | On the Mark as done button. |
| `xz-lesson__side` | The list of lessons, in a `nav` with an `aria-label`. |
| `xz-lesson__count` | Shows how many are done. |
| `xz-lesson__list a` | Each lesson: a link to its own page, with `data-src` for its video, `xz-lesson__name` and `xz-lesson__time`. |
| `xz:lesson` | Event with `{ index, done }` when a lesson is chosen or marked. |

Each lesson is announced with its name and, once ticked, "done". On a narrow screen the list goes under the video.
