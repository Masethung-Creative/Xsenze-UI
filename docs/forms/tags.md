# Tag input

Forms › Text entry. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/tags.html

Type a word and press Enter or comma to add it. Backspace in an empty field removes the last tag. The hidden field holds the tags separated by commas.

```html
<div class="xz-field" style="max-width: 28rem">
  <label class="xz-label" for="tg-skills">Skills covered</label>
  <div class="xz-tag-input" data-xz-tag-input data-xz-max="6">
    <input class="xz-tag-input__field" id="tg-skills" type="text" placeholder="Add a skill" aria-describedby="tg-skills-help">
    <input type="hidden" name="skills" value="Excel,Pivot tables,Dashboards">
  </div>
  <p class="xz-help" id="tg-skills-help">Up to 6. Press Enter after each one.</p>
</div>
```
