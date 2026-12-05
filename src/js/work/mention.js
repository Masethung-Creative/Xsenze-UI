// Mentions: data-xz-mention="#people" on a textarea, a text field or an editable area (contenteditable, such as the
// rich text editor's content). Typing @ and a few letters opens a list of people under the caret; arrow keys move,
// Enter or Tab chooses, Escape closes. The people come from the element the attribute points at: a <datalist> (or
// any element) of <option value="id" data-meta="Team" data-avatar="photo.jpg">Name</option>. Names match from the
// start of any word, in any script, so "@ka" finds Kavya and "@रा" finds राहुल; while a Hindi, Tamil or other input
// method is still composing, the list waits for the word to be finished.
// In a text field the choice is written as "@Name "; in an editable area it becomes a link,
// <a class="xz-mention" data-id="kavya" href="#">@Kavya Rao</a>, that is deleted as one piece.
// Event `xz:mention` with { id, name, meta }. API: el.xzMention.people (read or set an array of
// { id, name, meta, avatar }), .search = async (query) => people for asking a server, .mentioned() lists the ids.
import { $$, ready, fire, esc, nextId, composing } from '../shared.js';

const fold = (s) => String(s).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();
// "@" then letters from any script (with their marks), digits, dot, dash or underscore, right before the caret.
const TRIGGER = /(^|[\s([{"'“‘])@([\p{L}\p{M}\p{N}._-]{0,40})$/u;

// Where the caret is inside a textarea or input, by copying its text into a hidden box with the same styles.
function caretRect(field) {
  const cs = getComputedStyle(field);
  const box = document.createElement('div');
  for (const p of ['boxSizing', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight', 'textTransform', 'wordSpacing', 'textIndent', 'direction', 'tabSize']) box.style[p] = cs[p];
  Object.assign(box.style, { position: 'absolute', visibility: 'hidden', top: '0', left: '-9999px', overflow: 'hidden', whiteSpace: field.tagName === 'TEXTAREA' ? 'pre-wrap' : 'pre', overflowWrap: 'break-word' });
  box.textContent = field.value.slice(0, field.selectionEnd);
  const mark = document.createElement('span');
  mark.textContent = '​';
  box.append(mark);
  document.body.append(box);
  const r = field.getBoundingClientRect();
  const top = r.top + mark.offsetTop - field.scrollTop;
  const left = r.left + mark.offsetLeft - field.scrollLeft;
  const h = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
  box.remove();
  return { top, left, bottom: top + h };
}

export function initMentions(root) {
  for (const field of $$('[data-xz-mention]', root)) {
    if (ready(field, 'Mention')) continue;
    const editable = field.isContentEditable;
    const srcSel = field.getAttribute('data-xz-mention');
    const read = () => {
      const src = srcSel && document.querySelector(srcSel);
      return src ? $$('option', src).map((o) => ({ id: o.value || o.textContent.trim(), name: o.label || o.textContent.trim(), meta: o.getAttribute('data-meta') || '', avatar: o.getAttribute('data-avatar') || '' })) : [];
    };
    let people = read();
    let search = null;

    const list = document.createElement('ul');
    list.className = 'xz-mention__list';
    list.id = nextId('mention');
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', 'People');
    list.hidden = true;
    document.body.append(list);
    const live = document.createElement('p');
    live.className = 'xz-sr-only';
    live.setAttribute('aria-live', 'polite');
    field.after(live);
    field.setAttribute('aria-autocomplete', 'list');
    field.setAttribute('aria-controls', list.id);
    field.setAttribute('aria-expanded', 'false');

    let found = [];
    let active = 0;
    let query = null; // { text, start } while a mention is being typed
    let composingNow = false;
    let ask = 0;

    const close = () => {
      list.hidden = true;
      query = null;
      field.setAttribute('aria-expanded', 'false');
      field.removeAttribute('aria-activedescendant');
    };

    // The text from the start of the line (or block) to the caret, and where it starts.
    const before = () => {
      if (!editable) return { text: field.value.slice(0, field.selectionEnd), node: null };
      const sel = document.getSelection();
      if (!sel || !sel.rangeCount || !sel.isCollapsed || !field.contains(sel.anchorNode)) return null;
      const node = sel.anchorNode;
      if (node.nodeType !== 3 || node.parentElement?.closest('.xz-mention')) return null;
      return { text: node.data.slice(0, sel.anchorOffset), node, offset: sel.anchorOffset };
    };

    const place = () => {
      let r;
      if (editable) {
        const sel = document.getSelection();
        r = sel && sel.rangeCount ? sel.getRangeAt(0).getBoundingClientRect() : field.getBoundingClientRect();
        if (!r.width && !r.height && !r.top) r = field.getBoundingClientRect();
      } else r = caretRect(field);
      const w = Math.min(320, innerWidth - 16);
      const left = Math.max(8, Math.min(r.left - 12, innerWidth - w - 8));
      const below = r.bottom + 6;
      const tall = list.offsetHeight || 240;
      const top = below + tall > innerHeight - 8 && r.top - tall - 6 > 8 ? r.top - tall - 6 : below;
      Object.assign(list.style, { left: `${left}px`, top: `${top}px`, width: `${w}px` });
    };

    const paint = () => {
      if (!found.length) {
        list.innerHTML = `<li class="xz-mention__empty" role="option" aria-disabled="true">Nobody called “${esc(query.text)}”</li>`;
        live.textContent = 'No one found.';
        field.removeAttribute('aria-activedescendant');
      } else {
        list.innerHTML = found
          .map((p, i) => {
            const face = p.avatar ? `<img class="xz-avatar xz-avatar--sm xz-avatar--round" src="${esc(p.avatar)}" alt="">` : `<span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">${esc(initials(p.name))}</span>`;
            return `<li class="xz-mention__option" role="option" id="${list.id}-${i}" aria-selected="${i === active}" data-i="${i}">${face}<span><span class="xz-mention__name">${esc(p.name)}</span>${p.meta ? `<small>${esc(p.meta)}</small>` : ''}</span></li>`;
          })
          .join('');
        field.setAttribute('aria-activedescendant', `${list.id}-${active}`);
        const p = found[active];
        live.textContent = `${found.length} ${found.length === 1 ? 'person' : 'people'}. ${p.name}${p.meta ? `, ${p.meta}` : ''}.`;
      }
      list.hidden = false;
      field.setAttribute('aria-expanded', 'true');
      place();
      list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    };

    const filter = async (text) => {
      const q = fold(text);
      const id = ++ask;
      let pool = people;
      if (search) {
        try {
          pool = (await search(text)) || [];
        } catch {
          pool = [];
        }
        if (id !== ask || !query) return;
      }
      found = pool.filter((p) => !q || fold(p.name).split(/\s+/).some((w) => w.startsWith(q)) || fold(p.id).startsWith(q) || fold(p.name).startsWith(q)).slice(0, 8);
      active = 0;
      paint();
    };

    const check = () => {
      if (composingNow) return;
      const b = before();
      const m = b && b.text.match(TRIGGER);
      if (!m) return close();
      query = { text: m[2], start: b.text.length - m[2].length - 1, node: b.node };
      filter(m[2]);
    };

    const choose = (p) => {
      if (!p || !query) return;
      if (!editable) {
        const end = field.selectionEnd;
        const head = field.value.slice(0, query.start);
        const tail = field.value.slice(end);
        const word = `@${p.name} `;
        field.value = head + word + tail.replace(/^ /, '');
        const at = head.length + word.length;
        field.setSelectionRange(at, at);
        field.dispatchEvent(new Event('input', { bubbles: true }));
      } else {
        const sel = document.getSelection();
        const node = query.node;
        const range = document.createRange();
        range.setStart(node, query.start);
        range.setEnd(node, sel.anchorNode === node ? sel.anchorOffset : node.data.length);
        range.deleteContents();
        const a = document.createElement('a');
        a.className = 'xz-mention';
        a.href = '#';
        a.setAttribute('data-id', p.id);
        a.contentEditable = 'false';
        a.textContent = `@${p.name}`;
        const space = document.createTextNode(' ');
        range.insertNode(space);
        range.insertNode(a);
        const after = document.createRange();
        after.setStart(space, 1);
        after.collapse(true);
        sel.removeAllRanges();
        sel.addRange(after);
        field.dispatchEvent(new Event('input', { bubbles: true }));
      }
      live.textContent = `Mentioned ${p.name}.`;
      fire(field, 'xz:mention', { id: p.id, name: p.name, meta: p.meta });
      close();
    };

    field.addEventListener('compositionstart', () => (composingNow = true));
    field.addEventListener('compositionend', () => {
      composingNow = false;
      check();
    });
    field.addEventListener('input', check);
    field.addEventListener('click', check);
    field.addEventListener('blur', () => setTimeout(() => document.activeElement !== field && close(), 150));
    field.addEventListener('keydown', (e) => {
      if (list.hidden || composing(e)) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!found.length) return;
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % found.length;
        paint();
      } else if ((e.key === 'Enter' || e.key === 'Tab') && found.length) {
        e.preventDefault();
        choose(found[active]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    });
    // Delete a mention link as one piece in an editable area.
    if (editable) {
      field.addEventListener('keydown', (e) => {
        if (e.key !== 'Backspace' || !list.hidden) return;
        const sel = document.getSelection();
        if (!sel.isCollapsed) return;
        let prev = null;
        const n = sel.anchorNode;
        if (n.nodeType === 3 && sel.anchorOffset === 0) prev = n.previousSibling;
        else if (n.nodeType === 3 && sel.anchorOffset === 1 && n.data[0] === ' ') prev = n.previousSibling;
        else if (n.nodeType === 1) prev = n.childNodes[sel.anchorOffset - 1];
        if (prev?.classList?.contains('xz-mention')) {
          e.preventDefault();
          if (n.nodeType === 3 && sel.anchorOffset === 1) n.deleteData(0, 1);
          prev.remove();
          field.dispatchEvent(new Event('input', { bubbles: true }));
        }
      });
    }
    list.addEventListener('mousedown', (e) => e.preventDefault());
    list.addEventListener('click', (e) => {
      const li = e.target.closest('.xz-mention__option');
      if (li) choose(found[Number(li.getAttribute('data-i'))]);
    });
    addEventListener('scroll', () => !list.hidden && place(), true);
    addEventListener('resize', () => !list.hidden && place());

    field.xzMention = {
      get people() {
        return people;
      },
      set people(v) {
        people = Array.isArray(v) ? v : [];
      },
      set search(fn) {
        search = typeof fn === 'function' ? fn : null;
      },
      get search() {
        return search;
      },
      mentioned() {
        if (editable) return $$('.xz-mention', field).map((a) => a.getAttribute('data-id'));
        return people.filter((p) => field.value.includes(`@${p.name}`)).map((p) => p.id);
      },
      close,
    };
    if (!people.length && srcSel) {
      // The list may come later in the page.
      queueMicrotask(() => (people = read()));
    }
  }
}
