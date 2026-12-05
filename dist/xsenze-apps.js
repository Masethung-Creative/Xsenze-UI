/*! Xsenze UI Kit apps v0.15.0 | MIT */
var XsenzeApps = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/js/apps/index.js
  var index_exports = {};
  __export(index_exports, {
    apps: () => plugin,
    default: () => index_default
  });

  // src/js/shared.js
  var $ = (sel, root = document) => root.querySelector(sel);
  var $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  var ready = (el, key) => {
    const k = `xz${key}Ready`;
    if (el.dataset[k]) return true;
    el.dataset[k] = "1";
    return false;
  };
  var fire = (el, type, detail, cancelable = false) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, cancelable, detail }));
  var esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var uid = 0;
  var nextId = (p) => `xz-${p}-s${++uid}`;
  var query = (q) => typeof matchMedia === "function" ? matchMedia(q) : { matches: false, addEventListener() {
  } };
  var reducedQuery = query("(prefers-reduced-motion: reduce)");
  var fineQuery = query("(pointer: fine)");
  var motionOn = () => !reducedQuery.matches && document.documentElement.getAttribute("data-xz-motion") !== "off";
  var motionListeners = /* @__PURE__ */ new Set();
  var notifyMotion = () => {
    const on = motionOn();
    motionListeners.forEach((cb) => cb(on));
  };
  reducedQuery.addEventListener("change", notifyMotion);
  var store = {
    get(key, fallback = null) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch {
      }
    }
  };
  var isRtl = (el = document.documentElement) => getComputedStyle(el).direction === "rtl";
  function dirKey(e, el) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return null;
    const forward = e.key === "ArrowRight";
    return forward !== isRtl(el) ? "next" : "prev";
  }
  var composing = (e) => e.isComposing || e.keyCode === 229;

  // src/js/apps/ai.js
  var WORDS = { pending: "Not started", running: "Running", done: "Done", failed: "Failed", waiting: "Waiting for you" };
  function toolStep(list, o, H3 = {}) {
    let li = o.id != null ? [...list.children].find((x) => x.dataset.step === String(o.id)) : null;
    if (!li) {
      li = document.createElement("li");
      li.className = "xz-tool-step";
      if (o.id != null) li.dataset.step = o.id;
      li.innerHTML = '<div><span class="xz-tool-step__title"></span> <span class="xz-tool-step__meta"></span></div>';
      list.append(li);
    }
    const state = o.state || li.dataset.state || "running";
    li.dataset.state = state;
    if (o.meta != null) li.dataset.meta = o.meta;
    let head = li.querySelector("summary") || li.firstElementChild;
    if (o.detail != null && head.tagName !== "SUMMARY") {
      const box = document.createElement("details");
      const sum = document.createElement("summary");
      sum.append(...head.childNodes);
      box.append(sum);
      head.replaceWith(box);
      head = sum;
    }
    if (o.title != null) li.querySelector(".xz-tool-step__title").textContent = o.title;
    li.querySelector(".xz-tool-step__meta").textContent = [WORDS[state] || state, li.dataset.meta].filter(Boolean).join(" \xB7 ");
    if (o.detail != null) {
      let d = li.querySelector(".xz-tool-step__detail");
      if (!d) head.parentNode.append(d = Object.assign(document.createElement("div"), { className: "xz-tool-step__detail" }));
      d.innerHTML = o.trusted ? o.detail : H3.sanitize ? H3.sanitize(o.detail) : esc(o.detail);
    }
    return li;
  }
  function reasoning(before) {
    const box = document.createElement("details");
    box.className = "xz-reasoning";
    box.innerHTML = '<summary><span class="xz-reasoning__label xz-shimmer">Thinking\u2026</span></summary><div class="xz-reasoning__body"><p style="white-space: pre-wrap"></p></div>';
    before.before(box);
    const label = box.querySelector(".xz-reasoning__label");
    const text = box.querySelector("p");
    const start = Date.now();
    let open = true;
    return {
      el: box,
      add(chunk) {
        text.textContent += chunk;
      },
      end() {
        if (!open) return;
        open = false;
        const s = Math.max(1, Math.round((Date.now() - start) / 1e3));
        label.classList.remove("xz-shimmer");
        label.textContent = `Thought for ${s} second${s === 1 ? "" : "s"}`;
      }
    };
  }
  var cites = false;
  function initAi(root, H3 = {}) {
    for (const form of $$("form[data-xz-approval]", root)) if (!ready(form, "Approval")) approval(form);
    if (cites || typeof document === "undefined") return;
    cites = true;
    const mark = (e, on) => {
      var _a, _b;
      const cite = (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".xz-cite");
      const id = cite && decodeURIComponent((cite.getAttribute("href") || "").slice(1));
      const src = id && document.getElementById(id);
      if (!src) return;
      cite.classList.toggle("is-cited", on);
      (src.matches("a") ? src : src.querySelector("a") || src).classList.toggle("is-cited", on);
    };
    for (const [type, on] of [["pointerover", true], ["pointerout", false], ["focusin", true], ["focusout", false]]) document.addEventListener(type, (e) => mark(e, on));
  }
  function approval(form) {
    let result = form.querySelector(".xz-approval__result");
    if (!result) form.append(result = Object.assign(document.createElement("p"), { className: "xz-approval__result" }));
    result.setAttribute("role", "status");
    const set = (state, text) => {
      if (!state) {
        form.removeAttribute("data-state");
        result.textContent = "";
        return;
      }
      form.dataset.state = state;
      result.textContent = text || (state === "approved" ? form.dataset.xzApprovedText || "Approved" : form.dataset.xzDeniedText || "Not done");
      result.tabIndex = -1;
      if (form.contains(document.activeElement) || document.activeElement === document.body) result.focus({ preventScroll: true });
    };
    form.xzApproval = { set };
    form.addEventListener("submit", (e) => {
      const btn = e.submitter;
      const approved = !(btn && (btn.hasAttribute("data-xz-deny") || btn.value === "deny"));
      let data = null;
      try {
        data = new FormData(form, btn || void 0);
      } catch {
        data = new FormData(form);
      }
      const remember = form.querySelector('.xz-approval__remember input, input[name="remember"]');
      if (!fire(form, "xz:approval", { approved, remember: Boolean(remember == null ? void 0 : remember.checked), data }, true)) {
        e.preventDefault();
        set(approved ? "approved" : "denied");
      }
    });
  }

  // src/js/apps/chat.js
  var H = {};
  var live = () => {
    let el = document.getElementById("xz-chat-live");
    if (!el) {
      el = Object.assign(document.createElement("div"), { id: "xz-chat-live", className: "xz-sr-only" });
      el.setAttribute("aria-live", "polite");
      document.body.append(el);
    }
    return el;
  };
  var say = (text) => {
    const el = live();
    el.textContent = "";
    setTimeout(() => el.textContent = text, 60);
  };
  function initChats(root, helpers) {
    H = helpers || H;
    for (const form of $$("form[data-xz-prompt]", root)) if (!ready(form, "Prompt")) prompt(form);
    for (const chat of $$("[data-xz-chat]", root)) if (!ready(chat, "Chat")) messages(chat);
  }
  function prompt(form) {
    var _a;
    form.classList.add("xz-prompt");
    const field = form.querySelector("textarea");
    if (!field) return;
    const send = form.querySelector('button[type="submit"]');
    const maxRows = Number(form.getAttribute("data-xz-max-rows") || 8);
    const native = (_a = CSS.supports) == null ? void 0 : _a.call(CSS, "field-sizing: content");
    if (native) {
      field.style.setProperty("field-sizing", "content");
      field.style.maxHeight = `calc(${maxRows}lh + 16px)`;
    }
    const grow = () => {
      if (native) return;
      field.style.height = "auto";
      const line = parseFloat(getComputedStyle(field).lineHeight) || 20;
      field.style.height = `${Math.min(field.scrollHeight, line * maxRows + 16)}px`;
    };
    field.addEventListener("input", grow);
    let busy = false;
    const files = () => $$('input[type="file"]', form).flatMap((i) => [...i.files || []]);
    const submit = () => {
      if (!field.value.trim() && !files().length) return;
      if (form.requestSubmit) form.requestSubmit();
      else form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true })) && form.submit();
    };
    const coarse = () => typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
    field.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.shiftKey || composing(e) || coarse()) return;
      e.preventDefault();
      if (!busy) submit();
    });
    form.addEventListener("submit", (e) => {
      if (busy || !field.value.trim() && !files().length) return e.preventDefault();
      if (!fire(form, "xz:send", { text: field.value.trim(), files: files() }, true)) {
        e.preventDefault();
        api.clear();
      }
    });
    form.xzSubmit = submit;
    const stopLabel = (send == null ? void 0 : send.getAttribute("aria-label")) || "Send";
    const sendIcon = (send == null ? void 0 : send.innerHTML) || "";
    send == null ? void 0 : send.addEventListener("click", (e) => {
      if (!busy) return;
      e.preventDefault();
      fire(form, "xz:stop", {});
    });
    const api = {
      get value() {
        return field.value;
      },
      set value(v) {
        field.value = v;
        grow();
      },
      clear() {
        var _a2;
        field.value = "";
        for (const i of $$('input[type="file"]', form)) i.value = "";
        for (const d of [form, ...$$("[data-xz-dropzone]", form)]) (_a2 = d.xzDropzone) == null ? void 0 : _a2.clear();
        grow();
        field.focus();
      },
      focus: () => field.focus(),
      /** While a reply is being written, the send button becomes Stop and fires xz:stop. */
      busy(on = true) {
        var _a2;
        busy = on;
        form.classList.toggle("is-busy", on);
        if (send) {
          send.setAttribute("aria-label", on ? "Stop" : stopLabel);
          send.innerHTML = on ? ((_a2 = H.icon) == null ? void 0 : _a2.call(H, "square", { size: "sm" })) || "Stop" : sendIcon;
        }
      }
    };
    form.xzPrompt = api;
    grow();
  }
  function messages(chat) {
    var _a;
    chat.classList.add("xz-chat");
    const list = chat.querySelector(".xz-chat__list") || chat.appendChild(Object.assign(document.createElement("ol"), { className: "xz-chat__list" }));
    const jump = Object.assign(document.createElement("button"), { type: "button", className: "xz-btn xz-btn--sm xz-chat__latest", hidden: true });
    jump.innerHTML = `${((_a = H.icon) == null ? void 0 : _a.call(H, "arrow-down", { size: "sm" })) || ""}<span>Jump to latest</span>`;
    list.after(jump);
    const scroller = list;
    const nearEnd = () => scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 80;
    const toEnd = () => {
      scroller.scrollTop = scroller.scrollHeight;
      jump.hidden = true;
    };
    const after = (stick) => {
      if (stick) return toEnd();
      jump.style.insetBlockEnd = `${Math.max(0, chat.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom) + 12}px`;
      jump.hidden = false;
    };
    scroller.addEventListener("scroll", () => nearEnd() && (jump.hidden = true));
    jump.addEventListener("click", toEnd);
    const clean = (msg) => msg.trusted ? msg.html : H.sanitize ? H.sanitize(msg.html) : esc(msg.html);
    const bubbles = chat.classList.contains("xz-chat--bubbles");
    const filesHtml = (files = []) => files.length ? `<ul class="xz-files">${files.map((f) => {
      var _a2;
      return `<li><${f.url ? `a href="${esc(f.url)}" download` : "span"} class="xz-file"><span class="xz-file__icon">${((_a2 = H.icon) == null ? void 0 : _a2.call(H, f.icon || "file-text", { size: "sm" })) || ""}</span><span class="xz-file__body"><span class="xz-file__name">${esc(f.name)}</span>${f.meta ? `<span class="xz-file__meta">${esc(f.meta)}</span>` : ""}</span></${f.url ? "a" : "span"}></li>`;
    }).join("")}</ul>` : "";
    const make = (msg) => {
      const li = document.createElement("li");
      const role = msg.role === "user" ? "user" : "assistant";
      li.className = `xz-message xz-message--${role}`;
      if (msg.id) li.id = msg.id;
      const author = msg.author || (role === "user" ? "You" : "Assistant");
      const time = msg.time ? `<time class="xz-message__time">${esc(msg.time)}</time>` : "";
      li.innerHTML = `${msg.avatar ? `<span class="xz-message__avatar" aria-hidden="true">${msg.avatar}</span>` : ""}<div class="xz-message__body">${bubbles && msg.author ? `<span class="xz-message__author" aria-hidden="true">${esc(author)}</span>` : ""}<p class="xz-sr-only">${esc(author)} said:</p><div class="xz-message__bubble${role === "assistant" && !bubbles ? " xz-prose xz-prose--sm" : ""}"></div>${filesHtml(msg.files)}${time ? `<div class="xz-message__meta">${time}</div>` : ""}</div>`;
      const bubble = li.querySelector(".xz-message__bubble");
      if (msg.html != null) bubble.innerHTML = clean(msg);
      else bubble.textContent = msg.text || "";
      return li;
    };
    const makeNote = (o) => {
      var _a2;
      const li = document.createElement("li");
      li.className = `xz-chat__note${o.line ? " xz-chat__note--line" : o.box ? " xz-chat__note--box" : ""}${o.tone ? ` xz-chat__note--${o.tone}` : ""}`;
      li.innerHTML = `${o.icon ? ((_a2 = H.icon) == null ? void 0 : _a2.call(H, o.icon, { size: "sm" })) || "" : ""}<span>${esc(o.text || "")}</span>`;
      return li;
    };
    const fold = (li) => {
      const bubble = li.querySelector(".xz-message__bubble");
      if (!bubble || li.querySelector(".xz-message__more") || !(chat.hasAttribute("data-xz-fold") || li.hasAttribute("data-xz-fold"))) return;
      bubble.classList.add("is-folded");
      if (bubble.scrollHeight <= bubble.clientHeight + 24) return bubble.classList.remove("is-folded");
      const more = Object.assign(document.createElement("button"), { type: "button", className: "xz-message__more", textContent: "Show more" });
      more.setAttribute("aria-expanded", "false");
      more.setAttribute("aria-controls", bubble.id || (bubble.id = nextId("message")));
      bubble.after(more);
    };
    let typingRow = null;
    const api = {
      add(msg) {
        const stick = nearEnd();
        const li = make(msg);
        list.append(li);
        fold(li);
        after(stick || msg.role === "user");
        if (msg.role !== "user") say(`${msg.author || "Assistant"}: ${li.querySelector(".xz-message__bubble").textContent}`);
        return li;
      },
      /** A note in the conversation: { text, icon, tone: 'success' | 'warning' | 'danger', line: true for a day line, box: true for a framed note }. */
      note(o) {
        const opts = typeof o === "string" ? { text: o } : o;
        const stick = nearEnd();
        const li = makeNote(opts);
        list.append(li);
        after(stick);
        if (!opts.line) say(opts.text || "");
        return li;
      },
      /** Earlier messages go in above the others, and the messages being read stay where they are. */
      prepend(msgs) {
        const from = scroller.scrollHeight - scroller.scrollTop;
        const items = [].concat(msgs).map((m) => m.note ? makeNote(m) : make(m));
        list.prepend(...items);
        items.forEach(fold);
        scroller.scrollTop = scroller.scrollHeight - from;
        return items;
      },
      /** Scroll to a message (an element or its id) and mark it for a moment. */
      jumpTo(m) {
        const li = typeof m === "string" ? document.getElementById(m) : m;
        if (!li || !list.contains(li)) return;
        const top = scroller.scrollTop + li.getBoundingClientRect().top - scroller.getBoundingClientRect().top - (scroller.clientHeight - li.offsetHeight) / 2;
        scroller.scrollTo({ top, behavior: motionOn() ? "smooth" : "auto" });
        li.classList.add("is-target");
        setTimeout(() => li.classList.remove("is-target"), 1800);
        li.tabIndex = -1;
        li.focus({ preventScroll: true });
      },
      /** Write a reply bit by bit. Screen readers hear it once, when it is done. */
      stream(msg = {}) {
        api.typing(false);
        const stick = nearEnd();
        const li = make({ ...msg, text: "" });
        li.classList.add("is-streaming");
        list.append(li);
        after(stick);
        const bubble = li.querySelector(".xz-message__bubble");
        let text = "";
        let thought = null;
        let steps = null;
        const keep = (fn) => {
          const s = nearEnd();
          const out = fn();
          if (s) toEnd();
          return out;
        };
        return {
          el: li,
          /** Reasoning text, shown folded above the answer as it arrives. */
          reason(chunk) {
            keep(() => (thought || (thought = reasoning(steps || bubble))).add(chunk));
          },
          /** A tool step above the answer: { id, title, state: 'running' | 'done' | 'failed' | 'waiting', meta, detail }. */
          step(o) {
            if (!steps) {
              steps = Object.assign(document.createElement("ol"), { className: "xz-tool-steps" });
              steps.setAttribute("aria-label", "Steps");
              bubble.before(steps);
            }
            const step = keep(() => toolStep(steps, o, H));
            if (o.state === "failed" || o.state === "waiting") say(`${step.querySelector(".xz-tool-step__title").textContent}: ${step.querySelector(".xz-tool-step__meta").textContent}`);
            return step;
          },
          append(chunk) {
            thought == null ? void 0 : thought.end();
            const s = nearEnd();
            text += chunk;
            bubble.textContent = text;
            if (s) toEnd();
          },
          done(html) {
            thought == null ? void 0 : thought.end();
            li.classList.remove("is-streaming");
            if (html != null) bubble.innerHTML = clean({ ...msg, html });
            fold(li);
            say(`${msg.author || "Assistant"}: ${bubble.textContent}`);
          }
        };
      },
      /** Typing dots while a reply is written, or a line of status in their place: typing(true, 'Checking the timetable…'). */
      typing(on = true, label) {
        if (!on) {
          typingRow == null ? void 0 : typingRow.remove();
          typingRow = null;
          return;
        }
        const html = `<div class="xz-message__body">${label ? `<span class="xz-shimmer" role="status">${esc(label)}</span>` : '<span class="xz-typing" role="status" aria-label="Writing a reply"><i></i><i></i><i></i></span>'}</div>`;
        if (typingRow) return void (typingRow.innerHTML = html);
        typingRow = Object.assign(document.createElement("li"), { className: "xz-message xz-message--assistant xz-message--typing", innerHTML: html });
        const stick = nearEnd();
        list.append(typingRow);
        after(stick);
      },
      scrollToEnd: toEnd
    };
    chat.xzChat = api;
    chat.addEventListener("click", (e) => {
      var _a2, _b, _c, _d, _e, _f;
      const more = e.target.closest(".xz-message__more");
      if (more) {
        const open = more.getAttribute("aria-expanded") !== "true";
        (_a2 = document.getElementById(more.getAttribute("aria-controls"))) == null ? void 0 : _a2.classList.toggle("is-folded", !open);
        more.setAttribute("aria-expanded", String(open));
        more.textContent = open ? "Show less" : "Show more";
      }
      const re = e.target.closest(".xz-reaction");
      if (re) {
        const on = re.getAttribute("aria-pressed") !== "true";
        re.setAttribute("aria-pressed", String(on));
        const n = re.querySelector(".xz-reaction__count");
        if (n) n.textContent = String(Math.max(0, (parseInt(n.textContent, 10) || 0) + (on ? 1 : -1)));
        fire(chat, "xz:react", { reaction: re.getAttribute("data-xz-react") || re.textContent.trim(), on, message: re.closest(".xz-message") });
      }
      const fb = e.target.closest("[data-xz-feedback]");
      if (fb) {
        const on = fb.getAttribute("aria-pressed") !== "true";
        for (const b of $$("[data-xz-feedback]", fb.closest(".xz-message") || chat)) b.setAttribute("aria-pressed", String(b === fb && on));
        fire(chat, "xz:feedback", { value: on ? fb.getAttribute("data-xz-feedback") : null, message: fb.closest(".xz-message") });
      }
      const cp = e.target.closest("[data-xz-copy-message]");
      if (cp) (_d = H.copy) == null ? void 0 : _d.call(H, ((_c = (_b = cp.closest(".xz-message")) == null ? void 0 : _b.querySelector(".xz-message__bubble")) == null ? void 0 : _c.innerText) || "");
      const retry = e.target.closest("[data-xz-retry]");
      if (retry) fire(chat, "xz:retry", { message: retry.closest(".xz-message") });
      const suggest = e.target.closest("[data-xz-suggest]");
      if (suggest) {
        const sel = chat.getAttribute("data-xz-chat-prompt");
        const form = sel && document.querySelector(sel) || chat.querySelector("form[data-xz-prompt]") || ((_e = chat.parentElement) == null ? void 0 : _e.querySelector("form[data-xz-prompt]"));
        if (form == null ? void 0 : form.xzPrompt) {
          form.xzPrompt.value = suggest.getAttribute("data-xz-suggest") || suggest.textContent.trim();
          (_f = form.xzSubmit) == null ? void 0 : _f.call(form);
        }
      }
    });
    $$(".xz-message", list).forEach(fold);
    toEnd();
  }

  // src/js/apps/quiz.js
  var H2 = {};
  var fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
  function initQuizzes(root, helpers) {
    H2 = helpers || H2;
    for (const form of $$("form[data-xz-quiz]", root)) if (!ready(form, "Quiz")) setup(form);
  }
  function setup(form) {
    const mode = form.getAttribute("data-xz-quiz") || "practice";
    const questions = $$("fieldset.xz-quiz__question", form);
    if (!questions.length) return;
    form.classList.add("xz-quiz", "is-ready");
    const icon = H2.icon || (() => "");
    const saveKey = form.getAttribute("data-xz-quiz-save") ? `xz-quiz:${form.getAttribute("data-xz-quiz-save")}` : "";
    const head = document.createElement("div");
    head.className = "xz-quiz__head";
    head.innerHTML = `<p class="xz-quiz__count" aria-live="polite"></p><div class="xz-progress xz-progress--sm" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax="${questions.length}"><div class="xz-progress__bar"></div></div>`;
    const timerEl = form.querySelector("[data-xz-quiz-time], [data-xz-quiz-deadline]");
    form.prepend(head);
    if (timerEl) head.append(timerEl);
    const nav = document.createElement("div");
    nav.className = "xz-quiz__nav";
    nav.innerHTML = `<button type="button" class="xz-btn" data-q="back">${icon("arrow-left", { size: "sm" })}Back</button>
    <button type="button" class="xz-btn xz-btn--ghost" data-q="flag" aria-pressed="false">${icon("flag", { size: "sm" })}<span>Flag for review</span></button>
    <span class="xz-quiz__spacer"></span>
    <button type="button" class="xz-btn" data-q="review">${icon("list-checks", { size: "sm" })}Review</button>
    <button type="button" class="xz-btn xz-btn--primary" data-q="next">Next${icon("arrow-right", { size: "sm" })}</button>`;
    const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
    questions[questions.length - 1].after(nav);
    if (submitBtn) nav.append(submitBtn);
    const review = Object.assign(document.createElement("section"), { className: "xz-quiz__review", hidden: true });
    review.setAttribute("aria-label", "Review your answers");
    const result = Object.assign(document.createElement("section"), { className: "xz-quiz__result", hidden: true });
    result.setAttribute("aria-live", "polite");
    nav.after(review);
    head.after(result);
    const announce = Object.assign(document.createElement("div"), { className: "xz-sr-only" });
    announce.setAttribute("aria-live", "assertive");
    form.append(announce);
    let at = 0;
    let confirming = false;
    let done = false;
    for (const q of questions) {
      const legend = q.querySelector("legend");
      if (legend) legend.tabIndex = -1;
    }
    const answered = (q) => $$("input, textarea, select", q).some((i) => i.type === "radio" || i.type === "checkbox" ? i.checked : String(i.value || "").trim() !== "");
    const values = () => questions.map((q) => $$("input:checked", q).map((i) => i.value));
    const show = (i, focus = true) => {
      var _a;
      at = Math.max(0, Math.min(questions.length - 1, i));
      questions.forEach((q, n) => q.hidden = n !== at);
      review.hidden = true;
      nav.hidden = false;
      head.querySelector(".xz-quiz__count").textContent = `Question ${at + 1} of ${questions.length}`;
      nav.querySelector('[data-q="back"]').disabled = at === 0;
      nav.querySelector('[data-q="next"]').hidden = at === questions.length - 1;
      const flag = nav.querySelector('[data-q="flag"]');
      flag.setAttribute("aria-pressed", String(questions[at].hasAttribute("data-flagged")));
      if (submitBtn) submitBtn.hidden = at !== questions.length - 1;
      if (focus) (_a = questions[at].querySelector("legend")) == null ? void 0 : _a.focus();
      fire(form, "xz:step", { step: at, of: questions.length });
    };
    const progress = () => {
      const n = questions.filter(answered).length;
      head.querySelector(".xz-progress__bar").style.setProperty("--xz-progress", `${n / questions.length * 100}%`);
      head.querySelector('[role="progressbar"]').setAttribute("aria-valuenow", String(n));
      if (saveKey) store.set(saveKey, values());
      return n;
    };
    const showReview = (note = "") => {
      review.hidden = false;
      questions.forEach((q) => q.hidden = true);
      nav.hidden = true;
      review.innerHTML = `<h3 class="xz-quiz__review-title">Review your answers</h3>${note ? `<p class="xz-quiz__note">${esc(note)}</p>` : ""}<ol class="xz-quiz__grid">${questions.map((q, i) => {
        const state = q.hasAttribute("data-flagged") ? "flagged" : answered(q) ? "answered" : "unanswered";
        const label = { flagged: "Flagged", answered: "Answered", unanswered: "Not answered" }[state];
        return `<li><button type="button" class="xz-quiz__cell is-${state}" data-go="${i}" aria-label="Question ${i + 1}, ${label}">${i + 1}<small>${label}</small></button></li>`;
      }).join("")}</ol><div class="xz-quiz__nav"><button type="button" class="xz-btn" data-go="${at}">Back to question ${at + 1}</button><span class="xz-quiz__spacer"></span><button type="button" class="xz-btn xz-btn--primary" data-q="submit">Submit answers</button></div>`;
      review.querySelector("h3").tabIndex = -1;
      review.querySelector("h3").focus();
    };
    const score = () => {
      let right = 0;
      questions.forEach((q) => {
        const key = (q.getAttribute("data-xz-answer") || "").split(",").map((s) => s.trim()).filter(Boolean).sort().join(",");
        const got = $$("input:checked", q).map((i) => i.value).sort().join(",");
        const ok = key && key === got;
        if (ok) right++;
        q.classList.toggle("is-correct", Boolean(ok));
        q.classList.toggle("is-wrong", Boolean(key) && !ok);
        for (const opt of $$(".xz-quiz__option", q)) {
          const input = opt.querySelector("input");
          opt.classList.toggle("is-answer", key.split(",").includes(input == null ? void 0 : input.value));
        }
      });
      return right;
    };
    const finish = (reason) => {
      if (done) return;
      const total = questions.length;
      const answers = values();
      if (mode === "practice") {
        const right = score();
        const percent = Math.round(right / total * 100);
        if (!fire(form, "xz:quiz", { score: right, total, percent, answers, reason }, true)) return;
        done = true;
        const pass = Number(form.getAttribute("data-xz-pass") || 0);
        questions.forEach((q) => {
          q.hidden = false;
          q.disabled = true;
        });
        review.hidden = true;
        nav.hidden = true;
        result.hidden = false;
        result.innerHTML = `<h3 class="xz-quiz__score">${right} of ${total} correct \xB7 ${percent}%</h3>${pass ? `<p class="xz-badge ${percent >= pass ? "xz-badge--success" : "xz-badge--danger"}">${percent >= pass ? "Passed" : `Not passed yet: ${pass}% needed`}</p>` : ""}<p class="xz-quiz__note">Each question below shows the right answer${questions.some((q) => q.querySelector(".xz-quiz__explain")) ? " and why" : ""}.</p>`;
        const heading = result.querySelector("h3");
        heading.tabIndex = -1;
        if (reason !== "time" || form.contains(document.activeElement)) heading.focus();
        if (saveKey) store.remove(saveKey);
        clearInterval(tick);
        return;
      }
      if (!fire(form, "xz:quiz", { answers, total, reason }, true)) return;
      done = true;
      if (saveKey) store.remove(saveKey);
      clearInterval(tick);
      questions.forEach((q) => q.hidden = false);
      form.requestSubmit ? form.requestSubmit() : form.submit();
    };
    form.addEventListener("click", (e) => {
      var _a;
      const q = (_a = e.target.closest("[data-q]")) == null ? void 0 : _a.dataset.q;
      const go = e.target.closest("[data-go]");
      if (go) return show(Number(go.dataset.go));
      if (q === "back") show(at - 1);
      else if (q === "next") show(at + 1);
      else if (q === "review") showReview();
      else if (q === "flag") {
        questions[at].toggleAttribute("data-flagged");
        e.target.closest("[data-q]").setAttribute("aria-pressed", String(questions[at].hasAttribute("data-flagged")));
      } else if (q === "submit") {
        confirming = true;
        finish("submit");
      }
    });
    form.addEventListener("change", progress);
    form.addEventListener("submit", (e) => {
      if (done) return;
      const left = questions.length - progress();
      if (left && !confirming) {
        e.preventDefault();
        confirming = true;
        return showReview(`${left} question${left === 1 ? " is" : "s are"} not answered. Submit anyway, or go back to them.`);
      }
      e.preventDefault();
      finish("submit");
    });
    if (saveKey) {
      const saved = store.get(saveKey, null);
      if (Array.isArray(saved)) questions.forEach((q, i) => (saved[i] || []).forEach((v) => {
        const input = $$("input", q).find((x) => x.value === v);
        if (input) input.checked = true;
      }));
    }
    let tick = 0;
    if (timerEl) {
      timerEl.classList.add("xz-quiz__timer");
      timerEl.setAttribute("role", "timer");
      const key = `xz-quiz-deadline:${form.id || form.getAttribute("data-xz-quiz-save") || location.pathname}`;
      let deadline = Date.parse(timerEl.getAttribute("data-xz-quiz-deadline") || "");
      if (!deadline) {
        try {
          deadline = Number(sessionStorage.getItem(key)) || 0;
        } catch {
        }
        if (!deadline) {
          deadline = Date.now() + Number(timerEl.getAttribute("data-xz-quiz-time") || 0) * 1e3;
          try {
            sessionStorage.setItem(key, String(deadline));
          } catch {
          }
        }
      }
      const warned = /* @__PURE__ */ new Set();
      let first = true;
      const update = () => {
        const left = Math.round((deadline - Date.now()) / 1e3);
        timerEl.innerHTML = `${icon("timer", { size: "sm" })}<span>${fmt(Math.max(0, left))}</span>`;
        timerEl.classList.toggle("is-low", left <= 60);
        for (const m of [5, 1]) if (left <= m * 60 && left > 0 && !warned.has(m)) {
          warned.add(m);
          if (!first) announce.textContent = `${m} minute${m === 1 ? "" : "s"} left`;
        }
        first = false;
        if (left <= 0) {
          clearInterval(tick);
          fire(form, "xz:timeup", {});
          try {
            sessionStorage.removeItem(key);
          } catch {
          }
          finish("time");
        }
      };
      update();
      tick = setInterval(update, 1e3);
    }
    progress();
    show(0, false);
    form.xzQuiz = { go: show, review: showReview, submit: () => finish("submit"), answers: values, score: () => mode === "practice" ? score() : null };
  }

  // src/js/dates.js
  var pad = (n) => String(n).padStart(2, "0");
  var toIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  var fromIso = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || "");
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  };
  var addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function monthDays(year, month, weekStart = 1) {
    const first = new Date(year, month, 1);
    const lead = (first.getDay() - weekStart + 7) % 7;
    const start = addDays(first, -lead);
    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  }

  // src/js/calendar.js
  var COLORS = ["success", "warning", "danger", "info", "accent"];
  var colorOf = (c) => !c ? "var(--xz-accent-2)" : COLORS.includes(c) ? c === "accent" ? "var(--xz-accent-2)" : `var(--xz-${c})` : /^viz-\d$/.test(c) ? `var(--xz-${c})` : c;
  function initCalendars(root, { icon = () => "" } = {}) {
    for (const el of $$("[data-xz-calendar]", root)) {
      if (ready(el, "Calendar")) continue;
      setup2(el, icon);
    }
  }
  function setup2(el, icon) {
    var _a;
    el.classList.add("xz-calendar-view", "is-ready");
    const id = nextId("cal");
    const weekStart = Number((_a = el.getAttribute("data-xz-week-start")) != null ? _a : 1);
    const url = el.getAttribute("data-xz-calendar-url");
    const source = el.querySelector(".xz-calendar-view__events");
    const read = (li) => {
      const time = li.querySelector("time[datetime]");
      const date = li.getAttribute("data-date") || (time == null ? void 0 : time.getAttribute("datetime"));
      const link = li.querySelector("a[href]");
      return { title: (li.querySelector("[data-title]") || link || li).textContent.trim(), date: date == null ? void 0 : date.slice(0, 10), end: (li.getAttribute("data-end") || "").slice(0, 10) || null, time: li.getAttribute("data-time") || "", href: (link == null ? void 0 : link.getAttribute("href")) || "", color: li.getAttribute("data-color") || "" };
    };
    let events = source ? $$(":scope > li", source).map(read).filter((e) => e.date) : [];
    const today = /* @__PURE__ */ new Date();
    const start = fromIso(el.getAttribute("data-xz-month") ? `${el.getAttribute("data-xz-month")}-01` : "") || new Date(today.getFullYear(), today.getMonth(), 1);
    const state = { year: start.getFullYear(), month: start.getMonth(), focus: null, selected: null, remote: [] };
    const all = () => [...events, ...state.remote];
    const on = (iso) => all().filter((e) => e.end ? e.date <= iso && iso <= e.end : e.date === iso).sort((a, b) => (a.time || "").localeCompare(b.time || ""));
    const label = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${DAYS[d.getDay()]}`;
    const eventHtml = (e) => {
      const name = e.href ? `<a href="${esc(e.href)}">${esc(e.title)}</a>` : esc(e.title);
      return `<li style="--_c:${esc(colorOf(e.color))}">${e.time ? `<span class="xz-calendar-view__time">${esc(e.time)}</span>` : ""}${name}</li>`;
    };
    el.insertAdjacentHTML(
      "afterbegin",
      `<div class="xz-calendar-view__head">
      <h3 class="xz-calendar-view__title" id="${id}-title" aria-live="polite"></h3>
      <div class="xz-calendar-view__nav">
        <button type="button" class="xz-btn xz-btn--sm" data-cal="today">Today</button>
        <button type="button" class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" data-cal="prev" aria-label="Previous month">${icon("chevron-left", { size: "sm" })}</button>
        <button type="button" class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" data-cal="next" aria-label="Next month">${icon("chevron-right", { size: "sm" })}</button>
      </div>
    </div>
    <table class="xz-calendar-view__grid" role="grid" aria-labelledby="${id}-title"></table>
    <div class="xz-calendar-view__agenda"></div>
    <div class="xz-calendar-view__day" aria-live="polite"></div>`
    );
    const title = el.querySelector(".xz-calendar-view__title");
    const grid = el.querySelector(".xz-calendar-view__grid");
    const agenda = el.querySelector(".xz-calendar-view__agenda");
    const dayBox = el.querySelector(".xz-calendar-view__day");
    const draw = () => {
      const days = monthDays(state.year, state.month, weekStart);
      const first = new Date(state.year, state.month, 1);
      const last = new Date(state.year, state.month + 1, 0);
      if (!state.focus || state.focus.getMonth() !== state.month || state.focus.getFullYear() !== state.year) state.focus = state.selected && state.selected.getMonth() === state.month && state.selected.getFullYear() === state.year ? state.selected : today.getMonth() === state.month && today.getFullYear() === state.year ? new Date(today.getFullYear(), today.getMonth(), today.getDate()) : first;
      title.textContent = `${MONTHS[state.month]} ${state.year}`;
      const head = Array.from({ length: 7 }, (_, i) => DAYS[(weekStart + i) % 7]);
      let rows = "";
      for (let w = 0; w < days.length; w += 7) {
        rows += "<tr>";
        for (const d of days.slice(w, w + 7)) {
          const iso = toIso(d);
          const list = on(iso);
          const outside = d.getMonth() !== state.month;
          const isToday = toIso(today) === iso;
          const sel = state.selected && toIso(state.selected) === iso;
          const chips = list.slice(0, 3).map((e) => `<li style="--_c:${esc(colorOf(e.color))}">${esc(e.title)}</li>`).join("") + (list.length > 3 ? `<li class="is-more">+${list.length - 3} more</li>` : "");
          rows += `<td role="gridcell" aria-selected="${Boolean(sel)}" class="${outside ? "is-outside" : ""}${isToday ? " is-today" : ""}"><button type="button" class="xz-calendar-view__date" data-date="${iso}" tabindex="${toIso(state.focus) === iso ? 0 : -1}" aria-label="${label(d)}${list.length ? `, ${list.length} event${list.length === 1 ? "" : "s"}` : ""}"${isToday ? ' aria-current="date"' : ""}><span class="xz-calendar-view__num">${d.getDate()}</span></button>${list.length ? `<ul class="xz-calendar-view__chips" aria-hidden="true">${chips}</ul>` : ""}</td>`;
        }
        rows += "</tr>";
      }
      grid.innerHTML = `<thead><tr>${head.map((n) => `<th scope="col" abbr="${n}">${n.slice(0, 3)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody>`;
      let html = "";
      for (let d = first; d <= last; d = addDays(d, 1)) {
        const list = on(toIso(d));
        if (list.length) html += `<h4 class="xz-calendar-view__agenda-day">${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}</h4><ul class="xz-calendar-view__list">${list.map(eventHtml).join("")}</ul>`;
      }
      agenda.innerHTML = html || '<p class="xz-calendar-view__empty">No events this month.</p>';
      showDay();
    };
    const showDay = () => {
      const d = state.selected;
      dayBox.hidden = false;
      if (!d) return dayBox.innerHTML = '<p class="xz-calendar-view__empty">Pick a day to see its events.</p>';
      const list = on(toIso(d));
      dayBox.innerHTML = `<h4 class="xz-calendar-view__agenda-day">${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}</h4>${list.length ? `<ul class="xz-calendar-view__list">${list.map(eventHtml).join("")}</ul>` : '<p class="xz-calendar-view__empty">No events on this day.</p>'}`;
    };
    const load = async () => {
      const from = toIso(monthDays(state.year, state.month, weekStart)[0]);
      const days = monthDays(state.year, state.month, weekStart);
      const to = toIso(days[days.length - 1]);
      fire(el, "xz:month", { month: `${state.year}-${String(state.month + 1).padStart(2, "0")}`, start: from, end: to });
      if (!url) return;
      try {
        const res = await fetch(url.replace("{start}", from).replace("{end}", to), { headers: { Accept: "application/json" } });
        const data = res.ok ? await res.json() : [];
        state.remote = (Array.isArray(data) ? data : []).map((e) => ({ title: String(e.title || ""), date: String(e.date || "").slice(0, 10), end: e.end ? String(e.end).slice(0, 10) : null, time: e.time || "", href: e.href || "", color: e.color || "" }));
        draw();
      } catch {
      }
    };
    const go = (year, month) => {
      const d = new Date(year, month, 1);
      state.year = d.getFullYear();
      state.month = d.getMonth();
      state.focus = null;
      draw();
      load();
    };
    const select = (d) => {
      var _a2;
      const iso = toIso(d);
      if (!fire(el, "xz:day", { date: iso, events: on(iso) }, true)) return;
      state.selected = d;
      for (const td of grid.querySelectorAll("td")) td.setAttribute("aria-selected", String(((_a2 = td.querySelector("button")) == null ? void 0 : _a2.dataset.date) === iso));
      showDay();
    };
    const focusDay = (d) => {
      var _a2;
      if (d.getMonth() !== state.month || d.getFullYear() !== state.year) {
        state.year = d.getFullYear();
        state.month = d.getMonth();
        state.focus = d;
        draw();
        load();
      } else state.focus = d;
      for (const b of grid.querySelectorAll("button")) b.tabIndex = b.dataset.date === toIso(d) ? 0 : -1;
      (_a2 = grid.querySelector(`button[data-date="${toIso(d)}"]`)) == null ? void 0 : _a2.focus();
    };
    el.addEventListener("click", (e) => {
      var _a2;
      const nav = (_a2 = e.target.closest("[data-cal]")) == null ? void 0 : _a2.dataset.cal;
      if (nav === "prev") return go(state.year, state.month - 1);
      if (nav === "next") return go(state.year, state.month + 1);
      if (nav === "today") {
        go(today.getFullYear(), today.getMonth());
        return select(new Date(today.getFullYear(), today.getMonth(), today.getDate()));
      }
      const day = e.target.closest(".xz-calendar-view__date");
      if (day) {
        const d = fromIso(day.dataset.date);
        if (d.getMonth() !== state.month) focusDay(d);
        select(d);
      }
    });
    grid.addEventListener("keydown", (e) => {
      const b = e.target.closest(".xz-calendar-view__date");
      if (!b) return;
      const d = fromIso(b.dataset.date);
      const dir = dirKey(e, el);
      const week = (d.getDay() - weekStart + 7) % 7;
      const next = dir === "next" ? addDays(d, 1) : dir === "prev" ? addDays(d, -1) : { ArrowDown: addDays(d, 7), ArrowUp: addDays(d, -7), Home: addDays(d, -week), End: addDays(d, 6 - week), PageDown: new Date(d.getFullYear(), d.getMonth() + 1, Math.min(d.getDate(), 28)), PageUp: new Date(d.getFullYear(), d.getMonth() - 1, Math.min(d.getDate(), 28)) }[e.key];
      if (!next) return;
      e.preventDefault();
      focusDay(next);
    });
    el.xzCalendar = {
      go: (month) => {
        const d = month instanceof Date ? month : fromIso(`${month}-01`);
        if (d) go(d.getFullYear(), d.getMonth());
      },
      select: (date) => {
        const d = date instanceof Date ? date : fromIso(date);
        if (d) {
          focusDay(d);
          select(d);
        }
      },
      setEvents: (list) => {
        events = (list || []).map((e) => ({ title: String(e.title || ""), date: String(e.date || "").slice(0, 10), end: e.end ? String(e.end).slice(0, 10) : null, time: e.time || "", href: e.href || "", color: e.color || "" }));
        draw();
      },
      month: () => `${state.year}-${String(state.month + 1).padStart(2, "0")}`
    };
    draw();
    load();
  }

  // src/js/tree.js
  function initTrees(root, { icon = () => "" } = {}) {
    for (const tree of $$("ul[data-xz-tree]", root)) {
      if (ready(tree, "Tree")) continue;
      setup3(tree, icon);
    }
  }
  function setup3(tree, icon) {
    const name = tree.getAttribute("data-xz-tree");
    const key = name ? `xz-tree:${name}` : "";
    const saved = new Set(key ? store.get(key, []) : []);
    tree.classList.add("xz-tree");
    tree.setAttribute("role", "tree");
    const items = [];
    const walk = (ul, level, parent) => {
      for (const li of ul.children) {
        if (li.tagName !== "LI") continue;
        li.setAttribute("role", "none");
        let label = li.firstElementChild;
        if (!label || label.tagName === "UL") {
          label = document.createElement("span");
          li.prepend(label);
        }
        const group = li.querySelector(":scope > ul");
        const item = { li, label, group, parent, level, path: parent ? `${parent.path}/${label.textContent.trim()}` : label.textContent.trim() };
        items.push(item);
        label.setAttribute("role", "treeitem");
        label.setAttribute("aria-level", String(level));
        label.tabIndex = -1;
        label.insertAdjacentHTML("afterbegin", `<span class="xz-tree__toggle${group ? "" : " xz-tree__toggle--leaf"}" aria-hidden="true">${group ? icon("chevron-right", { size: "xs" }) : ""}</span>`);
        if (group) {
          group.id || (group.id = nextId("tree"));
          group.setAttribute("role", "group");
          label.setAttribute("aria-owns", group.id);
          walk(group, level + 1, item);
        }
      }
    };
    walk(tree, 1, null);
    const byLabel = new Map(items.map((it) => [it.label, it]));
    const isOpen = (it) => it.label.getAttribute("aria-expanded") === "true";
    const setOpen = (it, open, quiet) => {
      if (!it.group) return;
      it.label.setAttribute("aria-expanded", String(open));
      it.group.hidden = !open;
      if (open) saved.add(it.path);
      else saved.delete(it.path);
      if (key) store.set(key, [...saved]);
      if (!quiet) fire(tree, "xz:toggle", { item: it.label, open });
    };
    for (const it of items) if (it.group) setOpen(it, saved.has(it.path) || it.li.hasAttribute("data-open"), true);
    const current = items.find((it) => it.label.getAttribute("aria-current") === "page" || it.label.getAttribute("aria-selected") === "true");
    for (let p = current == null ? void 0 : current.parent; p; p = p.parent) setOpen(p, true, true);
    const visible = () => items.filter((it) => !it.label.closest('[role="group"][hidden]'));
    let active = current || items[0];
    const focus = (it) => {
      if (!it) return;
      if (active) active.label.tabIndex = -1;
      active = it;
      it.label.tabIndex = 0;
      it.label.focus();
    };
    if (active) active.label.tabIndex = 0;
    const activate = (it, e) => {
      if (it.group && it.label.tagName !== "A") setOpen(it, !isOpen(it));
      if (!fire(tree, "xz:select", { item: it.label, label: it.label.textContent.trim() }, true)) e == null ? void 0 : e.preventDefault();
    };
    tree.addEventListener("click", (e) => {
      const label = e.target.closest('[role="treeitem"]');
      const it = label && byLabel.get(label);
      if (!it) return;
      if (e.target.closest(".xz-tree__toggle") && it.group) {
        e.preventDefault();
        setOpen(it, !isOpen(it));
      } else activate(it, e);
      focus(it);
    });
    tree.addEventListener("keydown", (e) => {
      const it = byLabel.get(e.target.closest('[role="treeitem"]'));
      if (!it) return;
      const list = visible();
      const i = list.indexOf(it);
      const dir = dirKey(e, tree);
      let handled = true;
      if (e.key === "ArrowDown") focus(list[i + 1]);
      else if (e.key === "ArrowUp") focus(list[i - 1]);
      else if (e.key === "Home") focus(list[0]);
      else if (e.key === "End") focus(list[list.length - 1]);
      else if (dir === "next") {
        if (it.group && !isOpen(it)) setOpen(it, true);
        else if (it.group) focus(items.find((x) => x.parent === it));
      } else if (dir === "prev") {
        if (it.group && isOpen(it)) setOpen(it, false);
        else focus(it.parent);
      } else if (e.key === "Enter" || e.key === " ") {
        if (it.label.tagName === "A" && e.key === "Enter") return;
        activate(it, e);
      } else if (e.key === "*") {
        for (const x of items) if (x.parent === it.parent && x.group) setOpen(x, true);
      } else if (e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const ch = e.key.toLowerCase();
        const after = [...list.slice(i + 1), ...list.slice(0, i + 1)];
        focus(after.find((x) => x.label.textContent.trim().toLowerCase().startsWith(ch)));
      } else handled = false;
      if (handled) e.preventDefault();
    });
    tree.xzTree = {
      open: (label) => byLabel.get(label) && setOpen(byLabel.get(label), true),
      close: (label) => byLabel.get(label) && setOpen(byLabel.get(label), false),
      expandAll: () => items.forEach((it) => setOpen(it, true, true)),
      collapseAll: () => items.forEach((it) => setOpen(it, false, true))
    };
  }

  // src/js/apps/editor.js
  var SAFE_LINK = /^(https?:|mailto:)/i;
  function initEditors(root, H3) {
    for (const el of $$("[data-xz-editor]", root)) {
      if (ready(el, "Editor")) continue;
      const content = el.querySelector(".xz-editor__content");
      const field = el.querySelector("textarea");
      const counter = el.querySelector("[data-xz-editor-count]");
      if (!content) continue;
      if ((field == null ? void 0 : field.value.trim()) && !content.innerHTML.trim()) content.innerHTML = H3.sanitize(field.value);
      const buttons = $$("[data-xz-cmd]", el);
      const exec = (cmd, arg) => document.execCommand(cmd, false, arg);
      const block = () => String(document.queryCommandValue("formatBlock") || "").toLowerCase().replace(/[<>]/g, "");
      const inside = () => {
        const sel = document.getSelection();
        return sel && sel.rangeCount && content.contains(sel.anchorNode);
      };
      const state = () => {
        for (const btn of buttons) {
          const cmd = btn.dataset.xzCmd;
          if (cmd === "h3" || cmd === "quote" || cmd === "code") btn.setAttribute("aria-pressed", String(inside() && block() === { h3: "h3", quote: "blockquote", code: "pre" }[cmd]));
          else if (["bold", "italic", "underline", "insertUnorderedList", "insertOrderedList"].includes(cmd)) btn.setAttribute("aria-pressed", String(inside() && document.queryCommandState(cmd)));
        }
      };
      const sync = () => {
        const empty = !content.textContent.trim() && !content.querySelector("li");
        if (field) field.value = empty ? "" : H3.sanitize(content.innerHTML);
        if (counter) counter.textContent = `${content.textContent.trim().length} characters`;
        H3.fire(el, "xz:editor", { html: field ? field.value : H3.sanitize(content.innerHTML) });
      };
      el.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-xz-cmd]");
        if (!btn) return;
        const cmd = btn.dataset.xzCmd;
        content.focus();
        if (cmd === "link") {
          const url = window.prompt("Link address", "https://");
          if (url && SAFE_LINK.test(url.trim())) exec("createLink", url.trim());
        } else if (cmd === "h3" || cmd === "quote" || cmd === "code") {
          const tag = { h3: "h3", quote: "blockquote", code: "pre" }[cmd];
          exec("formatBlock", block() === tag ? "p" : tag);
        } else exec(cmd);
        sync();
        state();
      });
      content.addEventListener("focus", () => exec("defaultParagraphSeparator", "p"));
      content.addEventListener("input", sync);
      content.addEventListener("blur", () => {
        if (!content.textContent.trim() && !content.querySelector("li")) content.innerHTML = "";
        sync();
      });
      content.addEventListener("paste", (e) => {
        e.preventDefault();
        exec("insertText", e.clipboardData.getData("text/plain"));
      });
      for (const type of ["keyup", "mouseup", "focus"]) content.addEventListener(type, state);
      sync();
      state();
    }
  }

  // src/js/apps/learning.js
  var MARKS = { "": "Not marked", P: "Present", A: "Absent", L: "Late" };
  var ORDER = ["", "P", "A", "L"];
  function initLearning(root, H3) {
    var _a, _b, _c;
    for (const box of $$("[data-xz-lesson]", root)) {
      if (ready(box, "Lesson")) continue;
      box.classList.add("xz-lesson");
      const links = $$(".xz-lesson__list a", box);
      const media = $("video, audio", box);
      const title = $(".xz-lesson__title", box);
      const done = $("[data-xz-lesson-done]", box);
      const count = $(".xz-lesson__count", box);
      const key = `xz-lesson:${box.getAttribute("data-xz-lesson") || location.pathname}`;
      let marked = /* @__PURE__ */ new Set();
      try {
        marked = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
      } catch {
      }
      let at = Math.max(0, links.findIndex((a) => a.hasAttribute("aria-current")));
      const name = (a) => {
        var _a2;
        return ((_a2 = a.querySelector(".xz-lesson__name")) == null ? void 0 : _a2.textContent.trim()) || a.textContent.trim();
      };
      const draw = () => {
        links.forEach((a, i) => {
          a.classList.toggle("is-done", marked.has(i));
          if (i === at) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
          a.setAttribute("aria-label", `${name(a)}${marked.has(i) ? ", done" : ""}`);
        });
        if (count) count.textContent = `${marked.size} of ${links.length} done`;
        if (done) {
          done.setAttribute("aria-pressed", String(marked.has(at)));
          done.lastChild.textContent = marked.has(at) ? "Done" : "Mark as done";
        }
        try {
          localStorage.setItem(key, JSON.stringify([...marked]));
        } catch {
        }
      };
      const open = (i, play) => {
        at = i;
        const a = links[i];
        if (title) title.textContent = name(a);
        if (media && a.dataset.src && media.getAttribute("src") !== a.dataset.src) {
          media.querySelectorAll("source").forEach((s) => s.remove());
          media.src = a.dataset.src;
          media.load();
          if (play) media.play().catch(() => {
          });
        }
        draw();
        H3.fire(box, "xz:lesson", { index: i, done: marked.has(i) });
      };
      box.addEventListener("click", (e) => {
        const a = e.target.closest(".xz-lesson__list a");
        if (a && a.dataset.src) {
          e.preventDefault();
          open(links.indexOf(a), true);
          return;
        }
        if (e.target.closest("[data-xz-lesson-done]")) {
          marked.has(at) ? marked.delete(at) : marked.add(at);
          draw();
          H3.fire(box, "xz:lesson", { index: at, done: marked.has(at) });
        }
      });
      media == null ? void 0 : media.addEventListener("ended", () => {
        marked.add(at);
        if (at < links.length - 1) open(at + 1, false);
        else draw();
      });
      draw();
    }
    for (const table of $$("[data-xz-attendance]", root)) {
      if (ready(table, "Attendance")) continue;
      table.classList.add("xz-attendance");
      const rows = $$("tbody tr", table);
      const cells = () => rows.map((tr) => $$("td[data-date]", tr).map((td) => td.querySelector(".xz-attendance__mark")));
      const total = (tr) => {
        const vals = $$("td[data-date]", tr).map((td) => td.dataset.value || "");
        const marked = vals.filter(Boolean);
        const present = vals.filter((v) => v === "P" || v === "L").length;
        const out = tr.querySelector(".xz-attendance__total");
        if (out) out.textContent = marked.length ? `${Math.round(present / marked.length * 100)}%` : "\u2013";
      };
      for (const tr of rows) {
        const who = ((_a = tr.querySelector("th")) == null ? void 0 : _a.textContent.trim()) || "";
        for (const td of $$("td[data-date]", tr)) {
          const value = (td.dataset.value || td.textContent.trim()).toUpperCase();
          td.dataset.value = MARKS[value] ? value : "";
          const date = td.dataset.date;
          const label = ((_b = table.querySelector(`thead th[data-date="${date}"]`)) == null ? void 0 : _b.textContent.trim()) || date;
          const name = td.dataset.name || (tr.dataset.student ? `attendance[${tr.dataset.student}][${date}]` : "");
          td.innerHTML = `<button type="button" class="xz-attendance__mark" tabindex="-1"></button>${name ? `<input type="hidden" name="${H3.esc(name)}">` : ""}`;
          const btn = td.firstChild;
          btn.dataset.who = who;
          btn.dataset.day = label;
        }
        total(tr);
      }
      const set = (btn, value, announce) => {
        const td = btn.parentElement;
        td.dataset.value = value;
        btn.dataset.value = value;
        btn.textContent = value || "\xB7";
        btn.setAttribute("aria-label", `${btn.dataset.who}, ${btn.dataset.day}: ${MARKS[value]}`);
        const field = td.querySelector('input[type="hidden"]');
        if (field) field.value = value;
        if (announce) {
          total(td.closest("tr"));
          H3.fire(table, "xz:attendance", { student: td.closest("tr").dataset.student || btn.dataset.who, date: td.dataset.date, value });
        }
      };
      const grid = cells();
      grid.flat().forEach((b) => set(b, b.parentElement.dataset.value, false));
      if ((_c = grid[0]) == null ? void 0 : _c[0]) grid[0][0].tabIndex = 0;
      let fr = 0;
      let fc = 0;
      const focus = (r, c) => {
        r = Math.max(0, Math.min(grid.length - 1, r));
        c = Math.max(0, Math.min(grid[r].length - 1, c));
        grid[fr][fc].tabIndex = -1;
        fr = r;
        fc = c;
        grid[r][c].tabIndex = 0;
        grid[r][c].focus();
      };
      table.addEventListener("click", (e) => {
        const btn = e.target.closest(".xz-attendance__mark");
        if (!btn) return;
        const r = grid.findIndex((row) => row.includes(btn));
        focus(r, grid[r].indexOf(btn));
        set(btn, ORDER[(ORDER.indexOf(btn.dataset.value) + 1) % ORDER.length], true);
      });
      table.addEventListener("keydown", (e) => {
        if (!e.target.closest(".xz-attendance__mark")) return;
        const d = H3.dirKey(e, table);
        const letter = e.key.length === 1 ? e.key.toUpperCase() : "";
        if (d) focus(fr, fc + (d === "next" ? 1 : -1));
        else if (e.key === "ArrowDown") focus(fr + 1, fc);
        else if (e.key === "ArrowUp") focus(fr - 1, fc);
        else if (e.key === "Home") focus(fr, 0);
        else if (e.key === "End") focus(fr, grid[fr].length - 1);
        else if (letter && "PAL".includes(letter)) set(grid[fr][fc], letter, true);
        else if (e.key === "Delete" || e.key === "Backspace") set(grid[fr][fc], "", true);
        else return;
        e.preventDefault();
      });
    }
  }

  // src/js/apps/touch.js
  var openRow = null;
  var watching = false;
  function initTouch(root, H3) {
    const slow = () => H3.motionOn() ? "" : "none";
    for (const row of $$("[data-xz-swipe]", root)) {
      if (ready(row, "Swipe")) continue;
      row.classList.add("xz-swipe", "is-live");
      const side = (name) => row.querySelector(`.xz-swipe__actions[data-side="${name}"]`);
      let x = 0;
      let start = null;
      let dragged = false;
      let shown = "";
      let tidy = 0;
      const width = (name) => {
        var _a;
        return ((_a = side(name)) == null ? void 0 : _a.offsetWidth) || 0;
      };
      const paint = (lx, animate) => {
        x = lx;
        clearTimeout(tidy);
        row.style.setProperty("--xz-swipe-x", `${H3.isRtl(row) ? -lx : lx}px`);
        row.style.setProperty("--xz-swipe-ease", animate ? slow() : "none");
        if (lx) row.dataset.xzSwiping = lx > 0 ? "start" : "end";
        else tidy = setTimeout(() => !x && (row.dataset.xzSwiping = ""), animate && H3.motionOn() ? 260 : 0);
      };
      const settle = (name, quiet) => {
        const was = shown;
        shown = name || "";
        paint(name === "start" ? width("start") : name === "end" ? -width("end") : 0, true);
        if (name) {
          if (openRow && openRow !== row) openRow.xzSwipe.close();
          openRow = row;
        } else if (openRow === row) openRow = null;
        if (!quiet && was !== shown) H3.fire(row, "xz:swipe", { side: name || "" });
      };
      row.xzSwipe = { open: (name) => settle(name), close: () => settle("") };
      row.addEventListener("pointerdown", (e) => {
        if (!e.isPrimary || e.button !== 0 || e.target.closest(".xz-swipe__actions")) return;
        start = { px: e.clientX, py: e.clientY, from: x, id: e.pointerId, on: false };
        dragged = false;
      });
      row.addEventListener("pointermove", (e) => {
        if (!start || e.pointerId !== start.id) return;
        const dx = e.clientX - start.px;
        const dy = e.clientY - start.py;
        if (!start.on) {
          if (row.closest(".xz-pull.is-pulling")) return void (start = null);
          if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return void (start = null);
          if (Math.abs(dx) < 8) return;
          start.on = dragged = true;
          row.setPointerCapture(e.pointerId);
          row.classList.add("is-dragging");
        }
        let lx = start.from + (H3.isRtl(row) ? -dx : dx);
        const room = lx > 0 ? side("start") ? row.offsetWidth : 0 : side("end") ? row.offsetWidth : 0;
        const stop = lx > 0 ? width("start") : width("end");
        const over = Math.abs(lx) - stop;
        if (!room) lx = Math.sign(lx) * Math.min(24, Math.abs(lx) / 4);
        else if (over > 0 && !row.querySelector(`.xz-swipe__actions[data-side="${lx > 0 ? "start" : "end"}"] [data-xz-swipe-full]`)) lx = Math.sign(lx) * (stop + over / 3);
        paint(lx, false);
      });
      const end = (e) => {
        if (!start || e.pointerId !== start.id) return;
        const was = start.on;
        start = null;
        row.classList.remove("is-dragging");
        if (!was) return;
        const name = x > 0 ? "start" : x < 0 ? "end" : "";
        const full = name && side(name).querySelector("[data-xz-swipe-full]");
        if (full && Math.abs(x) > row.offsetWidth * 0.6) {
          paint(Math.sign(x) * row.offsetWidth, true);
          setTimeout(() => {
            full.click();
            settle("", true);
          }, H3.motionOn() ? 180 : 0);
        } else settle(name && Math.abs(x) > width(name) / 2 ? name : "");
      };
      row.addEventListener("pointerup", end);
      row.addEventListener("pointercancel", end);
      row.addEventListener(
        "click",
        (e) => {
          if (dragged) {
            dragged = false;
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          if (e.target.closest(".xz-swipe__action")) setTimeout(() => settle(""), 0);
          else if (x) {
            e.preventDefault();
            settle("");
          }
        },
        true
      );
      row.addEventListener("focusin", (e) => {
        const box = e.target.closest(".xz-swipe__actions");
        if (box) settle(box.dataset.side);
      });
      row.addEventListener("focusout", (e) => !row.contains(e.relatedTarget) && x && settle(""));
      row.addEventListener("keydown", (e) => {
        var _a, _b;
        if (e.key === "Escape" && x) {
          e.stopPropagation();
          settle("");
          (_b = (_a = row.querySelector("a, button:not(.xz-swipe__action)") || row).focus) == null ? void 0 : _b.call(_a);
        }
      });
    }
    if (!watching) {
      watching = true;
      document.addEventListener("pointerdown", (e) => openRow && !openRow.contains(e.target) && openRow.xzSwipe.close(), true);
      document.addEventListener("click", (e) => {
        var _a;
        const btn = e.target.closest("[data-xz-pull-refresh]");
        const sel = btn == null ? void 0 : btn.getAttribute("data-xz-pull-refresh");
        const box = btn && (sel && document.querySelector(sel) || btn.closest("[data-xz-pull]"));
        (_a = box == null ? void 0 : box.xzPull) == null ? void 0 : _a.refresh();
      });
    }
    for (const box of $$("[data-xz-pull]", root)) {
      if (ready(box, "Pull")) continue;
      box.classList.add("xz-pull");
      const bar = document.createElement("div");
      bar.className = "xz-pull__status";
      bar.innerHTML = `<span class="xz-pull__icon">${H3.icon("arrow-down", { size: "sm" })}</span><span class="xz-pull__text" role="status"></span>`;
      box.prepend(bar);
      const text = bar.lastChild;
      const words = { pull: box.dataset.xzPullText || "Pull to refresh", let: "Let go to refresh", busy: "Refreshing\u2026", done: "Up to date" };
      const far = 64;
      let pulled = 0;
      let busy = false;
      let from = null;
      const show = (d, animate) => {
        pulled = d;
        box.style.setProperty("--xz-pull", `${d}px`);
        box.style.setProperty("--xz-pull-ease", animate ? slow() : "none");
        box.classList.toggle("is-ready", d >= far && !busy);
        if (!busy && d) text.textContent = d >= far ? words.let : words.pull;
      };
      const top = () => {
        var _a;
        return box.scrollHeight > box.clientHeight && getComputedStyle(box).overflowY !== "visible" ? box.scrollTop <= 0 : (((_a = document.scrollingElement) == null ? void 0 : _a.scrollTop) || 0) <= 0;
      };
      const refresh = async () => {
        if (busy) return;
        busy = true;
        box.classList.remove("is-ready");
        box.classList.add("is-busy");
        box.setAttribute("aria-busy", "true");
        text.textContent = words.busy;
        show(far, true);
        const waits = [];
        H3.fire(box, "xz:refresh", { waitUntil: (p) => waits.push(p) });
        await Promise.allSettled([...waits, new Promise((r) => setTimeout(r, waits.length ? 400 : 900))]);
        busy = false;
        box.classList.remove("is-busy");
        box.removeAttribute("aria-busy");
        text.textContent = words.done;
        show(0, true);
      };
      box.xzPull = { refresh };
      const begin = (y) => {
        from = !busy && top() ? y : null;
      };
      const move = (y, e) => {
        if (from === null || box.querySelector(".xz-swipe.is-dragging")) return;
        const dy = y - from;
        if (dy <= 0) return pulled && show(0, false);
        if (!top()) return void (from = null);
        if (e.cancelable) e.preventDefault();
        box.classList.add("is-pulling");
        show(Math.min(far * 1.6, dy * 0.5), false);
      };
      const stop = () => {
        if (from === null) return;
        from = null;
        box.classList.remove("is-pulling");
        if (pulled >= far) refresh();
        else if (pulled) show(0, true);
      };
      box.addEventListener("touchstart", (e) => e.touches.length === 1 && begin(e.touches[0].clientY), { passive: true });
      box.addEventListener("touchmove", (e) => move(e.touches[0].clientY, e), { passive: false });
      box.addEventListener("touchend", stop);
      box.addEventListener("touchcancel", stop);
      box.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a, button, input, select, textarea, label")) return;
        begin(e.clientY);
        const up = () => {
          removeEventListener("pointermove", mm);
          stop();
        };
        const mm = (ev) => move(ev.clientY, ev);
        addEventListener("pointermove", mm);
        addEventListener("pointerup", up, { once: true });
      });
    }
  }

  // src/js/apps/index.js
  var plugin = {
    name: "apps",
    init(root, helpers) {
      initChats(root, helpers);
      initAi(root, helpers);
      initQuizzes(root, helpers);
      initCalendars(root, helpers);
      initTrees(root, helpers);
      initEditors(root, helpers);
      initLearning(root, helpers);
      initTouch(root, helpers);
    }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
