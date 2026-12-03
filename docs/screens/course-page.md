# Course page

App screens › Learning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/course-page.html

A learner inside a course: where they are, the lesson playing beside the module's lessons, Mark as done, and notes and files for the lesson in tabs.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <nav aria-label="Breadcrumb"><ol class="xz-breadcrumbs"><li><a href="#">My courses</a></li><li><a href="#">Data Analytics</a></li><li><span aria-current="page">Module 3</span></li></ol></nav>
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Data Analytics with Excel and Power BI</h1><p class="xz-page-header__text">Ananya Krishnan · Module 3 of 6: summaries and lookups</p></div>
      <div class="xz-page-header__actions"><a class="xz-btn" href="#"><i data-xz-icon="message-square" data-size="sm"></i>Ask the trainer</a></div>
    </div>
    <div data-xz-lesson="screen-data-analytics">
      <div class="xz-lesson__main">
        <div data-xz-player data-xz-title="Lesson video">
          <video preload="metadata" playsinline src="../../docs/media/sample-video.webm"></video>
        </div>
        <div class="xz-lesson__head">
          <h2 class="xz-lesson__title">Pivot tables</h2>
          <button class="xz-btn xz-btn--sm" type="button" data-xz-lesson-done aria-pressed="false"><i data-xz-icon="check" data-size="sm"></i>Mark as done</button>
        </div>
        <div class="xz-tabs" data-xz-tabs>
          <div class="xz-tabs__list" aria-label="About this lesson">
            <button class="xz-tabs__tab" type="button" aria-selected="true">Notes</button>
            <button class="xz-tabs__tab" type="button">Files</button>
          </div>
          <div class="xz-tabs__panel">
            <div class="xz-field"><label class="xz-label" for="cp-notes">Your notes</label><textarea class="xz-textarea" id="cp-notes" rows="3" placeholder="Notes for this lesson"></textarea></div>
          </div>
          <div class="xz-tabs__panel">
            <ul class="xz-list xz-list--sm" aria-label="Lesson files">
              <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="file-text"></i></span><div class="xz-list__body"><div class="xz-list__title">Sales data, 2026.xlsx</div><div class="xz-list__text">Practice file · 84 KB</div></div><div class="xz-list__actions"><a class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" href="#" aria-label="Download Sales data, 2026.xlsx"><i data-xz-icon="download" data-size="sm"></i></a></div></li>
              <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="file-text"></i></span><div class="xz-list__body"><div class="xz-list__title">Pivot tables, slides.pdf</div><div class="xz-list__text">12 pages · 1.2 MB</div></div><div class="xz-list__actions"><a class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" href="#" aria-label="Download Pivot tables, slides.pdf"><i data-xz-icon="download" data-size="sm"></i></a></div></li>
            </ul>
          </div>
        </div>
      </div>
      <nav class="xz-lesson__side" aria-label="Lessons in module 3">
        <p class="xz-lesson__count">0 of 5 done</p>
        <ol class="xz-lesson__list">
          <li><a href="#" data-src="../../docs/media/sample-video.webm" aria-current="true"><span class="xz-lesson__name">Pivot tables</span><span class="xz-lesson__time">12:05</span></a></li>
          <li><a href="#" data-src="../../docs/media/sample-video.webm"><span class="xz-lesson__name">Grouping dates</span><span class="xz-lesson__time">7:45</span></a></li>
          <li><a href="#" data-src="../../docs/media/sample-video.webm"><span class="xz-lesson__name">Lookups</span><span class="xz-lesson__time">8:30</span></a></li>
          <li><a href="#" data-src="../../docs/media/sample-video.webm"><span class="xz-lesson__name">Cleaning messy data</span><span class="xz-lesson__time">10:10</span></a></li>
          <li><a href="#" data-src="../../docs/media/sample-video.webm"><span class="xz-lesson__name">Quiz: summaries</span><span class="xz-lesson__time">10 questions</span></a></li>
        </ol>
      </nav>
    </div>
  </div>
</div>
```

**Built from** [lesson player](https://xsenze-ui.vercel.app/docs/components/lesson-player.html), [tabs](https://xsenze-ui.vercel.app/docs/components/tabs.html), [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/learning.html). It needs the main files and the [apps file](https://xsenze-ui.vercel.app/docs/components/chat.html).
