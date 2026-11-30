# Text tools

Tools › Colour, maths and text. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/text-tools.html

Code for lessons, a text box with the buttons people reach for, and letter tiles.

## Code block

Code with its language and a copy button. `--lines` numbers the lines; `is-marked` picks one out.

```html
    <figure class="xz-codeblock" style="max-width: 36rem">
      <figcaption class="xz-codeblock__bar"><span class="xz-codeblock__lang">python</span><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-copy-target="#cb-average"><i data-xz-icon="copy" data-size="sm"></i>Copy</button></figcaption>
      <pre class="xz-codeblock__pre" tabindex="0"><code id="cb-average">marks = [72, 85, 64, 91]
average = sum(marks) / len(marks)
print(f"Average: {average:.1f}")</code></pre>
    </figure>
    <figure class="xz-codeblock xz-codeblock--lines" style="max-width: 36rem">
      <figcaption class="xz-codeblock__bar"><span class="xz-codeblock__lang">sql</span><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-copy-target="#cb-fees"><i data-xz-icon="copy" data-size="sm"></i>Copy</button></figcaption>
      <pre class="xz-codeblock__pre" tabindex="0"><code id="cb-fees"><span class="xz-codeblock__line">SELECT batch, SUM(amount) AS collected</span><span class="xz-codeblock__line">FROM fees</span><span class="xz-codeblock__line is-marked">WHERE paid_on &gt;= '2026-11-01'</span><span class="xz-codeblock__line">GROUP BY batch;</span></code></pre>
    </figure>
```

## Text box

> See also: Part of the [inputs family](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--family): every input side by side.

A text area with paste, clear and a live count of characters and words, and a result with copy and share. Paste asks the browser for the clipboard; where it says no, a message explains Ctrl+V. Share shows only where the device can share. Pick a case below to see the result change.

```html
<div class="xz-textbox" style="max-width: 36rem">
  <label class="xz-sr-only" for="tt-source">Text to change</label>
  <textarea class="xz-textarea" id="tt-source" rows="3">batch b-14 starts on monday at 6:30 pm.</textarea>
  <div class="xz-textbox__bar">
    <span class="xz-textbox__count" data-xz-count="#tt-source"></span>
    <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-paste="#tt-source"><i data-xz-icon="clipboard-paste" data-size="sm"></i>Paste</button>
    <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-clear="#tt-source"><i data-xz-icon="x" data-size="sm"></i>Clear</button>
  </div>
</div>
<div class="xz-segmented xz-segmented--cells" role="radiogroup" aria-label="Case" id="tt-case" style="max-width: 36rem">
  <label><input type="radio" name="tt-case" value="sentence" checked><span>Sentence</span></label>
  <label><input type="radio" name="tt-case" value="title"><span>Title</span></label>
  <label><input type="radio" name="tt-case" value="upper"><span>Upper</span></label>
  <label><input type="radio" name="tt-case" value="lower"><span>Lower</span></label>
</div>
<div class="xz-textbox" style="max-width: 36rem">
  <p class="xz-textbox__output" id="tt-result">Batch b-14 starts on monday at 6:30 pm.</p>
  <div class="xz-textbox__bar">
    <span class="xz-textbox__count">Result</span>
    <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-share="#tt-result"><i data-xz-icon="share-2" data-size="sm"></i>Share</button>
    <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-copy-target="#tt-result"><i data-xz-icon="copy" data-size="sm"></i>Copy</button>
  </div>
</div>
```

## Letter tiles

Each letter on its own tile, for spelling practice, codes and font samples. Hindi, Tamil and other scripts split into whole letters, so स्ते stays one tile.

```html
<div class="xz-field" style="max-width: 20rem"><label class="xz-label" for="gl-word">Spell a word</label><input class="xz-input" id="gl-word" value="Namaste" autocomplete="off"></div>
<div class="xz-glyphs xz-glyphs--lg" data-xz-glyphs="#gl-word"></div>
<div class="xz-glyphs" data-xz-glyphs lang="hi">नमस्ते</div>
<div class="xz-glyphs" data-xz-glyphs lang="ta">வணக்கம்</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-codeblock` | A `figure` with `__bar` (`__lang` and a copy button with `data-xz-copy-target`) and `pre.xz-codeblock__pre` (give it `tabindex="0"` so long lines scroll with the keys). `--lines` with a `span.xz-codeblock__line` per line numbers them. |
| `xz-textbox` | A frame for a text area (or `__output`) and `__bar`. |
| `data-xz-paste="#id"`, `data-xz-clear="#id"` | Buttons that paste into, or empty, that text box. Inside an `xz-textbox` they find their own box. Both fire `input` and `change` on it. |
| `data-xz-count="#id"` | Counts letters (as people read them) and words in that box. `data-xz-max` or the box's `maxlength` adds "of 500" and turns red past it. |
| `data-xz-share="#id"` | Shares that element's text with the device's share sheet. `data-xz-share-title`, `data-xz-share-url`. Hidden where sharing is not there. |
| `data-xz-glyphs` | Tiles for its own text, or `data-xz-glyphs="#input"` to follow a box. `--lg` for big tiles; `data-xz-max` limits the count (40). Fires `xz:glyphs`. |
