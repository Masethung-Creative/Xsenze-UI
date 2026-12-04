# Rich text editor

Forms › Text entry. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/editor.html

It lives in the apps files, with the chat and the quiz: load `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script, on the pages that use it. Without it, the markup still works as a plain text box.

A small editor for descriptions and notes: bold, italic, underline, a heading, lists and links. The hidden textarea holds clean HTML with only those tags. Pasted text comes in as plain text.

```html
<div class="xz-field">
  <span class="xz-label" id="ed-label">Course description</span>
  <div class="xz-editor" data-xz-editor>
    <div class="xz-editor__toolbar" role="toolbar" aria-label="Formatting">
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="bold" aria-pressed="false" aria-label="Bold"><i data-xz-icon="bold" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="italic" aria-pressed="false" aria-label="Italic"><i data-xz-icon="italic" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="underline" aria-pressed="false" aria-label="Underline"><i data-xz-icon="underline" data-size="sm"></i></button>
      <span class="xz-editor__sep" role="separator"></span>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="h3" aria-pressed="false" aria-label="Heading"><i data-xz-icon="heading" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="insertUnorderedList" aria-pressed="false" aria-label="Bulleted list"><i data-xz-icon="list" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="insertOrderedList" aria-pressed="false" aria-label="Numbered list"><i data-xz-icon="list-ordered" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="quote" aria-pressed="false" aria-label="Quote"><i data-xz-icon="quote" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="code" aria-pressed="false" aria-label="Code block"><i data-xz-icon="code" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="link" aria-label="Add a link"><i data-xz-icon="link" data-size="sm"></i></button>
      <span class="xz-editor__sep" role="separator"></span>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="undo" aria-label="Undo"><i data-xz-icon="undo-2" data-size="sm"></i></button>
      <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="redo" aria-label="Redo"><i data-xz-icon="redo-2" data-size="sm"></i></button>
    </div>
    <div class="xz-editor__content" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="ed-label" data-placeholder="What will learners be able to do after this course?"></div>
    <div class="xz-editor__footer"><span data-xz-editor-count></span></div>
    <textarea name="description" hidden>&lt;p&gt;A &lt;b&gt;6-week course&lt;/b&gt; on spreadsheets and dashboards for working professionals.&lt;/p&gt;&lt;ul&gt;&lt;li&gt;Live classes on weekends&lt;/li&gt;&lt;li&gt;Certificate on completion&lt;/li&gt;&lt;/ul&gt;</textarea>
  </div>
</div>
```

Clean the HTML again on the server before you store or show it. `Xsenze.sanitize(html)` applies the same rules in the browser: it keeps bold, italic, underline, paragraphs, line breaks, lists, list items, h3 headings, quotes (`blockquote`), code (`pre`, `code`) and links to web or email addresses, and removes every other tag and attribute. If your server keeps its own list of allowed tags, add `blockquote`, `pre` and `code` to it.

To show the saved text, put it inside an element with `xz-prose`; see [Long text](https://xsenze-ui.vercel.app/docs/foundations/typography.html#typography--long-text).
