# Mentions

Components › Work. Needs xsenze-work.min.css and xsenze-work.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/mentions.html

Type `@` and the first letters of a name to bring someone into a conversation. A list opens under the caret with each person's face and team; the arrow keys move, Enter or Tab chooses and Escape closes. Names match from the start of any word, in any script, and while a Hindi, Tamil or other keyboard is still putting a word together, the list waits for it. It works in a plain text box and in an editable area, where the mention becomes a link that deletes as one piece.

```html
<datalist id="newsroom-people">
  <option value="kavya" data-meta="City desk · Bengaluru">Kavya Ramesh</option>
  <option value="arjun" data-meta="Photo desk">Arjun Bhat</option>
  <option value="farzana" data-meta="Copy editor">Farzana Sheikh</option>
  <option value="raghav" data-meta="Night editor">Raghav Iyer</option>
  <option value="tsering" data-meta="Sports">Tsering Dolma</option>
  <option value="priyanka" data-meta="Data and graphics">प्रियंका शर्मा</option>
</datalist>
<div class="xz-field" style="width: 100%; max-width: 34rem">
  <label class="xz-label" for="mention-note">Note on the flood story</label>
  <textarea class="xz-textarea" id="mention-note" rows="3" data-xz-mention="#newsroom-people" placeholder="Type @ to mention someone">Photos from Mahadevapura are in. </textarea>
  <p class="xz-help">Try @ka, @ra or @प्रि.</p>
</div>
<div class="xz-field" style="width: 100%; max-width: 34rem">
  <span class="xz-label" id="mention-rich-label">In an editable area</span>
  <div class="xz-textarea" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="mention-rich-label" data-xz-mention="#newsroom-people" style="min-height: 5rem">Can <a class="xz-mention" href="#" data-id="farzana" contenteditable="false">@Farzana Sheikh</a>&nbsp;check the headline before 9? </div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-mention="#people"` | On a `textarea`, a text `input` or an element with `contenteditable`, such as the rich text editor's content. Points at the people. |
| `datalist` of `option`s | One person each: `value` is their id, the text is their name, `data-meta` a line such as their team and `data-avatar` a photo (initials otherwise). |
| `a.xz-mention` | A mention inside an editable area, with `data-id`. Use the class on your own links to mentions in posted text. |
| `element.xzMention` | `people` (read or set an array of `{ id, name, meta, avatar }`), `search = async (query) => people` to ask your server as people type, `mentioned()` for the ids in the text, `close()`. |
| `xz:mention` | Fires with `id`, `name` and `meta` when someone is chosen, so you can tell them. |

- **Keyboard:** arrow up and down move through the list; Enter or Tab chooses; Escape closes and keeps what you typed. Backspace after a mention in an editable area removes the whole mention.
- **Accessibility:** the field says the list is open and which person is chosen (`aria-expanded`, `aria-activedescendant`), and a polite message reads the number of matches and the chosen name.
- **Languages:** nothing happens while an input method is composing; the list opens when the word is finished.
