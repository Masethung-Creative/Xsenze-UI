# Code workspace

App screens › Engineering and IT. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/code-workspace.html

A small project for crop prices at mandis: the files in a tree, the open file with line numbers and the line in question marked, and the test output under it.

```html
<div class="xz-container" style="padding-block: var(--xz-space-6)">
  <div class="xz-grid" style="align-items: start; gap: var(--xz-space-4)">
    <nav class="xz-card xz-col-12 xz-col-lg-3" id="eng-files" aria-label="Files"><div class="xz-card__body xz-stack xz-gap-3">
      <p class="xz-row xz-row--between" style="margin: 0"><strong class="xz-small">mandi-prices</strong><span class="xz-small xz-text-muted">branch <code class="xz-code">main</code></span></p>
      <ul class="xz-tree" data-xz-tree aria-label="Files in mandi-prices">
        <li><span><i data-xz-icon="folder" data-size="sm"></i>src</span>
          <ul>
            <li><span><i data-xz-icon="folder" data-size="sm"></i>prices</span>
              <ul>
                <li><a href="#eng-files" aria-current="page"><i data-xz-icon="file-text" data-size="sm"></i>average.js</a></li>
                <li><a href="#eng-files"><i data-xz-icon="file-text" data-size="sm"></i>fetch.js</a></li>
              </ul>
            </li>
            <li><a href="#eng-files"><i data-xz-icon="file-text" data-size="sm"></i>crops.js</a></li>
            <li><a href="#eng-files"><i data-xz-icon="file-text" data-size="sm"></i>index.js</a></li>
          </ul>
        </li>
        <li><span><i data-xz-icon="folder" data-size="sm"></i>test</span>
          <ul><li><a href="#eng-files"><i data-xz-icon="file-text" data-size="sm"></i>average.test.js</a></li></ul>
        </li>
        <li><a href="#eng-files"><i data-xz-icon="file" data-size="sm"></i>package.json</a></li>
        <li><a href="#eng-files"><i data-xz-icon="file" data-size="sm"></i>README.md</a></li>
      </ul>
    </div></nav>
    <div class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-9">
      <figure class="xz-codeblock xz-codeblock--lines" style="margin: 0">
        <figcaption class="xz-codeblock__bar"><span class="xz-codeblock__lang">src/prices/average.js</span><span class="xz-row xz-row--nowrap xz-gap-1"><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="play" data-size="sm"></i>Run tests</button><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button"><i data-xz-icon="save" data-size="sm"></i>Save</button></span></figcaption>
        <pre class="xz-codeblock__pre" tabindex="0"><code><span class="xz-codeblock__line">// Average price of a crop across mandis, in rupees a quintal.</span><span class="xz-codeblock__line">import { pricesFor } from './fetch.js';</span><span class="xz-codeblock__line"></span><span class="xz-codeblock__line">export async function average(crop, state) {</span><span class="xz-codeblock__line">  const rows = await pricesFor(crop, state);</span><span class="xz-codeblock__line is-marked">  const fresh = rows.filter((r) =&gt; r.arrivals &gt; 0);</span><span class="xz-codeblock__line">  if (!fresh.length) return null;</span><span class="xz-codeblock__line">  const total = fresh.reduce((sum, r) =&gt; sum + r.modal * r.arrivals, 0);</span><span class="xz-codeblock__line">  const tonnes = fresh.reduce((sum, r) =&gt; sum + r.arrivals, 0);</span><span class="xz-codeblock__line">  return Math.round(total / tonnes);</span><span class="xz-codeblock__line">}</span></code></pre>
      </figure>
      <div class="xz-log xz-log--plain" data-xz-log data-wrap aria-label="Terminal output" style="--xz-log-height: 12rem">
<pre>INFO  $ npm test
INFO  average.test.js
INFO    ✓ weights each mandi by its arrivals (4 ms)
INFO    ✓ leaves out mandis with no arrivals (1 ms)
ERROR   ✕ gives null when no mandi has arrivals (3 ms)
    Expected: null
    Received: NaN
      at Object.&lt;anonymous&gt; (test/average.test.js:31:28)
WARN  1 test failed, 2 passed, in 0.84 s</pre>
      </div>
    </div>
  </div>
</div>
```

**Built from** [tree view](https://xsenze-ui.vercel.app/docs/components/tree-view.html), [code block](https://xsenze-ui.vercel.app/docs/tools/text-tools.html#text-tools--code), [log viewer](https://xsenze-ui.vercel.app/docs/components/log-viewer.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/engineering.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/log-viewer.html), the [apps file](https://xsenze-ui.vercel.app/docs/components/tree-view.html) and the [tools file](https://xsenze-ui.vercel.app/docs/tools/add-tools.html).
