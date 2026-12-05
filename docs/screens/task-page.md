# Task page

App screens › Projects and planning. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/task-page.html

A task on a page of its own: the description, sub-tasks, comments and history on the left, and its facts in a column at the side that stays in view.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <nav aria-label="Breadcrumb" style="margin-block-end: var(--xz-space-4)"><ol class="xz-breadcrumbs"><li><a href="#">Marketing site</a></li><li><a href="#">Board</a></li><li><span aria-current="page">WEB-58</span></li></ol></nav>
  <article class="xz-task xz-task--page" data-xz-task data-xz-task-me="Ishaan Malhotra">
    <header class="xz-task__head">
      <span class="xz-task__key">WEB-58</span>
      <div class="xz-task__status"><select class="xz-select xz-select--sm" name="status" aria-label="Status"><option>To do</option><option data-tone="info">In progress</option><option data-tone="warning" selected>In review</option><option data-tone="success">Done</option></select></div>
      <div class="xz-task__actions"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Copy link to this task" data-xz-tooltip="Copy link"><i data-xz-icon="link" data-size="sm"></i></button></div>
    </header>
    <label class="xz-sr-only" for="tk-title">Task title</label>
    <input class="xz-task__title" id="tk-title" name="title" value="New pricing page for the yoga studio chain">
    <aside class="xz-task__side" aria-label="Details">
      <dl class="xz-task__props">
        <div class="xz-task__prop"><dt>Assignee</dt><dd><div data-xz-combobox="people" style="width: 100%"><select class="xz-select xz-select--sm" name="assignee" aria-label="Assignee"><option value="">Choose a person</option><option data-meta="Design" selected>Sana Mirza</option><option data-meta="Front end">Ishaan Malhotra</option><option data-meta="Copy">Nikhil Rao</option></select></div></dd></div>
        <div class="xz-task__prop"><dt>Due</dt><dd><input class="xz-input xz-input--sm" type="date" name="due" value="2026-12-09" aria-label="Due date"></dd></div>
        <div class="xz-task__prop"><dt>Priority</dt><dd><select class="xz-select xz-select--sm" name="priority" aria-label="Priority"><option>Low</option><option selected>Medium</option><option>High</option></select></dd></div>
        <div class="xz-task__prop"><dt>Points</dt><dd><span class="xz-points" aria-label="5 points">5</span></dd></div>
        <div class="xz-task__prop"><dt>Labels</dt><dd><span class="xz-badge">Website</span><span class="xz-badge xz-badge--accent">Launch</span></dd></div>
      </dl>
    </aside>
    <section class="xz-task__section" aria-labelledby="tk-desc">
      <div class="xz-task__section-head"><h2 id="tk-desc">Description</h2></div>
      <textarea class="xz-textarea" name="description" rows="3" aria-labelledby="tk-desc" data-xz-grow>Three plans (drop-in, monthly, yearly) with the studio near you first. Prices include GST. Link each plan to the sign-up form.</textarea>
    </section>
    <section class="xz-task__section" aria-labelledby="tk-sub">
      <div class="xz-task__section-head"><h2 id="tk-sub">Sub-tasks</h2><span class="xz-task__count"></span></div>
      <div class="xz-progress xz-progress--sm xz-task__progress"><div class="xz-progress__bar"></div></div>
      <ul class="xz-task__subtasks">
        <li><label class="xz-check"><input type="checkbox" name="subtasks[]" value="copy" checked><span>Write the plan names and what each includes</span></label></li>
        <li><label class="xz-check"><input type="checkbox" name="subtasks[]" value="design" checked><span>Design the three plan cards</span></label></li>
        <li><label class="xz-check"><input type="checkbox" name="subtasks[]" value="build" checked><span>Build the page</span></label></li>
        <li><label class="xz-check"><input type="checkbox" name="subtasks[]" value="check"><span>Check prices with the finance team</span></label></li>
      </ul>
      <div class="xz-task__add"><input class="xz-input xz-input--sm" type="text" placeholder="Add a sub-task and press Enter" aria-label="New sub-task"></div>
    </section>
    <section class="xz-task__section" aria-labelledby="tk-talk">
      <div class="xz-task__section-head"><h2 id="tk-talk">Comments</h2></div>
      <ol class="xz-task__comments">
        <li class="xz-task__note"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">SM</span><div><p class="xz-task__note-head"><b>Sana Mirza</b> <time datetime="2026-12-04T16:40">Yesterday, 4:40 pm</time></p><p>Cards are on the preview link. The yearly plan now says how much it saves.</p></div></li>
      </ol>
      <form class="xz-task__comment"><textarea class="xz-textarea" rows="2" aria-label="Write a comment" placeholder="Write a comment" data-xz-grow></textarea><div><button class="xz-btn xz-btn--primary xz-btn--sm" type="submit">Comment</button></div></form>
    </section>
    <section class="xz-task__section" aria-labelledby="tk-hist">
      <div class="xz-task__section-head"><h2 id="tk-hist">History</h2></div>
      <ol class="xz-task__history">
        <li><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">SM</span><span><b>Sana Mirza</b> changed <b>Status</b> to <b>In review</b> <time datetime="2026-12-04T16:41">Yesterday</time></span></li>
        <li><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">NR</span><span><b>Nikhil Rao</b> created the task <time datetime="2026-11-28T10:00">28 Nov</time></span></li>
      </ol>
    </section>
  </article>
</div>
```

**Built from** [task panel](https://xsenze-ui.vercel.app/docs/components/task-panel.html), [people picker](https://xsenze-ui.vercel.app/docs/forms/select.html), [breadcrumbs](https://xsenze-ui.vercel.app/docs/components/wayfinding.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/projects.html). It needs the main files, the [data file](https://xsenze-ui.vercel.app/docs/components/board.html) and the [work file](https://xsenze-ui.vercel.app/docs/components/task-panel.html).
