# Backlog and sprint planning

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/backlog.html

Work waiting to be done, in order of importance, and the part of it the team takes on next. Drag a row, or pick it up with Space and move it with the arrow keys, to put it in order or move it into the sprint; the sprint's load counts itself again and warns when it goes past what the team can do. Each row shows its kind, key, title, priority, points and who has it. The lists are the data pack's lists in order; the totals come from the work pack.

```html
<div class="xz-stack xz-gap-6" style="width: 100%">
  <section class="xz-backlog-group" aria-labelledby="bl-sprint">
    <div class="xz-backlog-group__head">
      <h3 id="bl-sprint">Sprint 14 <span class="xz-badge xz-badge--success">Planning</span></h3>
      <span class="xz-text-muted xz-small">2 Dec to 15 Dec</span>
      <div class="xz-capacity" data-xz-sum="#bl-sprint-list" data-xz-sum-max="21" data-xz-sum-unit="points">
        <span class="xz-capacity__label">Load</span><span class="xz-capacity__value">16 of 21 points</span><span class="xz-capacity__bar" style="--xz-fill: 76%"></span>
      </div>
    </div>
    <ol class="xz-sortable--rows xz-backlog" id="bl-sprint-list" data-xz-sortable="clinic-backlog" aria-labelledby="bl-sprint" data-empty="Drag work here to plan the sprint">
      <li data-points="8" data-id="BOOK-212"><button type="button" data-xz-handle aria-label="Move BOOK-212"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--story" title="Story"><i data-xz-icon="book-open"></i></span><span class="xz-backlog__key">BOOK-212</span><span class="xz-backlog__title"><a href="#task-panel">Book a follow-up visit from the receipt</a></span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--high">High</span><span class="xz-points" aria-label="8 points">8</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Nisha Verma">NV</span></span></li>
      <li data-points="5" data-id="BOOK-219"><button type="button" data-xz-handle aria-label="Move BOOK-219"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--bug" title="Bug"><i data-xz-icon="circle-alert"></i></span><span class="xz-backlog__key">BOOK-219</span><span class="xz-backlog__title"><a href="#task-panel">Doctor's leave still shows open slots</a></span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--urgent">Urgent</span><span class="xz-points" aria-label="5 points">5</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Rahul Bose">RB</span></span></li>
      <li data-points="3" data-id="BOOK-224"><button type="button" data-xz-handle aria-label="Move BOOK-224"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--task" title="Task"><i data-xz-icon="square-check"></i></span><span class="xz-backlog__key">BOOK-224</span><span class="xz-backlog__title"><a href="#task-panel">Add Kannada to the reminder SMS</a></span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--medium">Medium</span><span class="xz-points" aria-label="3 points">3</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Ananya Gupta">AG</span></span></li>
    </ol>
  </section>
  <section class="xz-backlog-group" aria-labelledby="bl-backlog">
    <div class="xz-backlog-group__head">
      <h3 id="bl-backlog">Backlog</h3>
      <div class="xz-capacity" data-xz-sum="#bl-backlog-list" data-xz-sum-unit="points"><span class="xz-capacity__label">Waiting</span><span class="xz-capacity__value">18 points</span></div>
    </div>
    <ol class="xz-sortable--rows xz-backlog" id="bl-backlog-list" data-xz-sortable="clinic-backlog" aria-labelledby="bl-backlog">
      <li data-points="8" data-id="BOOK-201"><button type="button" data-xz-handle aria-label="Move BOOK-201"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--story" title="Story"><i data-xz-icon="book-open"></i></span><span class="xz-backlog__key">BOOK-201</span><span class="xz-backlog__title"><a href="#task-panel">Family members on one account</a></span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--medium">Medium</span><span class="xz-points" aria-label="8 points">8</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Nobody yet">?</span></span></li>
      <li data-points="5" data-id="BOOK-226"><button type="button" data-xz-handle aria-label="Move BOOK-226"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--story" title="Story"><i data-xz-icon="book-open"></i></span><span class="xz-backlog__key">BOOK-226</span><span class="xz-backlog__title"><a href="#task-panel">Pay the consultation fee by UPI before the visit</a></span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--high">High</span><span class="xz-points" aria-label="5 points">5</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Rahul Bose">RB</span></span></li>
      <li data-points="2" data-id="BOOK-230"><button type="button" data-xz-handle aria-label="Move BOOK-230"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--bug" title="Bug"><i data-xz-icon="circle-alert"></i></span><span class="xz-backlog__key">BOOK-230</span><span class="xz-backlog__title"><a href="#task-panel">Clinic map pin is off by one street</a></span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--low">Low</span><span class="xz-points" aria-label="2 points">2</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Ananya Gupta">AG</span></span></li>
      <li data-points="3" data-id="BOOK-233"><button type="button" data-xz-handle aria-label="Move BOOK-233"><i data-xz-icon="grip-vertical" data-size="sm"></i></button><span class="xz-backlog__type xz-backlog__type--task" title="Task"><i data-xz-icon="square-check"></i></span><span class="xz-backlog__key">BOOK-233</span><span class="xz-backlog__title"><a href="#task-panel">Weekly report of missed appointments</a></span><span class="xz-backlog__facts"><span class="xz-priority xz-priority--low">Low</span><span class="xz-points" aria-label="3 points">3</span><span class="xz-avatar xz-avatar--xs xz-avatar--round" title="Nisha Verma">NV</span></span></li>
    </ol>
  </section>
</div>
```

## Priority, points and health

Small marks for lists, boards and tables of work. Priority fills one, two or three bars and always keeps its word; health is a coloured dot with a word; points are a small count of effort.

```html
<span class="xz-priority xz-priority--urgent">Urgent</span>
<span class="xz-priority xz-priority--high">High</span>
<span class="xz-priority xz-priority--medium">Medium</span>
<span class="xz-priority xz-priority--low">Low</span>
<span class="xz-points" aria-label="8 points">8</span>
<span class="xz-health xz-health--on-track">On track</span>
<span class="xz-health xz-health--at-risk">At risk</span>
<span class="xz-health xz-health--off-track">Off track</span>
<span class="xz-health xz-health--done">Done</span>
<span class="xz-health xz-health--paused">Paused</span>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-backlog` | On an `xz-sortable--rows` list (data pack): rows with `__type` (`--story`, `--bug`, `--task`), `__key`, `__title` and `__facts` on the right. Facts wrap under the title on phones. |
| `data-xz-sortable="name"` | Give the sprint and the backlog the same name so rows move between them. |
| `xz-backlog-group`, `__head` | A heading row for a list, with its load on the right. |
| `xz-capacity` + `data-xz-sum="#list"` | Adds up `data-points` on the rows of the list (or every list the selector finds) and counts again on each move. `data-xz-sum-key="hours"` reads `data-hours` instead; `data-xz-sum-unit` names the unit. |
| `data-xz-sum-max` | The limit: the bar (`__bar`, a meter) fills against it and the part warns past it (`is-over`). |
| `xz-priority` `--urgent` `--high` `--medium` `--low` | Priority as bars and a word. |
| `xz-points` | Points. Give it an `aria-label` such as "8 points". |
| `xz-health` `--on-track` `--at-risk` `--off-track` `--done` `--paused` | How a project or piece of work is doing. |
| `xz:sum` | Fires on the total with `{ total, max, over }` each time it changes. |

- **Accessibility:** every move is said aloud by the list, the load bar is a meter with its value in words, and the colour of a priority or health mark always sits beside its word.
