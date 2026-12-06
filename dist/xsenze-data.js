/*! Xsenze UI Kit Data v0.15.0 | MIT */
var XsenzeData = (() => {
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

  // src/js/data/index.js
  var index_exports = {};
  __export(index_exports, {
    data: () => plugin,
    default: () => index_default
  });

  // src/js/shared.js
  var $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  var ready = (el, key) => {
    const k = `xz${key}Ready`;
    if (el.dataset[k]) return true;
    el.dataset[k] = "1";
    return false;
  };
  var fire = (el, type, detail, cancelable = false) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, cancelable, detail }));
  var esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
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
  function watch(el, cb, options = {}) {
    if (typeof IntersectionObserver !== "function") {
      cb(true);
      return null;
    }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => cb(e.isIntersecting, e)), options);
    io.observe(el);
    return io;
  }
  function perFrame(fn) {
    let frame = 0;
    return () => {
      if (!frame) frame = requestAnimationFrame(() => (frame = 0, fn()));
    };
  }
  var isRtl = (el = document.documentElement) => getComputedStyle(el).direction === "rtl";
  function dirKey(e, el) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return null;
    const forward = e.key === "ArrowRight";
    return forward !== isRtl(el) ? "next" : "prev";
  }

  // src/js/data/grid.js
  var OVERSCAN = 8;
  var MIN = 48;
  var H = {};
  function initGrids(root, helpers) {
    H = helpers || H;
    for (const el of $$("[data-xz-datagrid]", root)) if (!ready(el, "Grid")) grid(el);
  }
  function grid(el) {
    var _a, _b, _c;
    const table = el.querySelector("table");
    if (!(table == null ? void 0 : table.tHead)) return;
    el.classList.add("xz-datagrid");
    const parse = ((_a = H.format) == null ? void 0 : _a.parse) || Number;
    const headRow = table.tHead.rows[0];
    const cols = [...headRow.cells].map((th, i) => ({
      th,
      key: th.dataset.key || `c${i}`,
      label: th.textContent.trim(),
      type: th.dataset.type || "text",
      edit: th.hasAttribute("data-edit"),
      pin: th.dataset.pin || "",
      width: 0
    }));
    const read = (td, c) => {
      var _a2, _b2;
      const v = (_b2 = (_a2 = td == null ? void 0 : td.dataset.value) != null ? _a2 : td == null ? void 0 : td.textContent.trim()) != null ? _b2 : "";
      return c.type === "number" || c.type === "inr" ? parse(v) : v;
    };
    let rows = [...((_b = table.tBodies[0]) == null ? void 0 : _b.rows) || []].map((tr) => Object.fromEntries(cols.map((c, i) => [c.key, read(tr.cells[i], c)])));
    let view = [];
    let sortKey = "";
    let sortDir = 0;
    let query2 = "";
    let test = null;
    let rowH = 40;
    let start = 0;
    let active = { r: -1, c: 0 };
    let editing = null;
    table.setAttribute("role", "grid");
    const label = el.getAttribute("aria-label") || ((_c = table.caption) == null ? void 0 : _c.textContent.trim());
    if (label && !table.getAttribute("aria-label")) table.setAttribute("aria-label", label);
    el.removeAttribute("aria-label");
    for (const c of cols) c.width = Math.max(MIN, c.th.dataset.width ? toPx(c.th.dataset.width, el) : c.th.getBoundingClientRect().width || 120);
    const colgroup = document.createElement("colgroup");
    colgroup.innerHTML = cols.map(() => "<col>").join("");
    table.prepend(colgroup);
    table.classList.add("is-fixed");
    const body = table.tBodies[0] || table.createTBody();
    const status = Object.assign(document.createElement("p"), { className: "xz-sr-only" });
    status.setAttribute("aria-live", "polite");
    el.after(status);
    const fmt = (v, c) => {
      var _a2, _b2, _c2;
      if (v == null || v === "" || typeof v === "number" && Number.isNaN(v)) return "";
      if (c.type === "inr") return ((_a2 = H.format) == null ? void 0 : _a2.inr) ? H.format.inr(v) : String(v);
      if (c.type === "number") return ((_b2 = H.format) == null ? void 0 : _b2.number) ? H.format.number(v) : String(v);
      if (c.type === "date" && /^\d{4}-\d{2}-\d{2}/.test(v) && ((_c2 = H.format) == null ? void 0 : _c2.date)) return H.format.date(v);
      return String(v);
    };
    const isNum = (c) => c.type === "number" || c.type === "inr";
    const offsets = () => {
      const out = cols.map(() => null);
      const room = (el.clientWidth || 9999) * 0.6;
      let x = 0;
      cols.forEach((c, i) => {
        if (c.pin === "start" && x + c.width <= room) out[i] = ["start", x], x += c.width;
      });
      let y = 0;
      for (let i = cols.length - 1; i >= 0; i--) if (cols[i].pin === "end" && x + y + cols[i].width <= room) out[i] = ["end", y], y += cols[i].width;
      return out;
    };
    let pins = [];
    const pinStyle = (i) => pins[i] ? ` style="inset-inline-${pins[i][0]}:${pins[i][1]}px"` : "";
    const pinClass = (i) => pins[i] ? ` is-pinned is-pinned-${pins[i][0]}${isEdge(i) ? " is-pin-edge" : ""}` : "";
    const isEdge = (i) => {
      var _a2, _b2, _c2, _d;
      return ((_a2 = pins[i]) == null ? void 0 : _a2[0]) === "start" ? ((_b2 = pins[i + 1]) == null ? void 0 : _b2[0]) !== "start" : ((_c2 = pins[i]) == null ? void 0 : _c2[0]) === "end" && ((_d = pins[i - 1]) == null ? void 0 : _d[0]) !== "end";
    };
    const layout = () => {
      pins = offsets();
      [...colgroup.children].forEach((col, i) => col.style.width = `${cols[i].width}px`);
      table.style.width = `${cols.reduce((s, c) => s + c.width, 0)}px`;
      cols.forEach((c, i) => {
        var _a2, _b2;
        c.th.className = `xz-datagrid__head${isNum(c) ? " xz-num" : ""}${pinClass(i)}`;
        c.th.style.insetInlineStart = ((_a2 = pins[i]) == null ? void 0 : _a2[0]) === "start" ? `${pins[i][1]}px` : "";
        c.th.style.insetInlineEnd = ((_b2 = pins[i]) == null ? void 0 : _b2[0]) === "end" ? `${pins[i][1]}px` : "";
      });
    };
    cols.forEach((c, i) => {
      c.th.dataset.c = String(i);
      c.th.tabIndex = -1;
      c.th.setAttribute("aria-sort", "none");
      c.th.innerHTML = `<span class="xz-datagrid__label">${esc(c.label)}</span><span class="xz-datagrid__sort" aria-hidden="true"></span>`;
      const sep = document.createElement("span");
      sep.className = "xz-datagrid__resize";
      sep.setAttribute("aria-hidden", "true");
      c.th.append(sep);
      c.th.setAttribute("aria-description", "Enter sorts. Alt with Left or Right changes the width.");
      sep.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const x0 = e.clientX;
        const w0 = c.width;
        const rtl = getComputedStyle(el).direction === "rtl";
        sep.setPointerCapture(e.pointerId);
        el.classList.add("is-resizing");
        const move = (ev) => {
          c.width = Math.max(MIN, w0 + (ev.clientX - x0) * (rtl ? -1 : 1));
          layout();
          draw();
        };
        const up = () => {
          sep.removeEventListener("pointermove", move);
          el.classList.remove("is-resizing");
          fire(el, "xz:resize", { key: c.key, width: Math.round(c.width) });
        };
        sep.addEventListener("pointermove", move);
        sep.addEventListener("pointerup", up, { once: true });
        sep.addEventListener("pointercancel", up, { once: true });
      });
      sep.addEventListener("click", (e) => e.stopPropagation());
      sep.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        fit(i);
      });
    });
    const fit = (i) => {
      const probe = Object.assign(document.createElement("span"), { className: "xz-datagrid__probe" });
      el.append(probe);
      let w = 0;
      for (const t of [cols[i].label, ...view.slice(start, start + 60).map((r) => fmt(rows[r][cols[i].key], cols[i]))]) {
        probe.textContent = t;
        w = Math.max(w, probe.offsetWidth);
      }
      probe.remove();
      cols[i].width = Math.max(MIN, w + 40);
      layout();
      draw();
    };
    const apply = () => {
      const q = query2.toLowerCase();
      view = rows.map((_, i) => i).filter((i) => (!test || test(rows[i])) && (!q || cols.some((c) => {
        var _a2;
        return String((_a2 = rows[i][c.key]) != null ? _a2 : "").toLowerCase().includes(q);
      })));
      if (sortKey && sortDir) {
        const c = cols.find((x) => x.key === sortKey);
        const coll = new Intl.Collator("en-IN", { numeric: true, sensitivity: "base" });
        view.sort((a, b) => {
          const x = rows[a][sortKey];
          const y = rows[b][sortKey];
          const d = isNum(c) ? (Number.isNaN(x) ? -Infinity : x) - (Number.isNaN(y) ? -Infinity : y) : coll.compare(String(x != null ? x : ""), String(y != null ? y : ""));
          return d * sortDir || a - b;
        });
      }
      table.setAttribute("aria-rowcount", String(view.length + 1));
      table.setAttribute("aria-colcount", String(cols.length));
      active.r = Math.min(active.r, view.length - 1);
      draw(true);
    };
    const headH = () => table.tHead.offsetHeight;
    const draw = (force) => {
      if (editing && !force) return;
      const top = el.scrollTop;
      const h = el.clientHeight - headH();
      const first = Math.max(0, Math.floor(top / rowH) - OVERSCAN);
      const count2 = Math.ceil(Math.max(h, rowH * 10) / rowH) + OVERSCAN * 2;
      if (!force && first === start && body.dataset.n === String(count2) && !body.dataset.dirty) return;
      start = first;
      body.dataset.n = String(count2);
      delete body.dataset.dirty;
      const had = el.contains(document.activeElement) && document.activeElement !== el;
      const end = Math.min(view.length, first + count2);
      let html = `<tr class="xz-datagrid__spacer" aria-hidden="true"><td colspan="${cols.length}" style="height:${first * rowH}px"></td></tr>`;
      for (let r = first; r < end; r++) {
        const row = rows[view[r]];
        html += `<tr aria-rowindex="${r + 2}" data-r="${r}">`;
        cols.forEach((c, i) => {
          const on = active.r === r && active.c === i;
          html += `<td role="gridcell" data-c="${i}" tabindex="${on ? 0 : -1}" class="${isNum(c) ? "xz-num" : ""}${pinClass(i)}${c.edit ? " is-editable" : ""}"${pinStyle(i)}${c.edit ? "" : ' aria-readonly="true"'}>${esc(fmt(row[c.key], c))}</td>`;
        });
        html += "</tr>";
      }
      html += `<tr class="xz-datagrid__spacer" aria-hidden="true"><td colspan="${cols.length}" style="height:${Math.max(0, view.length - end) * rowH}px"></td></tr>`;
      if (!view.length) html = `<tr><td class="xz-datagrid__empty" colspan="${cols.length}">${esc(el.dataset.empty || "Nothing matches.")}</td></tr>`;
      body.innerHTML = html;
      cols.forEach((c, i) => c.th.tabIndex = active.r === -1 && active.c === i ? 0 : -1);
      if (had && !editing) {
        const cell = cellAt(active.r, active.c);
        if (cell) cell.focus({ preventScroll: true });
        else el.focus({ preventScroll: true });
      }
    };
    const onScroll = perFrame(() => draw());
    el.addEventListener("scroll", onScroll, { passive: true });
    let boxW = 0;
    if (typeof ResizeObserver === "function")
      new ResizeObserver(() => {
        if (el.clientWidth !== boxW) boxW = el.clientWidth, layout(), draw(true);
        else onScroll();
      }).observe(el);
    const cellAt = (r, c) => {
      var _a2;
      return r < 0 ? (_a2 = cols[c]) == null ? void 0 : _a2.th : body.querySelector(`tr[data-r="${r}"] > [data-c="${c}"]`);
    };
    const go = (r, c) => {
      var _a2;
      r = Math.max(-1, Math.min(view.length - 1, r));
      c = Math.max(0, Math.min(cols.length - 1, c));
      active = { r, c };
      if (r >= 0) {
        const y = r * rowH;
        const h = el.clientHeight - headH();
        if (y < el.scrollTop) el.scrollTop = y;
        else if (y + rowH > el.scrollTop + h) el.scrollTop = y + rowH - h;
      }
      if (!pins[c]) {
        const x = cols.slice(0, c).reduce((s, k) => s + k.width, 0);
        const left = cols.filter((k, i) => {
          var _a3;
          return ((_a3 = pins[i]) == null ? void 0 : _a3[0]) === "start";
        }).reduce((s, k) => s + k.width, 0);
        const right = cols.filter((k, i) => {
          var _a3;
          return ((_a3 = pins[i]) == null ? void 0 : _a3[0]) === "end";
        }).reduce((s, k) => s + k.width, 0);
        const sx = Math.abs(el.scrollLeft);
        const sign = el.scrollLeft < 0 || getComputedStyle(el).direction === "rtl" ? -1 : 1;
        if (x - left < sx) el.scrollLeft = (x - left) * sign;
        else if (x + cols[c].width > sx + el.clientWidth - right) el.scrollLeft = (x + cols[c].width - el.clientWidth + right) * sign;
      }
      draw(true);
      (_a2 = cellAt(r, c)) == null ? void 0 : _a2.focus({ preventScroll: true });
    };
    const sortBy = (i) => {
      const c = cols[i];
      sortDir = sortKey === c.key ? sortDir === 1 ? -1 : sortDir === -1 ? 0 : 1 : 1;
      sortKey = sortDir ? c.key : "";
      cols.forEach((k) => k.th.setAttribute("aria-sort", k.key === sortKey ? sortDir === 1 ? "ascending" : "descending" : "none"));
      apply();
      status.textContent = sortKey ? `Sorted by ${c.label}, ${sortDir === 1 ? "ascending" : "descending"}` : "Back to the first order";
      fire(el, "xz:sort", { key: sortKey, dir: sortDir === 1 ? "asc" : sortDir === -1 ? "desc" : "" });
    };
    table.tHead.addEventListener("click", (e) => {
      const th = e.target.closest("th[data-c]");
      if (th && !el.classList.contains("is-resizing")) {
        active = { r: -1, c: Number(th.dataset.c) };
        sortBy(active.c);
        th.focus({ preventScroll: true });
      }
    });
    const edit = (r, c, typed) => {
      const col = cols[c];
      const cell = cellAt(r, c);
      if (!col.edit || !cell) return;
      const row = rows[view[r]];
      const old = row[col.key];
      const input = document.createElement("input");
      input.className = "xz-datagrid__input";
      input.type = "text";
      if (isNum(col)) input.inputMode = "decimal";
      input.value = typed != null ? typed : old == null || Number.isNaN(old) ? "" : String(old);
      input.setAttribute("aria-label", `${col.label}, row ${r + 1}`);
      editing = { r, c, input };
      cell.textContent = "";
      cell.append(input);
      cell.classList.add("is-editing");
      input.focus();
      if (typed == null) input.select();
      let done = false;
      const finish2 = (save, move) => {
        if (done) return;
        done = true;
        editing = null;
        if (save) {
          const value = isNum(col) ? parse(input.value) : input.value;
          const same = value === old || Number.isNaN(value) && Number.isNaN(old);
          if (!same && fire(el, "xz:edit", { row, index: view[r], key: col.key, value, old }, true)) {
            row[col.key] = value;
            status.textContent = `${col.label} saved`;
          }
        }
        body.dataset.dirty = "1";
        if (move) go(r + move[0], c + move[1]);
        else go(r, c);
      };
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.isComposing) e.preventDefault(), finish2(true, [1, 0]);
        else if (e.key === "Tab") e.preventDefault(), finish2(true, [0, e.shiftKey ? -1 : 1]);
        else if (e.key === "Escape") e.preventDefault(), e.stopPropagation(), finish2(false);
        e.stopPropagation();
      });
      input.addEventListener("blur", () => !done && finish2(true));
    };
    body.addEventListener("dblclick", (e) => {
      const td = e.target.closest("td[data-c]");
      if (td) edit(Number(td.parentElement.dataset.r), Number(td.dataset.c));
    });
    body.addEventListener("click", (e) => {
      const td = e.target.closest("td[data-c]");
      if (td && !editing) go(Number(td.parentElement.dataset.r), Number(td.dataset.c));
    });
    table.addEventListener("keydown", (e) => {
      if (editing) return;
      const cell = e.target.closest("[data-c]");
      if (!cell) return;
      active = { r: cell.tagName === "TH" ? -1 : Number(cell.parentElement.dataset.r), c: Number(cell.dataset.c) };
      const { r, c } = active;
      const page = Math.max(1, Math.floor((el.clientHeight - headH()) / rowH) - 1);
      const d = dirKey(e, el);
      if (e.altKey && d && r === -1) {
        e.preventDefault();
        cols[c].width = Math.max(MIN, cols[c].width + (d === "next" ? 16 : -16) * (getComputedStyle(el).direction === "rtl" ? -1 : 1));
        layout();
        draw(true);
        status.textContent = `${cols[c].label} is ${Math.round(cols[c].width)} pixels wide`;
        return fire(el, "xz:resize", { key: cols[c].key, width: Math.round(cols[c].width) });
      }
      const to = {
        ArrowUp: [r - 1, c],
        ArrowDown: [r + 1, c],
        ArrowLeft: [r, d === "next" ? c + 1 : c - 1],
        ArrowRight: [r, d === "next" ? c + 1 : c - 1],
        PageUp: [Math.max(0, r - page), c],
        PageDown: [r + page, c],
        Home: e.ctrlKey ? [0, 0] : [r, 0],
        End: e.ctrlKey ? [view.length - 1, cols.length - 1] : [r, cols.length - 1]
      }[e.key];
      if (to) {
        e.preventDefault();
        return go(...to);
      }
      if (r === -1 && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        return sortBy(c);
      }
      if (r >= 0 && (e.key === "Enter" || e.key === "F2")) {
        e.preventDefault();
        return edit(r, c);
      }
      if (r >= 0 && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && cols[c].edit) {
        e.preventDefault();
        edit(r, c, e.key);
      }
    });
    el.tabIndex = -1;
    el.addEventListener("keydown", (e) => {
      if (e.target === el && /^(Arrow|Page|Home|End|Enter)/.test(e.key)) e.preventDefault(), go(active.r, active.c);
    });
    const search = el.dataset.xzSearch && document.querySelector(el.dataset.xzSearch);
    search == null ? void 0 : search.addEventListener("input", () => {
      var _a2;
      query2 = search.value.trim();
      el.scrollTop = 0;
      apply();
      status.textContent = `${((_a2 = H.format) == null ? void 0 : _a2.number) ? H.format.number(view.length) : view.length} rows`;
    });
    const measure = () => {
      const td = body.querySelector("tr[data-r] > td");
      if (td) rowH = td.getBoundingClientRect().height || rowH;
    };
    const setRows = (list) => {
      rows = list.map((o) => Object.fromEntries(cols.map((c) => [c.key, isNum(c) && typeof o[c.key] !== "number" ? parse(o[c.key]) : o[c.key]])));
      apply();
    };
    layout();
    apply();
    measure();
    draw(true);
    const src = el.dataset.xzDatagridSrc;
    if (src) {
      el.setAttribute("aria-busy", "true");
      fetch(src).then((r) => r.ok ? r.json() : Promise.reject(r.status)).then((list) => {
        setRows(Array.isArray(list) ? list : list.rows || []);
        measure();
        draw(true);
      }).catch(() => status.textContent = "The rows could not be loaded.").finally(() => el.removeAttribute("aria-busy"));
    }
    el.xzGrid = {
      setRows(list) {
        setRows(list);
        measure();
      },
      /** The rows, with any edits. */
      rows: () => rows,
      /** The rows shown, in the order shown. */
      visible: () => view.map((i) => rows[i]),
      search(text) {
        query2 = text || "";
        apply();
      },
      filter(fn) {
        test = typeof fn === "function" ? fn : null;
        apply();
      },
      sort(key, dir = "asc") {
        sortKey = key;
        sortDir = dir === "desc" ? -1 : dir ? 1 : 0;
        cols.forEach((k) => k.th.setAttribute("aria-sort", k.key === sortKey && sortDir ? sortDir === 1 ? "ascending" : "descending" : "none"));
        apply();
      },
      scrollTo(index) {
        el.scrollTop = Math.max(0, index) * rowH;
      },
      refresh: () => apply()
    };
  }
  function toPx(v, el) {
    const n = parseFloat(v);
    if (/rem$/.test(v)) return n * parseFloat(getComputedStyle(document.documentElement).fontSize);
    if (/em$/.test(v)) return n * parseFloat(getComputedStyle(el).fontSize);
    return n;
  }

  // src/js/data/sortable.js
  var live = null;
  var held = null;
  var say = (text) => {
    if (!live) {
      live = Object.assign(document.createElement("div"), { className: "xz-sr-only" });
      live.setAttribute("aria-live", "assertive");
      document.body.append(live);
    }
    live.textContent = "";
    requestAnimationFrame(() => live.textContent = text);
  };
  function initSortables(root) {
    for (const list of $$("[data-xz-sortable]", root)) if (!ready(list, "Sortable")) setup(list);
  }
  var items = (list) => [...list.children].filter((li) => li.matches("li, [data-xz-item]"));
  var nameOf = (item) => {
    var _a;
    return item.getAttribute("aria-label") || ((_a = item.querySelector("[data-xz-title], .xz-board__title, h3, h4, strong")) == null ? void 0 : _a.textContent.trim()) || item.textContent.trim().split("\n")[0].slice(0, 60);
  };
  var listName = (list) => {
    var _a;
    return list.getAttribute("aria-label") || ((_a = document.getElementById(list.getAttribute("aria-labelledby") || "")) == null ? void 0 : _a.textContent.trim().replace(/\s*\d+$/, "")) || "the list";
  };
  var lists = (list) => $$(`[data-xz-sortable="${CSS.escape(list.dataset.xzSortable)}"]`);
  var where = (item) => {
    const list = item.parentElement;
    const shown = items(list).filter((i) => !i.hidden);
    return `position ${shown.indexOf(item) + 1} of ${shown.length} in ${listName(list)}`;
  };
  var sibling = (item, dir) => {
    let s = item;
    do
      s = dir < 0 ? s.previousElementSibling : s.nextElementSibling;
    while (s && s.hidden);
    return s;
  };
  var count = (list) => {
    var _a;
    const n = (_a = list.closest(".xz-board__column")) == null ? void 0 : _a.querySelector(".xz-board__count");
    if (n) n.textContent = String(items(list).length);
  };
  function setup(list) {
    list.classList.add("xz-sortable");
    if (!list.hasAttribute("data-empty")) list.setAttribute("data-empty", "Drop here");
    const prep = (item) => {
      if (item.dataset.xzSortItem) return;
      item.dataset.xzSortItem = "1";
      const grip = item.querySelector("[data-xz-handle]") || item;
      if (grip === item && !item.hasAttribute("tabindex")) item.tabIndex = 0;
      grip.setAttribute("aria-roledescription", "sortable item");
      if (grip !== item && !grip.getAttribute("aria-label")) grip.setAttribute("aria-label", `Move ${nameOf(item)}`);
      grip.setAttribute("aria-describedby", hint().id);
    };
    items(list).forEach(prep);
    new MutationObserver(() => {
      items(list).forEach(prep);
      count(list);
    }).observe(list, { childList: true });
    count(list);
    list.addEventListener("keydown", (e) => {
      const item = e.target.closest("[data-xz-sort-item]");
      if (!item || item.parentElement !== list) return;
      const grip = item.querySelector("[data-xz-handle]") || item;
      if (e.target !== grip) return;
      if (!held && (e.key === " " || e.key === "Enter" && grip === item)) {
        e.preventDefault();
        held = { item, list, next: item.nextElementSibling, at: items(list).indexOf(item) };
        item.classList.add("is-grabbed");
        grip.setAttribute("aria-pressed", "true");
        return say(`Picked up ${nameOf(item)}, ${where(item)}. Arrow keys move it, Space puts it down, Escape puts it back.`);
      }
      if (!held || held.item !== item) return;
      const here = item.parentElement;
      const group = lists(here);
      const rtl = getComputedStyle(here).direction === "rtl";
      const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
      const side = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key];
      if (step) {
        e.preventDefault();
        const sib = sibling(item, step);
        if (!sib) return say(`${nameOf(item)} is already ${step < 0 ? "first" : "last"} in ${listName(here)}`);
        sib.insertAdjacentElement(step < 0 ? "beforebegin" : "afterend", item);
      } else if (side) {
        e.preventDefault();
        const to = group[group.indexOf(here) + side];
        if (!to && group.length === 1) {
          const sib = sibling(item, side);
          if (!sib) return say(`${nameOf(item)} is already ${side < 0 ? "first" : "last"} in ${listName(here)}`);
          sib.insertAdjacentElement(side < 0 ? "beforebegin" : "afterend", item);
          grip.focus();
          return say(`${nameOf(item)}, ${where(item)}`);
        }
        if (!to) return say(`There is no list ${side < 0 ? "before" : "after"} ${listName(here)}`);
        const at = Math.min(items(here).indexOf(item), items(to).length);
        to.insertBefore(item, items(to)[at] || null);
        count(here);
      } else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        return drop(held, true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        return drop(held, false);
      } else return;
      grip.focus();
      say(`${nameOf(item)}, ${where(item)}`);
    });
    list.addEventListener("focusout", (e) => {
      if (held && e.target.closest("[data-xz-sort-item]") === held.item) setTimeout(() => held && !held.item.contains(document.activeElement) && drop(held, true), 0);
    });
    const drop = (h, keep) => {
      held = null;
      const { item } = h;
      item.classList.remove("is-grabbed");
      const grip = item.querySelector("[data-xz-handle]") || item;
      grip.removeAttribute("aria-pressed");
      finish(item, h, keep);
      if (document.activeElement !== grip && list.contains(document.activeElement) === false && item.isConnected) grip.focus();
    };
    list.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const item = e.target.closest("[data-xz-sort-item]");
      if (!item || item.parentElement !== list) return;
      const handle = item.querySelector("[data-xz-handle]");
      if (handle ? !handle.contains(e.target) : e.target.closest("a, button, input, select, textarea, label, [contenteditable]")) return;
      const x0 = e.clientX;
      const y0 = e.clientY;
      const from = { item, list, next: item.nextElementSibling, at: items(list).indexOf(item) };
      let ghost = null;
      let box = null;
      let armed = handle || e.pointerType !== "touch";
      const timer = armed ? 0 : setTimeout(() => {
        var _a;
        return armed = true, item.classList.add("is-armed"), (_a = navigator.vibrate) == null ? void 0 : _a.call(navigator, 10);
      }, 350);
      const hold = (t) => armed && t.cancelable && t.preventDefault();
      document.addEventListener("touchmove", hold, { passive: false });
      const move = (ev) => {
        if (!ghost) {
          if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return;
          if (!armed) return up();
          box = item.getBoundingClientRect();
          ghost = item.cloneNode(true);
          ghost.removeAttribute("id");
          ghost.className += " xz-sortable__ghost";
          ghost.setAttribute("aria-hidden", "true");
          Object.assign(ghost.style, { width: `${box.width}px`, height: `${box.height}px` });
          document.body.append(ghost);
          item.classList.add("is-dragging");
          document.documentElement.classList.add("xz-is-sorting");
        }
        ghost.style.transform = `translate(${ev.clientX - x0 + box.left}px, ${ev.clientY - y0 + box.top}px)`;
        const under = document.elementFromPoint(ev.clientX, ev.clientY);
        const to = under == null ? void 0 : under.closest(`[data-xz-sortable="${CSS.escape(list.dataset.xzSortable)}"]`);
        if (to) {
          const over = under.closest("[data-xz-sort-item]");
          if (over && over !== item && over.parentElement === to) {
            const r = over.getBoundingClientRect();
            const horizontal = getComputedStyle(to).flexDirection.startsWith("row");
            const after = horizontal ? ev.clientX > r.left + r.width / 2 : ev.clientY > r.top + r.height / 2;
            over.insertAdjacentElement(after ? "afterend" : "beforebegin", item);
          } else if (!over && item.parentElement !== to) to.append(item);
          lists(list).forEach(count);
        }
        edgeScroll(ev, to);
      };
      const up = () => {
        clearTimeout(timer);
        item.classList.remove("is-armed");
        document.removeEventListener("touchmove", hold);
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", up);
        document.removeEventListener("pointercancel", up);
        if (!ghost) return;
        ghost.remove();
        item.classList.remove("is-dragging");
        document.documentElement.classList.remove("xz-is-sorting");
        const block = (c) => (c.preventDefault(), c.stopPropagation());
        item.addEventListener("click", block, { capture: true, once: true });
        setTimeout(() => item.removeEventListener("click", block, true), 0);
        finish(item, from, true);
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up);
      document.addEventListener("pointercancel", up);
    });
  }
  function edgeScroll(e, list) {
    const pad = 40;
    if (list && list.scrollHeight > list.clientHeight) {
      const r = list.getBoundingClientRect();
      if (e.clientY < r.top + pad) list.scrollTop -= 12;
      else if (e.clientY > r.bottom - pad) list.scrollTop += 12;
    }
    const board = list == null ? void 0 : list.closest(".xz-board");
    if (board && board.scrollWidth > board.clientWidth) {
      const r = board.getBoundingClientRect();
      if (e.clientX < r.left + pad) board.scrollLeft -= 12;
      else if (e.clientX > r.right - pad) board.scrollLeft += 12;
    }
    if (e.clientY < pad) scrollBy(0, -12);
    else if (e.clientY > innerHeight - pad) scrollBy(0, 12);
  }
  function finish(item, from, keep) {
    const to = item.parentElement;
    const index = items(to).indexOf(item);
    const moved = to !== from.list || item.nextElementSibling !== from.next;
    const back = () => {
      from.list.insertBefore(item, from.next && from.next.parentElement === from.list ? from.next : null);
      lists(from.list).forEach(count);
    };
    if (!keep) {
      back();
      return say(`${nameOf(item)} put back, ${where(item)}`);
    }
    if (!moved) return say(`${nameOf(item)} put down, ${where(item)}`);
    const ok = fire(to, "xz:sort", { item, id: item.dataset.id || item.id || "", from: from.list, to, index, oldIndex: from.at }, true);
    if (!ok) {
      back();
      return say(`${nameOf(item)} could not move there, so it went back`);
    }
    lists(to).forEach(count);
    say(`${nameOf(item)} moved, ${where(item)}`);
  }
  var hintEl = null;
  function hint() {
    if (!hintEl) {
      hintEl = Object.assign(document.createElement("p"), { className: "xz-sr-only", id: "xz-sort-hint", textContent: "Press Space to pick up, the arrow keys to move, Space to put down." });
      document.body.append(hintEl);
    }
    return hintEl;
  }

  // src/js/data/gantt.js
  var DAY = 864e5;
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var iso = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "").trim());
    return m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : NaN;
  };
  var show = (t) => {
    const d = new Date(t);
    return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
  };
  function initGantts(root) {
    for (const el of $$("[data-xz-gantt]", root)) if (!ready(el, "Gantt")) gantt(el);
  }
  function gantt(el) {
    var _a, _b, _c;
    const table = el.querySelector("table");
    if (!(table == null ? void 0 : table.tBodies[0])) return;
    el.classList.add("xz-gantt");
    const heads = [...((_b = (_a = table.tHead) == null ? void 0 : _a.rows[0]) == null ? void 0 : _b.cells) || []].map((th) => th.dataset.key || "");
    const order = ["task", "start", "end", "progress", "after", "owner"];
    const col = (k) => heads.includes(k) ? heads.indexOf(k) : heads.some(Boolean) ? -1 : order.indexOf(k);
    const chart = document.createElement("div");
    chart.className = "xz-gantt__chart";
    const caption = (_c = el.querySelector("figcaption")) == null ? void 0 : _c.textContent.trim();
    chart.setAttribute("role", "group");
    chart.setAttribute("aria-label", caption ? `${caption}, as a chart` : "Tasks on a time line");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "xz-btn xz-btn--ghost xz-btn--sm xz-gantt__toggle";
    toggle.setAttribute("aria-pressed", "false");
    toggle.textContent = "Show table";
    toggle.addEventListener("click", () => {
      const on = table.hidden;
      table.hidden = !on;
      chart.hidden = on;
      toggle.setAttribute("aria-pressed", String(on));
      toggle.textContent = on ? "Show chart" : "Show table";
    });
    const wrap = document.createElement("div");
    wrap.className = "xz-gantt__scroll";
    table.before(toggle, wrap);
    wrap.append(chart, table);
    table.hidden = true;
    const draw = () => {
      const cell = (tr, k) => {
        var _a2;
        return col(k) >= 0 ? ((_a2 = tr.cells[col(k)]) == null ? void 0 : _a2.textContent.trim()) || "" : "";
      };
      const tasks = [...table.tBodies[0].rows].map((tr, i) => {
        var _a2, _b2;
        const start = iso(((_a2 = tr.cells[col("start")]) == null ? void 0 : _a2.dataset.value) || cell(tr, "start"));
        let end = iso(((_b2 = tr.cells[col("end")]) == null ? void 0 : _b2.dataset.value) || cell(tr, "end"));
        if (Number.isNaN(end)) end = start;
        return {
          tr,
          i,
          id: tr.dataset.id || cell(tr, "task"),
          name: cell(tr, "task"),
          start,
          end,
          progress: Math.max(0, Math.min(100, parseFloat(cell(tr, "progress")) || 0)),
          after: cell(tr, "after").split(/\s*,\s*/).filter(Boolean),
          owner: cell(tr, "owner"),
          group: tr.dataset.group || "",
          status: tr.dataset.status || "",
          // A milestone is a single day marked data-milestone, or a task with no end.
          ms: tr.hasAttribute("data-milestone") || !cell(tr, "end")
        };
      }).filter((t) => !Number.isNaN(t.start));
      if (!tasks.length) return;
      const pad = (at) => tasks.some((t) => t.ms && t.start === at) ? DAY : 0;
      const lo = Math.min(...tasks.map((t) => t.start));
      const hi = Math.max(...tasks.map((t) => t.end));
      const first = Number.isNaN(iso(el.dataset.start)) ? lo - pad(lo) : iso(el.dataset.start);
      const last = Number.isNaN(iso(el.dataset.end)) ? hi + pad(hi) : iso(el.dataset.end);
      const days = Math.round((last - first) / DAY) + 1;
      const scale = el.dataset.scale || (days <= 45 ? "day" : days <= 200 ? "week" : "month");
      const px = { day: 32, week: 12, month: 4 }[scale] || 12;
      chart.style.setProperty("--xz-gantt-width", `${days * px}px`);
      const pos = (t) => (t - first) / DAY / days * 100;
      const now = /* @__PURE__ */ new Date();
      const today = el.dataset.today ? iso(el.dataset.today) : Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      let months = "";
      let ticks = "";
      for (let d = 0; d < days; d++) {
        const t = first + d * DAY;
        const date = new Date(t);
        if (d === 0 || date.getUTCDate() === 1) {
          const left = pos(t);
          months += `<span class="xz-gantt__month" style="inset-inline-start:${left}%">${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}</span>`;
        }
        const mark = scale === "day" || scale === "week" && date.getUTCDay() === 1 || scale === "month" && date.getUTCDate() === 1;
        if (mark && scale !== "month") ticks += `<span class="xz-gantt__tick${scale === "day" && (date.getUTCDay() === 0 || date.getUTCDay() === 6) ? " is-weekend" : ""}" style="inset-inline-start:${pos(t)}%;width:${Math.min((scale === "day" ? 1 : 7) * (100 / days), 100 - pos(t))}%">${date.getUTCDate()}</span>`;
      }
      let rows = "";
      let group = null;
      for (const t of tasks) {
        if (t.group && t.group !== group) {
          group = t.group;
          rows += `<div class="xz-gantt__group" role="presentation"><span class="xz-gantt__name">${esc(group)}</span><span class="xz-gantt__track"></span></div>`;
        }
        const { ms } = t;
        const left = pos(t.start);
        const width = ((t.end - t.start) / DAY + 1) * (100 / days);
        const label = `${t.name}, ${ms ? show(t.start) : `${show(t.start)} to ${show(t.end)}`}${ms ? ", milestone" : `, ${t.progress}% done`}${t.owner ? `, ${t.owner}` : ""}${t.after.length ? `, after ${t.after.join(" and ")}` : ""}`;
        rows += `<div class="xz-gantt__row" data-i="${t.i}">
        <span class="xz-gantt__name">${esc(t.name)}${t.owner ? `<small>${esc(t.owner)}</small>` : ""}</span>
        <span class="xz-gantt__track">${ms ? `<button type="button" class="xz-gantt__milestone${t.status ? ` is-${t.status}` : ""}" data-i="${t.i}" style="inset-inline-start:${left + width / 2}%" aria-label="${esc(label)}" title="${esc(label)}"></button>` : `<button type="button" class="xz-gantt__bar${t.status ? ` is-${t.status}` : ""}${t.progress >= 100 ? " is-done" : ""}" data-i="${t.i}" style="inset-inline-start:${left}%;width:${width}%;--xz-done:${t.progress}%" aria-label="${esc(label)}" title="${esc(label)}"><span class="xz-gantt__bar-text">${esc(t.name)}</span></button>`}</span>
      </div>`;
      }
      const todayLine = today >= first && today <= last ? `<span class="xz-gantt__today" style="inset-inline-start:calc(var(--xz-gantt-name) + (100% - var(--xz-gantt-name)) * ${(pos(today) + 50 / days) / 100})"><span>Today</span></span>` : "";
      chart.innerHTML = `<div class="xz-gantt__head" aria-hidden="true"><span class="xz-gantt__name"></span><span class="xz-gantt__track"><span class="xz-gantt__months">${months}</span><span class="xz-gantt__ticks">${ticks}</span></span></div><div class="xz-gantt__body">${rows}</div>${todayLine}<svg class="xz-gantt__links" aria-hidden="true"></svg>`;
      links(tasks);
    };
    const links = (tasks) => {
      const svg = chart.querySelector(".xz-gantt__links");
      if (!svg) return;
      const box = chart.getBoundingClientRect();
      const rtl = getComputedStyle(chart).direction === "rtl";
      const x = (r, side) => rtl ? box.right - r[side === "end" ? "left" : "right"] : r[side === "end" ? "right" : "left"] - box.left;
      const byName = new Map(tasks.map((t) => [t.id, t]));
      let paths = "";
      for (const t of tasks) {
        const to = chart.querySelector(`button[data-i="${t.i}"]`);
        for (const name of t.after) {
          const from = byName.get(name) && chart.querySelector(`button[data-i="${byName.get(name).i}"]`);
          if (!from || !to) continue;
          const a = from.getBoundingClientRect();
          const b = to.getBoundingClientRect();
          const x1 = x(a, "end");
          const y1 = a.top + a.height / 2 - box.top;
          const x2 = x(b, "start");
          const y2 = b.top + b.height / 2 - box.top;
          const d = x2 - 10 >= x1 + 4 ? `M${x1} ${y1}H${x2 - 10}V${y2}H${x2 - 2}` : `M${x1} ${y1}h8V${(y1 + y2) / 2}H${x2 - 10}V${y2}H${x2 - 2}`;
          paths += `<path d="${d}"/><path class="xz-gantt__arrow" d="M${x2 - 6} ${y2 - 4}L${x2} ${y2}L${x2 - 6} ${y2 + 4}"/>`;
        }
      }
      svg.setAttribute("width", String(chart.scrollWidth));
      svg.setAttribute("height", String(chart.scrollHeight));
      svg.style.transform = rtl ? "scaleX(-1)" : "";
      svg.innerHTML = paths;
    };
    chart.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (!b) return;
      const tr = table.tBodies[0].rows[Number(b.dataset.i)];
      fire(el, "xz:task", { row: tr, index: Number(b.dataset.i), name: b.getAttribute("aria-label") });
    });
    draw();
    if (typeof ResizeObserver === "function") {
      let w = 0;
      new ResizeObserver(() => {
        if (chart.offsetWidth === w) return;
        w = chart.offsetWidth;
        draw();
      }).observe(el);
    }
    el.xzGantt = { update: draw };
  }

  // src/js/data/orgchart.js
  function initOrgs(root, helpers) {
    var _a;
    for (const org of $$("[data-xz-org]", root)) {
      if (ready(org, "Org")) continue;
      org.classList.add("xz-org");
      for (const li of $$("li", org)) {
        const sub = li.querySelector(":scope > ul");
        const card = li.querySelector(":scope > .xz-org__card");
        if (!sub || !card) continue;
        const n = sub.querySelectorAll(":scope > li").length;
        const all = sub.querySelectorAll("li").length;
        sub.id || (sub.id = helpers.nextId("org"));
        const b = document.createElement("button");
        b.type = "button";
        b.className = "xz-org__toggle";
        b.setAttribute("aria-controls", sub.id);
        const name = ((_a = card.querySelector("strong, h3, h4")) == null ? void 0 : _a.textContent.trim()) || "this person";
        const set = (open) => {
          sub.hidden = !open;
          li.classList.toggle("is-collapsed", !open);
          b.setAttribute("aria-expanded", String(open));
          b.setAttribute("aria-label", `${open ? "Hide" : "Show"} the ${all} ${all === 1 ? "person" : "people"} under ${name}`);
        };
        b.innerHTML = `<span>${n}</span>${helpers.icon("chevron-down", { size: "xs" })}`;
        b.addEventListener("click", () => {
          set(sub.hidden);
          fire(li, "xz:toggle", { open: !sub.hidden });
        });
        card.append(b);
        set(!li.hasAttribute("data-collapsed"));
      }
    }
  }

  // src/js/data/path.js
  var NS = "http://www.w3.org/2000/svg";
  function initPaths(root) {
    var _a;
    for (const list of $$("[data-xz-path]", root)) {
      if (ready(list, "Path")) continue;
      list.classList.add("xz-path");
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("class", "xz-path__lines");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      list.append(svg);
      const steps = () => Array.from(list.children).filter((el) => el.tagName === "LI");
      const anchor = (li) => li.querySelector("[data-xz-path-anchor]") || li.querySelector(".xz-path__dot, .xz-path__tag, .xz-path__media") || li;
      steps().forEach((li, i) => li.style.setProperty("--xz-i", String(i)));
      let width = 0;
      const draw = () => {
        const box = list.getBoundingClientRect();
        if (!box.width) return;
        const dashed = list.classList.contains("xz-path--dashed");
        svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
        svg.replaceChildren();
        const all = steps();
        for (let i = 0; i < all.length - 1; i++) {
          const a = anchor(all[i]).getBoundingClientRect();
          const b = anchor(all[i + 1]).getBoundingClientRect();
          const from = all[i].getBoundingClientRect();
          const to = all[i + 1].getBoundingClientRect();
          const x1 = a.left + a.width / 2 - box.left;
          const y1 = from.bottom - box.top + 4;
          const x2 = b.left + b.width / 2 - box.left;
          const y2 = to.top - box.top - 4;
          const mid = (y1 + y2) / 2;
          const p = document.createElementNS(NS, "path");
          p.setAttribute("d", `M${x1},${y1} C${x1},${mid} ${x2},${mid} ${x2},${y2}`);
          p.setAttribute("class", "xz-path__line");
          if (!dashed) p.setAttribute("pathLength", "100");
          p.style.setProperty("--xz-i", String(i));
          svg.append(p);
        }
      };
      const replay = () => {
        if (!motionOn()) return list.classList.add("is-seen");
        list.classList.remove("is-seen");
        list.classList.add("is-armed");
        requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add("is-seen")));
      };
      const redraw = perFrame(draw);
      if (typeof ResizeObserver === "function") {
        new ResizeObserver(() => {
          const w = list.clientWidth;
          if (!width && w && list.classList.contains("is-seen")) replay();
          width = w;
          redraw();
        }).observe(list);
      }
      addEventListener("resize", redraw);
      (_a = document.fonts) == null ? void 0 : _a.ready.then(redraw);
      for (const img of list.querySelectorAll("img")) if (!img.complete) img.addEventListener("load", redraw, { once: true });
      let seen = false;
      watch(list, (v) => {
        if (!v || seen) return;
        seen = true;
        replay();
      });
      if (motionOn()) list.classList.add("is-armed");
      draw();
      list.xzPath = { redraw: draw, replay };
    }
  }

  // src/js/data/radial.js
  var NS2 = "http://www.w3.org/2000/svg";
  var TAU = Math.PI * 2;
  var uids = 0;
  function initRadials(root) {
    var _a, _b, _c;
    for (const map of $$("[data-xz-radial]", root)) {
      if (ready(map, "Radial")) continue;
      map.classList.add("xz-radial");
      const groups = $$(".xz-radial__group", map).map((el, gi) => {
        const color = el.style.getPropertyValue("--xz-radial-color").trim() || `var(--xz-viz-${gi % 8 + 1})`;
        el.style.setProperty("--xz-radial-color", color);
        return { el, color, hub: el.querySelector(".xz-radial__hub"), items: $$(".xz-radial__item", el) };
      });
      const all = groups.flatMap((g) => g.items);
      if (!groups.length || !all.length) continue;
      const min = Number(map.getAttribute("data-xz-radial-min")) || 560;
      const svg = document.createElementNS(NS2, "svg");
      svg.setAttribute("class", "xz-radial__lines");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      map.prepend(svg);
      const lines = /* @__PURE__ */ new Map();
      const sparks = /* @__PURE__ */ new Map();
      const uid = `xz-radial-${++uids}`;
      let lit = null;
      const draw = () => {
        var _a2;
        const W = map.clientWidth;
        const ring = W >= min;
        map.classList.toggle("is-ring", ring);
        svg.replaceChildren();
        lines.clear();
        sparks.clear();
        if (!ring) return;
        const H2 = map.clientHeight;
        const size = all[0].offsetWidth || 40;
        const cx = W / 2;
        const cy = H2 / 2;
        const rx = W / 2 - size * 0.75;
        const ry = H2 / 2 - size * 0.75;
        const perimeter = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
        const fit = Math.max(6, Math.floor(perimeter / (size * 1.3)));
        const rings = Math.min(5, Math.max(1, Math.ceil(all.length / (fit * 0.82))));
        const step = Math.min(0.17, 0.5 / rings);
        const q = Math.sqrt(ry / rx);
        const mids = [];
        let acc = -Math.PI / 2;
        for (const g of groups) {
          const span = TAU * g.items.length / all.length;
          mids.push(acc + span / 2);
          acc += span;
        }
        const gap = (((_a2 = groups[0].hub) == null ? void 0 : _a2.offsetWidth) || 48) * 2.1;
        let hubR = Math.min(rx, ry) * 0.3;
        const tight = () => mids.some((m, i) => mids.some((o, k) => k > i && Math.hypot((Math.cos(m) - Math.cos(o)) * hubR, (Math.sin(m) - Math.sin(o)) * hubR * q) < gap));
        while (groups.length > 1 && tight() && hubR < Math.min(rx, ry) * 0.55) hubR *= 1.06;
        const pad = groups.length > 1 ? 0.05 : 0;
        svg.setAttribute("viewBox", `0 0 ${W} ${H2}`);
        const el = (tag, cls, attrs) => {
          const e = document.createElementNS(NS2, tag);
          if (cls) e.setAttribute("class", cls);
          for (const k in attrs) e.setAttribute(k, attrs[k]);
          return e;
        };
        const defs = document.createElementNS(NS2, "defs");
        const back = document.createElementNS(NS2, "g");
        const front = document.createElementNS(NS2, "g");
        svg.append(defs, back, front);
        for (let r = 0; r < rings; r++) back.append(el("ellipse", "xz-radial__orbit", { cx, cy, rx: rx * (1 - r * step), ry: ry * (1 - r * step) }));
        let a0 = -Math.PI / 2;
        let n = 0;
        groups.forEach((g, gi) => {
          const span = TAU * g.items.length / all.length;
          const mid = mids[gi];
          const hx = cx + Math.cos(mid) * hubR;
          const hy = cy + Math.sin(mid) * hubR * q;
          if (g.hub) {
            g.hub.style.left = `${hx}px`;
            g.hub.style.top = `${hy}px`;
          }
          const tx = cx + Math.cos(mid - 0.9) * hubR * 0.7;
          const ty = cy + Math.sin(mid - 0.9) * hubR * 0.7 * q;
          const trunk = el("path", "xz-radial__trunk", { d: `M${cx},${cy} Q${tx},${ty} ${hx},${hy}` });
          trunk.style.stroke = g.color;
          back.append(trunk);
          g.trunk = trunk;
          g.items.forEach((item, j) => {
            const r = j % rings;
            const inRing = Math.ceil((g.items.length - r) / rings);
            const k = Math.floor(j / rings);
            const t = (k + 0.5 + (r % 2 ? 0.25 : 0)) / inRing;
            const a = a0 + pad + Math.min(t, 1) * (span - pad * 2);
            const f = 1 - r * step;
            const x = cx + Math.cos(a) * rx * f;
            const y = cy + Math.sin(a) * ry * f;
            item.style.left = `${x}px`;
            item.style.top = `${y}px`;
            item.style.setProperty("--xz-i", String(n++));
            const reach = hubR + Math.min(hubR * 0.9, Math.min(rx, ry) * 0.25);
            const c1x = cx + Math.cos(mid) * reach;
            const c1y = cy + Math.sin(mid) * reach * q;
            const c2x = cx + Math.cos(a) * rx * f * 0.62;
            const c2y = cy + Math.sin(a) * ry * f * 0.62;
            const id = `${uid}-${n}`;
            const grad = el("linearGradient", 0, { id, gradientUnits: "userSpaceOnUse", x1: hx, y1: hy, x2: x, y2: y });
            for (const [o, op] of [[0, 1], [1, 0.3]]) {
              const s = el("stop", 0, { offset: o, "stop-opacity": op });
              s.style.stopColor = g.color;
              grad.append(s);
            }
            defs.append(grad);
            const d = `M${hx},${hy} C${c1x},${c1y} ${c2x},${c2y} ${x},${y}`;
            const p = el("path", "xz-radial__line", { d, pathLength: 100, stroke: `url(#${id})` });
            p.style.setProperty("--xz-i", String(n));
            const spark = el("path", "xz-radial__spark", { d, pathLength: 100 });
            spark.style.color = g.color;
            spark.style.setProperty("--xz-j", String(j));
            spark.style.setProperty("--xz-i", String(n));
            back.append(p);
            front.append(spark);
            lines.set(item, p);
            sparks.set(item, spark);
          });
          a0 += span;
        });
        front.append(el("circle", "xz-radial__core", { cx, cy, r: 4 }));
        if (lit) light(lit.group, lit.item, true);
      };
      const light = (group, item, quiet) => {
        var _a2, _b2, _c2, _d, _e, _f, _g;
        if (lit) {
          lit.group.el.classList.remove("is-lit");
          (_a2 = lit.item) == null ? void 0 : _a2.classList.remove("is-lit");
          if (lit.item) for (const m of [lines, sparks]) (_b2 = m.get(lit.item)) == null ? void 0 : _b2.classList.remove("is-lit");
          (_c2 = lit.group.trunk) == null ? void 0 : _c2.classList.remove("is-near");
          for (const it of lit.group.items) for (const m of [lines, sparks]) (_d = m.get(it)) == null ? void 0 : _d.classList.remove("is-near");
        }
        lit = group ? { group, item } : null;
        map.classList.toggle("is-focus", !!group);
        if (!group) return;
        group.el.classList.add("is-lit");
        (_e = group.trunk) == null ? void 0 : _e.classList.add("is-near");
        for (const it of group.items) for (const m of [lines, sparks]) (_f = m.get(it)) == null ? void 0 : _f.classList.add("is-near");
        if (item) {
          item.classList.add("is-lit");
          for (const m of [lines, sparks]) (_g = m.get(item)) == null ? void 0 : _g.classList.add("is-lit");
        }
        if (!quiet) fire(map, "xz:radial", { group: group.el, item });
      };
      for (const g of groups) {
        for (const item of g.items) {
          item.addEventListener("pointerenter", () => light(g, item));
          item.addEventListener("focus", () => light(g, item));
          item.addEventListener("pointerleave", () => item !== document.activeElement && light(null));
          item.addEventListener("blur", () => light(null));
        }
        (_a = g.hub) == null ? void 0 : _a.addEventListener("pointerenter", () => light(g, null));
        (_b = g.hub) == null ? void 0 : _b.addEventListener("pointerleave", () => light(null));
      }
      const redraw = perFrame(draw);
      if (typeof ResizeObserver === "function") new ResizeObserver(redraw).observe(map);
      addEventListener("resize", redraw);
      (_c = document.fonts) == null ? void 0 : _c.ready.then(redraw);
      if (motionOn()) map.classList.add("is-armed");
      watch(map, (v) => v && !map.classList.contains("is-seen") && requestAnimationFrame(() => (map.classList.add("is-seen"), setTimeout(() => map.classList.remove("is-armed"), 1800))), { threshold: 0.2 });
      draw();
      map.xzRadial = { redraw: draw };
    }
  }

  // src/js/data/index.js
  var plugin = {
    name: "data",
    init(root, helpers) {
      initGrids(root, helpers);
      initSortables(root, helpers);
      initGantts(root, helpers);
      initOrgs(root, helpers);
      initPaths(root);
      initRadials(root);
    }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
