# Task panel

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/task-panel.html

One piece of work, with everything about it in one place: its key and status, a title that edits in place, who has it and by when, the description, sub-tasks with their progress, then comments and the history of every change. The fields are ordinary form fields, so it posts as a form without the script. With it, ticking a sub-task moves the bar, typing a new one and pressing Enter adds it, and every change is written at the top of the history.

```html
<article class="xz-task" data-xz-task data-xz-task-me="Meera Iyer" aria-labelledby="tp-title-label" style="width: 100%; max-width: 44rem">
  <header class="xz-task__head">
    <span class="xz-task__key">PAY-142</span>
    <div class="xz-task__status">
      <select class="xz-select xz-select--sm" name="status" aria-label="Status">
        <option value="todo">To do</option>
        <option value="doing" data-tone="info" selected>In progress</option>
        <option value="review" data-tone="warning">In review</option>
        <option value="done" data-tone="success">Done</option>
      </select>
    </div>
    <div class="xz-task__actions">
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Copy link to this task" data-xz-tooltip="Copy link"><i data-xz-icon="link" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="More actions" data-xz-tooltip="More"><i data-xz-icon="ellipsis" data-size="sm"></i></button>
    </div>
  </header>
  <label class="xz-sr-only" id="tp-title-label" for="tp-title">Task title</label>
  <input class="xz-task__title" id="tp-title" name="title" value="Let customers turn on UPI autopay for their plan">
  <dl class="xz-task__props">
    <div class="xz-task__prop"><dt><i data-xz-icon="user" data-size="sm"></i>Assignee</dt><dd>
      <div data-xz-combobox="people" style="width: 100%; max-width: 18rem">
        <select class="xz-select xz-select--sm" name="assignee" aria-label="Assignee">
          <option value="">Choose a person</option>
          <option value="kavya" data-meta="Payments" selected>Kavya Rao</option>
          <option value="arjun" data-meta="Mobile app">Arjun Mehta</option>
          <option value="fatima" data-meta="Design">Fatima Shaikh</option>
          <option value="rohan" data-meta="Quality">Rohan Das</option>
        </select>
      </div></dd></div>
    <div class="xz-task__prop"><dt><i data-xz-icon="calendar" data-size="sm"></i>Due</dt><dd><input class="xz-input xz-input--sm" type="date" name="due" value="2026-12-12" aria-label="Due date"></dd></div>
    <div class="xz-task__prop"><dt><i data-xz-icon="flag" data-size="sm"></i>Priority</dt><dd>
      <select class="xz-select xz-select--sm" name="priority" aria-label="Priority"><option>Low</option><option>Medium</option><option selected>High</option><option>Urgent</option></select></dd></div>
    <div class="xz-task__prop"><dt><i data-xz-icon="tag" data-size="sm"></i>Labels</dt><dd><span class="xz-badge xz-badge--info">Payments</span><span class="xz-badge">Web</span><span class="xz-points" aria-label="5 points">5</span></dd></div>
  </dl>
  <section class="xz-task__section" aria-labelledby="tp-desc">
    <div class="xz-task__section-head"><h3 id="tp-desc">Description</h3></div>
    <textarea class="xz-textarea" name="description" rows="3" aria-labelledby="tp-desc" data-xz-grow>Customers on yearly plans want to pay each month. Offer UPI autopay on the plan page, with a clear limit and the date of each charge.</textarea>
  </section>
  <section class="xz-task__section" aria-labelledby="tp-sub">
    <div class="xz-task__section-head"><h3 id="tp-sub">Sub-tasks</h3><span class="xz-task__count">2 of 4 done</span></div>
    <div class="xz-progress xz-progress--sm xz-task__progress" style="--xz-progress: 50%"><div class="xz-progress__bar"></div></div>
    <ul class="xz-task__subtasks" data-name="subtasks[]">
      <li><label class="xz-check"><input type="checkbox" name="subtasks[]" value="mandate" checked><span>Create the mandate with the bank</span></label><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">KR</span></li>
      <li><label class="xz-check"><input type="checkbox" name="subtasks[]" value="limit" checked><span>Show the monthly limit and the charge date</span></label><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">FS</span></li>
      <li><label class="xz-check"><input type="checkbox" name="subtasks[]" value="fail"><span>Email when a charge fails</span></label><time datetime="2026-12-10">10 Dec</time></li>
      <li><label class="xz-check"><input type="checkbox" name="subtasks[]" value="test"><span>Test with three banks</span></label><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">RD</span></li>
    </ul>
    <div class="xz-task__add"><input class="xz-input xz-input--sm" type="text" placeholder="Add a sub-task and press Enter" aria-label="New sub-task"></div>
  </section>
  <div class="xz-tabs" data-xz-tabs>
    <div class="xz-tabs__list" aria-label="Talk and history">
      <button class="xz-tabs__tab" aria-selected="true">Comments <span class="xz-badge xz-badge--count">2</span></button>
      <button class="xz-tabs__tab">History</button>
    </div>
    <div class="xz-tabs__panel">
      <ol class="xz-task__comments">
        <li class="xz-task__note"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">KR</span><div><p class="xz-task__note-head"><b>Kavya Rao</b> <time datetime="2026-12-04T11:20">4 Dec, 11:20 am</time></p><p>The bank's sandbox is back. Mandates go through in about 40 seconds.</p></div></li>
        <li class="xz-task__note"><span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">FS</span><div><p class="xz-task__note-head"><b>Fatima Shaikh</b> <time datetime="2026-12-04T15:05">4 Dec, 3:05 pm</time></p><p>The limit screen is ready to review. I kept the charge date in bold.</p></div></li>
      </ol>
      <form class="xz-task__comment">
        <textarea class="xz-textarea" rows="2" aria-label="Write a comment" placeholder="Write a comment" data-xz-grow></textarea>
        <div><button class="xz-btn xz-btn--primary xz-btn--sm" type="submit">Comment</button></div>
      </form>
    </div>
    <div class="xz-tabs__panel">
      <ol class="xz-task__history">
        <li><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">KR</span><span><b>Kavya Rao</b> changed <b>Status</b> to <b>In progress</b> <time datetime="2026-12-03T10:00">3 Dec</time></span></li>
        <li><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">AM</span><span><b>Arjun Mehta</b> created the task <time datetime="2026-12-01T09:30">1 Dec</time></span></li>
      </ol>
    </div>
  </div>
</article>
```

## In a drawer

Open a task beside a board or a list in a drawer, so people keep their place. Add `xz-task--page` on a page of its own, and put the facts in `.xz-task__side`: from 900px they move to a column at the side.

```html
<button class="xz-btn" type="button" data-xz-open="#tp-drawer"><i data-xz-icon="panel-left" data-size="sm"></i>Open DEL-87</button>
<dialog class="xz-drawer" id="tp-drawer" aria-labelledby="tp2-title-label" style="--xz-drawer-width: 34rem">
  <div class="xz-drawer__header">
    <h3 class="xz-drawer__title">Delivery task</h3>
    <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-modal__close" type="button" data-xz-close aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button>
  </div>
  <div class="xz-drawer__body">
    <article class="xz-task" data-xz-task data-xz-task-me="Vikram Singh">
      <header class="xz-task__head">
        <span class="xz-task__key">DEL-87</span>
        <div class="xz-task__status"><select class="xz-select xz-select--sm" name="status" aria-label="Status"><option data-tone="warning" selected>Waiting on customer</option><option data-tone="info">Out for delivery</option><option data-tone="success">Delivered</option></select></div>
      </header>
      <label class="xz-sr-only" id="tp2-title-label" for="tp2-title">Task title</label>
      <input class="xz-task__title" id="tp2-title" name="title" value="Redeliver order 40921 to the new address">
      <dl class="xz-task__props">
        <div class="xz-task__prop"><dt>Driver</dt><dd><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">SP</span>Suresh Pillai</dd></div>
        <div class="xz-task__prop"><dt>Slot</dt><dd>Tomorrow, 10 am to 1 pm</dd></div>
        <div class="xz-task__prop"><dt>Priority</dt><dd><span class="xz-priority xz-priority--high">High</span></dd></div>
      </dl>
      <section class="xz-task__section" aria-labelledby="tp2-sub">
        <div class="xz-task__section-head"><h3 id="tp2-sub">Steps</h3><span class="xz-task__count">1 of 3 done</span></div>
        <div class="xz-progress xz-progress--sm xz-task__progress"><div class="xz-progress__bar"></div></div>
        <ul class="xz-task__subtasks">
          <li><label class="xz-check"><input type="checkbox" checked><span>Confirm the address by phone</span></label></li>
          <li><label class="xz-check"><input type="checkbox"><span>Move the parcel to the Andheri hub</span></label></li>
          <li><label class="xz-check"><input type="checkbox"><span>Send the new slot by SMS</span></label></li>
        </ul>
      </section>
      <section class="xz-task__section" aria-labelledby="tp2-hist">
        <div class="xz-task__section-head"><h3 id="tp2-hist">History</h3></div>
        <ol class="xz-task__history">
          <li><span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">SP</span><span><b>Suresh Pillai</b> marked it <b>Waiting on customer</b> <time datetime="2026-12-05T09:12">9:12 am</time></span></li>
        </ol>
      </section>
    </article>
  </div>
</dialog>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-task` + `data-xz-task` | The panel. `data-xz-task-me` names the person using the page, for the history and new comments ("You" if not set). |
| `__head` `__key` `__status` `__actions` | The top row. A select in `__status` takes its colour from the chosen option's `data-tone`: `success`, `warning`, `danger` or `info`. |
| `__title` | An input that reads as a heading and edits in place. Give it a label (it can be hidden). |
| `__props` `__prop` | A `dl` of facts, one `div.__prop` with a `dt` and a `dd` each. The `dt` names the field in the history. |
| `__section` `__section-head` `__count` | A part of the panel with its heading and a count on the right. |
| `__subtasks` `__progress` `__add` | Sub-tasks as checkboxes, the bar they fill, and a field that adds one with Enter. `data-name` on the list names the new checkboxes (`subtasks[]`). |
| `__comments` `__note` `__comment` | The thread and the form to add to it. With an `action`, the form posts as usual; without, the comment is added in the page. |
| `__history` | Changes, newest first. The script adds a line for each change to a named field. |
| `xz-task--page` `__side` | On a page of its own: the facts in a column at the side from 900px. |
| `xz:task` `xz:comment` | `xz:task` fires on each change with `{ field, label, value, text }`. `xz:comment` fires with `{ text }` before a comment is added; cancel it to add it yourself after your server saves it. |
| `el.xzTask.log(text)` `.addSubtask(text)` | Write a line in the history (say, a change from another person) or add a sub-task from your own code. |

- **Accessibility:** every field has a label, the bar is a progress bar with its value, and the history is a plain list in order. Keep the history to what changed and who changed it.
