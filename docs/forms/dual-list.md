# Dual list

Forms › Lists. Needs xsenze-tools.min.css and xsenze-tools.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/dual-list.html

Pick items into a second list and put them in order: the columns a table shows, the learners in a batch, the subjects on a report card. The markup is a set of checkboxes, so the form sends the choice even without the script. With it, click to select, Shift and Ctrl to select more, double-click or Enter to move, and Alt with Up or Down to reorder. Both lists keep one height and scroll inside it, so moving items never moves the page.

```html
<fieldset class="xz-duallist" data-xz-duallist data-xz-labels="Hidden|Shown" data-xz-buttons="Show|Hide|Up|Down" style="max-width: 36rem">
  <legend>Columns in the fee table</legend>
  <label><input type="checkbox" name="columns" value="learner" checked> Learner <small>text</small></label>
  <label><input type="checkbox" name="columns" value="batch" checked> Batch <small>text</small></label>
  <label><input type="checkbox" name="columns" value="due" checked> Due date <small>date</small></label>
  <label><input type="checkbox" name="columns" value="amount" checked> Amount <small>₹</small></label>
  <label><input type="checkbox" name="columns" value="mobile"> Mobile <small>+91</small></label>
  <label><input type="checkbox" name="columns" value="city"> City <small>text</small></label>
  <label><input type="checkbox" name="columns" value="gst"> GST number <small>code</small></label>
</fieldset>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-duallist` + `data-xz-duallist` | On a `fieldset` with a `legend` and one `label` per item, each holding a checkbox. Ticked boxes start in the second list. A `small` adds a note at the end of the item. |
| `data-xz-labels="Hidden\|Shown"` | The two lists' names. "Available" and "Chosen" unless set. |
| `data-xz-buttons="Show\|Hide\|Up\|Down"` | The four buttons' words. "Add", "Remove", "Up" and "Down" unless set. |
| `data-xz-empty` | What an empty list says. "Nothing here" unless set. |
| The form value | The ticked checkboxes, sent in the chosen order. |
| `xz:change` | Fires when the choice or order changes, with `event.detail.value`: the chosen values in order. Each checkbox also fires `change`. |
| `element.xzDuallist` | `value()` and `set(['learner', 'amount'])`. |
