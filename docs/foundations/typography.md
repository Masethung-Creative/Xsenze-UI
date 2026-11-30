# Typography

Foundations › Type and space. Page with live previews: https://xsenze-ui.vercel.app/docs/foundations/typography.html

**Space Grotesk** is the one font for everything you read: headings, buttons, labels, numbers, body text and what people type into forms. **JetBrains Mono** is only for code, keyboard keys and token names, where letters must line up. Both are under the SIL Open Font License and ship with the kit, on the CDN and in the npm package. When a script is not covered, the stack falls back to Noto Sans and then to the system font.

Projects that have their own copy of Satoshi can use it for headings instead: link `xsenze-satoshi.css` after the main stylesheet and put `Satoshi-Variable.woff2` in `fonts/`. Its licence does not allow passing the file on, so the kit cannot include it.

## Type styles

Use these classes. Each one sets size, weight, line height and letter spacing together.

## Size scale

| Token | Value |
| --- | --- |
| `--xz-font-size-xs` | 0.75rem |
| `--xz-font-size-sm` | 0.875rem |
| `--xz-font-size-md` | 1rem |
| `--xz-font-size-lg` | 1.125rem |
| `--xz-font-size-xl` | 1.25rem |
| `--xz-font-size-2xl` | 1.5rem |
| `--xz-font-size-3xl` | 1.875rem |
| `--xz-font-size-4xl` | 2.25rem |
| `--xz-font-size-5xl` | 3rem |
| `--xz-font-size-6xl` | 4rem |

## Weights and line heights

| Token | Value |
| --- | --- |
| `--xz-font-weight-regular` | 400 |
| `--xz-font-weight-medium` | 500 |
| `--xz-font-weight-semibold` | 600 |
| `--xz-font-weight-bold` | 700 |
| `--xz-line-height-tight` | 1.1 |
| `--xz-line-height-snug` | 1.3 |
| `--xz-line-height-normal` | 1.5 |
| `--xz-line-height-relaxed` | 1.65 |
| `--xz-letter-spacing-tight` | -0.02em |
| `--xz-letter-spacing-normal` | 0 |
| `--xz-letter-spacing-label` | 0.06em |
| `--xz-letter-spacing-wide` | 0.08em |

## Indian languages

Set the `lang` attribute on text in an Indian language. The kit then uses a taller line height and removes negative letter spacing, which keeps matras and conjuncts from touching.

```html
<p class="xz-h4" lang="hi">अपना पाठ्यक्रम शुरू करें</p>
<p class="xz-h4" lang="ta">உங்கள் பாடத்தைத் தொடங்குங்கள்</p>
<p class="xz-h4" lang="kn">ನಿಮ್ಮ ಕೋರ್ಸ್ ಪ್ರಾರಂಭಿಸಿ</p>
```

## Long text

Put `xz-prose` around articles, help pages, lesson notes and the HTML saved by the rich text editor. Headings, lists, quotes, code, tables and images get the kit's spacing and type, and lines stop at a comfortable 68 characters. Kit components inside still look like themselves; add `xz-not-prose` to a part that should be left alone.

```html
<article class="xz-prose">
  <h2>Paying your course fees</h2>
  <p>You can pay the full fee at once or in <strong>three instalments</strong>. Each instalment is due on the 5th of the month, and you get a receipt by email within an hour. See <a href="#typography--long-text">refund rules</a> before you pay.</p>
  <h3>Ways to pay</h3>
  <ul>
    <li>UPI, with any app</li>
    <li>Net banking or a debit card
      <ul><li>Cards issued outside India may need a one-time approval</li></ul>
    </li>
    <li>Cash at the front desk, with a printed receipt</li>
  </ul>
  <blockquote><p>Paying the first instalment holds your seat in the batch for 30 days.</p></blockquote>
  <p>Your learner ID is on the receipt, for example <code>B-14-0412</code>. Press <kbd>Ctrl</kbd> + <kbd>P</kbd> to print it.</p>
  <table>
    <thead><tr><th>Instalment</th><th>Amount</th><th>Due</th></tr></thead>
    <tbody>
      <tr><td>First</td><td>₹8,333</td><td>5 Dec 2026</td></tr>
      <tr><td>Second</td><td>₹8,333</td><td>5 Jan 2027</td></tr>
      <tr><td>Third</td><td>₹8,334</td><td>5 Feb 2027</td></tr>
    </tbody>
  </table>
</article>
```

| Class or variable | What it does |
| --- | --- |
| `xz-prose` | Styles everything inside: headings h1 to h4, paragraphs, links, lists, quotes, code, keyboard keys, marks, rules, tables, images and captions. |
| `xz-prose--sm` `--lg` `--full` | Smaller text (chat, side notes), larger text, and no line-length limit. |
| `--xz-prose-size` `-leading` `-measure` `-gap` | Text size, line height, line length (68ch) and the space between blocks. |
| `xz-not-prose` | A part inside that keeps its own styles, such as a demo or a card. |
