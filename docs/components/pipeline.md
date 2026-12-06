# Pipeline

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/pipeline.html

A build moving through its stages: build, test, deploy. Each stage shows its state and how long it took, with its jobs under it; whatever is running counts up as it goes, and a stage that waits for a person has a button to start it. Under it, the version each environment runs now.

```html
<div class="xz-pipeline" id="pipeline-demo" data-xz-pipeline aria-label="Pipeline 482 for the grocery app, branch main" style="width: 100%">
  <ol class="xz-pipeline__stages">
    <li data-id="build" data-state="done">
      <p class="xz-pipeline__stage"><span class="xz-pipeline__name">Build</span><span class="xz-pipeline__time">1 m 42 s</span></p>
      <ul class="xz-pipeline__jobs">
        <li data-id="compile" data-state="done"><a href="#pipeline">Compile</a><span class="xz-pipeline__time">58 s</span></li>
        <li data-id="image" data-state="done"><a href="#pipeline">Container image</a><span class="xz-pipeline__time">44 s</span></li>
      </ul>
    </li>
    <li data-id="test" data-state="running" data-seconds="96">
      <p class="xz-pipeline__stage"><span class="xz-pipeline__name">Test</span><span class="xz-pipeline__time">1 m 36 s</span></p>
      <ul class="xz-pipeline__jobs">
        <li data-id="unit" data-state="done"><a href="#pipeline">Unit tests</a><span class="xz-pipeline__time">1 m 04 s</span></li>
        <li data-id="api" data-state="running" data-seconds="32"><a href="#pipeline">API tests</a><span class="xz-pipeline__time">32 s</span></li>
        <li data-id="browser" data-state="waiting"><a href="#pipeline">Browser tests</a><span class="xz-pipeline__time"></span></li>
      </ul>
    </li>
    <li data-id="staging" data-state="waiting">
      <p class="xz-pipeline__stage"><span class="xz-pipeline__name">Deploy to staging</span><span class="xz-pipeline__time"></span></p>
    </li>
    <li data-id="production" data-state="manual">
      <p class="xz-pipeline__stage"><span class="xz-pipeline__name">Production</span><span class="xz-pipeline__time">Needs a release manager</span></p>
      <button class="xz-btn xz-btn--sm" type="button" disabled>Deploy</button>
    </li>
  </ol>
</div>
<div class="xz-row" role="group" aria-label="Try it">
  <button class="xz-btn xz-btn--sm" type="button" data-pipe="next">Run the next step</button>
  <button class="xz-btn xz-btn--sm" type="button" data-pipe="fail">Fail the browser tests</button>
</div>
<ul class="xz-envs" aria-label="Environments" style="width: 100%">
  <li><p class="xz-envs__head"><span class="xz-envs__name">Development</span><span class="xz-badge xz-badge--info">Deploying</span></p><span class="xz-envs__version">4.13.0-rc.2</span><p class="xz-envs__meta"><code>a91f3c2</code> · 3 minutes ago by Divya Menon</p></li>
  <li><p class="xz-envs__head"><span class="xz-envs__name">Staging</span><span class="xz-badge xz-badge--success">Healthy</span></p><span class="xz-envs__version">4.13.0-rc.1</span><p class="xz-envs__meta"><code>7d20be4</code> · yesterday by Arjun Rao</p></li>
  <li><p class="xz-envs__head"><span class="xz-envs__name">Production</span><span class="xz-badge xz-badge--success">Healthy</span></p><span class="xz-envs__version">4.12.0</span><p class="xz-envs__meta"><code>c3e8f19</code> · 2 Dec by Fatima Sheikh</p></li>
</ul>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-pipeline` + `data-xz-pipeline` | The pipeline, named with `aria-label`. Stages run across, and down in boxes under 560px wide. |
| `ol.xz-pipeline__stages > li` | A stage, with `data-id` and `data-state`, holding `p.xz-pipeline__stage` (its `__name` and `__time`), then its jobs or a button. |
| `ul.xz-pipeline__jobs > li` | A job, with `data-id`, `data-state`, a link or text, and a `__time`. |
| `data-state` | `done`, `running`, `failed`, `waiting`, `skipped`, `cancelled` or `manual` (waits for someone to start it). The script puts the state in words for screen readers. |
| `data-seconds`, `data-started` | On something running: the seconds so far when the page was made, or when it started (a date and time). Its time counts up. |
| `ul.xz-envs` | Environments, a card each: `__head` with `__name` and a badge, `__version` and `__meta`. CSS only. |
| `element.xzPipeline` | `set(id, state, { seconds })` changes a stage or job and says so aloud; `state(id)` reads one. |
| `xz:pipeline` | Fires with `id`, `state` and `seconds` after `set`. |

- **Accessibility:** the stages are an ordered list, so a screen reader hears "Build, 1 of 4". Each state is in words before the name ("Failed: Browser tests"), and a change made with `set` is said aloud with how long it took. The spinning ring stops when motion is off and becomes a dotted ring.
