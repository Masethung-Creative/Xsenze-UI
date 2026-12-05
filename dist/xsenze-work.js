/*! Xsenze UI Kit Work v0.15.0 | MIT */
var XsenzeWork = (() => {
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

  // src/js/work/index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default,
    work: () => plugin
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
  var clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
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

  // src/js/format.js
  var LOCALE = "en-IN";
  var toDate = (d) => d instanceof Date ? d : new Date(d);
  var trim = (n, digits) => String(Number(n.toFixed(digits)));
  function number(value, { decimals } = {}) {
    return new Intl.NumberFormat(LOCALE, decimals === void 0 ? { maximumFractionDigits: 2 } : { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
  }
  function compact(value, { digits = 2 } = {}) {
    const abs = Math.abs(value);
    const sign = value < 0 ? "\u2212" : "";
    if (abs >= 1e7) return `${sign}${trim(abs / 1e7, digits)} Cr`;
    if (abs >= 1e5) return `${sign}${trim(abs / 1e5, digits)} L`;
    return `${sign}${number(abs, { decimals: 0 })}`;
  }
  function inrCompact(value, options) {
    const sign = value < 0 ? "\u2212" : "";
    return `${sign}\u20B9${compact(Math.abs(value), options)}`;
  }
  function date(value) {
    return new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", year: "numeric" }).format(toDate(value));
  }

  // src/js/work/sum.js
  function initSums(root) {
    var _a;
    for (const el of $$("[data-xz-sum]", root)) {
      if (ready(el, "Sum")) continue;
      const sel = el.getAttribute("data-xz-sum");
      const key = el.getAttribute("data-xz-sum-key") || "points";
      const max = Number(el.getAttribute("data-xz-sum-max")) || 0;
      const unit = el.getAttribute("data-xz-sum-unit") || key;
      const value = el.querySelector(".xz-capacity__value") || (el.children.length ? null : el);
      const bar = el.querySelector(".xz-capacity__bar");
      if (bar && max) {
        bar.setAttribute("role", "meter");
        bar.setAttribute("aria-valuemin", "0");
        bar.setAttribute("aria-valuemax", String(max));
        if (!bar.hasAttribute("aria-label") && !bar.hasAttribute("aria-labelledby")) bar.setAttribute("aria-label", ((_a = el.querySelector(".xz-capacity__label")) == null ? void 0 : _a.textContent.trim()) || "Load");
      }
      const lists = () => $$(sel);
      const read = (item) => {
        var _a2, _b;
        const v = (_b = item.getAttribute(`data-${key}`)) != null ? _b : (_a2 = item.querySelector(`[data-${key}]`)) == null ? void 0 : _a2.getAttribute(`data-${key}`);
        const input = item.querySelector(`input[name$="${key}"], input[data-xz-sum-input]`);
        return Number((input ? input.value : v) || 0) || 0;
      };
      let last = null;
      const count = () => {
        const items = lists().flatMap((l) => [...l.children].filter((c) => !c.classList.contains("xz-sortable__ghost")));
        const total = items.reduce((s, it) => s + read(it), 0);
        if (total === last) return;
        last = total;
        const over = max > 0 && total > max;
        el.classList.toggle("is-over", over);
        el.style.setProperty("--xz-fill", `${max ? Math.min(100, total / max * 100) : 0}%`);
        if (bar && max) {
          bar.setAttribute("aria-valuenow", String(total));
          bar.setAttribute("aria-valuetext", `${number(total)} of ${number(max)} ${unit}${over ? ", over the limit" : ""}`);
        }
        if (value) value.textContent = max ? `${number(total)} of ${number(max)} ${unit}${over ? ` \xB7 ${number(total - max)} over` : ""}` : `${number(total)} ${unit}`;
        fire(el, "xz:sum", { total, max, over });
      };
      const mo = new MutationObserver(count);
      const watchLists = () => lists().forEach((l) => mo.observe(l, { childList: true, subtree: true, attributes: true, attributeFilter: [`data-${key}`] }));
      watchLists();
      document.addEventListener("input", (e) => lists().some((l) => l.contains(e.target)) && count());
      count();
      el.xzSum = { count: () => (last = null, count()) };
    }
  }

  // src/js/work/task.js
  var initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  function initTasks(root) {
    for (const task of $$("[data-xz-task]", root)) {
      if (ready(task, "Task")) continue;
      task.classList.add("xz-task");
      const me = task.getAttribute("data-xz-task-me") || "You";
      const list = $(".xz-task__subtasks", task);
      const countEl = $(".xz-task__count", task);
      const bar = $(".xz-task__progress", task);
      const history = $(".xz-task__history", task);
      if (bar) {
        bar.setAttribute("role", "progressbar");
        bar.setAttribute("aria-valuemin", "0");
        bar.setAttribute("aria-valuemax", "100");
        if (!bar.hasAttribute("aria-label")) bar.setAttribute("aria-label", "Sub-tasks done");
      }
      const tally = () => {
        var _a;
        if (!list) return;
        const boxes = $$('input[type="checkbox"]', list);
        const done = boxes.filter((b) => b.checked).length;
        const pct = boxes.length ? Math.round(done / boxes.length * 100) : 0;
        if (countEl) countEl.textContent = `${done} of ${boxes.length} done`;
        if (bar) {
          bar.style.setProperty("--xz-progress", `${pct}%`);
          bar.setAttribute("aria-valuenow", String(pct));
          bar.classList.toggle("xz-progress--success", boxes.length > 0 && done === boxes.length);
        }
        for (const b of boxes) (_a = b.closest("li")) == null ? void 0 : _a.classList.toggle("is-done", b.checked);
      };
      const log = (html) => {
        if (!history) return;
        const li = document.createElement("li");
        li.innerHTML = `<span class="xz-avatar xz-avatar--xs xz-avatar--round" aria-hidden="true">${esc(initials(me))}</span><span>${html} <time datetime="${(/* @__PURE__ */ new Date()).toISOString()}">just now</time></span>`;
        history.prepend(li);
      };
      const tone = () => {
        var _a;
        const sel = $(".xz-task__status select", task);
        const t = ((_a = sel == null ? void 0 : sel.selectedOptions[0]) == null ? void 0 : _a.getAttribute("data-tone")) || "";
        if (sel) sel.closest(".xz-task__status").setAttribute("data-tone", t);
      };
      tone();
      const labelOf = (field) => {
        var _a, _b, _c;
        return ((_b = (_a = field.closest(".xz-task__prop, .xz-field")) == null ? void 0 : _a.querySelector("dt, .xz-label")) == null ? void 0 : _b.textContent.trim()) || field.getAttribute("aria-label") || ((_c = document.querySelector(`label[for="${CSS.escape(field.id || "")}"]`)) == null ? void 0 : _c.textContent.trim()) || field.name;
      };
      const textOf = (field) => {
        if (field.tagName === "SELECT") return [...field.selectedOptions].map((o) => o.textContent.trim()).join(", ") || "nothing";
        if (field.type === "date" && field.value) return date(field.value);
        return field.value.trim() || "nothing";
      };
      task.addEventListener("change", (e) => {
        var _a;
        const f = e.target;
        if ((list == null ? void 0 : list.contains(f)) && f.type === "checkbox") {
          tally();
          const name = ((_a = f.closest("label")) == null ? void 0 : _a.textContent.trim()) || "a sub-task";
          log(`${f.checked ? "finished" : "opened again"} <b>${esc(name)}</b>`);
          fire(task, "xz:task", { field: "subtask", label: name, value: f.checked, text: name });
          return;
        }
        if (!f.name || f.closest(".xz-task__comment, .xz-task__add")) return;
        if (f.closest(".xz-task__status")) tone();
        const label = labelOf(f);
        const text = textOf(f);
        log(f.classList.contains("xz-task__title") ? `renamed the task to <b>${esc(text)}</b>` : `changed <b>${esc(label)}</b> to <b>${esc(text)}</b>`);
        fire(task, "xz:task", { field: f.name, label, value: f.multiple ? [...f.selectedOptions].map((o) => o.value) : f.value, text });
      });
      const addSubtask = (text) => {
        if (!list || !text.trim()) return null;
        const li = document.createElement("li");
        const name = list.getAttribute("data-name") || "subtasks[]";
        li.innerHTML = `<label class="xz-check"><input type="checkbox" name="${esc(name)}" value="${esc(text.trim())}"><span>${esc(text.trim())}</span></label>`;
        list.append(li);
        tally();
        log(`added the sub-task <b>${esc(text.trim())}</b>`);
        fire(task, "xz:task", { field: "subtask", label: text.trim(), value: "added", text: text.trim() });
        return li;
      };
      const add = $(".xz-task__add", task);
      const addInput = add && $("input", add);
      const onAdd = (e) => {
        e.preventDefault();
        if (addSubtask(addInput.value)) addInput.value = "";
      };
      if ((add == null ? void 0 : add.tagName) === "FORM") add.addEventListener("submit", onAdd);
      else addInput == null ? void 0 : addInput.addEventListener("keydown", (e) => e.key === "Enter" && !e.isComposing && onAdd(e));
      const comment = $(".xz-task__comment", task);
      const thread = $(".xz-task__comments", task);
      comment == null ? void 0 : comment.addEventListener("submit", (e) => {
        const box = $('textarea, input[type="text"]', comment);
        const text = box == null ? void 0 : box.value.trim();
        if (!text) return e.preventDefault();
        if (comment.getAttribute("action")) return;
        e.preventDefault();
        if (!fire(task, "xz:comment", { text }, true) || !thread) return;
        const li = document.createElement("li");
        li.className = "xz-task__note";
        li.innerHTML = `<span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">${esc(initials(me))}</span><div><p class="xz-task__note-head"><b>${esc(me)}</b> <time datetime="${(/* @__PURE__ */ new Date()).toISOString()}">just now</time></p><p>${esc(text).replace(/\n/g, "<br>")}</p></div>`;
        thread.append(li);
        box.value = "";
        box.dispatchEvent(new Event("input", { bubbles: true }));
        log("left a comment");
      });
      tally();
      task.xzTask = { log: (text) => log(esc(text)), addSubtask };
    }
  }

  // src/js/work/okr.js
  var show = (v, fmt, unit) => {
    if (fmt === "inr") return inrCompact(v);
    if (fmt === "percent") return `${number(v)}%`;
    return `${number(v)}${unit ? ` ${unit}` : ""}`;
  };
  function initOkrs(root) {
    for (const goal of $$("[data-xz-okr]", root)) {
      if (ready(goal, "Okr")) continue;
      goal.classList.add("xz-okr");
      const results = $$(".xz-okr__kr", goal);
      const scoreEl = $(".xz-okr__score", goal);
      const paint = (kr) => {
        var _a;
        const start = Number(kr.getAttribute("data-start")) || 0;
        const target = Number(kr.getAttribute("data-target"));
        const input = $(".xz-okr__input", kr);
        const value = input && input.value !== "" ? Number(input.value) : Number(kr.getAttribute("data-value")) || 0;
        const fmt = kr.getAttribute("data-format") || "number";
        const unit = kr.getAttribute("data-unit") || "";
        const pct = target === start ? 1 : clamp((value - start) / (target - start));
        kr.style.setProperty("--xz-progress", `${Math.round(pct * 100)}%`);
        kr.setAttribute("data-tone", pct >= 0.7 ? "success" : pct >= 0.4 ? "warning" : "danger");
        const bar = $(".xz-progress", kr);
        if (bar) {
          bar.setAttribute("role", "progressbar");
          bar.setAttribute("aria-valuemin", "0");
          bar.setAttribute("aria-valuemax", "100");
          bar.setAttribute("aria-valuenow", String(Math.round(pct * 100)));
          bar.setAttribute("aria-label", ((_a = $(".xz-okr__name", kr)) == null ? void 0 : _a.textContent.trim()) || "Key result");
          bar.style.setProperty("--xz-progress", `${Math.round(pct * 100)}%`);
        }
        const words = $(".xz-okr__value", kr);
        if (words) words.textContent = target >= start ? `${show(value, fmt, "")} of ${show(target, fmt, unit)}` : `${show(value, fmt, unit)}, aiming for ${show(target, fmt, "")}`;
        kr.xzPct = pct;
        return pct;
      };
      const score = () => {
        const pcts = results.map(paint);
        const s = pcts.length ? pcts.reduce((a, b) => a + b, 0) / pcts.length : 0;
        const tone = s >= 0.7 ? "success" : s >= 0.4 ? "warning" : "danger";
        goal.setAttribute("data-tone", tone);
        goal.style.setProperty("--xz-score", `${Math.round(s * 100)}%`);
        if (scoreEl) {
          scoreEl.textContent = `${Math.round(s * 100)}%`;
          scoreEl.setAttribute("aria-label", `Score ${Math.round(s * 100)}%, ${tone === "success" ? "on track" : tone === "warning" ? "at risk" : "behind"}`);
        }
        const state = $(".xz-okr__state", goal);
        if (state) state.textContent = tone === "success" ? "On track" : tone === "warning" ? "At risk" : "Behind";
        return s;
      };
      goal.addEventListener("input", (e) => {
        const kr = e.target.closest(".xz-okr__kr");
        if (!kr || !e.target.matches(".xz-okr__input")) return;
        score();
        fire(goal, "xz:checkin", { result: kr, value: Number(e.target.value), pct: kr.xzPct });
      });
      score();
      goal.xzOkr = { score };
    }
  }

  // src/js/work/index.js
  var plugin = {
    name: "work",
    init(root) {
      initTasks(root);
      initSums(root);
      initOkrs(root);
    }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
