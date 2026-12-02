// Rich text editor (data-xz-editor): bold, italic, underline, a heading, lists, a quote, code and links, kept in a
// textarea as clean HTML (the kit's sanitize, from the main script) so a normal form post sends it. Event: xz:editor.
// Part of the optional apps file.
import { $$, ready } from '../shared.js';

const SAFE_LINK = /^(https?:|mailto:)/i;

export function initEditors(root, H) {
  for (const el of $$('[data-xz-editor]', root)) {
    if (ready(el, 'Editor')) continue;
    const content = el.querySelector('.xz-editor__content');
    const field = el.querySelector('textarea');
    const counter = el.querySelector('[data-xz-editor-count]');
    if (!content) continue;
    if (field?.value.trim() && !content.innerHTML.trim()) content.innerHTML = H.sanitize(field.value);
    const buttons = $$('[data-xz-cmd]', el);
    const exec = (cmd, arg) => document.execCommand(cmd, false, arg);
    const block = () => String(document.queryCommandValue('formatBlock') || '').toLowerCase().replace(/[<>]/g, '');
    const inside = () => {
      const sel = document.getSelection();
      return sel && sel.rangeCount && content.contains(sel.anchorNode);
    };
    const state = () => {
      for (const btn of buttons) {
        const cmd = btn.dataset.xzCmd;
        if (cmd === 'h3' || cmd === 'quote' || cmd === 'code') btn.setAttribute('aria-pressed', String(inside() && block() === { h3: 'h3', quote: 'blockquote', code: 'pre' }[cmd]));
        else if (['bold', 'italic', 'underline', 'insertUnorderedList', 'insertOrderedList'].includes(cmd)) btn.setAttribute('aria-pressed', String(inside() && document.queryCommandState(cmd)));
      }
    };
    const sync = () => {
      const empty = !content.textContent.trim() && !content.querySelector('li');
      if (field) field.value = empty ? '' : H.sanitize(content.innerHTML);
      if (counter) counter.textContent = `${content.textContent.trim().length} characters`;
      H.fire(el, 'xz:editor', { html: field ? field.value : H.sanitize(content.innerHTML) });
    };
    el.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-xz-cmd]');
      if (!btn) return;
      const cmd = btn.dataset.xzCmd;
      content.focus();
      if (cmd === 'link') {
        const url = window.prompt('Link address', 'https://');
        if (url && SAFE_LINK.test(url.trim())) exec('createLink', url.trim());
      } else if (cmd === 'h3' || cmd === 'quote' || cmd === 'code') {
        // Heading, quote and code block switch the current paragraph, and switch it back when pressed again.
        const tag = { h3: 'h3', quote: 'blockquote', code: 'pre' }[cmd];
        exec('formatBlock', block() === tag ? 'p' : tag);
      } else exec(cmd);
      sync();
      state();
    });
    content.addEventListener('focus', () => exec('defaultParagraphSeparator', 'p'));
    content.addEventListener('input', sync);
    content.addEventListener('blur', () => {
      if (!content.textContent.trim() && !content.querySelector('li')) content.innerHTML = '';
      sync();
    });
    content.addEventListener('paste', (e) => {
      // Paste as plain text, so styles from other pages never get in.
      e.preventDefault();
      exec('insertText', e.clipboardData.getData('text/plain'));
    });
    for (const type of ['keyup', 'mouseup', 'focus']) content.addEventListener(type, state);
    sync();
    state();
  }
}
