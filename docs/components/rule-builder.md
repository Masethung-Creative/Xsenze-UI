# Rule builder

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/rule-builder.html

Automations people can write and read: **When** something happens, **If** the conditions hold, **Then** do these things. Add or remove conditions and actions, choose whether all or any condition must hold, and switch a rule off without losing it. A sentence at the top of each rule says the whole thing in plain words as it changes. The value box follows the field: a number, a date, text or a choice.

```html
<div class="xz-rules" data-xz-rules aria-label="Automations for a textile wholesaler" style="width: 100%; max-width: 48rem">
  <article class="xz-rule" data-id="chase-late" aria-labelledby="rb-1">
    <header class="xz-rule__head">
      <h3 class="xz-rule__title" id="rb-1">Chase late invoices</h3>
      <label class="xz-toggle"><input type="checkbox" role="switch" checked data-xz-rule-on aria-labelledby="rb-1"><span class="xz-rule__state">On</span></label>
    </header>
    <p class="xz-rule__summary"></p>
    <fieldset class="xz-rule__when"><legend>When</legend>
      <select class="xz-select" name="trigger" aria-label="Trigger">
        <option value="invoice.overdue" selected>An invoice is past its due date</option>
        <option value="invoice.raised">An invoice is raised</option>
        <option value="payment.failed">A payment fails</option>
      </select>
    </fieldset>
    <fieldset class="xz-rule__if"><legend>If</legend>
      <p class="xz-rule__join">Match <select class="xz-select xz-select--sm" data-xz-rule-join aria-label="Match all or any condition"><option value="all">all</option><option value="any">any</option></select> of these</p>
      <ol class="xz-rule__rows">
        <li><select class="xz-select" name="field"><option value="amount" data-type="number" selected>Amount in rupees</option><option value="days" data-type="number">Days late</option><option value="group" data-values="Wholesale|Retail|Online">Customer group</option><option value="city">City</option></select><select class="xz-select" name="op"><option value="is">is</option><option value="not">is not</option><option value="gt" data-types="number date" selected>is more than</option><option value="lt" data-types="number date">is less than</option><option value="has" data-types="text">contains</option></select><input class="xz-input xz-rule__value" name="value" type="number" value="50000"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
        <li><select class="xz-select" name="field"><option value="amount" data-type="number">Amount in rupees</option><option value="days" data-type="number">Days late</option><option value="group" data-values="Wholesale|Retail|Online" selected>Customer group</option><option value="city">City</option></select><select class="xz-select" name="op"><option value="is" selected>is</option><option value="not">is not</option><option value="gt" data-types="number date">is more than</option><option value="lt" data-types="number date">is less than</option><option value="has" data-types="text">contains</option></select><select class="xz-select xz-rule__value" name="value"><option>Wholesale</option><option>Retail</option><option>Online</option></select><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
      </ol>
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-rule-add><i data-xz-icon="plus" data-size="sm"></i>Add a condition</button>
    </fieldset>
    <fieldset class="xz-rule__then"><legend>Then</legend>
      <ol class="xz-rule__rows">
        <li><select class="xz-select" name="action"><option value="whatsapp" selected>Send the WhatsApp message</option><option value="email">Send the email</option><option value="assign">Assign it to</option><option value="tag">Add the tag</option></select><input class="xz-input" name="detail" value="Payment reminder 2"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
        <li><select class="xz-select" name="action"><option value="whatsapp">Send the WhatsApp message</option><option value="email">Send the email</option><option value="assign" selected>Assign it to</option><option value="tag">Add the tag</option></select><input class="xz-input" name="detail" value="Farah Ali"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
      </ol>
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-rule-add><i data-xz-icon="plus" data-size="sm"></i>Add an action</button>
    </fieldset>
  </article>
  <article class="xz-rule" data-id="hold-first" aria-labelledby="rb-2">
    <header class="xz-rule__head">
      <h3 class="xz-rule__title" id="rb-2">Hold large first orders</h3>
      <label class="xz-toggle"><input type="checkbox" role="switch" data-xz-rule-on aria-labelledby="rb-2"><span class="xz-rule__state">Off</span></label>
    </header>
    <p class="xz-rule__summary"></p>
    <fieldset class="xz-rule__when"><legend>When</legend>
      <select class="xz-select" name="trigger" aria-label="Trigger"><option value="order.first" selected>A new customer places an order</option><option value="order.any">Any order is placed</option></select>
    </fieldset>
    <fieldset class="xz-rule__if"><legend>If</legend>
      <ol class="xz-rule__rows">
        <li><select class="xz-select" name="field"><option value="value" data-type="number" selected>Order value in rupees</option><option value="state" data-values="Tamil Nadu|Karnataka|Kerala|Other">Delivery state</option></select><select class="xz-select" name="op"><option value="is">is</option><option value="gt" data-types="number" selected>is more than</option><option value="lt" data-types="number">is less than</option></select><input class="xz-input xz-rule__value" name="value" type="number" value="200000"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
      </ol>
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-rule-add><i data-xz-icon="plus" data-size="sm"></i>Add a condition</button>
    </fieldset>
    <fieldset class="xz-rule__then"><legend>Then</legend>
      <ol class="xz-rule__rows">
        <li><select class="xz-select" name="action"><option value="approve" selected>Ask for approval from</option><option value="hold">Put the order on hold</option></select><input class="xz-input" name="detail" value="Vikram Kale"><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-rule-remove aria-label="Remove"><i data-xz-icon="x" data-size="sm"></i></button></li>
      </ol>
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-rule-add><i data-xz-icon="plus" data-size="sm"></i>Add an action</button>
    </fieldset>
  </article>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-rules` + `data-xz-rules` | The list of rules. Each is an `article.xz-rule` with a `data-id`. |
| `__head`, `__title`, `__summary`, `__state` | The name, the sentence the script writes ("When an invoice is past its due date, if amount in rupees is more than 50,000 and customer group is Wholesale, then …") and the words beside the switch. A title may hold an `input` so people can rename the rule. |
| `input[data-xz-rule-on]` | The switch. Off dims the rule and starts its sentence with "Off." |
| `fieldset.xz-rule__when`, `__if`, `__then` | The three parts, each with a `legend`. Conditions and actions are rows in `ol.xz-rule__rows`: a condition is a field, a test and a value; an action is what to do and its detail. |
| `data-subject` | On a rule with only an If part, the rule is a filter, such as an audience: its sentence reads "Customers where language they read is Bengali and …". Without it the sentence starts "Everyone". |
| `select[data-xz-rule-join]` | In the If part: `all` or `any`. Rows after the first then read "and" or "or". |
| `data-type`, `data-values`, `data-types` | On a field's `option`: `number`, `date` or `text` sets the value box; `data-values="A\|B\|C"` makes it a choice. On a test's `option`, `data-types="number date"` offers it only for those fields. |
| `data-xz-rule-add`, `data-xz-rule-remove` | Add a row (from a `<template>` in the fieldset, or a copy of the first row, emptied) or take one away. A rule keeps at least one action. |
| `template.xz-rules__tpl`, `data-xz-rules-add` | A whole new rule from a template, added by a button in the list. |
| `element.xzRules` | `read()` gives each rule as `{ id, on, trigger, join, conditions, actions }`; `summary(id)` gives its sentence. |
| `xz:rule` | Fires with `id`, `change` and `rule` after each change, ready to save. |

- **Accessibility:** each part is a fieldset named by its legend; every box without its own label is named by its place ("Condition 2, value"), and remove buttons say which row they remove. Added and removed rows are said aloud, and focus goes to the new row or the next one.
- Without the script it is a form with the rules as written; posting it sends every box.
