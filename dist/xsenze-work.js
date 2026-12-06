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
  function perFrame(fn) {
    let frame = 0;
    return () => {
      if (!frame) frame = requestAnimationFrame(() => (frame = 0, fn()));
    };
  }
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
  var composing = (e) => e.isComposing || e.keyCode === 229;

  // src/js/format.js
  var LOCALE = "en-IN";
  var toDate = (d) => d instanceof Date ? d : new Date(d);
  var trim = (n, digits) => String(Number(n.toFixed(digits)));
  function number(value, { decimals } = {}) {
    return new Intl.NumberFormat(LOCALE, decimals === void 0 ? { maximumFractionDigits: 2 } : { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
  }
  function inr(value, { decimals } = {}) {
    const hasPaise = Math.round(value * 100) % 100 !== 0;
    const d = decimals != null ? decimals : hasPaise ? 2 : 0;
    const sign = value < 0 ? "\u2212" : "";
    return `${sign}\u20B9${number(Math.abs(value), { decimals: d })}`;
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
  function dateTime(value) {
    return new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).format(toDate(value));
  }
  function time(value) {
    return new Intl.DateTimeFormat(LOCALE, { hour: "numeric", minute: "2-digit", hour12: true }).format(toDate(value));
  }
  function relative(value, now = /* @__PURE__ */ new Date()) {
    const diff = (toDate(value) - toDate(now)) / 1e3;
    const rtf = new Intl.RelativeTimeFormat(LOCALE, { numeric: "auto" });
    for (const [unitName, seconds] of [["year", 31536e3], ["month", 2592e3], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]]) {
      if (Math.abs(diff) >= seconds) return rtf.format(Math.round(diff / seconds), unitName);
    }
    return "just now";
  }
  function parse(value) {
    if (typeof value === "number") return value;
    const s = String(value != null ? value : "").trim();
    const m = s.replace(/,/g, "").match(/([−-]?)\s*[₹$]?\s*(\d+(?:\.\d+)?|\.\d+)\s*(cr|crore|l|lakh|lac|k|%)?/i);
    if (!m) return NaN;
    const scale = { cr: 1e7, crore: 1e7, l: 1e5, lakh: 1e5, lac: 1e5, k: 1e3, "%": 0.01 }[(m[3] || "").toLowerCase()] || 1;
    const sign = m[1] || /^[−-]/.test(s) ? -1 : 1;
    return sign * Number(m[2]) * scale;
  }
  function phone(value) {
    const digits = String(value).replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
    return digits.length === 10 ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : String(value);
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
      const money = el.getAttribute("data-xz-sum-format") === "inr";
      const show2 = (v) => money ? inr(v) : number(v);
      const tail = money ? "" : ` ${unit}`;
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
        const input = item.querySelector(`input[name$="${key}"], input[name$="${key}]"], input[name$="${key}[]"], input[data-xz-sum-input]`);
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
          bar.setAttribute("aria-valuetext", `${show2(total)} of ${show2(max)}${tail}${over ? ", over the limit" : ""}`);
        }
        if (value) value.textContent = max ? `${show2(total)} of ${show2(max)}${tail}${over ? ` \xB7 ${show2(total - max)} over` : ""}` : `${show2(total)}${tail}`;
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
        const text2 = textOf(f);
        log(f.classList.contains("xz-task__title") ? `renamed the task to <b>${esc(text2)}</b>` : `changed <b>${esc(label)}</b> to <b>${esc(text2)}</b>`);
        fire(task, "xz:task", { field: f.name, label, value: f.multiple ? [...f.selectedOptions].map((o) => o.value) : f.value, text: text2 });
      });
      const addSubtask = (text2) => {
        if (!list || !text2.trim()) return null;
        const li = document.createElement("li");
        const name = list.getAttribute("data-name") || "subtasks[]";
        li.innerHTML = `<label class="xz-check"><input type="checkbox" name="${esc(name)}" value="${esc(text2.trim())}"><span>${esc(text2.trim())}</span></label>`;
        list.append(li);
        tally();
        log(`added the sub-task <b>${esc(text2.trim())}</b>`);
        fire(task, "xz:task", { field: "subtask", label: text2.trim(), value: "added", text: text2.trim() });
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
        const text2 = box == null ? void 0 : box.value.trim();
        if (!text2) return e.preventDefault();
        if (comment.getAttribute("action")) return;
        e.preventDefault();
        if (!fire(task, "xz:comment", { text: text2 }, true) || !thread) return;
        const li = document.createElement("li");
        li.className = "xz-task__note";
        li.innerHTML = `<span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">${esc(initials(me))}</span><div><p class="xz-task__note-head"><b>${esc(me)}</b> <time datetime="${(/* @__PURE__ */ new Date()).toISOString()}">just now</time></p><p>${esc(text2).replace(/\n/g, "<br>")}</p></div>`;
        thread.append(li);
        box.value = "";
        box.dispatchEvent(new Event("input", { bubbles: true }));
        log("left a comment");
      });
      tally();
      task.xzTask = { log: (text2) => log(esc(text2)), addSubtask };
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
        const words3 = $(".xz-okr__value", kr);
        if (words3) words3.textContent = target >= start ? `${show(value, fmt, "")} of ${show(target, fmt, unit)}` : `${show(value, fmt, unit)}, aiming for ${show(target, fmt, "")}`;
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

  // src/js/work/timesheet.js
  function hours(text2) {
    const s = String(text2 || "").trim().toLowerCase().replace(",", ".");
    if (!s) return 0;
    let m = s.match(/^(\d{1,2}):([0-5]?\d)$/);
    if (m) return Number(m[1]) + Number(m[2]) / 60;
    m = s.match(/^(?:(\d+(?:\.\d+)?)\s*h(?:rs?|ours?)?)?\s*(?:(\d+)\s*m(?:in(?:utes?)?)?)?$/);
    if (m && (m[1] || m[2])) return Number(m[1] || 0) + Number(m[2] || 0) / 60;
    return /^\d+(?:\.\d+)?$/.test(s) ? Number(s) : NaN;
  }
  function clock(h, decimal = false) {
    if (decimal) return number(Math.round(h * 100) / 100);
    const mins2 = Math.round(h * 60);
    return `${Math.floor(mins2 / 60)}:${String(mins2 % 60).padStart(2, "0")}`;
  }
  function initTimesheets(root) {
    var _a, _b, _c, _d;
    for (const table of $$("[data-xz-timesheet]", root)) {
      if (ready(table, "Timesheet")) continue;
      table.classList.add("xz-timesheet");
      const decimal = table.getAttribute("data-xz-timesheet") === "decimal";
      const dayMax = Number(table.getAttribute("data-day-max")) || 24;
      const week = Number(table.getAttribute("data-week")) || 0;
      const rows = () => $$("tbody tr", table).filter((tr) => $(".xz-timesheet__cell", tr));
      const cellsOf = (tr) => $$(".xz-timesheet__cell", tr);
      const heads = $$("thead th", table).slice(1).map((th) => th.textContent.trim().replace(/\s+/g, " "));
      for (const tr of rows()) {
        const name = ((_b = (_a = $("th", tr)) == null ? void 0 : _a.childNodes[0]) == null ? void 0 : _b.textContent.trim()) || ((_c = $("th", tr)) == null ? void 0 : _c.textContent.trim()) || "Work";
        cellsOf(tr).forEach((input, i) => {
          if (!input.hasAttribute("aria-label") && !input.hasAttribute("aria-labelledby")) input.setAttribute("aria-label", `${name}, ${heads[i] || `day ${i + 1}`}`);
          input.setAttribute("inputmode", "decimal");
          input.setAttribute("autocomplete", "off");
        });
      }
      const live = document.createElement("p");
      live.className = "xz-sr-only";
      live.setAttribute("aria-live", "polite");
      table.after(live);
      let last = "";
      const sum = () => {
        const days = [];
        const perRow = rows().map((tr) => {
          let t = 0;
          cellsOf(tr).forEach((input, i) => {
            const h = hours(input.value);
            const bad = Number.isNaN(h) || h > dayMax;
            if (bad) input.setAttribute("aria-invalid", "true");
            else input.removeAttribute("aria-invalid");
            const v = bad ? 0 : h;
            t += v;
            days[i] = (days[i] || 0) + v;
          });
          const cell = $(".xz-timesheet__total", tr);
          if (cell) cell.textContent = clock(t, decimal);
          return t;
        });
        const total = perRow.reduce((a, b) => a + b, 0);
        for (const td of $$("tfoot [data-day]", table)) {
          const d = days[Number(td.getAttribute("data-day"))] || 0;
          td.textContent = d ? clock(d, decimal) : "\u2013";
          td.classList.toggle("is-over", d > dayMax);
        }
        const scope = table.closest("form, section, .xz-card") || table.parentElement;
        for (const w of /* @__PURE__ */ new Set([...$$(".xz-timesheet__week", table), ...$$(".xz-timesheet__week", scope)])) {
          const inTable = table.contains(w);
          w.textContent = week && !inTable ? `${clock(total, decimal)} of ${clock(week, decimal)}` : clock(total, decimal);
          w.classList.toggle("is-short", week > 0 && total < week);
        }
        scope.style.setProperty("--xz-fill", `${week ? Math.min(100, total / week * 100) : 0}%`);
        const key = `${total}|${days.join()}`;
        if (key !== last) {
          last = key;
          fire(table, "xz:timesheet", { total, days, rows: perRow });
        }
        return total;
      };
      table.addEventListener("focusout", (e) => {
        const input = e.target.closest(".xz-timesheet__cell");
        if (!input || input.readOnly) return;
        const h = hours(input.value);
        if (!Number.isNaN(h)) input.value = h ? clock(h, decimal) : "";
      });
      table.addEventListener("input", (e) => e.target.closest(".xz-timesheet__cell") && sum());
      table.addEventListener("keydown", (e) => {
        const input = e.target.closest(".xz-timesheet__cell");
        if (!input || composing(e) || e.altKey || e.ctrlKey || e.metaKey) return;
        const all = rows();
        const tr = input.closest("tr");
        const r = all.indexOf(tr);
        const c = cellsOf(tr).indexOf(input);
        const len = input.value.length;
        const allSelected = input.selectionStart === 0 && input.selectionEnd === len;
        const rtl = getComputedStyle(table).direction === "rtl";
        let to = null;
        if (e.key === "ArrowUp") to = [r - 1, c];
        else if (e.key === "ArrowDown" || e.key === "Enter" && !e.shiftKey) to = [r + 1, c];
        else if (e.key === "Enter" && e.shiftKey) to = [r - 1, c];
        else if (e.key === (rtl ? "ArrowRight" : "ArrowLeft") && (allSelected || input.selectionStart === 0)) to = [r, c - 1];
        else if (e.key === (rtl ? "ArrowLeft" : "ArrowRight") && (allSelected || input.selectionEnd === len)) to = [r, c + 1];
        if (!to) return;
        const next = all[to[0]] && cellsOf(all[to[0]])[to[1]];
        if (e.key === "Enter") e.preventDefault();
        if (!next) return;
        e.preventDefault();
        next.focus();
        next.select();
      });
      const copyLast = () => {
        let n = 0;
        for (const input of $$(".xz-timesheet__cell", table)) {
          const v = input.getAttribute("data-last");
          if (v && !input.value && !input.readOnly) {
            input.value = clock(hours(v), decimal);
            n++;
          }
        }
        sum();
        live.textContent = n ? `Filled ${n} ${n === 1 ? "cell" : "cells"} from last week.` : "Nothing to copy: the cells already have hours.";
        return n;
      };
      for (const b of $$("[data-xz-timesheet-copy]")) {
        const sel = b.getAttribute("data-xz-timesheet-copy");
        if (sel ? document.querySelector(sel) === table : (_d = table.closest("form, section, .xz-card")) == null ? void 0 : _d.contains(b)) b.addEventListener("click", copyLast);
      }
      const lock = (on) => {
        table.setAttribute("data-state", on ? "submitted" : "draft");
        for (const input of $$(".xz-timesheet__cell", table)) input.readOnly = on;
      };
      if (table.getAttribute("data-state") === "submitted") lock(true);
      const value = () => rows().map((tr) => {
        var _a2;
        return { row: tr.getAttribute("data-row") || ((_a2 = $("th", tr)) == null ? void 0 : _a2.textContent.trim()), hours: cellsOf(tr).map((i) => hours(i.value) || 0) };
      });
      table.xzTimesheet = { total: sum, copyLast, lock, value };
      sum();
    }
  }

  // src/js/work/tracker.js
  var pad = (n) => String(n).padStart(2, "0");
  var hms = (s) => `${Math.floor(s / 3600)}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
  var words = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.round(s % 3600 / 60);
    if (!h && !m) return `${s} s`;
    return [h ? `${h} h` : "", m ? `${m} min` : ""].filter(Boolean).join(" ");
  };
  function initTrackers(root) {
    for (const box of $$("[data-xz-tracker]", root)) {
      if (ready(box, "Tracker")) continue;
      box.classList.add("xz-tracker");
      const key = `xz-tracker:${box.getAttribute("data-xz-tracker") || box.id || "main"}`;
      const task = $(".xz-tracker__task", box);
      const project = $(".xz-tracker__project", box);
      const clockEl = $(".xz-tracker__clock", box);
      const toggle = $(".xz-tracker__toggle", box);
      const list = $(".xz-tracker__entries", box);
      const totalEl = $(".xz-tracker__total", box);
      if (clockEl) {
        clockEl.setAttribute("role", "timer");
        clockEl.setAttribute("aria-live", "off");
      }
      const live = document.createElement("p");
      live.className = "xz-sr-only";
      live.setAttribute("aria-live", "polite");
      box.append(live);
      let run2 = store.get(key);
      let tick2 = 0;
      const projectInfo = (value) => {
        const opt = project && [...project.options].find((o) => o.value === value);
        return { label: opt ? opt.textContent.trim() : value || "", color: (opt == null ? void 0 : opt.getAttribute("data-color")) || "" };
      };
      const listed = () => list ? $$(":scope > li", list).reduce((s, li) => s + (Number(li.getAttribute("data-seconds")) || 0), 0) : 0;
      const paint = () => {
        const now = Date.now();
        const secs = run2 ? Math.max(0, Math.floor((now - run2.start) / 1e3)) : 0;
        if (clockEl) clockEl.textContent = hms(secs);
        if (totalEl) totalEl.textContent = words(listed() + secs);
      };
      const setUi = () => {
        var _a;
        const on = Boolean(run2);
        box.classList.toggle("is-running", on);
        if (toggle) {
          toggle.setAttribute("aria-pressed", String(on));
          const label = $(".xz-tracker__label", toggle) || toggle;
          if (!$(".xz-tracker__label", toggle)) toggle.setAttribute("aria-label", on ? "Stop timer" : "Start timer");
          else label.textContent = on ? "Stop" : "Start";
          const icon = $("[data-xz-icon], .xz-icon", toggle);
          if (icon && ((_a = window.Xsenze) == null ? void 0 : _a.icon)) icon.outerHTML = window.Xsenze.icon(on ? "square" : "play", { size: "sm" });
        }
        if (task && on) task.value = run2.task || "";
        if (project && on && run2.project) project.value = run2.project;
        clearInterval(tick2);
        if (on) tick2 = setInterval(paint, 1e3);
        paint();
      };
      const start = (t = task == null ? void 0 : task.value.trim(), p = project == null ? void 0 : project.value) => {
        if (run2) stop();
        run2 = { start: Date.now(), task: t || "No description", project: p || "" };
        store.set(key, run2);
        setUi();
        live.textContent = `Timer started for ${run2.task}.`;
        fire(box, "xz:tracker", { state: "start", task: run2.task, project: run2.project, start: new Date(run2.start) });
      };
      const stop = () => {
        var _a, _b;
        if (!run2) return null;
        const end = Date.now();
        const seconds = Math.max(1, Math.round((end - run2.start) / 1e3));
        const detail = { state: "stop", task: run2.task, project: run2.project, start: new Date(run2.start), end: new Date(end), seconds };
        const was = run2;
        run2 = null;
        store.remove(key);
        if (fire(box, "xz:tracker", detail, true) && list) {
          const p = projectInfo(was.project);
          const li = document.createElement("li");
          li.setAttribute("data-seconds", String(seconds));
          li.className = "is-new";
          li.innerHTML = `<span class="xz-tracker__what"><span class="xz-tracker__name">${esc(was.task)}</span>${p.label ? `<span class="xz-tracker__tag"${p.color ? ` style="--_c: var(--xz-${esc(p.color)})"` : ""}>${esc(p.label)}</span>` : ""}</span><span class="xz-tracker__when">${esc(time(was.start))} to ${esc(time(end))}</span><span class="xz-tracker__length">${esc(words(seconds))}</span><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-tracker__again" type="button" aria-label="Start ${esc(was.task)} again"><i data-xz-icon="play" data-size="sm"></i></button>`;
          li.setAttribute("data-task", was.task);
          li.setAttribute("data-project", was.project);
          list.prepend(li);
          (_b = (_a = window.Xsenze) == null ? void 0 : _a.init) == null ? void 0 : _b.call(_a, li);
        }
        if (task) task.value = "";
        setUi();
        live.textContent = `Timer stopped: ${words(seconds)} on ${was.task}.`;
        return detail;
      };
      toggle == null ? void 0 : toggle.addEventListener("click", () => run2 ? stop() : start());
      task == null ? void 0 : task.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !composing(e)) {
          e.preventDefault();
          if (!run2) start();
          else {
            run2.task = task.value.trim() || run2.task;
            store.set(key, run2);
          }
        }
      });
      project == null ? void 0 : project.addEventListener("change", () => {
        if (run2) {
          run2.project = project.value;
          store.set(key, run2);
        }
      });
      list == null ? void 0 : list.addEventListener("click", (e) => {
        var _a;
        const b = e.target.closest(".xz-tracker__again");
        if (!b) return;
        const li = b.closest("li");
        start(li.getAttribute("data-task") || ((_a = $(".xz-tracker__name", li)) == null ? void 0 : _a.textContent.trim()), li.getAttribute("data-project") || "");
        toggle == null ? void 0 : toggle.focus();
      });
      box.xzTracker = {
        start,
        stop,
        get running() {
          return Boolean(run2);
        }
      };
      setUi();
    }
  }

  // src/js/work/permissions.js
  function initPermissions(root) {
    var _a, _b;
    for (const table of $$("[data-xz-permissions]", root)) {
      if (ready(table, "Permissions")) continue;
      table.classList.add("xz-permissions");
      const headCells = $$("thead tr:last-child > *", table);
      const plain = (el) => {
        const c = el.cloneNode(true);
        c.querySelectorAll("small, input, .xz-sr-only").forEach((x) => x.remove());
        return c.textContent.trim().replace(/\s+/g, " ");
      };
      const roles = headCells.slice(1).map((th) => plain($(".xz-permissions__role", th) || th));
      const actionRows = () => $$("tbody tr", table).filter((tr) => !tr.classList.contains("xz-permissions__group"));
      const boxesOf = (tr) => $$('td input[type="checkbox"]', tr);
      const nameOf = (tr) => {
        const el = $(".xz-permissions__name", tr) || $("th", tr);
        return el ? plain(el) : "";
      };
      const keyOf = (tr) => tr.getAttribute("data-key") || nameOf(tr);
      const groupOf = (tr) => {
        const out = [];
        for (let n = tr.nextElementSibling; n && !n.classList.contains("xz-permissions__group"); n = n.nextElementSibling) out.push(n);
        return out;
      };
      for (const tr of actionRows()) {
        boxesOf(tr).forEach((b, i) => {
          if (!b.hasAttribute("aria-label") && !b.hasAttribute("aria-labelledby")) b.setAttribute("aria-label", `${roles[i]}: ${nameOf(tr)}`);
        });
        const rowAll = $(".xz-permissions__row", tr);
        if (rowAll && !rowAll.hasAttribute("aria-label")) rowAll.setAttribute("aria-label", `${nameOf(tr)}, every role`);
      }
      $$("thead .xz-permissions__all", table).forEach((b) => {
        const i = headCells.indexOf(b.closest("th, td")) - 1;
        if (!b.hasAttribute("aria-label")) b.setAttribute("aria-label", `Everything for ${roles[i]}`);
      });
      for (const g of $$(".xz-permissions__group", table)) {
        const label = ((_a = $("th", g)) == null ? void 0 : _a.textContent.trim().replace(/\s+/g, " ")) || "Group";
        $$("td", g).forEach((td, i) => {
          const b = $('input[type="checkbox"]', td);
          if (b && !b.hasAttribute("aria-label")) b.setAttribute("aria-label", `${label} for ${roles[i]}`);
        });
      }
      const start = /* @__PURE__ */ new Map();
      const all = () => actionRows().flatMap(boxesOf);
      all().forEach((b) => start.set(b, b.checked));
      const covers = (sw) => {
        const cell = sw.closest("th, td");
        const tr = sw.closest("tr");
        if (sw.classList.contains("xz-permissions__row")) return boxesOf(tr);
        if (tr.closest("thead")) {
          const i = headCells.indexOf(cell) - 1;
          return actionRows().map((r) => boxesOf(r)[i]).filter(Boolean);
        }
        if (tr.classList.contains("xz-permissions__group")) {
          const i = $$("td", tr).indexOf(cell);
          return groupOf(tr).map((r) => boxesOf(r)[i]).filter(Boolean);
        }
        return [];
      };
      const switches = () => $$('.xz-permissions__all, .xz-permissions__row, .xz-permissions__group td input[type="checkbox"]', table);
      const changesEl = $(".xz-permissions__changes", table.closest("form, section, .xz-card") || table.parentElement);
      const changes = () => all().filter((b) => start.get(b) !== b.checked).length;
      const paint = () => {
        var _a2;
        for (const sw of switches()) {
          const list = covers(sw).filter((b) => !b.disabled);
          const on = list.filter((b) => b.checked).length;
          sw.checked = list.length > 0 && on === list.length;
          sw.indeterminate = on > 0 && on < list.length;
        }
        for (const b of all()) (_a2 = b.closest("td")) == null ? void 0 : _a2.classList.toggle("is-changed", start.get(b) !== b.checked);
        const n = changes();
        if (changesEl) {
          changesEl.textContent = n ? `${n} ${n === 1 ? "change" : "changes"} not saved` : "No changes";
          changesEl.classList.toggle("is-dirty", n > 0);
        }
        table.classList.toggle("is-dirty", n > 0);
      };
      const byKey = () => new Map(actionRows().map((tr) => [keyOf(tr), tr]));
      const follow = (tr, i, on, seen = /* @__PURE__ */ new Set()) => {
        if (seen.has(tr)) return;
        seen.add(tr);
        const map = byKey();
        if (on) {
          for (const k of (tr.getAttribute("data-needs") || "").split(/[\s,]+/).filter(Boolean)) {
            const need = map.get(k);
            const b = need && boxesOf(need)[i];
            if (b && !b.disabled && !b.checked) {
              b.checked = true;
              follow(need, i, true, seen);
            }
          }
        } else {
          const k = keyOf(tr);
          for (const other of actionRows()) {
            if (!(other.getAttribute("data-needs") || "").split(/[\s,]+/).includes(k)) continue;
            const b = boxesOf(other)[i];
            if (b && !b.disabled && b.checked) {
              b.checked = false;
              follow(other, i, false, seen);
            }
          }
        }
      };
      table.addEventListener("change", (e) => {
        const b = e.target;
        if (!(b instanceof HTMLInputElement) || b.type !== "checkbox") return;
        if (switches().includes(b)) {
          for (const x of covers(b)) {
            if (x.disabled || x.checked === b.checked) continue;
            x.checked = b.checked;
            const tr = x.closest("tr");
            follow(tr, boxesOf(tr).indexOf(x), x.checked);
          }
          fire(table, "xz:permissions", { role: null, key: null, on: b.checked, changes: changes() });
        } else {
          const tr = b.closest("tr");
          const i = boxesOf(tr).indexOf(b);
          follow(tr, i, b.checked);
          fire(table, "xz:permissions", { role: roles[i], key: keyOf(tr), on: b.checked, changes: changes() });
        }
        paint();
      });
      const grid = () => $$("tr", table).map((tr) => $$('input[type="checkbox"]', tr)).filter((r) => r.length);
      const focusables = () => grid().flat().filter((b) => !b.disabled);
      let current = focusables().find((b) => b.checked) || focusables()[0];
      const rove = (to) => {
        for (const b of focusables()) b.tabIndex = b === to ? 0 : -1;
        current = to;
      };
      if (current) rove(current);
      table.addEventListener("focusin", (e) => {
        if (e.target instanceof HTMLInputElement && e.target.type === "checkbox" && !e.target.disabled) rove(e.target);
      });
      table.addEventListener("keydown", (e) => {
        if (!(e.target instanceof HTMLInputElement) || e.target.type !== "checkbox") return;
        const g = grid();
        let r = g.findIndex((row) => row.includes(e.target));
        let c = g[r].indexOf(e.target);
        const rtl = getComputedStyle(table).direction === "rtl";
        const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, rtl ? 1 : -1], ArrowRight: [0, rtl ? -1 : 1] }[e.key];
        if (e.key === "Home" || e.key === "End") {
          e.preventDefault();
          const row = g[r].filter((b) => !b.disabled);
          const to = e.key === "Home" ? row[0] : row[row.length - 1];
          if (to) rove(to), to.focus();
          return;
        }
        if (!move) return;
        e.preventDefault();
        const fromEnd = g[r].length - 1 - c;
        for (let step = 0; step < 200; step++) {
          r += move[0];
          c += move[1];
          if (r < 0 || r >= g.length) return;
          if (move[0]) c = g[r].length - 1 - fromEnd;
          if (c < 0 || c >= g[r].length) {
            if (move[0]) continue;
            return;
          }
          const to = g[r][c];
          if (to && !to.disabled) {
            rove(to);
            to.focus();
            return;
          }
        }
      });
      (_b = table.closest("form")) == null ? void 0 : _b.addEventListener("reset", () => setTimeout(paint));
      table.xzPermissions = {
        value: () => Object.fromEntries(roles.map((role, i) => [role, actionRows().filter((tr) => {
          var _a2;
          return (_a2 = boxesOf(tr)[i]) == null ? void 0 : _a2.checked;
        }).map(keyOf)])),
        reset() {
          for (const [b, v] of start) b.checked = v;
          paint();
        },
        save() {
          for (const b of all()) start.set(b, b.checked);
          paint();
        },
        changes
      };
      paint();
    }
  }

  // src/js/work/chain.js
  var LABEL = { approved: "Approved", current: "Needs to decide", waiting: "Waiting", returned: "Sent back", skipped: "Skipped" };
  function initChains(root) {
    for (const list of $$("[data-xz-chain]", root)) {
      if (ready(list, "Chain")) continue;
      list.classList.add("xz-chain");
      const steps = () => $$(":scope > li", list);
      const who = (li) => {
        var _a;
        return ((_a = $(".xz-chain__name", li) || $(".xz-chain__who", li)) == null ? void 0 : _a.textContent.trim().replace(/\s+/g, " ")) || "Someone";
      };
      const statusSel = list.getAttribute("data-xz-chain-status");
      const statusEl = statusSel ? document.querySelector(statusSel) : $(".xz-chain__status", list.closest("section, .xz-card, form, aside") || list.parentElement);
      const act = $(".xz-chain__act", list);
      const live = document.createElement("p");
      live.className = "xz-sr-only";
      live.setAttribute("aria-live", "polite");
      list.after(live);
      const badge = (li) => {
        const s = li.getAttribute("data-state") || "waiting";
        let b = $(".xz-chain__state", li);
        if (!b) {
          b = document.createElement("span");
          b.className = "xz-chain__state";
          const when = $(".xz-chain__when", li);
          if (when) when.before(b);
          else ($(".xz-chain__head", li) || $(".xz-chain__who", li) || li).append(b);
        }
        b.textContent = LABEL[s] || s;
        if (s === "current") li.setAttribute("aria-current", "step");
        else li.removeAttribute("aria-current");
      };
      const status = () => {
        const all = steps();
        const back = all.find((li) => li.getAttribute("data-state") === "returned");
        const cur = all.find((li) => li.getAttribute("data-state") === "current");
        const done = all.filter((li) => ["approved", "skipped"].includes(li.getAttribute("data-state"))).length;
        let text2, tone;
        if (back) text2 = `Sent back by ${who(back)}`, tone = "danger";
        else if (cur) text2 = `Waiting for ${who(cur)} \xB7 ${done} of ${all.length} done`, tone = "warning";
        else if (done === all.length) text2 = "Approved by everyone", tone = "success";
        else text2 = `${done} of ${all.length} done`, tone = "info";
        if (statusEl) {
          statusEl.textContent = text2;
          statusEl.setAttribute("data-tone", tone);
        }
        list.setAttribute("data-tone", tone);
        return { text: text2, tone, done, total: all.length };
      };
      const placeAct = () => {
        if (!act) return;
        const cur = steps().find((li) => li.getAttribute("data-state") === "current");
        if (cur) {
          ($(".xz-chain__body", cur) || cur).append(act);
          act.hidden = false;
        } else act.hidden = true;
      };
      const stamp = (li, note) => {
        const when = $(".xz-chain__when", li);
        if (when) when.textContent = "Just now";
        if (note) {
          let n = $(".xz-chain__note", li);
          if (!n) {
            n = document.createElement("blockquote");
            n.className = "xz-chain__note";
            ($(".xz-chain__body", li) || li).append(n);
          }
          n.innerHTML = `<p>${esc(note)}</p>`;
        }
      };
      const decide = (action, note = "") => {
        const all = steps();
        const i = all.findIndex((li2) => li2.getAttribute("data-state") === "current");
        if (i < 0) return false;
        const li = all[i];
        if (!fire(list, "xz:approval", { action, step: i, note, by: who(li) }, true)) return false;
        li.setAttribute("data-state", action === "approve" ? "approved" : "returned");
        stamp(li, note);
        if (action === "approve") {
          const next = all.slice(i + 1).find((x) => (x.getAttribute("data-state") || "waiting") === "waiting");
          if (next) next.setAttribute("data-state", "current");
        }
        all.forEach(badge);
        placeAct();
        const s = status();
        live.textContent = `${who(li)}: ${action === "approve" ? "approved" : "sent back"}. ${s.text}.`;
        return true;
      };
      if (act) {
        act.addEventListener("click", (e) => {
          const b = e.target.closest("[data-xz-chain-do]");
          if (!b) return;
          e.preventDefault();
          const action = b.getAttribute("data-xz-chain-do");
          const note = $("textarea", act);
          if (action === "return" && note && !note.value.trim()) {
            note.setAttribute("aria-invalid", "true");
            note.focus();
            live.textContent = "Say why you are sending it back.";
            return;
          }
          note == null ? void 0 : note.removeAttribute("aria-invalid");
          if (decide(action === "return" ? "return" : "approve", note ? note.value.trim() : "") && note) note.value = "";
        });
        act.addEventListener("submit", (e) => e.preventDefault());
      }
      steps().forEach(badge);
      placeAct();
      status();
      list.xzChain = { approve: (n) => decide("approve", n), back: (n) => decide("return", n), status };
    }
  }

  // src/js/work/mention.js
  var fold = (s) => String(s).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
  var initials2 = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join("").toUpperCase();
  var TRIGGER = /(^|[\s([{"'“‘])@([\p{L}\p{M}\p{N}._-]{0,40})$/u;
  function caretRect(field) {
    const cs = getComputedStyle(field);
    const box = document.createElement("div");
    for (const p of ["boxSizing", "width", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth", "fontFamily", "fontSize", "fontWeight", "fontStyle", "letterSpacing", "lineHeight", "textTransform", "wordSpacing", "textIndent", "direction", "tabSize"]) box.style[p] = cs[p];
    Object.assign(box.style, { position: "absolute", visibility: "hidden", top: "0", left: "-9999px", overflow: "hidden", whiteSpace: field.tagName === "TEXTAREA" ? "pre-wrap" : "pre", overflowWrap: "break-word" });
    box.textContent = field.value.slice(0, field.selectionEnd);
    const mark = document.createElement("span");
    mark.textContent = "\u200B";
    box.append(mark);
    document.body.append(box);
    const r = field.getBoundingClientRect();
    const top = r.top + mark.offsetTop - field.scrollTop;
    const left = r.left + mark.offsetLeft - field.scrollLeft;
    const h = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
    box.remove();
    return { top, left, bottom: top + h };
  }
  function initMentions(root) {
    for (const field of $$("[data-xz-mention]", root)) {
      if (ready(field, "Mention")) continue;
      const editable = field.isContentEditable;
      const srcSel = field.getAttribute("data-xz-mention");
      const read = () => {
        const src = srcSel && document.querySelector(srcSel);
        return src ? $$("option", src).map((o) => ({ id: o.value || o.textContent.trim(), name: o.label || o.textContent.trim(), meta: o.getAttribute("data-meta") || "", avatar: o.getAttribute("data-avatar") || "" })) : [];
      };
      let people = read();
      let search = null;
      const list = document.createElement("ul");
      list.className = "xz-mention__list";
      list.id = nextId("mention");
      list.setAttribute("role", "listbox");
      list.setAttribute("aria-label", "People");
      list.hidden = true;
      document.body.append(list);
      const live = document.createElement("p");
      live.className = "xz-sr-only";
      live.setAttribute("aria-live", "polite");
      field.after(live);
      field.setAttribute("aria-autocomplete", "list");
      field.setAttribute("aria-controls", list.id);
      field.setAttribute("aria-expanded", "false");
      let found = [];
      let active = 0;
      let query2 = null;
      let composingNow = false;
      let ask = 0;
      const close = () => {
        list.hidden = true;
        query2 = null;
        field.setAttribute("aria-expanded", "false");
        field.removeAttribute("aria-activedescendant");
      };
      const before = () => {
        var _a;
        if (!editable) return { text: field.value.slice(0, field.selectionEnd), node: null };
        const sel = document.getSelection();
        if (!sel || !sel.rangeCount || !sel.isCollapsed || !field.contains(sel.anchorNode)) return null;
        const node = sel.anchorNode;
        if (node.nodeType !== 3 || ((_a = node.parentElement) == null ? void 0 : _a.closest(".xz-mention"))) return null;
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
        var _a;
        if (!found.length) {
          list.innerHTML = `<li class="xz-mention__empty" role="option" aria-disabled="true">Nobody called \u201C${esc(query2.text)}\u201D</li>`;
          live.textContent = "No one found.";
          field.removeAttribute("aria-activedescendant");
        } else {
          list.innerHTML = found.map((p2, i) => {
            const face = p2.avatar ? `<img class="xz-avatar xz-avatar--sm xz-avatar--round" src="${esc(p2.avatar)}" alt="">` : `<span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">${esc(initials2(p2.name))}</span>`;
            return `<li class="xz-mention__option" role="option" id="${list.id}-${i}" aria-selected="${i === active}" data-i="${i}">${face}<span><span class="xz-mention__name">${esc(p2.name)}</span>${p2.meta ? `<small>${esc(p2.meta)}</small>` : ""}</span></li>`;
          }).join("");
          field.setAttribute("aria-activedescendant", `${list.id}-${active}`);
          const p = found[active];
          live.textContent = `${found.length} ${found.length === 1 ? "person" : "people"}. ${p.name}${p.meta ? `, ${p.meta}` : ""}.`;
        }
        list.hidden = false;
        field.setAttribute("aria-expanded", "true");
        place();
        (_a = list.querySelector('[aria-selected="true"]')) == null ? void 0 : _a.scrollIntoView({ block: "nearest" });
      };
      const filter = async (text2) => {
        const q = fold(text2);
        const id = ++ask;
        let pool = people;
        if (search) {
          try {
            pool = await search(text2) || [];
          } catch {
            pool = [];
          }
          if (id !== ask || !query2) return;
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
        query2 = { text: m[2], start: b.text.length - m[2].length - 1, node: b.node };
        filter(m[2]);
      };
      const choose = (p) => {
        if (!p || !query2) return;
        if (!editable) {
          const end = field.selectionEnd;
          const head = field.value.slice(0, query2.start);
          const tail = field.value.slice(end);
          const word = `@${p.name} `;
          field.value = head + word + tail.replace(/^ /, "");
          const at = head.length + word.length;
          field.setSelectionRange(at, at);
          field.dispatchEvent(new Event("input", { bubbles: true }));
        } else {
          const sel = document.getSelection();
          const node = query2.node;
          const range = document.createRange();
          range.setStart(node, query2.start);
          range.setEnd(node, sel.anchorNode === node ? sel.anchorOffset : node.data.length);
          range.deleteContents();
          const a = document.createElement("a");
          a.className = "xz-mention";
          a.href = "#";
          a.setAttribute("data-id", p.id);
          a.contentEditable = "false";
          a.textContent = `@${p.name}`;
          const space = document.createTextNode("\xA0");
          range.insertNode(space);
          range.insertNode(a);
          const after = document.createRange();
          after.setStart(space, 1);
          after.collapse(true);
          sel.removeAllRanges();
          sel.addRange(after);
          field.dispatchEvent(new Event("input", { bubbles: true }));
        }
        live.textContent = `Mentioned ${p.name}.`;
        fire(field, "xz:mention", { id: p.id, name: p.name, meta: p.meta });
        close();
      };
      field.addEventListener("compositionstart", () => composingNow = true);
      field.addEventListener("compositionend", () => {
        composingNow = false;
        check();
      });
      field.addEventListener("input", check);
      field.addEventListener("click", check);
      field.addEventListener("blur", () => setTimeout(() => document.activeElement !== field && close(), 150));
      field.addEventListener("keydown", (e) => {
        if (list.hidden || composing(e)) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          if (!found.length) return;
          active = (active + (e.key === "ArrowDown" ? 1 : -1) + found.length) % found.length;
          paint();
        } else if ((e.key === "Enter" || e.key === "Tab") && found.length) {
          e.preventDefault();
          choose(found[active]);
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close();
        }
      });
      if (editable) {
        field.addEventListener("keydown", (e) => {
          var _a;
          if (e.key !== "Backspace" || !list.hidden) return;
          const sel = document.getSelection();
          if (!sel.isCollapsed) return;
          let prev = null;
          const n = sel.anchorNode;
          if (n.nodeType === 3 && sel.anchorOffset === 0) prev = n.previousSibling;
          else if (n.nodeType === 3 && sel.anchorOffset === 1 && n.data[0] === "\xA0") prev = n.previousSibling;
          else if (n.nodeType === 1) prev = n.childNodes[sel.anchorOffset - 1];
          if ((_a = prev == null ? void 0 : prev.classList) == null ? void 0 : _a.contains("xz-mention")) {
            e.preventDefault();
            if (n.nodeType === 3 && sel.anchorOffset === 1) n.deleteData(0, 1);
            prev.remove();
            field.dispatchEvent(new Event("input", { bubbles: true }));
          }
        });
      }
      list.addEventListener("mousedown", (e) => e.preventDefault());
      list.addEventListener("click", (e) => {
        const li = e.target.closest(".xz-mention__option");
        if (li) choose(found[Number(li.getAttribute("data-i"))]);
      });
      addEventListener("scroll", () => !list.hidden && place(), true);
      addEventListener("resize", () => !list.hidden && place());
      field.xzMention = {
        get people() {
          return people;
        },
        set people(v) {
          people = Array.isArray(v) ? v : [];
        },
        set search(fn) {
          search = typeof fn === "function" ? fn : null;
        },
        get search() {
          return search;
        },
        mentioned() {
          if (editable) return $$(".xz-mention", field).map((a) => a.getAttribute("data-id"));
          return people.filter((p) => field.value.includes(`@${p.name}`)).map((p) => p.id);
        },
        close
      };
      if (!people.length && srcSel) {
        queueMicrotask(() => people = read());
      }
    }
  }

  // src/js/work/activity.js
  var DAY = 864e5;
  function initActivity(root) {
    for (const box of $$("[data-xz-activity]", root)) {
      if (ready(box, "Activity")) continue;
      box.classList.add("xz-activity");
      const days = $(".xz-activity__days", box);
      const countEl = $(".xz-activity__count", box);
      const emptyEl = $(".xz-activity__empty", box);
      const controls = $$("[data-xz-activity-filter]", box.closest("section, .xz-card, main") || box);
      const items = () => $$(".xz-activity__items > li", box);
      const want = { person: "", kind: "", since: "" };
      const times = () => {
        const now = Date.now();
        for (const t of $$("time[datetime]", box)) {
          const d = new Date(t.getAttribute("datetime"));
          if (Number.isNaN(+d)) continue;
          if (!t.hasAttribute("title")) t.title = dateTime(d);
          if (now - d >= -6e4 && now - d < 7 * DAY && !t.hasAttribute("data-fixed")) t.textContent = relative(Math.min(+d, now));
        }
      };
      const apply = () => {
        let shown = 0;
        const all = items();
        const now = Date.now();
        for (const li of all) {
          const time2 = $("time[datetime]", li);
          const when = time2 ? new Date(time2.getAttribute("datetime")) : null;
          const ok = (!want.person || li.getAttribute("data-person") === want.person) && (!want.kind || (li.getAttribute("data-kind") || "").split(/\s+/).includes(want.kind)) && (!want.since || !when || now - when <= Number(want.since) * DAY);
          li.hidden = !ok;
          if (ok) shown++;
        }
        for (const day of $$(":scope > li", days || box)) day.hidden = !$$(".xz-activity__items > li", day).some((li) => !li.hidden);
        if (countEl) countEl.textContent = shown === all.length ? `${all.length} ${all.length === 1 ? "change" : "changes"}` : `Showing ${shown} of ${all.length}`;
        if (emptyEl) emptyEl.hidden = shown > 0;
        fire(box, "xz:activity", { shown, total: all.length });
      };
      const readControl = (c) => {
        var _a;
        const k = c.getAttribute("data-xz-activity-filter");
        if (c.tagName === "SELECT" || c.tagName === "INPUT") want[k] = c.value;
        else want[k] = ((_a = $("input:checked", c)) == null ? void 0 : _a.value) || "";
      };
      for (const c of controls) {
        readControl(c);
        c.addEventListener("change", () => {
          readControl(c);
          apply();
        });
      }
      const add = ({ who = "Someone", initials: initials3, kind = "", html = "", text: text2 = "", person = "", time: time2 = /* @__PURE__ */ new Date() } = {}) => {
        if (!days) return null;
        let today = $(".xz-activity__days > li[data-today]", box);
        if (!today) {
          today = document.createElement("li");
          today.setAttribute("data-today", "");
          today.innerHTML = '<h3 class="xz-activity__day">Today</h3><ol class="xz-activity__items"></ol>';
          days.prepend(today);
        }
        const li = document.createElement("li");
        li.className = "is-new";
        li.setAttribute("data-person", person);
        li.setAttribute("data-kind", kind);
        const ini = initials3 || who.split(/\s+/).map((w) => [...w][0]).slice(0, 2).join("").toUpperCase();
        li.innerHTML = `<span class="xz-avatar xz-avatar--sm xz-avatar--round" aria-hidden="true">${esc(ini)}</span><p class="xz-activity__text"><b>${esc(who)}</b> ${html || esc(text2)}</p><time datetime="${new Date(time2).toISOString()}"></time>`;
        $(".xz-activity__items", today).prepend(li);
        times();
        apply();
        return li;
      };
      box.xzActivity = {
        add,
        filter(f = {}) {
          Object.assign(want, f);
          apply();
        }
      };
      times();
      apply();
      setInterval(times, 6e4);
    }
  }

  // src/js/work/vote.js
  var KEY = "xz-votes";
  function initVotes(root) {
    var _a;
    const saved = store.get(KEY, {});
    for (const btn of $$("[data-xz-vote]", root)) {
      if (ready(btn, "Vote")) continue;
      btn.classList.add("xz-vote");
      const id = btn.getAttribute("data-xz-vote");
      const countEl = $(".xz-vote__count", btn);
      const item = btn.closest("li, article, tr, .xz-card");
      const label = btn.getAttribute("data-label") || ((_a = $("h2, h3, h4, .xz-card__title", item || btn.parentElement)) == null ? void 0 : _a.textContent.trim()) || "this";
      let count = Number(countEl == null ? void 0 : countEl.textContent.replace(/[^\d]/g, "")) || 0;
      let voted = btn.getAttribute("aria-pressed") === "true";
      if (id && id in saved && saved[id] !== voted) {
        count += saved[id] ? 1 : -1;
        voted = saved[id];
      }
      const paint = (bump) => {
        btn.setAttribute("aria-pressed", String(voted));
        btn.setAttribute("aria-label", `Vote for ${label}, ${number(count)} ${count === 1 ? "vote" : "votes"}`);
        if (countEl) {
          countEl.textContent = number(count);
          countEl.setAttribute("data-count", String(count));
        }
        if (item) item.setAttribute("data-votes", String(count));
        if (bump && motionOn()) {
          btn.classList.remove("is-bumped", "is-dropped");
          void btn.offsetWidth;
          btn.classList.add(voted ? "is-bumped" : "is-dropped");
        }
      };
      const set = (on) => {
        if (on === voted) return;
        if (!fire(btn, "xz:vote", { id, voted: on, count: count + (on ? 1 : -1) }, true)) return;
        voted = on;
        count += on ? 1 : -1;
        if (id) {
          const all = store.get(KEY, {});
          all[id] = on;
          store.set(KEY, all);
        }
        paint(true);
      };
      btn.addEventListener("click", () => set(!voted));
      btn.addEventListener("animationend", () => btn.classList.remove("is-bumped", "is-dropped"));
      btn.xzVote = { set, get count() {
        return count;
      }, get voted() {
        return voted;
      } };
      paint(false);
    }
    for (const ctl2 of $$("[data-xz-vote-sort]", root)) {
      if (ready(ctl2, "VoteSort")) continue;
      const list = document.querySelector(ctl2.getAttribute("data-xz-vote-sort"));
      if (!list) continue;
      const votes = (li) => {
        var _a2, _b;
        return Number((_b = li.getAttribute("data-votes")) != null ? _b : (_a2 = $(".xz-vote__count", li)) == null ? void 0 : _a2.textContent.replace(/[^\d]/g, "")) || 0;
      };
      const date2 = (li) => new Date(li.getAttribute("data-date") || 0).getTime() || 0;
      const sort = (by) => {
        const kids = [...list.children];
        const first = new Map(kids.map((k) => [k, k.getBoundingClientRect()]));
        kids.sort((a, b) => by === "new" ? date2(b) - date2(a) : by === "old" ? date2(a) - date2(b) : votes(b) - votes(a) || date2(b) - date2(a));
        list.append(...kids);
        if (!motionOn()) return;
        for (const k of kids) {
          const a = first.get(k);
          const b = k.getBoundingClientRect();
          const dx = a.left - b.left;
          const dy = a.top - b.top;
          if (dx || dy) k.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
        }
      };
      const read = () => {
        var _a2;
        return ctl2.tagName === "SELECT" ? ctl2.value : ((_a2 = $("input:checked", ctl2)) == null ? void 0 : _a2.value) || "top";
      };
      ctl2.addEventListener("change", () => sort(read()));
      list.xzVoteSort = sort;
      sort(read());
    }
  }

  // src/js/work/presence.js
  var initialsOf = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join("").toUpperCase();
  function initPresence(root) {
    for (const box of $$("[data-xz-presence]", root)) {
      if (ready(box, "Presence")) continue;
      box.classList.add("xz-presence");
      const faces = $(".xz-presence__faces", box) || box;
      const words3 = $(".xz-presence__text", box);
      const max = Number(box.getAttribute("data-max")) || 4;
      const me = box.getAttribute("data-me") || "";
      for (const a of $$(".xz-avatar[data-name]", faces)) if (!a.hasAttribute("data-id")) a.setAttribute("data-id", a.getAttribute("data-name"));
      let people = $$(".xz-avatar[data-name]", faces).map((a) => {
        var _a;
        return { id: a.getAttribute("data-id") || a.getAttribute("data-name"), name: a.getAttribute("data-name"), initials: a.textContent.trim(), avatar: ((_a = $("img", a)) == null ? void 0 : _a.src) || "", state: a.getAttribute("data-state") || "active" };
      });
      const sentence = () => {
        const others = people.filter((p) => p.id !== me);
        const typing = others.filter((p) => p.state === "typing");
        if (typing.length === 1) return `${typing[0].name} is typing`;
        if (typing.length > 1) return `${typing.length} people are typing`;
        if (!others.length) return "Only you are here";
        if (others.length === 1) return `${others[0].name} is here`;
        if (others.length === 2) return `${others[0].name} and ${others[1].name} are here`;
        return `${others[0].name.split(" ")[0]} and ${others.length - 1} others are here`;
      };
      const draw = () => {
        var _a;
        const keep = new Map($$(".xz-avatar[data-id]", faces).map((a) => [a.getAttribute("data-id"), a]));
        const show2 = people.slice(0, people.length > max ? max - 1 : max);
        const frag = document.createDocumentFragment();
        for (const p of show2) {
          let a = keep.get(p.id);
          if (!a) {
            a = document.createElement("span");
            a.className = "xz-avatar xz-avatar--sm xz-avatar--round is-joining";
            a.setAttribute("data-id", p.id);
            a.innerHTML = p.avatar ? `<img src="${esc(p.avatar)}" alt="">` : esc(p.initials || initialsOf(p.name));
            a.addEventListener("animationend", () => a.classList.remove("is-joining"), { once: true });
          }
          keep.delete(p.id);
          a.setAttribute("data-name", p.name);
          a.setAttribute("data-state", p.state || "active");
          a.title = `${p.name}${p.state === "idle" ? ", away" : p.state === "typing" ? ", typing" : ""}`;
          a.setAttribute("aria-hidden", "true");
          frag.append(a);
        }
        for (const a of keep.values()) a.remove();
        (_a = $(".xz-presence__more", faces)) == null ? void 0 : _a.remove();
        faces.replaceChildren(frag);
        if (people.length > max) {
          const more = document.createElement("span");
          more.className = "xz-avatar xz-avatar--sm xz-avatar--round xz-presence__more";
          more.textContent = `+${people.length - (max - 1)}`;
          more.title = people.slice(max - 1).map((p) => p.name).join(", ");
          more.setAttribute("aria-hidden", "true");
          faces.append(more);
        }
        const text2 = sentence();
        if (words3) words3.textContent = text2;
        box.setAttribute("aria-label", `${text2}: ${people.map((p) => p.name).join(", ")}`);
        box.classList.toggle("is-typing", people.some((p) => p.state === "typing" && p.id !== me));
      };
      box.setAttribute("role", "group");
      box.xzPresence = {
        set(list) {
          people = (list || []).map((p) => ({ ...p, id: p.id || p.name }));
          draw();
          fire(box, "xz:presence", { people });
        },
        join(p) {
          this.set([...people.filter((x) => x.id !== (p.id || p.name)), p]);
        },
        leave(id) {
          this.set(people.filter((p) => p.id !== id));
        },
        get people() {
          return people;
        }
      };
      if (people.length) draw();
    }
  }

  // src/js/work/import.js
  var MAX_SHOWN = 50;
  var PREVIEW = 5;
  function readCsv(text2) {
    const src = String(text2).replace(/^﻿/, "");
    const first = src.slice(0, src.search(/\r?\n|$/));
    const sep = [",", ";", "	"].map((c) => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (quoted) {
        if (c === '"' && src[i + 1] === '"') {
          cell += '"';
          i++;
        } else if (c === '"') quoted = false;
        else cell += c;
      } else if (c === '"' && cell === "") quoted = true;
      else if (c === sep) {
        row.push(cell);
        cell = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && src[i + 1] === "\n") i++;
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
      } else cell += c;
    }
    if (cell !== "" || row.length) {
      row.push(cell);
      rows.push(row);
    }
    return rows.filter((r) => r.some((c) => c.trim() !== ""));
  }
  var simple = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, "");
  var MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  var pad2 = (n) => String(n).padStart(2, "0");
  var iso = (y, m, d) => {
    const t = new Date(Date.UTC(y, m - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? `${y}-${pad2(m)}-${pad2(d)}` : null;
  };
  function readDate(v) {
    let m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return iso(+m[1], +m[2], +m[3]);
    m = v.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})$/);
    if (m) return iso(m[3].length === 2 ? 2e3 + +m[3] : +m[3], +m[2], +m[1]);
    m = v.match(/^(\d{1,2})[\s-]+([a-z]{3})[a-z]*[\s-,]+(\d{4})$/i);
    if (m && MONTHS.includes(m[2].toLowerCase())) return iso(+m[3], MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[1]);
    return null;
  }
  var TYPES = {
    text: (v) => ({ value: v }),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? { value: v.toLowerCase() } : { problem: "is not an email address" },
    number: (v) => {
      const n = parse(v);
      return Number.isFinite(n) ? { value: n } : { problem: "is not a number" };
    },
    date: (v) => {
      const d = readDate(v);
      return d ? { value: d } : { problem: "is not a date" };
    },
    phone: (v) => {
      const d = v.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
      return d.length === 10 ? { value: d } : { problem: "is not a 10-digit phone number" };
    }
  };
  function initImports(root) {
    for (const box of $$("[data-xz-import]", root)) {
      if (ready(box, "Import")) continue;
      setup(box);
    }
  }
  function setup(box) {
    box.classList.add("xz-import");
    const id = nextId("import");
    const drop = $(".xz-import__drop", box);
    const input = $('input[type="file"]', box);
    const fieldList = $(".xz-import__fields", box);
    const fields = $$("li[data-key]", fieldList || box).map((li) => {
      var _a;
      return {
        key: li.getAttribute("data-key"),
        label: (li.getAttribute("data-label") || ((_a = li.firstChild) == null ? void 0 : _a.textContent) || li.textContent).trim(),
        required: li.hasAttribute("data-required"),
        type: TYPES[li.getAttribute("data-type")] ? li.getAttribute("data-type") : "text",
        match: (li.getAttribute("data-match") || "").split(",")
      };
    });
    for (const f of fields) f.names = [f.key, f.label, ...f.match].map(simple).filter(Boolean);
    const thing = box.getAttribute("data-xz-import-noun") || "row";
    const things = (n) => `${number(n)} ${n === 1 ? thing : `${thing}s`}`;
    const steps = Object.assign(document.createElement("ol"), { className: "xz-import__steps" });
    steps.innerHTML = ["Choose a file", "Match columns", "Check and import"].map((t, i) => `<li data-step="${i + 1}"><span class="xz-import__num" aria-hidden="true">${i + 1}</span><span>${t}</span></li>`).join("");
    box.prepend(steps);
    const panel = (cls) => {
      const p = Object.assign(document.createElement("div"), { className: `xz-import__panel ${cls}`, hidden: true });
      box.append(p);
      return p;
    };
    const upload = (drop == null ? void 0 : drop.closest(".xz-import__start")) || drop;
    const mapPanel = panel("xz-import__map");
    const checkPanel = panel("xz-import__check");
    const donePanel = panel("xz-import__done");
    const live = Object.assign(document.createElement("div"), { className: "xz-sr-only" });
    live.setAttribute("aria-live", "polite");
    box.append(live);
    const say = (t) => {
      live.textContent = "";
      requestAnimationFrame(() => live.textContent = t);
    };
    const errorEl = Object.assign(document.createElement("p"), { className: "xz-import__error", hidden: true });
    errorEl.setAttribute("role", "alert");
    upload == null ? void 0 : upload.after(errorEl);
    let file = { name: "", head: [], rows: [] };
    let mapping = [];
    let step = 1;
    const go = (n, focus = true) => {
      step = n;
      if (upload) upload.hidden = n !== 1;
      if (fieldList && fieldList !== upload && !(upload == null ? void 0 : upload.contains(fieldList))) fieldList.hidden = n !== 1;
      mapPanel.hidden = n !== 2;
      checkPanel.hidden = n !== 3;
      donePanel.hidden = n !== 4;
      box.setAttribute("data-step", String(n));
      for (const li of $$("li", steps)) {
        const s = Number(li.dataset.step);
        li.classList.toggle("is-done", s < n);
        if (s === Math.min(n, 3)) li.setAttribute("aria-current", "step");
        else li.removeAttribute("aria-current");
      }
      if (focus) {
        const target = { 1: input, 2: $("h3", mapPanel), 3: $("h3", checkPanel), 4: $("h3", donePanel) }[n];
        if (target) {
          if (target.tagName === "H3") target.tabIndex = -1;
          target.focus({ preventScroll: false });
        }
      }
    };
    const fail = (text2) => {
      errorEl.textContent = text2;
      errorEl.hidden = !text2;
      if (text2) say(text2);
    };
    const load = (text2, name = "pasted.csv") => {
      const rows = readCsv(text2);
      if (rows.length < 2) return fail(rows.length ? "The file has a header row but no rows under it." : "The file is empty.");
      const width = Math.max(...rows.map((r) => r.length));
      const head = Array.from({ length: width }, (_, i) => (rows[0][i] || "").trim() || `Column ${i + 1}`);
      file = { name, head, rows: rows.slice(1).map((r) => head.map((_, i) => {
        var _a;
        return ((_a = r[i]) != null ? _a : "").trim();
      })) };
      fail("");
      mapping = suggest(head);
      drawMap();
      go(2);
      say(`${name} read: ${things(file.rows.length)} and ${head.length} columns. Match each column to a field.`);
    };
    const read = (f) => {
      if (!f) return;
      if (!/\.(csv|tsv|txt)$/i.test(f.name) && !/csv|tab-separated|plain/.test(f.type)) return fail(`${f.name} is not a CSV file. Save the sheet as CSV and try again.`);
      if (f.size > 20 * 1024 * 1024) return fail(`${f.name} is larger than 20 MB. Split it into smaller files.`);
      const r = new FileReader();
      r.onload = () => load(r.result, f.name);
      r.onerror = () => fail(`${f.name} could not be read.`);
      r.readAsText(f);
    };
    input == null ? void 0 : input.addEventListener("change", () => read(input.files[0]));
    if (drop) {
      const over = (on) => (e) => {
        e.preventDefault();
        drop.classList.toggle("is-dragover", on);
      };
      drop.addEventListener("dragenter", over(true));
      drop.addEventListener("dragover", over(true));
      drop.addEventListener("dragleave", (e) => !drop.contains(e.relatedTarget) && drop.classList.remove("is-dragover"));
      drop.addEventListener("drop", (e) => {
        over(false)(e);
        read(e.dataTransfer.files[0]);
      });
    }
    for (const b of $$("[data-xz-import-sample]", box)) {
      b.addEventListener("click", () => {
        const src = document.querySelector(b.getAttribute("data-xz-import-sample"));
        if (src) load(src.textContent.replace(/^\s*\n/, "").replace(/^[ \t]+/gm, ""), b.getAttribute("data-name") || "sample.csv");
      });
    }
    function suggest(head) {
      const taken = /* @__PURE__ */ new Set();
      const out = head.map((h) => {
        const n = simple(h);
        const f = fields.find((f2) => !taken.has(f2.key) && f2.names.includes(n));
        if (f) taken.add(f.key);
        return f ? f.key : "";
      });
      head.forEach((h, i) => {
        if (out[i]) return;
        const n = simple(h);
        const f = n.length > 2 && fields.find((f2) => !taken.has(f2.key) && f2.names.some((x) => x.length > 2 && (n.includes(x) || x.includes(n))));
        if (f) {
          taken.add(f.key);
          out[i] = f.key;
        }
      });
      return out;
    }
    const samples = (i) => [...new Set(file.rows.map((r) => r[i]).filter(Boolean))].slice(0, 3);
    function drawMap() {
      const options = (i) => `<option value="">Don't import</option>${fields.map((f) => `<option value="${esc(f.key)}"${mapping[i] === f.key ? " selected" : ""}>${esc(f.label)}${f.required ? " (required)" : ""}</option>`).join("")}`;
      mapPanel.innerHTML = `<div class="xz-import__head"><div><h3>Match the columns</h3><p class="xz-import__file">${esc(file.name)} \xB7 ${things(file.rows.length)} \xB7 ${file.head.length} columns</p></div><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-do="again">Choose another file</button></div>
<ul class="xz-import__columns">${file.head.map((h, i) => {
        var _a, _b;
        const sid = `${id}-c${i}`;
        return `<li class="xz-import__column${mapping[i] ? " is-mapped" : ""}"><div class="xz-import__name"><label for="${sid}">${esc(h)}</label><span class="xz-import__sample">${samples(i).map(esc).join(" \xB7 ") || "Empty"}</span></div><span class="xz-import__arrow" aria-hidden="true">${((_b = (_a = window.Xsenze) == null ? void 0 : _a.icon) == null ? void 0 : _b.call(_a, "arrow-right", { size: "sm" })) || "\u2192"}</span><select class="xz-select xz-select--sm" id="${sid}" data-col="${i}">${options(i)}</select></li>`;
      }).join("")}</ul>
<p class="xz-import__need" role="status"></p>
<div class="xz-import__foot"><button class="xz-btn" type="button" data-do="back">Back</button><button class="xz-btn xz-btn--primary" type="button" data-do="check">Check the rows</button></div>`;
      need();
    }
    const missing = () => fields.filter((f) => f.required && !mapping.includes(f.key));
    function need() {
      const miss = missing();
      const el = $(".xz-import__need", mapPanel);
      const used = mapping.filter(Boolean).length;
      el.textContent = miss.length ? `Match a column to ${miss.map((f) => f.label).join(", ")} to go on.` : `${used} of ${file.head.length} columns will be imported.`;
      el.classList.toggle("is-blocked", miss.length > 0);
      $('[data-do="check"]', mapPanel).setAttribute("aria-disabled", String(miss.length > 0));
    }
    mapPanel.addEventListener("change", (e) => {
      const sel = e.target.closest("select[data-col]");
      if (!sel) return;
      const i = Number(sel.dataset.col);
      const key = sel.value;
      const before = key ? mapping.indexOf(key) : -1;
      if (before > -1 && before !== i) {
        mapping[before] = "";
        const other = $(`select[data-col="${before}"]`, mapPanel);
        other.value = "";
        other.closest("li").classList.remove("is-mapped");
        say(`${file.head[before]} is no longer imported, as ${file.head[i]} now goes to ${fields.find((f) => f.key === key).label}.`);
      }
      mapping[i] = key;
      sel.closest("li").classList.toggle("is-mapped", Boolean(key));
      need();
    });
    const convert = () => {
      const good = [];
      const bad = [];
      file.rows.forEach((r, n) => {
        const out = {};
        const problems = [];
        for (const f of fields) {
          const col = mapping.indexOf(f.key);
          if (col < 0) continue;
          const raw = r[col];
          if (!raw) {
            if (f.required) problems.push({ field: f.label, value: "", problem: "is missing" });
            else out[f.key] = null;
            continue;
          }
          const res = TYPES[f.type](raw);
          if (res.problem) problems.push({ field: f.label, value: raw, problem: res.problem });
          else out[f.key] = res.value;
        }
        if (problems.length) bad.push({ line: n + 2, cells: r, problems });
        else good.push(out);
      });
      return { good, bad };
    };
    let result = { good: [], bad: [] };
    function drawCheck() {
      var _a, _b;
      result = convert();
      const used = fields.filter((f) => mapping.includes(f.key));
      const shown = (v, f) => v == null ? "" : f.type === "number" ? number(v) : f.type === "phone" ? phone(v) : f.type === "date" ? date(`${v}T00:00`) : String(v);
      const preview = result.good.slice(0, PREVIEW);
      const { good, bad } = result;
      checkPanel.innerHTML = `<div class="xz-import__head"><div><h3>Check and import</h3><p class="xz-import__file">${esc(file.name)}</p></div></div>
<ul class="xz-import__tally"><li class="is-good"><b>${number(good.length)}</b> ready to import</li><li class="${bad.length ? "is-bad" : ""}"><b>${number(bad.length)}</b> with problems</li></ul>
${preview.length ? `<p class="xz-import__label" id="${id}-pv">The first ${preview.length === 1 ? "row" : `${preview.length} rows`} as they will come in</p><div class="xz-table-wrap"><table class="xz-table xz-table--compact xz-import__preview" aria-labelledby="${id}-pv"><thead><tr>${used.map((f) => `<th scope="col"${f.type === "number" ? ' class="xz-table__num"' : ""}>${esc(f.label)}</th>`).join("")}</tr></thead><tbody>${preview.map((row) => `<tr>${used.map((f) => `<td${f.type === "number" ? ' class="xz-table__num"' : ""}>${esc(shown(row[f.key], f))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
${bad.length ? `<div class="xz-import__problems"><div class="xz-import__problems-head"><p class="xz-import__label" id="${id}-pb">${bad.length === 1 ? "This row" : `These ${number(bad.length)} rows`} will be skipped</p><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-do="download">${((_b = (_a = window.Xsenze) == null ? void 0 : _a.icon) == null ? void 0 : _b.call(_a, "download", { size: "sm" })) || ""}Download ${bad.length === 1 ? "it" : "them"} to fix</button></div><div class="xz-table-wrap"><table class="xz-table xz-table--compact" aria-labelledby="${id}-pb"><thead><tr><th scope="col" class="xz-table__num">Line</th><th scope="col">Problem</th></tr></thead><tbody>${bad.slice(0, MAX_SHOWN).map((b) => `<tr><td class="xz-table__num">${b.line}</td><td>${b.problems.map((p) => `<span class="xz-import__problem"><b>${esc(p.field)}</b> ${p.value ? `<q>${esc(p.value)}</q> ` : ""}${esc(p.problem)}</span>`).join("")}</td></tr>`).join("")}</tbody></table></div>${bad.length > MAX_SHOWN ? `<p class="xz-import__more">And ${number(bad.length - MAX_SHOWN)} more in the download.</p>` : ""}</div>` : '<p class="xz-import__clean">Every row reads correctly.</p>'}
<div class="xz-import__foot"><button class="xz-btn" type="button" data-do="map">Back</button><button class="xz-btn xz-btn--primary" type="submit" data-do="import"${good.length ? "" : ' aria-disabled="true"'}>Import ${things(good.length)}</button></div>`;
    }
    const download = () => {
      const q = (c) => /[",\n\r]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c;
      const lines = [[...file.head, "Problem"], ...result.bad.map((b) => [...b.cells, b.problems.map((p) => `${p.field} ${p.problem}`).join("; ")])].map((r) => r.map(q).join(","));
      const url = URL.createObjectURL(new Blob([`\uFEFF${lines.join("\r\n")}`], { type: "text/csv" }));
      const a = Object.assign(document.createElement("a"), { href: url, download: file.name.replace(/(\.\w+)?$/, "-to-fix.csv") });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1e3);
    };
    const run2 = () => {
      var _a, _b, _c, _d;
      if (!result.good.length) return;
      const map = Object.fromEntries(file.head.map((h, i) => [h, mapping[i] || null]));
      const ok = fire(box, "xz:import", { rows: result.good, skipped: result.bad.map((b) => ({ line: b.line, problems: b.problems })), mapping: map, file: file.name }, true);
      if (!ok) return;
      donePanel.innerHTML = `<div class="xz-import__finish"><span class="xz-import__tick" aria-hidden="true">${((_b = (_a = window.Xsenze) == null ? void 0 : _a.icon) == null ? void 0 : _b.call(_a, "check")) || "\u2713"}</span><h3>${things(result.good.length)} imported</h3><p>${result.bad.length ? `${things(result.bad.length)} skipped because of problems.` : `Everything in ${esc(file.name)} came in.`}</p><div class="xz-row">${result.bad.length ? `<button class="xz-btn" type="button" data-do="download">${((_d = (_c = window.Xsenze) == null ? void 0 : _c.icon) == null ? void 0 : _d.call(_c, "download", { size: "sm" })) || ""}Download the skipped ${result.bad.length === 1 ? thing : `${thing}s`}</button>` : ""}<button class="xz-btn" type="button" data-do="again">Import another file</button></div></div>`;
      go(4);
      say(`${things(result.good.length)} imported.`);
    };
    box.addEventListener("submit", (e) => {
      e.preventDefault();
      if (step === 3) run2();
    });
    box.addEventListener("click", (e) => {
      var _a;
      const b = e.target.closest("[data-do]");
      if (!b || !box.contains(b)) return;
      const what = b.dataset.do;
      if (b.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        if (what === "check") {
          (_a = $(".xz-import__need", mapPanel)) == null ? void 0 : _a.classList.add("is-shake");
          say($(".xz-import__need", mapPanel).textContent);
          setTimeout(() => {
            var _a2;
            return (_a2 = $(".xz-import__need", mapPanel)) == null ? void 0 : _a2.classList.remove("is-shake");
          }, 400);
        }
        return;
      }
      if (what === "again") reset();
      else if (what === "back") go(1);
      else if (what === "map") go(2);
      else if (what === "check") {
        drawCheck();
        go(3);
        say(`${things(result.good.length)} ready, ${things(result.bad.length)} with problems.`);
      } else if (what === "download") download();
      else if (what === "import" && b.type !== "submit") run2();
    });
    const reset = () => {
      file = { name: "", head: [], rows: [] };
      mapping = [];
      if (input) input.value = "";
      mapPanel.innerHTML = "";
      checkPanel.innerHTML = "";
      fail("");
      go(1);
    };
    box.xzImport = {
      load,
      rows: () => convert().good,
      reset
    };
    go(1, false);
  }

  // src/js/work/widgets.js
  var SIZES = { s: "Small", m: "Medium", l: "Large" };
  function initWidgets(root, helpers) {
    for (const box of $$("[data-xz-widgets]", root)) {
      if (ready(box, "Widgets")) continue;
      setup2(box, helpers);
    }
  }
  function setup2(box, helpers) {
    var _a;
    box.classList.add("xz-widgets");
    const grid = $(".xz-widgets__grid", box);
    if (!grid) return;
    const name = box.getAttribute("data-xz-widgets") || "dashboard";
    const key = `xz-widgets:${name}`;
    const save = box.getAttribute("data-xz-widgets-save") !== "off";
    const editBtn = $("[data-xz-widgets-edit]", box);
    const resetBtn = $("[data-xz-widgets-reset]", box);
    const icon = (n) => {
      var _a2, _b;
      return ((_b = (_a2 = window.Xsenze) == null ? void 0 : _a2.icon) == null ? void 0 : _b.call(_a2, n, { size: "sm" })) || "";
    };
    const cards = () => $$(":scope > .xz-widget", grid);
    const titleOf = (w) => {
      var _a2;
      return w.getAttribute("aria-label") || ((_a2 = $("h2, h3, h4", w)) == null ? void 0 : _a2.textContent.trim()) || w.dataset.id;
    };
    const live = Object.assign(document.createElement("div"), { className: "xz-sr-only" });
    live.setAttribute("aria-live", "polite");
    box.append(live);
    const say = (t) => {
      live.textContent = "";
      requestAnimationFrame(() => live.textContent = t);
    };
    cards().forEach((w, i) => {
      var _a2;
      (_a2 = w.dataset).id || (_a2.id = `w${i + 1}`);
      if (!SIZES[w.dataset.size]) w.dataset.size = "m";
    });
    const layout = () => ({ order: cards().map((w) => w.dataset.id), size: Object.fromEntries(cards().map((w) => [w.dataset.id, w.dataset.size])), hidden: cards().filter((w) => w.hidden).map((w) => w.dataset.id) });
    const first = layout();
    for (const w of cards()) {
      const title = titleOf(w);
      const tools = document.createElement("div");
      tools.className = "xz-widget__tools";
      tools.innerHTML = `<button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-widget__handle" type="button" data-xz-handle aria-label="Move ${esc(title)}">${icon("grip-vertical")}</button><div class="xz-widget__sizes" role="group" aria-label="Size of ${esc(title)}">${Object.keys(SIZES).map((s) => `<button type="button" data-size="${s}" aria-pressed="${w.dataset.size === s}" aria-label="${SIZES[s]}" title="${SIZES[s]}">${s.toUpperCase()}</button>`).join("")}</div><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-widget__hide" type="button" aria-label="Hide ${esc(title)}" title="Hide">${icon("eye-off")}</button>`;
      tools.hidden = true;
      const head = $(".xz-widget__head", w);
      if (head) head.append(tools);
      else w.prepend(tools);
    }
    const tray = document.createElement("div");
    tray.className = "xz-widgets__tray";
    tray.hidden = true;
    tray.innerHTML = `<p class="xz-widgets__tray-label" id="${name}-tray">Hidden</p><ul class="xz-widgets__shelf" aria-labelledby="${name}-tray"></ul>`;
    grid.before(tray);
    const shelf = $(".xz-widgets__shelf", tray);
    let editing = false;
    const paint = () => {
      const hidden = cards().filter((w) => w.hidden);
      shelf.innerHTML = hidden.length ? hidden.map((w) => `<li><button class="xz-chip" type="button" data-show="${esc(w.dataset.id)}">${icon("plus")}${esc(titleOf(w))}</button></li>`).join("") : '<li class="xz-widgets__none">Nothing hidden. Hide a card to keep it here.</li>';
      tray.hidden = !editing;
      for (const w of cards()) {
        $(".xz-widget__tools", w).hidden = !editing;
        for (const b of $$(".xz-widget__sizes button", w)) b.setAttribute("aria-pressed", String(b.dataset.size === w.dataset.size));
      }
      box.classList.toggle("is-editing", editing);
      if (editBtn) {
        editBtn.setAttribute("aria-pressed", String(editing));
        const label = $(".xz-widgets__edit-label", editBtn) || editBtn;
        if (!label.dataset.was) label.dataset.was = label.textContent.trim();
        label.textContent = editing ? "Done" : label.dataset.was;
      }
      if (resetBtn) resetBtn.hidden = !editing;
    };
    const changed = (why) => {
      const l = layout();
      if (save) store.set(key, l);
      fire(box, "xz:widgets", { layout: l, change: why });
    };
    const set = (l = {}) => {
      const byId = new Map(cards().map((w) => [w.dataset.id, w]));
      for (const id of l.order || []) if (byId.has(id)) grid.append(byId.get(id));
      for (const w of cards()) {
        if (l.size && SIZES[l.size[w.dataset.id]]) w.dataset.size = l.size[w.dataset.id];
        if (l.hidden) w.hidden = l.hidden.includes(w.dataset.id);
      }
      paint();
    };
    const edit = (on = !editing) => {
      editing = Boolean(on);
      paint();
      say(editing ? "Editing the layout. Drag the handles or use Space and the arrow keys to move cards." : "Layout saved.");
    };
    editBtn == null ? void 0 : editBtn.addEventListener("click", () => edit());
    const reset = () => {
      set(first);
      if (save) store.remove(key);
      fire(box, "xz:widgets", { layout: layout(), change: "reset" });
      say("The first layout is back.");
    };
    resetBtn == null ? void 0 : resetBtn.addEventListener("click", reset);
    box.addEventListener("click", (e) => {
      var _a2, _b;
      const size = e.target.closest(".xz-widget__sizes button");
      const hide = e.target.closest(".xz-widget__hide");
      const show2 = e.target.closest("[data-show]");
      if (size) {
        const w = size.closest(".xz-widget");
        w.dataset.size = size.dataset.size;
        paint();
        changed("size");
        say(`${titleOf(w)} is ${SIZES[size.dataset.size].toLowerCase()}.`);
      } else if (hide) {
        const w = hide.closest(".xz-widget");
        const next = cards().find((c, i, all) => i > all.indexOf(w) && !c.hidden) || cards().filter((c) => !c.hidden && c !== w).pop();
        w.hidden = true;
        paint();
        changed("hide");
        say(`${titleOf(w)} hidden. It waits in the tray above the cards.`);
        (_a2 = $(".xz-widget__hide", next || {}) || $(`[data-show="${CSS.escape(w.dataset.id)}"]`, shelf)) == null ? void 0 : _a2.focus();
      } else if (show2) {
        const w = cards().find((c) => c.dataset.id === show2.dataset.show);
        if (!w) return;
        w.hidden = false;
        paint();
        changed("show");
        say(`${titleOf(w)} is back.`);
        (_b = $(".xz-widget__handle", w)) == null ? void 0 : _b.focus();
      }
    });
    grid.addEventListener("xz:sort", () => setTimeout(() => changed("move"), 0));
    grid.setAttribute("data-xz-sortable", `widgets-${name}`);
    grid.setAttribute("aria-label", grid.getAttribute("aria-label") || box.getAttribute("aria-label") || "Dashboard cards");
    const kept = save ? store.get(key) : null;
    if (kept) set(kept);
    else paint();
    box.xzWidgets = { layout, set: (l) => (set(l), changed("set")), reset, edit };
    (_a = helpers == null ? void 0 : helpers.init) == null ? void 0 : _a.call(helpers, grid.parentElement || grid);
  }

  // src/js/work/rules.js
  var text = (el) => {
    var _a;
    if (!el) return "";
    if (el.tagName === "SELECT") return ((_a = el.selectedOptions[0]) == null ? void 0 : _a.textContent.trim()) || "";
    if (el.type === "number" && el.value !== "" && Number.isFinite(+el.value)) return (+el.value).toLocaleString("en-IN");
    return el.value.trim();
  };
  var ctl = (li) => $$('select, input:not([type="hidden"]), textarea', li).filter((c) => !c.closest(".xz-rule__tools"));
  function initRules(root) {
    for (const box of $$("[data-xz-rules]", root)) {
      if (ready(box, "Rules")) continue;
      box.classList.add("xz-rules");
      const live = Object.assign(document.createElement("p"), { className: "xz-sr-only" });
      live.setAttribute("aria-live", "polite");
      box.append(live);
      const say = (t) => {
        live.textContent = "";
        requestAnimationFrame(() => live.textContent = t);
      };
      const rules = () => $$(".xz-rule", box);
      let made = 0;
      const rows = (rule, part) => $$(`.xz-rule__${part} .xz-rule__rows > li`, rule);
      const fit = (li) => {
        var _a, _b, _c, _d;
        const [field, op] = ctl(li);
        if (!field || field.tagName !== "SELECT" || !li.closest(".xz-rule__if")) return;
        const opt = field.selectedOptions[0];
        const type = (opt == null ? void 0 : opt.dataset.type) || ((opt == null ? void 0 : opt.dataset.values) ? "choice" : "text");
        if ((op == null ? void 0 : op.tagName) === "SELECT") {
          for (const o of op.options) {
            const fits = !o.dataset.types || o.dataset.types.split(/\s+/).includes(type);
            o.hidden = o.disabled = !fits;
          }
          if ((_a = op.selectedOptions[0]) == null ? void 0 : _a.disabled) op.value = (_c = (_b = [...op.options].find((o) => !o.disabled)) == null ? void 0 : _b.value) != null ? _c : "";
        }
        let value = $(".xz-rule__value", li) || ctl(li)[2];
        if (!value) return;
        const values = (_d = opt == null ? void 0 : opt.dataset.values) == null ? void 0 : _d.split("|").map((v) => v.trim()).filter(Boolean);
        const wantSelect = Boolean(values == null ? void 0 : values.length);
        if (wantSelect !== (value.tagName === "SELECT")) {
          const next = document.createElement(wantSelect ? "select" : "input");
          for (const a of ["name", "id", "aria-label", "aria-labelledby", "required"]) if (value.hasAttribute(a)) next.setAttribute(a, value.getAttribute(a));
          next.className = `${wantSelect ? "xz-select" : "xz-input"} xz-rule__value`;
          value.replaceWith(next);
          value = next;
        }
        if (wantSelect) {
          const was = value.value;
          if ([...value.options].map((o) => o.value).join("|") !== values.join("|")) value.innerHTML = values.map((v) => `<option>${v.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)}</option>`).join("");
          if (values.includes(was)) value.value = was;
        } else {
          value.type = type === "number" || type === "date" ? type : "text";
          if (type === "number") value.inputMode = "decimal";
        }
        value.classList.add("xz-rule__value");
      };
      const label = (rule) => {
        for (const part of ["if", "then"]) {
          const all = rows(rule, part);
          all.forEach((li, i) => {
            const kind = part === "if" ? "Condition" : "Action";
            const names = part === "if" ? ["field", "test", "value"] : ["action", "detail"];
            ctl(li).forEach((c, k) => {
              var _a;
              if (!c.dataset.xzOwnLabel) c.dataset.xzOwnLabel = c.hasAttribute("aria-label") || ((_a = c.labels) == null ? void 0 : _a.length) ? "1" : "0";
              if (c.dataset.xzOwnLabel === "0") c.setAttribute("aria-label", `${kind} ${i + 1}, ${names[k] || "value"}`);
            });
            const rm = $("[data-xz-rule-remove]", li);
            if (rm) {
              rm.setAttribute("aria-label", `Remove ${kind.toLowerCase()} ${i + 1}`);
              rm.disabled = part === "then" && all.length < 2;
            }
            let join = $(":scope > .xz-rule__and", li);
            if (part === "if" && i > 0) {
              if (!join) {
                join = Object.assign(document.createElement("span"), { className: "xz-rule__and" });
                join.setAttribute("aria-hidden", "true");
                li.prepend(join);
              }
              join.textContent = joinOf(rule) === "any" ? "or" : "and";
            } else join == null ? void 0 : join.remove();
          });
        }
      };
      const joinOf = (rule) => {
        var _a;
        return ((_a = $("[data-xz-rule-join]", rule)) == null ? void 0 : _a.value) || "all";
      };
      const isOn = (rule) => {
        var _a;
        return ((_a = $("[data-xz-rule-on]", rule)) == null ? void 0 : _a.checked) !== false;
      };
      const read = (rule) => {
        var _a;
        return {
          id: rule.dataset.id,
          on: isOn(rule),
          trigger: ((_a = $(".xz-rule__when select, .xz-rule__when input", rule)) == null ? void 0 : _a.value) || "",
          join: joinOf(rule),
          conditions: rows(rule, "if").map((li) => {
            var _a2;
            const [field, op, value] = ctl(li);
            return { field: (field == null ? void 0 : field.value) || "", op: (op == null ? void 0 : op.value) || "", value: (_a2 = value == null ? void 0 : value.value) != null ? _a2 : "" };
          }),
          actions: rows(rule, "then").map((li) => {
            var _a2;
            const [action, value] = ctl(li);
            return { action: (action == null ? void 0 : action.value) || "", value: (_a2 = value == null ? void 0 : value.value) != null ? _a2 : "" };
          })
        };
      };
      const sentence = (rule) => {
        const when = text($(".xz-rule__when select, .xz-rule__when input", rule));
        const ifs = rows(rule, "if").map((li) => ctl(li).map(text).filter(Boolean).join(" ")).filter(Boolean);
        const thens = rows(rule, "then").map((li) => ctl(li).map(text).filter(Boolean).join(" ")).filter(Boolean);
        const lower = (s2) => s2.charAt(0).toLowerCase() + s2.slice(1);
        const list = (a, w) => a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} ${w} ${a[a.length - 1]}`;
        if (!$(".xz-rule__when", rule) && !$(".xz-rule__then", rule)) {
          const who = rule.dataset.subject || "Everyone";
          return ifs.length ? `${who} where ${list(ifs.map(lower), joinOf(rule) === "any" ? "or" : "and")}.` : `${who}.`;
        }
        let s = when ? `When ${lower(when)}` : "When something happens";
        if (ifs.length) s += `, if ${list(ifs.map(lower), joinOf(rule) === "any" ? "or" : "and")}`;
        s += thens.length ? `, then ${list(thens.map(lower), "and")}.` : ", nothing happens yet.";
        return s;
      };
      const paint = (rule) => {
        label(rule);
        const on = isOn(rule);
        rule.classList.toggle("is-off", !on);
        const sum = $(".xz-rule__summary", rule);
        if (sum) sum.textContent = (on ? "" : "Off. ") + sentence(rule);
        const state = $(".xz-rule__state", rule);
        if (state) state.textContent = on ? "On" : "Off";
      };
      const changed = (rule, change) => {
        paint(rule);
        fire(box, "xz:rule", { id: rule.dataset.id, change, rule: read(rule) });
      };
      const blank = (li) => {
        var _a;
        for (const c of ctl(li)) {
          if (c.tagName === "SELECT") c.selectedIndex = 0;
          else c.value = "";
          c.removeAttribute("id");
          c.removeAttribute("aria-invalid");
        }
        for (const l of $$("label[for]", li)) l.remove();
        (_a = $(":scope > .xz-rule__and", li)) == null ? void 0 : _a.remove();
        return li;
      };
      const addRow = (rule, part) => {
        var _a, _b;
        const set = $(`.xz-rule__${part}`, rule);
        const list = $(".xz-rule__rows", set);
        if (!list) return;
        const tpl = $(":scope > template", set);
        const first = $(":scope > li", list);
        const li = tpl ? (_a = tpl.content.firstElementChild) == null ? void 0 : _a.cloneNode(true) : first ? blank(first.cloneNode(true)) : null;
        if (!li) return;
        list.append(li);
        fit(li);
        changed(rule, part === "if" ? "add-condition" : "add-action");
        (_b = ctl(li)[0]) == null ? void 0 : _b.focus();
        say(`${part === "if" ? "Condition" : "Action"} ${rows(rule, part).length} added.`);
      };
      const removeRow = (rule, li) => {
        var _a;
        const part = li.closest(".xz-rule__if") ? "if" : "then";
        const all = rows(rule, part);
        if (part === "then" && all.length < 2) return;
        const i = all.indexOf(li);
        const next = all[i + 1] || all[i - 1];
        li.remove();
        changed(rule, part === "if" ? "remove-condition" : "remove-action");
        (_a = next ? ctl(next)[0] : $(`.xz-rule__${part} [data-xz-rule-add]`, rule)) == null ? void 0 : _a.focus();
        say(`${part === "if" ? "Condition" : "Action"} removed. ${rows(rule, part).length} left.`);
      };
      const setup7 = (rule) => {
        var _a;
        (_a = rule.dataset).id || (_a.id = `rule-${++made}`);
        for (const li of rows(rule, "if")) fit(li);
        paint(rule);
      };
      box.addEventListener("click", (e) => {
        var _a, _b;
        const rule = e.target.closest(".xz-rule");
        const add = e.target.closest("[data-xz-rule-add]");
        const rm = e.target.closest("[data-xz-rule-remove]");
        if (rule && add) {
          e.preventDefault();
          addRow(rule, add.closest(".xz-rule__then") || add.getAttribute("data-xz-rule-add") === "then" ? "then" : "if");
        } else if (rule && rm) {
          e.preventDefault();
          removeRow(rule, rm.closest("li"));
        } else if (e.target.closest("[data-xz-rules-add]")) {
          const tpl = $("template.xz-rules__tpl", box);
          const rule2 = (_a = tpl == null ? void 0 : tpl.content.firstElementChild) == null ? void 0 : _a.cloneNode(true);
          if (!rule2) return;
          rule2.removeAttribute("data-id");
          const last = rules().pop();
          if (last) last.after(rule2);
          else (box.querySelector(".xz-rules__list") || box).append(rule2);
          setup7(rule2);
          fire(box, "xz:rule", { id: rule2.dataset.id, change: "add-rule", rule: read(rule2) });
          (_b = $(".xz-rule__title input", rule2) || ctl($(".xz-rule__when", rule2) || rule2)[0]) == null ? void 0 : _b.focus();
          say("Rule added.");
        }
      });
      const onChange = (e) => {
        var _a;
        const rule = e.target.closest(".xz-rule");
        if (!rule) return;
        const li = e.target.closest(".xz-rule__rows > li");
        if (li && e.target === ctl(li)[0]) fit(li);
        if (e.target.matches("[data-xz-rule-on]")) {
          changed(rule, "switch");
          say(`${rule.getAttribute("aria-label") || ((_a = $(".xz-rule__title", rule)) == null ? void 0 : _a.textContent.trim()) || "Rule"} is ${isOn(rule) ? "on" : "off"}.`);
          return;
        }
        changed(rule, e.target.matches("[data-xz-rule-join]") ? "join" : "edit");
      };
      box.addEventListener("change", onChange);
      box.addEventListener("input", (e) => {
        const rule = e.target.closest(".xz-rule");
        if (rule && e.target.matches('input:not([type="checkbox"]), textarea')) paint(rule);
      });
      rules().forEach(setup7);
      box.xzRules = {
        read: () => rules().map(read),
        summary: (id) => {
          const r = rules().find((x) => x.dataset.id === id) || rules()[0];
          return r ? sentence(r) : "";
        }
      };
    }
  }

  // src/js/work/process.js
  var NS = "http://www.w3.org/2000/svg";
  var NARROW = 520;
  function initProcesses(root) {
    for (const fig of $$("[data-xz-process]", root)) {
      if (ready(fig, "Process")) continue;
      setup3(fig);
    }
  }
  function setup3(fig) {
    var _a, _b;
    fig.classList.add("xz-process");
    const list = $(".xz-process__steps", fig) || $("ol", fig);
    if (!list) return;
    list.classList.add("xz-process__steps");
    const cell = Math.max(4, Number(fig.getAttribute("data-grid")) || 16);
    fig.style.setProperty("--_cell", `${cell}px`);
    const nodes = () => $$(":scope > li", list);
    const titleOf = (n) => ($(".xz-process__title", n) || n).textContent.trim().replace(/\s+/g, " ");
    const uid2 = nextId("process");
    const icon = (n) => {
      var _a2, _b2;
      return ((_b2 = (_a2 = window.Xsenze) == null ? void 0 : _a2.icon) == null ? void 0 : _b2.call(_a2, n, { size: "sm" })) || "";
    };
    const bar = document.createElement("div");
    bar.className = "xz-process__bar";
    bar.innerHTML = `<div class="xz-process__views" role="group" aria-label="Show the process as"><button type="button" data-view="diagram" aria-pressed="true">${icon("share-2")}Diagram</button><button type="button" data-view="list" aria-pressed="false">${icon("list")}List</button></div><p class="xz-process__hint" id="${uid2}-hint">Drag a step, or press Space and the arrow keys</p>`;
    const view = document.createElement("div");
    view.className = "xz-process__view";
    const canvas = document.createElement("div");
    canvas.className = "xz-process__canvas";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "xz-process__lines");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const labels = document.createElement("div");
    labels.className = "xz-process__labels";
    labels.setAttribute("aria-hidden", "true");
    list.before(bar);
    bar.after(view);
    view.append(canvas);
    canvas.append(svg, list, labels);
    const live = Object.assign(document.createElement("p"), { className: "xz-sr-only" });
    live.setAttribute("aria-live", "polite");
    fig.append(live);
    const say = (t) => {
      live.textContent = "";
      requestAnimationFrame(() => live.textContent = t);
    };
    const pos = (n) => ({ x: Math.max(0, Math.round(Number(n.dataset.x) || 0)), y: Math.max(0, Math.round(Number(n.dataset.y) || 0)) });
    const place = (n) => {
      const p = pos(n);
      n.style.insetInlineStart = `${p.x * cell}px`;
      n.style.insetBlockStart = `${p.y * cell}px`;
    };
    const layout = () => Object.fromEntries(nodes().map((n) => [n.id, pos(n)]));
    const marker = (name) => `<marker id="${uid2}-${name}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="xz-process__arrow xz-process__arrow--${name}" d="M1,1 L9,5 L1,9 z"/></marker>`;
    const links = (n) => $$('.xz-process__next a[href^="#"]', n).map((a) => ({ to: document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1))), label: a.textContent.trim() })).filter((l) => l.to && list.contains(l.to)).map((l) => ({ ...l, label: l.label.toLowerCase() === titleOf(l.to).toLowerCase() ? "" : l.label }));
    const box = (n) => ({ x: n.offsetLeft, y: n.offsetTop, w: n.offsetWidth, h: n.offsetHeight });
    const draw = () => {
      if (fig.classList.contains("is-list")) return;
      const all = nodes();
      let right = 0;
      let bottom = 0;
      for (const n of all) {
        const b = box(n);
        right = Math.max(right, b.x + b.w);
        bottom = Math.max(bottom, b.y + b.h);
      }
      const NORMAL = { r: [1, 0], l: [-1, 0], t: [0, -1], b: [0, 1] };
      const edges = [];
      for (const n of all) {
        for (const { to, label } of links(n)) {
          const a = box(n);
          const b = box(to);
          const dx = b.x + b.w / 2 - (a.x + a.w / 2);
          const dy = b.y + b.h / 2 - (a.y + a.h / 2);
          const gapX = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w));
          const gapY = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
          const across = gapY <= 0 || gapX > gapY * 1.5;
          const [sa, sb] = across ? dx > 0 ? ["r", "l"] : ["t", "t"] : dy > 0 ? ["b", "t"] : ["t", "b"];
          edges.push({ n, to, label, a, b, sa, sb });
        }
      }
      const ports = /* @__PURE__ */ new Map();
      const port = (node, side, e, end, other) => {
        const k = `${node.id}|${side}`;
        if (!ports.has(k)) ports.set(k, []);
        ports.get(k).push({ e, end, at: side === "l" || side === "r" ? other.y + other.h / 2 : other.x + other.w / 2 });
      };
      for (const e of edges) port(e.n, e.sa, e, "p1", e.b), port(e.to, e.sb, e, "p2", e.a);
      for (const [k, list2] of ports) {
        const side = k.slice(k.lastIndexOf("|") + 1);
        list2.sort((p, q) => p.at - q.at);
        list2.forEach(({ e, end }, i) => {
          const bx = end === "p1" ? e.a : e.b;
          const t = (i + 1) / (list2.length + 1);
          e[end] = side === "r" || side === "l" ? { x: side === "r" ? bx.x + bx.w : bx.x, y: bx.y + bx.h * t } : { x: bx.x + bx.w * t, y: side === "b" ? bx.y + bx.h : bx.y };
        });
      }
      let out = `<defs>${marker("line")}${marker("done")}</defs>`;
      let tags = "";
      const r = (v) => Math.round(v * 10) / 10;
      for (const { n, label, sa, sb, p1, p2 } of edges) {
        const n1 = NORMAL[sa];
        const n2 = NORMAL[sb];
        let c1, c2;
        if (sa === "t" && sb === "t") {
          const top = Math.max(4, Math.min(p1.y, p2.y) - cell * 4);
          c1 = { x: p1.x, y: top }, c2 = { x: p2.x, y: top };
        } else {
          const k = Math.min(120, Math.max(cell * 2, Math.hypot(p2.x - p1.x, p2.y - p1.y) / 2));
          c1 = { x: p1.x + n1[0] * k, y: p1.y + n1[1] * k }, c2 = { x: p2.x + n2[0] * k, y: p2.y + n2[1] * k };
        }
        const done = n.dataset.state === "done";
        out += `<path class="xz-process__line${done ? " is-done" : ""}" d="M${r(p1.x)},${r(p1.y)} C${r(c1.x)},${r(c1.y)} ${r(c2.x)},${r(c2.y)} ${r(p2.x)},${r(p2.y)}" marker-end="url(#${uid2}-${done ? "done" : "line"})"/>`;
        if (label) tags += `<span class="xz-process__label" style="left:${r((p1.x + 3 * c1.x + 3 * c2.x + p2.x) / 8)}px;top:${r((p1.y + 3 * c1.y + 3 * c2.y + p2.y) / 8)}px">${esc(label)}</span>`;
      }
      const w = right;
      const h = bottom;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.innerHTML = out;
      labels.innerHTML = tags;
    };
    const redraw = perFrame(draw);
    let chosen = null;
    const setView = (v, by) => {
      if (by) chosen = v;
      const isList = v === "list";
      fig.classList.toggle("is-list", isList);
      for (const b of $$("[data-view]", bar)) b.setAttribute("aria-pressed", String(b.dataset.view === v));
      $(`#${uid2}-hint`, bar).hidden = isList;
      for (const n of nodes()) {
        if (isList) n.removeAttribute("tabindex");
        else n.tabIndex = 0;
      }
      if (!isList) redraw();
    };
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-view]");
      if (b) setView(b.dataset.view, true);
    });
    let held = null;
    const moved = (n, change) => {
      const p = pos(n);
      fire(fig, "xz:process", { id: n.id, x: p.x, y: p.y, change, layout: layout() });
    };
    const move = (n, x, y) => {
      n.dataset.x = String(Math.max(0, x));
      n.dataset.y = String(Math.max(0, y));
      place(n);
      redraw();
    };
    const select = (n) => {
      for (const m of nodes()) m.classList.toggle("is-selected", m === n);
      fire(fig, "xz:select", { id: n.id, node: n });
      say(`${titleOf(n)} selected.`);
    };
    list.addEventListener("pointerdown", (e) => {
      var _a2;
      const n = e.target.closest(".xz-process__node");
      if (!n || fig.classList.contains("is-list") || e.button !== 0 || e.target.closest("a, button, input, select, textarea")) return;
      const start = { px: e.clientX, py: e.clientY, ...pos(n) };
      let dragging = false;
      (_a2 = n.setPointerCapture) == null ? void 0 : _a2.call(n, e.pointerId);
      const onMove = (ev) => {
        const dx = ev.clientX - start.px;
        const dy = ev.clientY - start.py;
        if (!dragging && Math.hypot(dx, dy) < 4) return;
        if (!dragging) {
          dragging = true;
          n.classList.add("is-dragging");
        }
        const s = getComputedStyle(fig).direction === "rtl" ? -1 : 1;
        move(n, start.x + Math.round(dx * s / cell), start.y + Math.round(dy / cell));
      };
      const onUp = () => {
        n.removeEventListener("pointermove", onMove);
        n.removeEventListener("pointerup", onUp);
        n.removeEventListener("pointercancel", onUp);
        n.classList.remove("is-dragging");
        if (dragging) {
          const p = pos(n);
          if (p.x !== start.x || p.y !== start.y) moved(n, "move");
        } else select(n);
      };
      n.addEventListener("pointermove", onMove);
      n.addEventListener("pointerup", onUp);
      n.addEventListener("pointercancel", onUp);
    });
    list.addEventListener("keydown", (e) => {
      const n = e.target.closest(".xz-process__node");
      if (!n || e.target !== n || fig.classList.contains("is-list")) return;
      const drop = (keep) => {
        const h = held;
        held = null;
        n.classList.remove("is-held");
        n.removeAttribute("aria-describedby");
        if (!keep) {
          move(n, h.from.x, h.from.y);
          say(`${titleOf(n)} put back.`);
          return;
        }
        const p = pos(n);
        if (p.x !== h.from.x || p.y !== h.from.y) moved(n, "move");
        say(`${titleOf(n)} put down at column ${p.x + 1}, row ${p.y + 1}.`);
      };
      if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        if ((held == null ? void 0 : held.n) === n) return drop(true);
        held = { n, from: pos(n) };
        n.classList.add("is-held");
        say(`${titleOf(n)} picked up. Arrow keys move it, Space puts it down, Escape puts it back.`);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if ((held == null ? void 0 : held.n) === n) drop(true);
        else select(n);
      } else if (e.key === "Escape" && (held == null ? void 0 : held.n) === n) {
        e.preventDefault();
        drop(false);
      } else if ((held == null ? void 0 : held.n) === n && /^Arrow/.test(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 4 : 1;
        const s = getComputedStyle(fig).direction === "rtl" ? -1 : 1;
        const p = pos(n);
        const d = { ArrowLeft: [-step * s, 0], ArrowRight: [step * s, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
        move(n, p.x + d[0], p.y + d[1]);
        n.scrollIntoView({ block: "nearest", inline: "nearest", behavior: motionOn() ? "smooth" : "auto" });
        const q = pos(n);
        say(`Column ${q.x + 1}, row ${q.y + 1}.`);
      }
    });
    list.addEventListener("focusout", (e) => {
      if (held && e.target === held.n && !held.n.contains(e.relatedTarget)) {
        const n = held.n;
        held = null;
        n.classList.remove("is-held");
        const p = pos(n);
        moved(n, "move");
        say(`${titleOf(n)} put down at column ${p.x + 1}, row ${p.y + 1}.`);
      }
    });
    for (const n of nodes()) {
      n.classList.add("xz-process__node");
      n.id || (n.id = nextId("step"));
      (_a = n.dataset).kind || (_a.kind = "step");
      place(n);
    }
    fig.classList.add("is-diagram");
    const fits = () => {
      if (chosen) return;
      setView(fig.clientWidth && fig.clientWidth < NARROW ? "list" : "diagram");
    };
    if (typeof ResizeObserver === "function") new ResizeObserver(() => (fits(), redraw())).observe(fig);
    (_b = document.fonts) == null ? void 0 : _b.ready.then(redraw);
    fits();
    draw();
    fig.xzProcess = {
      layout,
      set: (l = {}) => {
        for (const n of nodes()) if (l[n.id]) n.dataset.x = String(l[n.id].x), n.dataset.y = String(l[n.id].y), place(n);
        redraw();
      },
      view: (v) => setView(v === "list" ? "list" : "diagram", true),
      redraw: draw
    };
  }

  // src/js/work/log.js
  var LEVELS = ["error", "warn", "info", "debug"];
  var NAMES = { error: "Error", warn: "Warning", info: "Info", debug: "Debug" };
  var SHORT = { error: "ERROR", warn: "WARN", info: "INFO", debug: "DEBUG" };
  var norm = (l) => {
    l = String(l || "").toLowerCase();
    if (/^(err|error|fatal|crit|critical|alert|emerg|severe)$/.test(l)) return "error";
    if (/^(warn|warning)$/.test(l)) return "warn";
    if (/^(debug|trace|verbose)$/.test(l)) return "debug";
    return "info";
  };
  var LINE = /^\s*(\d{4}-\d{2}-\d{2}[ T]\d{1,2}:\d{2}(?::\d{2}(?:[.,]\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?|\d{1,2}:\d{2}:\d{2}(?:[.,]\d+)?)?\s*\[?(fatal|critical|crit|error|err|warning|warn|info|notice|debug|trace)\]?:?\s*(.*)$/i;
  function initLogs(root) {
    for (const box of $$("[data-xz-log]", root)) if (!ready(box, "Log")) setup4(box);
  }
  function setup4(box) {
    box.classList.add("xz-log", "is-ready");
    const uid2 = nextId("log");
    const max = Number(box.dataset.max) || 5e3;
    const icon = (n) => {
      var _a, _b;
      return ((_b = (_a = window.Xsenze) == null ? void 0 : _a.icon) == null ? void 0 : _b.call(_a, n, { size: "sm" })) || "";
    };
    const name = box.getAttribute("aria-label") || "Log";
    let list = $("ol.xz-log__lines", box);
    const pre = !list && $(":scope > pre", box);
    if (!list) {
      list = document.createElement("ol");
      list.className = "xz-log__lines";
    }
    let made = 0;
    const shape = (li) => {
      li.dataset.n = String(++made);
      li.dataset.level = norm(li.dataset.level);
      if (!$(".xz-log__level", li)) {
        const lv = Object.assign(document.createElement("span"), { className: "xz-log__level", textContent: SHORT[li.dataset.level] });
        const t = li.querySelector(":scope > time");
        if (t) t.after(lv);
        else li.prepend(lv);
      }
      if (!$(".xz-log__msg", li)) {
        const msg2 = Object.assign(document.createElement("span"), { className: "xz-log__msg" });
        for (const n of [...li.childNodes]) if (!(n.nodeType === 1 && (n.tagName === "TIME" || n.classList.contains("xz-log__level")))) msg2.append(n);
        msg2.textContent = msg2.textContent.trim();
        li.append(msg2);
      }
      const msg = $(".xz-log__msg", li);
      msg.dataset.text = msg.textContent;
      return li;
    };
    const make = (e) => {
      var _a;
      const li = document.createElement("li");
      li.dataset.level = norm(e.level);
      li.innerHTML = `${e.time ? `<time>${esc(e.time)}</time>` : ""}<span class="xz-log__level">${SHORT[norm(e.level)]}</span><span class="xz-log__msg">${esc((_a = e.text) != null ? _a : "")}</span>`;
      return shape(li);
    };
    const parse2 = (text2) => {
      const out = [];
      for (const raw of String(text2).replace(/\r/g, "").split("\n")) {
        if (!raw.trim()) continue;
        const m = raw.match(LINE);
        if (!m && /^\s/.test(raw) && out.length) {
          out[out.length - 1].text += `
${raw}`;
          continue;
        }
        out.push(m ? { time: m[1] || "", level: m[2], text: m[3] } : { time: "", level: "info", text: raw });
      }
      return out;
    };
    const toEntries = (x) => Array.isArray(x) ? x.flatMap(toEntries) : typeof x === "string" ? parse2(x) : x ? [x] : [];
    if (pre) {
      list.append(...parse2(pre.textContent).map(make));
      pre.replaceWith(list);
    } else for (const li of $$(":scope > li", list)) shape(li);
    const bar = document.createElement("div");
    bar.className = "xz-log__bar";
    bar.innerHTML = `<div class="xz-log__levels" role="group" aria-label="Show lines by level">${LEVELS.map((l) => `<button type="button" class="xz-log__lv" data-level="${l}" aria-pressed="true"><span class="xz-log__dot" aria-hidden="true"></span>${NAMES[l]}<span class="xz-log__num">0</span></button>`).join("")}</div><div class="xz-log__find"><label class="xz-sr-only" for="${uid2}-q">Search ${esc(name)}</label><span class="xz-log__find-icon" aria-hidden="true">${icon("search")}</span><input class="xz-log__q" id="${uid2}-q" type="search" placeholder="Search" autocomplete="off" spellcheck="false" aria-describedby="${uid2}-hits"><span class="xz-log__hits" id="${uid2}-hits"></span><button type="button" class="xz-log__step" data-step="-1" aria-label="Previous match" disabled>${icon("chevron-up")}</button><button type="button" class="xz-log__step" data-step="1" aria-label="Next match" disabled>${icon("chevron-down")}</button></div><div class="xz-log__opts"><button type="button" class="xz-log__opt" data-opt="only" aria-pressed="false">Only matches</button><button type="button" class="xz-log__opt" data-opt="wrap" aria-pressed="${box.hasAttribute("data-wrap") ? box.dataset.wrap !== "false" : box.clientWidth < 480}">Wrap</button><button type="button" class="xz-log__opt" data-opt="follow" aria-pressed="${box.dataset.follow !== "false"}">Follow</button></div>`;
    const view = document.createElement("div");
    view.className = "xz-log__view";
    view.tabIndex = 0;
    view.setAttribute("role", "region");
    view.setAttribute("aria-label", `${name}, lines`);
    const newest = Object.assign(document.createElement("button"), { type: "button", className: "xz-log__newest", hidden: true });
    const empty = Object.assign(document.createElement("p"), { className: "xz-log__empty", hidden: true, textContent: "No lines match." });
    const live = Object.assign(document.createElement("p"), { className: "xz-sr-only" });
    live.setAttribute("aria-live", "polite");
    box.prepend(bar);
    bar.after(view);
    view.append(list, empty);
    view.after(newest, live);
    const q = $(".xz-log__q", bar);
    const hits = $(".xz-log__hits", bar);
    const [prevBtn, nextBtn] = $$(".xz-log__step", bar);
    const opt = (k) => $(`[data-opt="${k}"]`, bar);
    const pressed = (b) => b.getAttribute("aria-pressed") === "true";
    const shown = new Set(LEVELS);
    let query2 = "";
    let marks = [];
    let at = -1;
    let waiting = 0;
    let follow = pressed(opt("follow"));
    box.classList.toggle("is-wrap", pressed(opt("wrap")));
    const rows = () => $$(":scope > li", list);
    const atEnd = () => view.scrollHeight - view.scrollTop - view.clientHeight < 6;
    const toEnd = () => {
      view.scrollTop = view.scrollHeight;
      requestAnimationFrame(() => follow && (view.scrollTop = view.scrollHeight));
    };
    const say = (t) => {
      live.textContent = "";
      requestAnimationFrame(() => live.textContent = t);
    };
    const count = () => {
      const c = { error: 0, warn: 0, info: 0, debug: 0 };
      for (const li of rows()) c[li.dataset.level]++;
      for (const b of $$(".xz-log__lv", bar)) {
        const n = c[b.dataset.level];
        $(".xz-log__num", b).textContent = number(n);
        b.hidden = !n && b.dataset.level !== "error" && b.dataset.level !== "info";
        b.setAttribute("aria-label", `${NAMES[b.dataset.level]}, ${number(n)} ${n === 1 ? "line" : "lines"}`);
      }
    };
    const report = (change) => fire(box, "xz:log", { change, levels: [...shown], query: query2, matches: marks.length, count: rows().length });
    const paintLine = (li, needle) => {
      const msg = $(".xz-log__msg", li);
      const text2 = msg.dataset.text;
      if (!needle) {
        if (msg.firstElementChild) msg.textContent = text2;
        return false;
      }
      const low = text2.toLowerCase();
      let i = low.indexOf(needle);
      if (i < 0) {
        if (msg.firstElementChild) msg.textContent = text2;
        return false;
      }
      let html = "";
      let from = 0;
      while (i >= 0) {
        html += `${esc(text2.slice(from, i))}<mark class="xz-log__hit">${esc(text2.slice(i, i + needle.length))}</mark>`;
        from = i + needle.length;
        i = low.indexOf(needle, from);
      }
      msg.innerHTML = html + esc(text2.slice(from));
      return true;
    };
    const showHits = () => {
      const n = marks.length;
      hits.textContent = query2 ? n ? `${number(at + 1)} of ${number(n)}` : "No matches" : "";
      prevBtn.disabled = nextBtn.disabled = !n;
    };
    const go = (i, speak = true) => {
      var _a;
      if (!marks.length) return showHits();
      (_a = marks[at]) == null ? void 0 : _a.classList.remove("is-current");
      at = (i + marks.length) % marks.length;
      const m = marks[at];
      m.classList.add("is-current");
      const li = m.closest("li");
      const top = li.offsetTop - view.clientHeight / 2 + li.offsetHeight / 2;
      view.scrollTop = Math.max(0, top);
      const left = m.offsetLeft - view.clientWidth / 2;
      if (!box.classList.contains("is-wrap")) view.scrollLeft = Math.max(0, left);
      setFollow(false, true);
      showHits();
      if (speak) say(`Match ${number(at + 1)} of ${number(marks.length)}, line ${li.dataset.n}: ${$(".xz-log__msg", li).dataset.text.slice(0, 120)}`);
    };
    const apply = (lines = rows()) => {
      var _a;
      const needle = query2.toLowerCase();
      const only = pressed(opt("only")) && needle;
      for (const li of lines) {
        const hit = paintLine(li, needle);
        li.hidden = !shown.has(li.dataset.level) || only && !hit;
      }
      marks = $$("li:not([hidden]) .xz-log__hit", list);
      at = marks.length ? Math.min(Math.max(at, 0), marks.length - 1) : -1;
      (_a = marks[at]) == null ? void 0 : _a.classList.add("is-current");
      empty.hidden = rows().some((li) => !li.hidden);
      showHits();
    };
    const setFollow = (on, quiet) => {
      follow = on;
      opt("follow").setAttribute("aria-pressed", String(on));
      if (on) {
        waiting = 0;
        newest.hidden = true;
        toEnd();
      }
      if (!quiet) report("follow");
    };
    bar.addEventListener("click", (e) => {
      const lv = e.target.closest(".xz-log__lv");
      const step = e.target.closest(".xz-log__step");
      const o = e.target.closest(".xz-log__opt");
      if (lv) {
        const on = !pressed(lv);
        lv.setAttribute("aria-pressed", String(on));
        shown[on ? "add" : "delete"](lv.dataset.level);
        apply();
        if (follow) toEnd();
        report("filter");
      } else if (step) go(at + Number(step.dataset.step));
      else if (o) {
        const on = !pressed(o);
        if (o.dataset.opt === "follow") return setFollow(on);
        o.setAttribute("aria-pressed", String(on));
        if (o.dataset.opt === "wrap") box.classList.toggle("is-wrap", on);
        if (o.dataset.opt === "only") apply();
        report(o.dataset.opt);
      }
    });
    let timer = 0;
    q.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        query2 = q.value.trim();
        at = 0;
        apply();
        if (marks.length) go(0, false);
        say(query2 ? marks.length ? `${number(marks.length)} ${marks.length === 1 ? "match" : "matches"}` : "No matches" : "Search cleared");
        report("search");
      }, 140);
    });
    q.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        go(at + (e.shiftKey ? -1 : 1));
      } else if (e.key === "Escape" && q.value) {
        e.preventDefault();
        q.value = "";
        q.dispatchEvent(new Event("input"));
      }
    });
    newest.addEventListener("click", () => {
      setFollow(true);
      view.focus({ preventScroll: true });
    });
    let lastTop = 0;
    view.addEventListener("scroll", () => {
      const up = view.scrollTop < lastTop;
      lastTop = view.scrollTop;
      if (follow && up && !atEnd()) setFollow(false);
      else if (!follow && atEnd() && waiting) setFollow(true);
    }, { passive: true });
    let queue = [];
    let frame = 0;
    let spoke = 0;
    const flush = () => {
      frame = 0;
      const items = queue;
      queue = [];
      const stick = follow;
      const frag = document.createDocumentFragment();
      const added = items.map(make);
      frag.append(...added);
      list.append(frag);
      const over = rows().length - max;
      if (over > 0) for (const li of rows().slice(0, over)) li.remove();
      apply(added);
      count();
      box.style.setProperty("--_digits", String(String(made).length));
      if (stick) toEnd();
      else {
        waiting += added.filter((li) => !li.hidden).length;
        if (waiting) {
          newest.hidden = false;
          newest.innerHTML = `${icon("arrow-down")}Jump to newest \xB7 ${number(waiting)} new`;
        }
      }
      const errors = added.filter((li) => li.dataset.level === "error");
      if (errors.length && Date.now() - spoke > 4e3) {
        spoke = Date.now();
        say(errors.length === 1 ? `New error: ${$(".xz-log__msg", errors[0]).dataset.text.split("\n")[0].slice(0, 140)}` : `${number(errors.length)} new errors`);
      }
      report("add");
    };
    const add = (x) => {
      queue.push(...toEntries(x));
      if (!frame) frame = requestAnimationFrame(flush);
    };
    count();
    box.style.setProperty("--_digits", String(String(made).length));
    apply();
    requestAnimationFrame(() => follow && toEnd());
    if (typeof ResizeObserver === "function") new ResizeObserver(() => follow && (view.scrollTop = view.scrollHeight)).observe(list);
    box.xzLog = {
      add,
      clear: () => {
        list.replaceChildren();
        made = 0;
        waiting = 0;
        newest.hidden = true;
        apply();
        count();
        report("clear");
      },
      search: (s = "") => {
        q.value = s;
        q.dispatchEvent(new Event("input"));
      },
      levels: (want = LEVELS) => {
        shown.clear();
        for (const l of want) shown.add(norm(l));
        for (const b of $$(".xz-log__lv", bar)) b.setAttribute("aria-pressed", String(shown.has(b.dataset.level)));
        apply();
        report("filter");
      },
      follow: (on = true) => setFollow(Boolean(on)),
      lines: () => rows().map((li) => {
        var _a;
        return { n: Number(li.dataset.n), level: li.dataset.level, time: ((_a = $("time", li)) == null ? void 0 : _a.textContent) || "", text: $(".xz-log__msg", li).dataset.text };
      })
    };
  }

  // src/js/work/diff.js
  function diffLists(a, b, same = (x, y) => x === y) {
    let s = 0;
    while (s < a.length && s < b.length && same(a[s], b[s])) s++;
    let ea = a.length;
    let eb = b.length;
    while (ea > s && eb > s && same(a[ea - 1], b[eb - 1])) ea--, eb--;
    const n = ea - s;
    const m = eb - s;
    const mid = [];
    const max = n + m;
    if (max) {
      const off = max + 1;
      const v = new Int32Array(2 * max + 3);
      const trace = [];
      let done = false;
      const limit = Math.min(max, 3e3);
      for (let d = 0; d <= limit && !done; d++) {
        trace.push(v.slice());
        for (let k = -d; k <= d; k += 2) {
          let x = k === -d || k !== d && v[off + k - 1] < v[off + k + 1] ? v[off + k + 1] : v[off + k - 1] + 1;
          let y = x - k;
          while (x < n && y < m && same(a[s + x], b[s + y])) x++, y++;
          v[off + k] = x;
          if (x >= n && y >= m) {
            done = true;
            break;
          }
        }
      }
      if (!done) {
        for (let i = 0; i < n; i++) mid.push(["-", s + i]);
        for (let j = 0; j < m; j++) mid.push(["+", void 0, s + j]);
      } else {
        let x = n;
        let y = m;
        for (let d = trace.length - 1; d >= 0; d--) {
          const t = trace[d];
          const k = x - y;
          const pk = k === -d || k !== d && t[off + k - 1] < t[off + k + 1] ? k + 1 : k - 1;
          const px = d ? t[off + pk] : 0;
          const py = d ? px - pk : 0;
          while (x > px && y > py) mid.push(["=", s + --x, s + --y]);
          if (d) mid.push(x === px ? ["+", void 0, s + --y] : ["-", s + --x]);
          x = px;
          y = py;
        }
        mid.reverse();
      }
    }
    const out = [];
    for (let i = 0; i < s; i++) out.push(["=", i, i]);
    out.push(...mid);
    for (let i = 0; i < a.length - ea; i++) out.push(["=", ea + i, eb + i]);
    return out;
  }
  var TOKENS = /\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu;
  function words2(oldText, newText) {
    const a = oldText.match(TOKENS) || [];
    const b = newText.match(TOKENS) || [];
    if (a.length * b.length > 4e4) return null;
    const ops = diffLists(a, b);
    let changed = 0;
    let o = "";
    let n = "";
    for (const [t, i, j] of ops) {
      if (t === "=") o += esc(a[i]), n += esc(b[j]);
      else if (t === "-") o += `<mark>${esc(a[i])}</mark>`, changed += a[i].length;
      else n += `<mark>${esc(b[j])}</mark>`, changed += b[j].length;
    }
    if (changed > 0.6 * (oldText.length + newText.length)) return null;
    return [o.replace(/<\/mark><mark>/g, ""), n.replace(/<\/mark><mark>/g, "")];
  }
  function fromTexts(oldText, newText) {
    const a = oldText.replace(/\r/g, "").replace(/\n$/, "").split("\n");
    const b = newText.replace(/\r/g, "").replace(/\n$/, "").split("\n");
    return diffLists(a, b).map(([t, i, j]) => t === "=" ? { t, o: i + 1, n: j + 1, text: b[j] } : t === "-" ? { t, o: i + 1, text: a[i] } : { t, n: j + 1, text: b[j] });
  }
  function fromPatch(patch) {
    const rows = [];
    let o = 0;
    let n = 0;
    let file = "";
    for (const line of patch.replace(/\r/g, "").split("\n")) {
      const h = line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@ ?(.*)$/);
      if (h) {
        o = +h[1];
        n = +h[2];
        rows.push({ t: "@", text: line, o, n, note: h[3] });
      } else if (/^(\+\+\+|---) /.test(line)) {
        if (line.startsWith("+++")) file = line.slice(4).replace(/^b\//, "");
      } else if (!rows.length || /^(diff |index |\\ No newline)/.test(line)) continue;
      else if (line[0] === "+") rows.push({ t: "+", n: n++, text: line.slice(1) });
      else if (line[0] === "-") rows.push({ t: "-", o: o++, text: line.slice(1) });
      else rows.push({ t: "=", o: o++, n: n++, text: line.slice(1) });
    }
    return { rows, file };
  }
  function pairWords(rows) {
    for (let i = 0; i < rows.length; ) {
      if (rows[i].t !== "-" && rows[i].t !== "+") {
        i++;
        continue;
      }
      const del = [];
      const add = [];
      while (i < rows.length && (rows[i].t === "-" || rows[i].t === "+")) (rows[i].t === "-" ? del : add).push(rows[i++]);
      let from = 0;
      for (const d of del) {
        for (let k = from; k < add.length; k++) {
          const w = words2(d.text, add[k].text);
          if (!w) continue;
          [d.html, add[k].html] = w;
          d.pair = add[k];
          add[k].pair = d;
          from = k + 1;
          break;
        }
      }
    }
    return rows;
  }
  function initDiffs(root) {
    for (const box of root.querySelectorAll("[data-xz-diff]")) if (!ready(box, "Diff")) setup5(box);
  }
  function setup5(box) {
    var _a, _b, _c, _d;
    box.classList.add("xz-diff");
    const ctx = Number((_a = box.dataset.context) != null ? _a : 3);
    const icon = (n) => {
      var _a2, _b2;
      return ((_b2 = (_a2 = window.Xsenze) == null ? void 0 : _a2.icon) == null ? void 0 : _b2.call(_a2, n, { size: "sm" })) || "";
    };
    const sources = [$(".xz-diff__old", box), $(".xz-diff__new", box), $(".xz-diff__patch", box)];
    let rows = [];
    let file = box.dataset.file || "";
    const read = (oldText, newText, patch) => {
      if (patch != null) {
        const p = fromPatch(patch);
        rows = p.rows;
        file || (file = p.file);
      } else rows = fromTexts(oldText != null ? oldText : "", newText != null ? newText : "");
      pairWords(rows);
    };
    if (!sources[2] && !(sources[0] && sources[1])) return;
    read((_b = sources[0]) == null ? void 0 : _b.textContent, (_c = sources[1]) == null ? void 0 : _c.textContent, (_d = sources[2]) == null ? void 0 : _d.textContent);
    box.classList.add("is-ready");
    for (const s of sources) if (s) s.hidden = true;
    const bar = document.createElement("div");
    bar.className = "xz-diff__bar";
    const wrap = document.createElement("div");
    wrap.className = "xz-diff__scroll";
    box.append(bar, wrap);
    const opened = /* @__PURE__ */ new Set();
    let view = box.dataset.view || "";
    let chosen = Boolean(view);
    const stats = () => ({ added: rows.filter((r) => r.t === "+").length, removed: rows.filter((r) => r.t === "-").length });
    const paintBar = () => {
      const { added, removed } = stats();
      const total = added + removed || 1;
      const greens = Math.round(added / total * 5);
      const blocks = Array.from({ length: 5 }, (_, i) => `<span class="${i < greens ? "is-add" : "is-del"}"></span>`).join("");
      bar.innerHTML = `<span class="xz-diff__file">${icon("file-text")}<span>${esc(file || "Changes")}</span></span><span class="xz-diff__counts"><span class="xz-diff__plus">+${number(added)}</span><span class="xz-diff__minus">\u2212${number(removed)}</span><span class="xz-diff__blocks" aria-hidden="true">${added + removed ? blocks : ""}</span><span class="xz-sr-only">${number(added)} ${added === 1 ? "line" : "lines"} added, ${number(removed)} removed</span></span><span class="xz-diff__views" role="group" aria-label="Show the changes"><button type="button" data-view="split" aria-pressed="${view === "split"}">Split</button><button type="button" data-view="unified" aria-pressed="${view === "unified"}">Unified</button></span>`;
    };
    const groups = () => {
      const out = [];
      const near = rows.map(() => false);
      rows.forEach((r, i) => {
        if (r.t === "=") return;
        for (let k = Math.max(0, i - ctx); k <= Math.min(rows.length - 1, i + ctx); k++) near[k] = true;
      });
      for (let i = 0; i < rows.length; ) {
        if (rows[i].t !== "=" || near[i]) {
          out.push(rows[i++]);
          continue;
        }
        const start = i;
        while (i < rows.length && rows[i].t === "=" && !near[i]) i++;
        const run2 = rows.slice(start, i);
        if (run2.length < 4 || opened.has(start)) out.push(...run2);
        else out.push({ t: "fold", at: start, count: run2.length, from: run2[0].n });
      }
      return out;
    };
    const sr = { "+": "Added", "-": "Removed" };
    const code = (r) => {
      var _a2;
      return `<td class="xz-diff__code">${r.t === "+" || r.t === "-" ? `<span class="xz-sr-only">${sr[r.t]}: </span>` : ""}${(_a2 = r.html) != null ? _a2 : esc(r.text)}</td>`;
    };
    const num = (v) => `<td class="xz-diff__n">${v != null ? v : ""}</td>`;
    const cls = { "+": "is-add", "-": "is-del", "=": "" };
    const fold2 = (g, span2) => `<tr class="xz-diff__fold"><td colspan="${span2}"><button type="button" data-open="${g.at}">${icon("chevrons-up-down")}Show ${number(g.count)} unchanged ${g.count === 1 ? "line" : "lines"}</button></td></tr>`;
    const hunk = (g, span2) => `<tr class="xz-diff__hunk"><td colspan="${span2}"><span aria-hidden="true">${esc(g.text)}</span><span class="xz-sr-only">From line ${g.o} before and line ${g.n} after${g.note ? `, in ${esc(g.note)}` : ""}</span></td></tr>`;
    const unified = (list) => list.map((g) => {
      if (g.t === "fold") return fold2(g, 4);
      if (g.t === "@") return hunk(g, 4);
      return `<tr class="${cls[g.t]}">${num(g.o)}${num(g.n)}<td class="xz-diff__sign" aria-hidden="true">${g.t === "=" ? "" : g.t === "-" ? "\u2212" : "+"}</td>${code(g)}</tr>`;
    }).join("");
    const split = (list) => {
      let html = "";
      for (let i = 0; i < list.length; ) {
        const g = list[i];
        if (g.t === "fold" || g.t === "@") {
          html += g.t === "fold" ? fold2(g, 4) : hunk(g, 4);
          i++;
        } else if (g.t === "=") {
          html += `<tr>${num(g.o)}${code(g)}${num(g.n)}${code(g)}</tr>`;
          i++;
        } else {
          const del = [];
          const add = [];
          while (i < list.length && (list[i].t === "-" || list[i].t === "+")) (list[i].t === "-" ? del : add).push(list[i++]);
          const lines = [];
          let j = 0;
          for (const d of del) {
            if (d.pair) {
              while (add[j] && add[j] !== d.pair) lines.push([null, add[j++]]);
              lines.push([d, add[j++]]);
            } else lines.push([d, null]);
          }
          while (add[j]) lines.push([null, add[j++]]);
          for (let k = 0; k < lines.length - 1; k++) {
            if (lines[k][0] && !lines[k][1] && !lines[k + 1][0] && lines[k + 1][1]) lines.splice(k, 2, [lines[k][0], lines[k + 1][1]]);
          }
          for (const [d, a] of lines) {
            html += `<tr>${d ? `<td class="xz-diff__n is-del">${d.o}</td>${code(d).replace('<td class="xz-diff__code">', '<td class="xz-diff__code is-del">')}` : '<td class="xz-diff__n is-none"></td><td class="xz-diff__code is-none"></td>'}${a ? `<td class="xz-diff__n is-add">${a.n}</td>${code(a).replace('<td class="xz-diff__code">', '<td class="xz-diff__code is-add">')}` : '<td class="xz-diff__n is-none"></td><td class="xz-diff__code is-none"></td>'}</tr>`;
          }
        }
      }
      return html;
    };
    const draw = () => {
      const { added, removed } = stats();
      const list = groups();
      const cols = view === "split" ? '<col class="xz-diff__ncol"><col><col class="xz-diff__ncol"><col>' : '<col class="xz-diff__ncol"><col class="xz-diff__ncol"><col class="xz-diff__scol"><col>';
      const head = view === "split" ? '<tr><th scope="col"><span class="xz-sr-only">Line before</span></th><th scope="col">Before</th><th scope="col"><span class="xz-sr-only">Line after</span></th><th scope="col">After</th></tr>' : '<tr><th scope="col"><span class="xz-sr-only">Line before</span></th><th scope="col"><span class="xz-sr-only">Line after</span></th><th scope="col"><span class="xz-sr-only">Change</span></th><th scope="col"><span class="xz-sr-only">Code</span></th></tr>';
      wrap.innerHTML = `<table class="xz-diff__table xz-diff__table--${view}"><caption class="xz-sr-only">${esc(file || "Changes")}: ${number(added)} added, ${number(removed)} removed</caption><colgroup>${cols}</colgroup><thead class="${view === "split" ? "" : "xz-sr-only"}">${head}</thead><tbody>${view === "split" ? split(list) : unified(list)}</tbody></table>`;
      box.classList.toggle("is-split", view === "split");
    };
    const setView = (v, by) => {
      if (v !== "split" && v !== "unified") return;
      if (by) chosen = true;
      if (v === view) return;
      view = v;
      paintBar();
      draw();
      fire(box, "xz:diff", { view, ...stats() });
    };
    bar.addEventListener("click", (e) => {
      var _a2;
      const b = e.target.closest("[data-view]");
      if (b) {
        setView(b.dataset.view, true);
        (_a2 = $(`[data-view="${b.dataset.view}"]`, bar)) == null ? void 0 : _a2.focus();
      }
    });
    wrap.addEventListener("click", (e) => {
      const b = e.target.closest("[data-open]");
      if (!b) return;
      const at = Number(b.dataset.open);
      opened.add(at);
      draw();
      const tr = [...wrap.querySelectorAll("tbody tr")].find((t) => {
        var _a2;
        return ((_a2 = t.querySelector(".xz-diff__n")) == null ? void 0 : _a2.textContent) === String(rows[at].o);
      });
      if (tr) {
        tr.tabIndex = -1;
        tr.focus();
      }
    });
    const fits = () => {
      if (chosen) return;
      const want = box.clientWidth < 640 ? "unified" : box.dataset.view || "split";
      if (want !== view) {
        view = want;
        paintBar();
        draw();
      }
    };
    if (!view) view = "split";
    paintBar();
    draw();
    if (!chosen && typeof ResizeObserver === "function") new ResizeObserver(fits).observe(box);
    fits();
    box.xzDiff = {
      view: (v) => setView(v, true),
      stats,
      set: (oldText, newText) => {
        read(oldText, newText);
        opened.clear();
        paintBar();
        draw();
        fire(box, "xz:diff", { view, ...stats() });
      }
    };
  }

  // src/js/work/pipeline.js
  var WORDS = { done: "Passed", running: "Running", failed: "Failed", waiting: "Waiting", skipped: "Skipped", manual: "Waiting for someone to start it", cancelled: "Cancelled" };
  var span = (s) => {
    s = Math.max(0, Math.round(s));
    const h = Math.floor(s / 3600);
    const m = Math.floor(s % 3600 / 60);
    const sec = s % 60;
    return h ? `${h} h ${String(m).padStart(2, "0")} m` : m ? `${m} m ${String(sec).padStart(2, "0")} s` : `${sec} s`;
  };
  var mins = (m) => {
    m = Math.max(0, Math.round(m));
    const h = Math.floor(m / 60);
    return h ? m % 60 ? `${h} h ${m % 60} m` : `${h} h` : `${m} m`;
  };
  var ticks = /* @__PURE__ */ new Set();
  var clock2 = 0;
  var tick = () => ticks.forEach((f) => f());
  var run = () => {
    if (!clock2 && ticks.size) clock2 = setInterval(() => document.hidden || tick(), 1e3);
  };
  function initPipelines(root) {
    for (const box of $$("[data-xz-pipeline]", root)) if (!ready(box, "Pipeline")) setup6(box);
    for (const el of $$("[data-xz-sla]", root)) if (!ready(el, "Sla")) sla(el);
    run();
  }
  function setup6(box) {
    box.classList.add("xz-pipeline");
    const live = Object.assign(document.createElement("p"), { className: "xz-sr-only" });
    live.setAttribute("aria-live", "polite");
    box.append(live);
    const items = () => $$(".xz-pipeline__stages > li, .xz-pipeline__jobs > li", box);
    const nameOf = (li) => {
      var _a;
      return ((_a = $(".xz-pipeline__name", li) || li.querySelector(":scope > a, :scope > span:not(.xz-pipeline__state):not(.xz-pipeline__time)")) == null ? void 0 : _a.textContent.trim()) || li.dataset.id || "Step";
    };
    const timeOf = (li) => li.querySelector(":scope > .xz-pipeline__time, :scope > .xz-pipeline__stage > .xz-pipeline__time");
    const started = /* @__PURE__ */ new Map();
    const said = [];
    const word = (li) => {
      const host = li.querySelector(":scope > .xz-pipeline__stage") || li;
      let w = host.querySelector(":scope > .xz-pipeline__state");
      if (!w) {
        w = Object.assign(document.createElement("span"), { className: "xz-pipeline__state xz-sr-only" });
        host.prepend(w);
      }
      w.textContent = `${WORDS[li.dataset.state] || li.dataset.state || "Waiting"}: `;
    };
    const show2 = (li) => {
      const t = timeOf(li);
      if (t && started.has(li)) t.textContent = span((Date.now() - started.get(li)) / 1e3);
    };
    const follow = (li) => {
      if (li.dataset.state !== "running") return started.delete(li);
      if (started.has(li)) return;
      const at = li.dataset.started ? Date.parse(li.dataset.started) : Date.now() - (Number(li.dataset.seconds) || 0) * 1e3;
      started.set(li, Number.isFinite(at) ? at : Date.now());
      show2(li);
    };
    for (const li of items()) {
      word(li);
      follow(li);
    }
    ticks.add(() => started.forEach((_, li) => li.isConnected ? show2(li) : started.delete(li)));
    box.xzPipeline = {
      state: (id) => {
        var _a;
        return (_a = box.querySelector(`[data-id="${CSS.escape(id)}"]`)) == null ? void 0 : _a.dataset.state;
      },
      set(id, state, { seconds } = {}) {
        const li = box.querySelector(`[data-id="${CSS.escape(id)}"]`);
        if (!li) return;
        const was = started.get(li);
        li.dataset.state = state;
        if (state === "running") {
          li.removeAttribute("data-started");
          li.dataset.seconds = String(seconds || 0);
        }
        started.delete(li);
        follow(li);
        word(li);
        const took = seconds != null ? seconds : was ? (Date.now() - was) / 1e3 : null;
        const t = timeOf(li);
        if (t && state !== "running") t.textContent = took != null && state !== "waiting" && state !== "skipped" && state !== "manual" ? span(took) : "";
        if (!said.length) {
          live.textContent = "";
          requestAnimationFrame(() => live.textContent = said.splice(0).join(" "));
        }
        said.push(`${nameOf(li)}: ${(WORDS[state] || state).toLowerCase()}${took != null && (state === "done" || state === "failed") ? ` after ${span(took)}` : ""}.`);
        fire(box, "xz:pipeline", { id, state, seconds: took });
        run();
      }
    };
  }
  function sla(el) {
    var _a;
    el.classList.add("xz-sla");
    const warn = Number((_a = el.dataset.warn) != null ? _a : 30);
    let due = el.dataset.minutes != null ? Date.now() + Number(el.dataset.minutes) * 6e4 : Date.parse(el.getAttribute("datetime"));
    if (!Number.isFinite(due)) return;
    let state = "";
    let frozen = null;
    const paint = () => {
      const paused = el.hasAttribute("data-paused");
      if (paused && frozen == null) frozen = (due - Date.now()) / 6e4;
      if (!paused && frozen != null) due = Date.now() + frozen * 6e4, frozen = null;
      const left = paused ? frozen : (due - Date.now()) / 6e4;
      const next = paused ? "paused" : left < 0 ? "over" : left <= warn ? "warn" : "ok";
      el.textContent = paused ? `Paused \xB7 ${mins(left)} left` : left < 0 ? `Over by ${mins(-left)}` : left < 1 ? "Due now" : `${mins(left)} left`;
      if (next !== state) {
        el.classList.remove(`is-${state}`);
        el.classList.add(`is-${next}`);
        if (state && (next === "warn" || next === "over")) fire(el, "xz:sla", { state: next });
        state = next;
      }
    };
    paint();
    new MutationObserver(paint).observe(el, { attributes: true, attributeFilter: ["data-paused"] });
    let last = 0;
    ticks.add(() => {
      if (!el.isConnected || Date.now() - last < 15e3) return;
      last = Date.now();
      paint();
    });
  }

  // src/js/work/index.js
  var plugin = {
    name: "work",
    init(root, helpers) {
      initTasks(root);
      initSums(root);
      initOkrs(root);
      initTimesheets(root);
      initTrackers(root);
      initPermissions(root);
      initChains(root);
      initMentions(root);
      initActivity(root);
      initVotes(root);
      initPresence(root);
      initImports(root);
      initWidgets(root, helpers);
      initRules(root);
      initProcesses(root);
      initLogs(root);
      initDiffs(root);
      initPipelines(root);
    }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
