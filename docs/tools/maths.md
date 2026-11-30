# Maths

Tools › Colour, maths and text. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/maths.html

Maths typed as plain text, such as `sqrt(x^2+1)/(2x)`, shown as real notation. It uses MathML, which every current browser draws and screen readers can speak. Without the script, the text stays as typed and still reads correctly.

## Maths in text

The area of a circle is pi r^2, and its roots are

```html
<p class="xz-math--block" data-xz-math>x = (-b ± sqrt(b^2 - 4ac))/(2a)</p>
```

| Type | Shows as |
| --- | --- |
| `(x+1)/(x-1)` | (x+1)/(x-1) |
| `x^2 + 2x + 1` | x^2 + 2x + 1 |
| `root(3, 27) = 3` | root(3, 27) = 3 |
| `x_1 + x_2` | x_1 + x_2 |
| `\|x - 3\| <= 2` | \|x - 3\| <= 2 |
| `log_2(8) = 3` | log_2(8) = 3 |
| `sum(k=1, n, k) = (n(n+1))/2` | sum(k=1, n, k) = (n(n+1))/2 |
| `int(0, 1, x^2, x) = 1/3` | int(0, 1, x^2, x) = 1/3 |
| `lim(x->0, sin(x)/x) = 1` | lim(x->0, sin(x)/x) = 1 |
| `diff(x^3, x) = 3x^2` | diff(x^3, x) = 3x^2 |
| `ncr(5, 2) = 10` | ncr(5, 2) = 10 |
| `theta = 45°`, `5! = 120` | theta = 45°, 5! = 120 |

## Maths field and keypad

> See also: Part of the [inputs family](https://xsenze-ui.vercel.app/docs/forms/inputs.html#inputs--family): every input side by side.

An answer box that draws the notation as you type, and a keypad for phones and for anyone who does not know the typed forms. Keys type at the caret; a selection goes inside the brackets of a key such as √. While the keypad is open, phones keep their own keyboard away.

```html
<div class="xz-mathfield" data-xz-mathfield style="max-width: 32rem">
  <label class="xz-label" for="mf-answer">Question 3: expand <span data-xz-math>(x+1)^2</span></label>
  <div class="xz-mathfield__box">
    <output class="xz-mathfield__preview" for="mf-answer" data-empty="Your answer shows here"></output>
    <div class="xz-mathfield__bar">
      <input class="xz-mathfield__input" id="mf-answer" name="answer" type="text" value="x^2 + 2x + 1" autocomplete="off" autocapitalize="off" spellcheck="false">
      <button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-xz-mathpad-toggle><i data-xz-icon="keyboard" data-size="sm"></i>Keypad</button>
    </div>
  </div>
  <div data-xz-mathpad="mf-answer" aria-label="Maths keypad"></div>
</div>
```

| Attribute or class | What it does |
| --- | --- |
| `data-xz-math` | Draws the element's text as maths. `xz-math--block` centres it on its own line. Text it cannot read stays as typed, with the reason as a tooltip. |
| What it reads | `+ - * / ^ = < > <= >= != ± ! %` and `°`; brackets; `x_1`; `\|x\|`; `sqrt`, `cbrt`, `root(n, x)`, `abs`; `sin`, `cos`, `tan` and their inverses (`asin`), `ln`, `log`, `log_2`; `sum`, `prod`, `int`, `lim`, `diff`, `ncr`, `npr`; `pi`, `theta` and other Greek names; `inf`. `2x` means 2 times x. |
| `data-xz-mathfield` | Around `xz-mathfield__box` with `__preview` (an `output`; `data-empty` is shown while it is empty), `__bar`, `__input` and a `data-xz-mathpad-toggle` button. `element.xzMathfield` has `value()` and `set()`. |
| `data-xz-mathpad="input-id"` | The keypad for that input: four key sets in tabs, then move, delete, clear and Done. Add `hidden` to start it closed. Done fires `xz:done` with `event.detail.value`. |
| `Xsenze.tools.math` | `toMathML(text, { block })` returns MathML; `parse(text)` returns the tree, or throws with a short reason. |
