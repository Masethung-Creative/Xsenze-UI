/*! Xsenze UI Kit effects v0.15.0 | MIT */
var XsenzeFx = (() => {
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
  var __toCommonJS = (mod2) => __copyProps(__defProp({}, "__esModule", { value: true }), mod2);

  // src/js/fx/index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default,
    fx: () => plugin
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
  var clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  var uid = 0;
  var nextId = (p) => `xz-${p}-s${++uid}`;
  var query = (q) => typeof matchMedia === "function" ? matchMedia(q) : { matches: false, addEventListener() {
  } };
  var reducedQuery = query("(prefers-reduced-motion: reduce)");
  var fineQuery = query("(pointer: fine)");
  var motionOn = () => !reducedQuery.matches && document.documentElement.getAttribute("data-xz-motion") !== "off";
  var finePointer = () => fineQuery.matches;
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

  // src/js/fx/dotimage.js
  var TAU = Math.PI * 2;
  function initDotImages(root, H) {
    for (const box of $$("[data-xz-dotimage]", root)) {
      let draw = function(now) {
        frame2 = 0;
        const cell = box._xzCell || 8;
        const depth = num("data-xz-lift", 1);
        if (grow < 1) grow = Math.min(1, (now - start) / 1400);
        px += (tx - px) * 0.12;
        py += (ty - py) * 0.12;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H2);
        if (mono) {
          ctx.fillStyle = ink;
          ctx.beginPath();
        }
        for (const p of cells) {
          const g = grow >= 1 ? 1 : Math.max(0, Math.min(1, grow * 1.8 - p.d * 1.4));
          const r = cell * 0.48 * Math.sqrt(p.l) * g;
          if (r < 0.35) continue;
          const lift2 = p.l * depth * cell * 1.6;
          const x = p.x + px * lift2;
          const y = p.y + py * lift2;
          if (!mono) {
            ctx.fillStyle = p.c;
            ctx.beginPath();
          } else ctx.moveTo(x + r, y);
          if (square) ctx.rect(x - r, y - r, r * 2, r * 2);
          else ctx.arc(x, y, r, 0, TAU);
          if (!mono) ctx.fill();
        }
        if (mono) ctx.fill();
        box.style.setProperty("--xz-tilt-x", (py * -6).toFixed(2) + "deg");
        box.style.setProperty("--xz-tilt-y", (px * 6).toFixed(2) + "deg");
        if (grow < 1 || Math.abs(tx - px) > 2e-3 || Math.abs(ty - py) > 2e-3) request();
      };
      if (ready(box, "DotImage")) continue;
      const img = box.querySelector("img");
      if (!img) continue;
      box.classList.add("xz-dotimage");
      const canvas = document.createElement("canvas");
      canvas.className = "xz-dotimage__canvas";
      canvas.setAttribute("aria-hidden", "true");
      box.append(canvas);
      const ctx = canvas.getContext("2d");
      const square = box.getAttribute("data-xz-dotimage") === "square";
      const num = (name, fallback) => {
        const v = parseFloat(box.getAttribute(name));
        return Number.isFinite(v) ? v : fallback;
      };
      let cells = [];
      let W = 0;
      let H2 = 0;
      let dpr = 1;
      let px = 0;
      let py = 0;
      let tx = 0;
      let ty = 0;
      let grow = 1;
      let start = 0;
      let frame2 = 0;
      let mono = false;
      let ink = "";
      const sample = () => {
        W = box.clientWidth;
        H2 = box.clientHeight;
        if (!W || !H2 || !img.naturalWidth) return false;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H2 * dpr);
        const cell = Math.max(3, num("data-xz-cell", 8));
        const cols = Math.ceil(W / cell);
        const rows = Math.ceil(H2 / cell);
        const off = document.createElement("canvas");
        off.width = cols;
        off.height = rows;
        const o = off.getContext("2d", { willReadFrequently: true });
        const s = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
        const sw = cols / s;
        const sh = rows / s;
        o.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, cols, rows);
        let data;
        try {
          data = o.getImageData(0, 0, cols, rows).data;
        } catch {
          return false;
        }
        mono = box.hasAttribute("data-xz-mono");
        ink = getComputedStyle(box).color;
        const rgb2 = (ink.match(/\d+(\.\d+)?/g) || [255, 255, 255]).map(Number);
        const invert = mono && (0.2126 * rgb2[0] + 0.7152 * rgb2[1] + 0.0722 * rgb2[2]) / 255 < 0.5;
        const floor = num("data-xz-floor", 0.06);
        cells = [];
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const i = (y * cols + x) * 4;
            const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
            const l = invert ? 1 - lum : lum;
            if (l < floor) continue;
            cells.push({ x: (x + 0.5) * cell, y: (y + 0.5) * cell, l, c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, d: Math.hypot(x / cols - 0.5, y / rows - 0.5) });
          }
        }
        box._xzCell = cell;
        return true;
      };
      const request = () => {
        if (!frame2) frame2 = requestAnimationFrame(draw);
      };
      const build2 = () => {
        if (!sample()) return;
        box.classList.add("is-drawn");
        request();
      };
      let shown = false;
      const first = () => {
        if (shown || !cells.length) return;
        shown = true;
        if (H.motionOn()) {
          grow = 0;
          start = performance.now();
        }
        request();
      };
      const begin = () => {
        build2();
        H.watch(box, (visible) => visible && first(), { threshold: 0.2 });
        if (box.hasAttribute("data-xz-mono") && typeof MutationObserver === "function") {
          new MutationObserver(build2).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"], subtree: true });
        }
        if (typeof ResizeObserver === "function") {
          let last = "";
          new ResizeObserver(() => {
            const size = `${box.clientWidth}x${box.clientHeight}`;
            if (size !== last) {
              last = size;
              build2();
            }
          }).observe(box);
        }
      };
      if (img.complete && img.naturalWidth) begin();
      else img.addEventListener("load", begin, { once: true });
      box.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn()) return;
        const r = box.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1));
        ty = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1));
        request();
      });
      box.addEventListener("pointerleave", () => {
        tx = 0;
        ty = 0;
        request();
      });
      H.onMotion((on) => {
        if (!on) {
          tx = ty = px = py = 0;
          grow = 1;
        }
        request();
      });
      box.xzDotImage = { redraw: build2 };
    }
  }

  // src/js/fx/glitch.js
  var SKIP = "video, canvas, iframe, .xz-glitch__band";
  function initGlitches(root, H) {
    for (const el of $$("[data-xz-glitch]", root)) {
      if (ready(el, "Glitch")) continue;
      el.classList.add("xz-glitch");
      const mode = el.getAttribute("data-xz-glitch") || "hover";
      let busy = false;
      const run = () => {
        var _a;
        if (busy || !H.motionOn()) return;
        busy = true;
        const n = 3 + Math.floor(Math.random() * 4);
        const bands = [];
        for (let i = 0; i < n; i++) {
          const band = document.createElement("span");
          band.className = "xz-glitch__band";
          band.setAttribute("aria-hidden", "true");
          band.inert = true;
          for (const child of el.childNodes) {
            if (child.nodeType === 1 && child.matches(SKIP)) continue;
            const copy = child.cloneNode(true);
            if (copy.nodeType === 1) {
              copy.removeAttribute("id");
              (_a = copy.querySelectorAll) == null ? void 0 : _a.call(copy, "[id]").forEach((c) => c.removeAttribute("id"));
            }
            band.append(copy);
          }
          const top = Math.random() * 92;
          const h = 2 + Math.random() * 12;
          band.style.clipPath = `inset(${top.toFixed(1)}% 0 ${Math.max(0, 100 - top - h).toFixed(1)}% 0)`;
          band.style.setProperty("--_x", `${((Math.random() - 0.5) * 14).toFixed(1)}%`);
          band.style.animationDelay = `${Math.round(Math.random() * 80)}ms`;
          if (i % 2) band.classList.add("xz-glitch__band--split");
          bands.push(band);
        }
        el.append(...bands);
        el.classList.add("is-glitching");
        setTimeout(() => {
          bands.forEach((b) => b.remove());
          el.classList.remove("is-glitching");
          busy = false;
        }, 420);
      };
      if (mode === "hover") {
        el.addEventListener("pointerenter", run);
        el.addEventListener("focusin", run);
      } else if (mode === "auto") {
        let timer = 0;
        const next = () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            run();
            next();
          }, 2500 + Math.random() * 4e3);
        };
        H.watch(el, (visible) => visible ? next() : clearTimeout(timer));
      }
      el.xzGlitch = { run };
    }
  }

  // src/js/fx/ripple.js
  function initRipples(root, H) {
    for (const box of $$("[data-xz-ripple]", root)) {
      if (ready(box, "Ripple")) continue;
      const img = box.querySelector("img");
      if (!img) continue;
      box.classList.add("xz-ripple");
      const share = Math.min(0.6, Math.max(0.1, parseFloat(box.getAttribute("data-xz-ripple")) || 0.3));
      box.style.setProperty("--xz-ripple-share", `${share * 100}%`);
      const canvas = document.createElement("canvas");
      canvas.className = "xz-ripple__water";
      canvas.setAttribute("aria-hidden", "true");
      box.append(canvas);
      const ctx = canvas.getContext("2d");
      let frame2 = 0;
      let visible = false;
      let t0 = performance.now();
      const draw = (now = 0) => {
        frame2 = 0;
        const W = box.clientWidth;
        const Hh = box.clientHeight;
        const nw = img.naturalWidth;
        const nh = img.naturalHeight;
        if (!W || !Hh || !nw) return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const waterH = Math.round(Hh * share);
        const line2 = Hh - waterH;
        if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(waterH * dpr)) {
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(waterH * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const s = Math.max(W / nw, Hh / nh);
        const ox = (W - nw * s) / 2;
        const oy = (Hh - nh * s) / 2;
        const t = H.motionOn() ? (now - t0) / 1e3 : 0;
        for (let j = 0; j < waterH; j++) {
          const d = j / waterH;
          const wave = Math.sin(j * 0.32 - t * 2.4) * (0.8 + d * 5) + Math.sin(j * 0.09 + t * 1.2) * d * 6;
          const mirrorY = Math.max(0, line2 - 1 - j * 0.92);
          const sy = Math.max(0, Math.min(nh - 1, (mirrorY - oy) / s));
          ctx.drawImage(img, -ox / s, sy, W / s, Math.max(1, 1 / s), wave, j, W, 1.02);
        }
        const g = ctx.createLinearGradient(0, 0, 0, waterH);
        g.addColorStop(0, "rgba(0,0,0,0.25)");
        g.addColorStop(1, "rgba(0,0,0,0.65)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, waterH);
        if (visible && H.motionOn()) frame2 = requestAnimationFrame(draw);
      };
      const go = () => {
        if (!frame2) frame2 = requestAnimationFrame(draw);
      };
      const begin = () => {
        draw();
        H.watch(box, (v) => {
          visible = v;
          if (v) go();
        });
        if (typeof ResizeObserver === "function") new ResizeObserver(() => draw()).observe(box);
      };
      if (img.complete && img.naturalWidth) begin();
      else img.addEventListener("load", begin, { once: true });
      H.onMotion((on) => {
        t0 = performance.now();
        if (on) go();
        else draw();
      });
    }
  }

  // src/js/fx/preloader.js
  var RING = "0001111111000 0011000001100 0110000000110 1100000000011 1000000000001 1000011100001 1000011100001 1000011100001 1000000000001 1100000000011 0110000000110 0011000001100 0001111111000";
  function initPreloaders(root, H) {
    for (const el of $$("[data-xz-preloader]", root)) {
      if (ready(el, "Preloader")) continue;
      el.classList.add("xz-preloader", "is-running");
      if (!el.hasAttribute("role")) el.setAttribute("role", "status");
      const mode = el.getAttribute("data-xz-preloader") || "page";
      const rows = (el.getAttribute("data-xz-pixels") || RING).trim().split(/\s+/);
      const cols = Math.max(...rows.map((r) => r.length));
      const pixels = [];
      rows.forEach((r, y) => [...r].forEach((c, x) => c === "1" && pixels.push({ x, y, at: Math.random() })));
      pixels.sort((a, b) => a.at - b.at).forEach((p, i) => p.at = (i + 1) / pixels.length);
      let art = el.querySelector(".xz-preloader__art");
      if (!art) {
        art = document.createElement("canvas");
        art.className = "xz-preloader__art";
        el.prepend(art);
      }
      art.setAttribute("aria-hidden", "true");
      let bar = el.querySelector(".xz-preloader__bar");
      if (!bar) {
        bar = document.createElement("div");
        bar.className = "xz-preloader__bar";
        el.append(bar);
      }
      bar.setAttribute("aria-hidden", "true");
      const ctx = art.getContext("2d");
      const label = el.querySelector(".xz-preloader__label");
      const labelText = label ? label.textContent : "";
      let shown = 0;
      let target = 0;
      let frame2 = 0;
      let finished = false;
      const paint = () => {
        const size = parseFloat(getComputedStyle(art).getPropertyValue("--xz-preloader-pixel")) || 10;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = cols * size;
        const h = rows.length * size;
        if (art.width !== w * dpr) {
          art.width = w * dpr;
          art.height = h * dpr;
          art.style.width = `${w}px`;
          art.style.height = `${h}px`;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const ink = getComputedStyle(el).color;
        ctx.fillStyle = ink;
        for (const p of pixels) {
          ctx.globalAlpha = p.at <= shown ? 1 : 0.12;
          ctx.fillRect(p.x * size + 1, p.y * size + 1, size - 2, size - 2);
        }
        ctx.globalAlpha = 1;
        el.style.setProperty("--xz-preloader-progress", `${(shown * 100).toFixed(1)}%`);
      };
      const step = () => {
        frame2 = 0;
        shown = H.motionOn() ? shown + (target - shown) * 0.12 : target;
        if (target - shown < 2e-3) shown = target;
        paint();
        if (shown < target) frame2 = requestAnimationFrame(step);
        else if (finished && shown >= 1) hide();
      };
      const set = (share) => {
        target = Math.max(target, Math.min(1, Number(share) || 0));
        if (!frame2) frame2 = requestAnimationFrame(step);
      };
      const hide = () => {
        el.classList.add("is-done");
        if (label) label.textContent = el.getAttribute("data-xz-done-label") || "Ready";
        fire(el, "xz:loaded", {});
      };
      const done = () => {
        finished = true;
        set(1);
      };
      const reset = () => {
        finished = false;
        shown = 0;
        target = 0;
        el.classList.remove("is-done");
        if (label) label.textContent = labelText;
        paint();
      };
      el.xzPreloader = { set, done, reset };
      paint();
      if (mode === "page") {
        const pics = [...document.images];
        const total = pics.length + 1;
        const count2 = () => set(pics.filter((i) => i.complete).length / total * 0.95);
        pics.forEach((i) => i.complete || i.addEventListener("load", count2, { once: true }) || i.addEventListener("error", count2, { once: true }));
        count2();
        const min = parseFloat(el.getAttribute("data-xz-min")) || 600;
        const started = performance.now();
        const finish = () => setTimeout(done, Math.max(0, min - (performance.now() - started)));
        if (document.readyState === "complete") finish();
        else window.addEventListener("load", finish, { once: true });
      }
    }
  }

  // src/js/fx/showcase.js
  function initShowcases(root, H) {
    for (const box of $$("[data-xz-showcase]", root)) {
      if (ready(box, "Showcase")) continue;
      const items = $$(".xz-index__item[aria-controls]", box);
      const slides = items.map((b) => document.getElementById(b.getAttribute("aria-controls")));
      if (!items.length || slides.some((s) => !s)) continue;
      const screen = box.querySelector(".xz-showcase__screen");
      box.classList.add("is-ready");
      let current = Math.max(0, items.findIndex((b) => b.getAttribute("aria-pressed") === "true"));
      const show = (i, user) => {
        i = (i + items.length) % items.length;
        const changed = i !== current;
        current = i;
        items.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
        slides.forEach((s, k) => {
          s.classList.toggle("is-current", k === i);
          s.toggleAttribute("inert", k !== i);
          s.setAttribute("aria-hidden", String(k !== i));
        });
        if (changed) {
          if (screen && screen.xzGlitch) screen.xzGlitch.run();
          fire(box, "xz:change", { index: i, user: Boolean(user) });
        }
      };
      show(current);
      items.forEach((b, i) => {
        b.addEventListener("click", () => show(i, true));
        b.addEventListener("keydown", (e) => {
          const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
          if (!step) return;
          e.preventDefault();
          const next = (i + step + items.length) % items.length;
          items[next].focus();
          show(next, true);
        });
      });
      const every = parseFloat(box.getAttribute("data-xz-autoplay"));
      if (every > 0) {
        let timer = 0;
        let paused = false;
        let visible = false;
        const tick = () => {
          clearTimeout(timer);
          if (visible && !paused && H.motionOn()) timer = setTimeout(() => (show(current + 1), tick()), every);
        };
        box.addEventListener("pointerenter", () => (paused = true, tick()));
        box.addEventListener("pointerleave", () => (paused = false, tick()));
        box.addEventListener("focusin", () => (paused = true, tick()));
        box.addEventListener("focusout", () => (paused = box.matches(":hover"), tick()));
        H.watch(box, (v) => (visible = v, tick()));
        H.onMotion(tick);
      }
      box.xzShowcase = { show: (i) => show(i, false), get index() {
        return current;
      } };
    }
  }

  // src/js/fx/scene.js
  function initScenes(root, H) {
    for (const box of $$("[data-xz-scene]", root)) {
      if (ready(box, "Scene")) continue;
      box.classList.add("xz-scene");
      const stage = box.querySelector(".xz-scene__stage");
      if (!stage) continue;
      const layers = $$(".xz-scene__layer", stage);
      const scroll = box.getAttribute("data-xz-scene") === "scroll";
      const travel = parseFloat(box.getAttribute("data-xz-travel")) || 600;
      let rx = 0;
      let ry = 0;
      let tx = 0;
      let ty = 0;
      let cam = 0;
      let frame2 = 0;
      const persp = () => parseFloat(getComputedStyle(box).getPropertyValue("--xz-scene-perspective")) || 1e3;
      const place = () => {
        const P = persp();
        for (const l of layers) {
          const z = parseFloat(l.getAttribute("data-xz-z")) || 0;
          const near = z + cam;
          l.style.transform = `translateZ(${z}px) scale(${((P - z) / P).toFixed(4)})`;
          l.style.opacity = near > P * 0.6 ? String(Math.max(0, 1 - (near - P * 0.6) / (P * 0.25))) : "";
        }
      };
      const draw = () => {
        frame2 = 0;
        rx += (tx - rx) * 0.1;
        ry += (ty - ry) * 0.1;
        if (scroll && H.motionOn()) {
          const r = box.getBoundingClientRect();
          const run = Math.max(1, r.height - innerHeight);
          cam = Math.max(0, Math.min(1, -r.top / run)) * travel;
        } else cam = 0;
        stage.style.transform = `translateZ(${cam.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        place();
        if (Math.abs(tx - rx) > 0.01 || Math.abs(ty - ry) > 0.01) request();
      };
      const request = () => {
        if (!frame2) frame2 = requestAnimationFrame(draw);
      };
      box.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn()) return;
        const r = box.getBoundingClientRect();
        const vy = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
        ty = ((e.clientX - r.left) / r.width * 2 - 1) * 6;
        tx = -((e.clientY - Math.max(r.top, 0)) / Math.max(1, vy) * 2 - 1) * 4;
        request();
      });
      box.addEventListener("pointerleave", () => (tx = 0, ty = 0, request()));
      if (scroll) {
        let on = false;
        H.watch(box, (v) => on = v);
        addEventListener("scroll", () => on && request(), { passive: true });
      }
      H.onMotion((m) => {
        if (!m) tx = ty = rx = ry = 0;
        request();
      });
      addEventListener("resize", request);
      draw();
    }
  }

  // src/js/fx/beads.js
  var TAU2 = Math.PI * 2;
  var sprite = null;
  function shade() {
    if (sprite) return sprite;
    sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const g = sprite.getContext("2d");
    const r = g.createRadialGradient(22, 20, 2, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,0.75)");
    r.addColorStop(0.25, "rgba(255,255,255,0.18)");
    r.addColorStop(0.7, "rgba(0,0,0,0)");
    r.addColorStop(1, "rgba(0,0,0,0.45)");
    g.fillStyle = r;
    g.beginPath();
    g.arc(32, 32, 32, 0, TAU2);
    g.fill();
    return sprite;
  }
  function initBeads(root, H) {
    for (const box of $$("[data-xz-beads]", root)) {
      let step = function(now) {
        frame2 = 0;
        const dt = Math.min(0.05, last ? (now - last) / 1e3 : 1 / 60);
        last = now;
        const R = num("data-xz-radius", 110);
        const push = num("data-xz-push", 1);
        const limit = R * 1.4;
        if (inside) {
          const k = 1 - Math.exp(-60 * dt);
          px += (tx - px) * k;
          py += (ty - py) * k;
          const dx = px - lx;
          const dy = py - ly;
          if (dx * dx + dy * dy > 1e-4) {
            vx = dx / dt;
            vy = dy / dt;
          } else {
            vx *= Math.exp(-15 * dt);
            vy *= Math.exp(-15 * dt);
          }
          lx = px;
          ly = py;
          const speed = Math.hypot(vx, vy);
          if (speed > 1) {
            const gain = smooth5(0, 60, speed) * Math.min(speed, 2400) * 1.6 * push;
            const ux = vx / speed;
            const uy = vy / speed;
            near(px, py, R, (c) => {
              const f = smooth5(R, 0, Math.hypot(c.hx + c.ox - px, c.hy + c.oy - py));
              if (f <= 0) return;
              c.vx += ux * f * gain * dt * 6;
              c.vy += uy * f * gain * dt * 6;
              active.add(c);
            });
          }
          near(px, py, R, (c) => active.add(c));
        }
        if (wave) {
          wave.t += dt / 1.5;
          if (wave.t >= 1) wave = null;
          else {
            const e = 1 - (1 - wave.t) * (1 - wave.t);
            const front = e * Math.max(W, Hh) * 0.9;
            near(wave.x, wave.y, front + cell * 2, (c) => {
              const dx = c.hx - wave.x;
              const dy = c.hy - wave.y;
              const d = Math.hypot(dx, dy) || 1;
              const f = smooth5(cell * 2, 0, Math.abs(d - front)) * (1 - wave.t);
              if (f <= 0) return;
              c.vx += dx / d * f * 70 * dt * 6;
              c.vy += dy / d * f * 70 * dt * 6;
              active.add(c);
            });
          }
        }
        const damp = Math.exp(-7 * dt);
        const spring = 30 * dt;
        for (const c of active) {
          c.vx = (c.vx - c.ox * spring) * damp;
          c.vy = (c.vy - c.oy * spring) * damp;
          c.ox += c.vx * dt;
          c.oy += c.vy * dt;
          if (Math.hypot(c.ox, c.oy) > limit) {
            c.ox = c.oy = c.vx = c.vy = 0;
            c.a = 0;
          }
          if (c.a < 1) c.a = Math.min(1, c.a + dt * 1.6);
          const still = Math.abs(c.ox) + Math.abs(c.oy) < 0.15 && Math.abs(c.vx) + Math.abs(c.vy) < 2 && c.a >= 1;
          const under = inside && Math.hypot(c.hx - px, c.hy - py) < R;
          if (still && !under) {
            c.ox = c.oy = c.vx = c.vy = 0;
            active.delete(c);
          }
        }
        draw();
        if (active.size || wave || inside && Math.hypot(vx, vy) > 1) request();
      }, draw = function() {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, Hh);
        if (!active.size) return;
        const R = num("data-xz-radius", 110);
        const ball = shade();
        ctx.fillStyle = "rgba(0,0,0,0.38)";
        for (const c of active) {
          if (Math.abs(c.ox) + Math.abs(c.oy) > cell * 0.5) ctx.fillRect(c.hx - cell / 2, c.hy - cell / 2, cell, cell);
        }
        for (const c of active) {
          const swell = inside ? Math.max(0, 1 - Math.hypot(c.hx - px, c.hy - py) / (R * 0.6)) : 0;
          const moved = Math.hypot(c.ox, c.oy);
          if (moved < cell * 0.2 && swell <= 0 && c.a >= 1) continue;
          const show = Math.max(swell > 0 ? 1 : 0, Math.min(1, moved / (cell * 1.5)));
          const speed = Math.hypot(c.vx, c.vy);
          const r = cell * (0.55 + 1.1 * swell * swell + Math.min(0.5, moved / (cell * 6))) * (0.55 + 0.45 * c.a);
          const stretch = 1 + Math.min(1.4, speed / 260);
          const x = c.hx + c.ox;
          const y = c.hy + c.oy;
          ctx.save();
          ctx.globalAlpha = 0.95 * c.a * show;
          ctx.translate(x, y);
          ctx.rotate(Math.atan2(c.vy, c.vx));
          ctx.scale(stretch, 1);
          ctx.fillStyle = c.c;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, TAU2);
          ctx.fill();
          ctx.drawImage(ball, -r, -r, r * 2, r * 2);
          ctx.restore();
        }
      };
      if (ready(box, "Beads")) continue;
      const img = box.querySelector("img");
      if (!img) continue;
      box.classList.add("xz-beads");
      const canvas = document.createElement("canvas");
      canvas.className = "xz-beads__canvas";
      canvas.setAttribute("aria-hidden", "true");
      img.after(canvas);
      const ctx = canvas.getContext("2d");
      const num = (name, fallback) => {
        const v = parseFloat(box.getAttribute(name));
        return Number.isFinite(v) ? v : fallback;
      };
      let W = 0;
      let Hh = 0;
      let dpr = 1;
      let cell = 9;
      let cols = 0;
      let rows = 0;
      let cells = [];
      const active = /* @__PURE__ */ new Set();
      let tx = 0;
      let ty = 0;
      let px = 0;
      let py = 0;
      let lx = 0;
      let ly = 0;
      let vx = 0;
      let vy = 0;
      let inside = false;
      let seeded = false;
      let wave = null;
      let frame2 = 0;
      let last = 0;
      const sample = () => {
        W = box.clientWidth;
        Hh = box.clientHeight;
        if (!W || !Hh || !img.naturalWidth) return false;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(Hh * dpr);
        cell = Math.max(4, num("data-xz-cell", 9));
        cols = Math.ceil(W / cell);
        rows = Math.ceil(Hh / cell);
        const off = document.createElement("canvas");
        off.width = cols;
        off.height = rows;
        const o = off.getContext("2d", { willReadFrequently: true });
        const s = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
        const sw = cols / s;
        const sh = rows / s;
        o.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, cols, rows);
        let data;
        try {
          data = o.getImageData(0, 0, cols, rows).data;
        } catch {
          return false;
        }
        cells = new Array(cols * rows);
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const i = (y * cols + x) * 4;
            const l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
            cells[y * cols + x] = { hx: (x + 0.5) * cell, hy: (y + 0.5) * cell, c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, l, ox: 0, oy: 0, vx: 0, vy: 0, a: 1 };
          }
        }
        active.clear();
        return true;
      };
      const request = () => {
        if (!frame2) frame2 = requestAnimationFrame(step);
      };
      const near = (x, y, r, fn) => {
        const x0 = Math.max(0, Math.floor((x - r) / cell));
        const x1 = Math.min(cols - 1, Math.floor((x + r) / cell));
        const y0 = Math.max(0, Math.floor((y - r) / cell));
        const y1 = Math.min(rows - 1, Math.floor((y + r) / cell));
        for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) fn(cells[j * cols + i]);
      };
      const smooth5 = (e0, e1, v) => {
        const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
        return t * t * (3 - 2 * t);
      };
      const build2 = () => {
        if (sample()) box.classList.add("is-ready");
      };
      const begin = () => {
        build2();
        if (typeof ResizeObserver === "function") {
          let size = "";
          new ResizeObserver(() => {
            const s = `${box.clientWidth}x${box.clientHeight}`;
            if (s !== size) {
              size = s;
              build2();
            }
          }).observe(box);
        }
      };
      if (img.complete && img.naturalWidth) begin();
      else img.addEventListener("load", begin, { once: true });
      const where = (e) => {
        const r = box.getBoundingClientRect();
        return [e.clientX - r.left, e.clientY - r.top];
      };
      box.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn() || !cells.length) return;
        [tx, ty] = where(e);
        if (!seeded) {
          px = lx = tx;
          py = ly = ty;
          seeded = true;
        }
        inside = true;
        if (!box.hasAttribute("data-xz-no-wave")) wave = { x: tx, y: ty, t: 0 };
        request();
      });
      box.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn() || !cells.length) return;
        [tx, ty] = where(e);
        if (!inside) {
          inside = true;
          px = lx = tx;
          py = ly = ty;
        }
        request();
      });
      box.addEventListener("pointerleave", () => {
        inside = false;
        seeded = false;
        vx = vy = 0;
        request();
      });
      H.onMotion((on) => {
        if (on) return;
        inside = false;
        wave = null;
        for (const c of active) c.ox = c.oy = c.vx = c.vy = 0;
        active.clear();
        draw();
      });
    }
  }

  // src/js/fx/voxels.js
  var STEP = 1 / 120;
  var TAN = Math.tan(60.655 * Math.PI / 360);
  var VS = `attribute vec3 h;attribute vec3 c;attribute vec4 o;attribute vec3 v;
uniform vec2 uHalf,uRot,uPan;uniform vec4 uTape;uniform float uP,uCell,uDpr,uBack,uThr,uZ0,uZ1;uniform mediump float uMode,uGlow;
varying vec3 vC;varying float vA,vK,vR,vB;varying vec2 vD;
float tape(float y){float u=y/(2.*uHalf.y),l=floor(y*.5),
r=fract(sin(dot(vec2(l,uTape.z),vec2(12.9898,78.233)))*43758.545),q=fract(sin(dot(vec2(l,uTape.z+91.),vec2(39.346,11.135)))*43758.545);
return((r-.5)*.0011+sin(u*9.+uTape.w)*.00053+((q-.5)*.08+.015)*.35*(1.-smoothstep(0.,.07,abs(u-uTape.x))))*1.5*uHalf.x*uTape.y;}
void main(){vK=v.z;vB=1.;vR=0.;vD=vec2(1.,0.);
if(uMode<.5){vec2 q=h.xy+uPan*h.z+o.xy;q.x+=tape(q.y+uHalf.y);float s=1.+o.z;
vB=max(v.x,1.);vC=c*(1.-uBack*.2);vA=o.w;
gl_Position=vec4(q.x/uHalf.x,-q.y/uHalf.y,uBack*.05-min(h.z*s*.08,.9),1.);float z=uCell*uDpr*s*mix(1.08,1.5,vK);gl_PointSize=(z+uGlow*(z*.5+28.*uDpr))*(1.-uGlow*step(v.x,1.01));}
else{vec3 p=h+o.xyz;p.z-=uBack*uCell;
float cy=cos(uRot.x),sy=sin(uRot.x),cx=cos(uRot.y),sx=sin(uRot.y);
p=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);p=vec3(p.x,p.y*cx-p.z*sx,p.y*sx+p.z*cx);
float s=uP/max(uP-p.z,1.),d=clamp((h.z-uZ0)/max(uZ1-uZ0,1.),0.,1.);vec2 q=p.xy*s;q.x+=tape(q.y+uHalf.y);
vD=length(v.xy)>.001?normalize(v.xy):vec2(1.,0.);vR=(1.-smoothstep(0.,.06,abs(d-uThr)))*step(0.,uThr);
vC=c*(1.-uBack*.62);vA=o.w*smoothstep(uThr-.03,uThr+.03,d);
gl_Position=vec4(q.x/uHalf.x,-q.y/uHalf.y,-p.z/(uP*2.),1.);gl_PointSize=uCell*s*uDpr*mix(1.,1.2,vK);}}`;
  var FS = `precision mediump float;uniform float uMode,uShim,uGlow;
varying vec3 vC;varying float vA,vK,vR,vB;varying vec2 vD;
float cube(vec2 p,vec2 e){vec2 d=abs(p/e)-.6;return length(max(d,0.))+min(max(d.x,d.y),0.)-.4;}
void main(){vec2 q=gl_PointCoord*2.-1.;vec3 col=vC;float al=vA;
if(uGlow>.5){float r=length(q);vec3 b=col*vB;if(r>1.||dot(b,vec3(.2126,.7152,.0722))<1.)discard;
gl_FragColor=vec4(min(b-1.,1.)*.8*exp(-5.*r*r)*al,1.);return;}
if(uMode<.5){float r=length(q),k=vK;if(mix(max(abs(q.x),abs(q.y)),r,k)>1.)discard;col*=vB;al*=mix(1.,exp(-3.*r*r),k);}
else{col=(col+smoothstep(.5,1.,dot(col,vec3(.2126,.7152,.0722)))*.21-.5)*.84+.5;
float k=vK*uShim,g=mix(1.,1.2,vK);vec2 n=vec2(-vD.y,vD.x),p=vec2(dot(q,vD),dot(q,n))*g;
vec2 e=vec2(mix(.86,1.19,vK),mix(.86,.4,vK));float sh=.8*vK*e.x;
float a=step(cube(p+vec2(sh,0.),e),0.),b=step(cube(p,e),0.),z=step(cube(p-vec2(sh,0.),e),0.);
if(a+b+z<.5)discard;
vec2 w=abs(p/e);float bev=smoothstep(.6,1.,max(w.x,w.y));
vec3 N=normalize(vec3(q*bev,1.));col*=.78+.32*max(dot(N,normalize(vec3(-.45,-.6,.75))),0.);
vec3 m=mix(col,vec3(.94,.98,1.),.55*k),f=max((mix(vec3(dot(m,vec3(.2126,.7152,.0722))),m,2.61)-.5)*2.64+.5,0.);
m=mix(m,f,k);m=mix(m,(.5+.5*cos(6.2832*(atan(vD.y,vD.x)/6.2832+gl_FragCoord.y*.004+vec3(.263,.416,.557))))*(.55+dot(m,vec3(.3))),.6*k);
vec3 t=vec3(.306,.045,.021)*a+vec3(.06,.332,.591)*b+vec3(.634,.623,.388)*z;
col=mix(col,m*t*mix(4.4,1.,b),step(.001,vK));col=mix(col,vec3(.475,.78,.78),vR*.8);}
gl_FragColor=vec4(col,al);}`;
  function program(gl) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }
  function blur(src, cols, rows, r) {
    let a = src;
    for (let pass = 0; pass < 2; pass++) {
      const b = new Float32Array(a.length);
      const out = new Float32Array(a.length);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let s = 0;
          let n = 0;
          for (let k = Math.max(0, x - r); k <= Math.min(cols - 1, x + r); k++) s += a[y * cols + k], n++;
          b[y * cols + x] = s / n;
        }
      }
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let s = 0;
          let n = 0;
          for (let k = Math.max(0, y - r); k <= Math.min(rows - 1, y + r); k++) s += b[k * cols + x], n++;
          out[y * cols + x] = s / n;
        }
      }
      a = out;
    }
    return a;
  }
  var PERM = new Uint8Array(512);
  {
    const p = Array.from({ length: 256 }, (_, i) => i);
    let s = 7;
    for (let i = 255; i > 0; i--) {
      s = s * 16807 % 2147483647;
      const j = s % (i + 1);
      [p[i], p[j]] = [p[j], p[i]];
    }
    for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
  }
  var fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  var mixf = (a, b, t) => a + (b - a) * t;
  var grad = (h, x, y, z) => {
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return (h & 1 ? -u : u) + (h & 2 ? -v : v);
  };
  function perlin(x, y, z) {
    const X = Math.floor(x);
    const Y = Math.floor(y);
    const Z = Math.floor(z);
    x -= X;
    y -= Y;
    z -= Z;
    const u = fade(x);
    const v = fade(y);
    const w = fade(z);
    const A = PERM[X & 255] + (Y & 255);
    const B = PERM[(X & 255) + 1] + (Y & 255);
    const AA = PERM[A] + (Z & 255);
    const AB = PERM[A + 1] + (Z & 255);
    const BA = PERM[B] + (Z & 255);
    const BB = PERM[B + 1] + (Z & 255);
    return mixf(
      mixf(mixf(grad(PERM[AA] & 15, x, y, z), grad(PERM[BA] & 15, x - 1, y, z), u), mixf(grad(PERM[AB] & 15, x, y - 1, z), grad(PERM[BB] & 15, x - 1, y - 1, z), u), v),
      mixf(mixf(grad(PERM[AA + 1] & 15, x, y, z - 1), grad(PERM[BA + 1] & 15, x - 1, y, z - 1), u), mixf(grad(PERM[AB + 1] & 15, x, y - 1, z - 1), grad(PERM[BB + 1] & 15, x - 1, y - 1, z - 1), u), v),
      w
    );
  }
  var smooth = (e0, e1, v) => {
    const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };
  var clamp01 = (v) => Math.max(0, Math.min(1, v));
  var easeInOutQuart = (t) => t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  var tapeClock = (now) => {
    const phase = now / 12e3 % 1;
    return { phase, frame: Math.floor(phase * 360), band: 0.5 + 0.55 * Math.sin(phase * Math.PI * 2 + 0.6) };
  };
  function initVoxels(root, H) {
    for (const box of $$("[data-xz-voxels]", root)) {
      let drawGrid = function() {
        grid.width = Math.round(W * 1.06 * dpr);
        grid.height = Math.round(Hh * 1.06 * dpr);
        const g = grid.getContext("2d");
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.strokeStyle = "rgba(255,255,255,0.55)";
        g.lineWidth = 1;
        const size = num("data-xz-grid", 48);
        const ox = W * 0.03;
        const oy = Hh * 0.03;
        const bend = (x, y) => {
          const nx = (x / W - 0.5) * 2;
          const ny = (y / Hh - 0.5) * 2;
          return [ox + (nx * (1 + 0.08 * ny * ny) * 0.5 + 0.5) * W, oy + (ny * (1 + 0.05 * nx * nx) * 0.5 + 0.5) * Hh];
        };
        const cover2 = (x0, y0, s) => {
          let on = 0;
          let all = 0;
          const step2 = Math.max(1, Math.floor(s / cell / 3));
          for (let y = Math.max(0, Math.floor(y0 / cell)); y < Math.min(rows, Math.ceil((y0 + s) / cell)); y += step2) {
            for (let x = Math.max(0, Math.floor(x0 / cell)); x < Math.min(cols, Math.ceil((x0 + s) / cell)); x += step2) {
              all++;
              on += mask[y * cols + x];
            }
          }
          return all ? on / all : 0;
        };
        const square = (x0, y0, s) => {
          const pts = [];
          for (let k = 0; k <= 4; k++) pts.push(bend(x0 + s * k / 4, y0));
          for (let k = 1; k <= 4; k++) pts.push(bend(x0 + s, y0 + s * k / 4));
          for (let k = 1; k <= 4; k++) pts.push(bend(x0 + s - s * k / 4, y0 + s));
          for (let k = 1; k <= 4; k++) pts.push(bend(x0, y0 + s - s * k / 4));
          g.moveTo(pts[0][0], pts[0][1]);
          for (const [x, y] of pts) g.lineTo(x, y);
        };
        const split2 = (x0, y0, s, depth) => {
          const c = cover2(x0, y0, s);
          if (c > 0.97) return;
          if (c > 0.02 && depth < 3 && s > 6) {
            const half = s / 2;
            split2(x0, y0, half, depth + 1);
            split2(x0 + half, y0, half, depth + 1);
            split2(x0, y0 + half, half, depth + 1);
            split2(x0 + half, y0 + half, half, depth + 1);
          } else square(x0, y0, s);
        };
        g.beginPath();
        const sx = W / 2 % size - size;
        const sy = Hh / 2 % size - size;
        for (let y = sy; y < Hh; y += size) for (let x = sx; x < W; x += size) split2(x, y, size, 0);
        g.stroke();
      }, stepPortrait = function(push) {
        const speedU = Math.hypot(vx, vy) / U;
        if (inside && speedU > 0 && reveal >= 0.5) {
          const g = smooth(0, 0.01, speedU) * Math.min(speedU, 2) * 0.45 * push * U * 40 * STEP;
          const ux = vx / (speedU * U);
          const uy = vy / (speedU * U);
          near(px, py, R, (i, d) => {
            const f = smooth(R, 0, d) * g;
            VX[i] += ux * f;
            VY[i] += uy * f;
            active.add(i);
          });
        }
        if (wave) {
          const front = (1 - (1 - wave.t) * (1 - wave.t)) * 18 * U;
          const g = (1 - wave.t) * 0.015 * U * 40 * STEP * push;
          near(wave.x, wave.y, front + 2.3 * U, (i, d, sx, sy) => {
            const f = smooth(2.3 * U, 0, Math.abs(d - front)) * g;
            if (f <= 0 || !d) return;
            VX[i] += (sx - wave.x) / d * f;
            VY[i] += (sy - wave.y) / d * f;
            active.add(i);
          });
        }
        const damp = Math.exp(-6 * STEP);
        for (const i of active) {
          VX[i] = (VX[i] - OX[i] * 40 * STEP) * damp;
          VY[i] = (VY[i] - OY[i] * 40 * STEP) * damp;
          OX[i] += VX[i] * STEP;
          OY[i] += VY[i] * STEP;
          if (Math.hypot(OX[i], OY[i]) >= LM[i]) {
            OX[i] = OY[i] = VX[i] = VY[i] = 0;
            LF[i] = 1;
          } else LF[i] = Math.max(LF[i] - STEP / 0.16, 0);
        }
      }, stepRelief = function(dt, push) {
        const f = Hh / (2 * TAN);
        const cone = (num("data-xz-radius", 0) / (Hh / 2) || (touch ? 0.252 : 0.42)) * TAN;
        let ux = 0;
        let uy = 0;
        let uz = 0;
        if (inside) {
          const qx = (tx - W / 2) / f;
          const qy = (ty - Hh / 2) / f;
          const l = Math.hypot(qx, qy, 1);
          if (aimed) {
            ux = (qx / l - dirX) / dt;
            uy = (qy / l - dirY) / dt;
            uz = (1 / l - dirZ) / dt;
          }
          dirX = qx / l;
          dirY = qy / l;
          dirZ = 1 / l;
          near(tx, ty, cone * f * 1.05, (i) => active.add(i));
        }
        aimed = inside;
        const cx = -panX;
        const cy = -panY;
        const cone1 = (x, y, z) => {
          if (!inside) return 0;
          const qx = x - cx;
          const qy = y - cy;
          const along = qx * dirX + qy * dirY + z * dirZ;
          if (along <= 0) return 0;
          return 1 - smooth(0, along * cone, Math.sqrt(Math.max(qx * qx + qy * qy + z * z - along * along, 0)));
        };
        const steps = Math.min(8, Math.max(1, Math.ceil(dt / STEP)));
        const h = Math.min(dt, STEP * 8) / steps;
        const life = dt * (0.05 / 0.3);
        swirl += dt;
        for (const i of active) {
          const z0r = 1 / HZ[i];
          const x0 = HX[i] * z0r / f;
          const y0 = HY[i] * z0r / f;
          let x = x0 + OX[i];
          let y = y0 + OY[i];
          let z = z0r + OZ[i];
          const was = LM[i];
          const l = LF[i];
          if (was === 0 && l >= 0.05 && l < 0.95 && cone1(x, y, z) === 0) continue;
          if (l < 0.05) {
            LF[i] = Math.min(l + life, 0.05);
            continue;
          }
          const nx = perlin(x * 0.57 + swirl, y * 0.57 + swirl, z * 0.57 + swirl) * 0.982;
          const ny = perlin(x * 0.57 + swirl + 19.1, y * 0.57 + swirl + 33.4, z * 0.57 + swirl + 47.2) * 0.982;
          const nz = perlin(x * 0.57 + swirl + 74.2, y * 0.57 + swirl + 11.3, z * 0.57 + swirl + 5.7) * 0.982;
          let ax;
          let ay;
          let az;
          let mx2 = VX[i];
          let my2 = VY[i];
          let mz = VZ[i];
          for (let s = 0; s < steps; s++) {
            const k = cone1(x, y, z) * push;
            const rx = cx - x;
            const ry = cy - y;
            const pull = 7.9 * k / Math.max(Math.hypot(rx, ry), 0.48);
            const wind = Math.max((x - cx) * dirX + (y - cy) * dirY + z * dirZ, 0) * k * 8.1;
            ax = rx * pull + ux * wind + (ny * mz - nz * my2) * 11.5 - mx2 * 2.5;
            ay = ry * pull + uy * wind + (nz * mx2 - nx * mz) * 11.5 - my2 * 2.5;
            az = uz * wind + (nx * my2 - ny * mx2) * 11.5 - mz * 2.5;
            mx2 += ax * h;
            my2 += ay * h;
            mz += az * h;
            x += mx2 * h;
            y += my2 * h;
            z += mz * h;
          }
          const speed = Math.hypot(mx2, my2, mz);
          const away = Math.hypot(x - x0, y - y0, z - z0r);
          const stop2 = speed < 0.1 && speed < was && away > 1e-3;
          const next = l >= 0.95 || away >= 0.95 || z < 0.3 || stop2 ? Math.max(l, 0.95) + life : l;
          if (next >= 1) {
            OX[i] = OY[i] = OZ[i] = VX[i] = VY[i] = VZ[i] = 0;
            LF[i] = 0;
            LM[i] = 0;
            continue;
          }
          OX[i] = x - x0;
          OY[i] = y - y0;
          OZ[i] = z - z0r;
          LF[i] = next;
          if (speed < 1e-3 && cone1(x, y, z) === 0) {
            VX[i] = VY[i] = VZ[i] = 0;
            LM[i] = 0;
            if (away < 1e-3) OX[i] = OY[i] = OZ[i] = 0;
          } else {
            VX[i] = mx2;
            VY[i] = my2;
            VZ[i] = mz;
            LM[i] = speed;
          }
        }
      }, step = function(now) {
        frame2 = 0;
        if (!count2) return;
        const dt = Math.min(0.05, last ? (now - last) / 1e3 : 1 / 60);
        last = now;
        clock2 += dt;
        const on = H.motionOn();
        const push = num("data-xz-push", 1);
        if (reveal < 1) reveal = on && seen ? Math.min(1, reveal + dt / 3) : on ? reveal : 1;
        let ay = 0;
        let ap = 0;
        if (portrait) {
          ay = (inside ? aimYaw : 0) + (on ? Math.sin(clock2 * 0.5) * 0.035 : 0);
          ap = (inside ? aimPitch : 0) + (on ? Math.sin(clock2 * 0.37) * 0.02 : 0);
          const k = 1 - Math.exp(-4 * dt);
          yaw += (ay - yaw) * k;
          pitch += (ap - pitch) * k;
          grid.style.transform = `translate3d(${(-yaw * W * 0.06).toFixed(2)}px, ${(pitch * Hh * 0.06).toFixed(2)}px, 0)`;
          if (inside) {
            const kp = 1 - Math.exp(-60 * dt);
            px += (tx - px) * kp;
            py += (ty - py) * kp;
            const dx = px - lx;
            const dy = py - ly;
            if (dx * dx + dy * dy > 1e-4) {
              vx = dx / dt;
              vy = dy / dt;
            } else {
              vx *= Math.exp(-15 * dt);
              vy *= Math.exp(-15 * dt);
            }
            lx = px;
            ly = py;
          }
          if (wave && (wave.t += dt / 1.5) >= 1) wave = null;
          carry = Math.min(carry + dt, STEP * 8);
          while (carry >= STEP) {
            carry -= STEP;
            stepPortrait(push);
          }
        } else {
          const k = 1 - Math.exp(-5 * dt);
          const pan = num("data-xz-pan", 1);
          panX += (aimX * pan - panX) * k;
          panY += (aimY * pan - panY) * k;
          stepRelief(dt, push);
        }
        const f = Hh / (2 * TAN);
        for (const i of active) {
          const b = i * 7;
          if (portrait) {
            const speed = Math.hypot(VX[i], VY[i]);
            if (speed < 2 && !LF[i] && Math.abs(OX[i]) + Math.abs(OY[i]) < 0.2) {
              rest(i);
              active.delete(i);
              continue;
            }
            const away = Math.hypot(OX[i], OY[i]);
            const t = LM[i] / 1.06;
            const a = speed / U / 6;
            dyn[b] = OX[i];
            dyn[b + 1] = OY[i];
            dyn[b + 2] = 0;
            dyn[b + 3] = (1 - clamp01((away - 0.5 * t) / (LM[i] - 0.5 * t))) * (1 - LF[i]) * Math.min(0.92 + 0.08 * clamp01(a / 0.5), clamp01((1 - a) / 0.5));
            dyn[b + 4] = VX[i];
            dyn[b + 5] = VY[i];
            dyn[b + 6] = Math.max(smooth(0, 0.35 * U, away), smooth(0, 2.4 * U, speed));
          } else {
            const l = LF[i];
            if (l === 0.05 && !LM[i] && !OX[i] && !OY[i] && !OZ[i]) {
              rest(i);
              active.delete(i);
              continue;
            }
            const z0r = 1 / HZ[i];
            const z = Math.max(z0r + OZ[i], 0.3);
            const x = HX[i] * z0r / f + OX[i];
            const y = HY[i] * z0r / f + OY[i];
            const speed = LM[i];
            const round = smooth(0.1, 2, speed);
            dyn[b] = f * (x + panX) / z - HX[i] - f * panX * HZ[i];
            dyn[b + 1] = f * (y + panY) / z - HY[i] - f * panY * HZ[i];
            dyn[b + 2] = Math.min(z0r / Math.max(z, 0.6) * (1 + (EL[i] - 1) * round), 16) - 1;
            dyn[b + 3] = smooth(0, 0.05, l) * (1 - smooth(0.95, 1, l));
            dyn[b + 4] = Math.pow(speed + 1, 1 / 2.4);
            dyn[b + 5] = 0;
            dyn[b + 6] = round;
          }
          mark(i);
        }
        draw();
        const settling = portrait ? Math.abs(ay - yaw) + Math.abs(ap - pitch) > 1e-4 : Math.abs(aimX - panX) + Math.abs(aimY - panY) > 1e-4;
        if (settling || active.size || wave || reveal < 1 || inside || on && seen && (portrait || tape)) request();
      }, draw = function() {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        if (!count2) return;
        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(prog);
        const f = Hh / (2 * TAN);
        gl.uniform2f(loc.uHalf, W / 2, Hh / 2);
        gl.uniform2f(loc.uRot, yaw, pitch);
        gl.uniform2f(loc.uPan, f * panX, f * panY);
        gl.uniform1f(loc.uP, P);
        gl.uniform1f(loc.uCell, cell);
        gl.uniform1f(loc.uDpr, dpr);
        gl.uniform1f(loc.uMode, portrait ? 1 : 0);
        gl.uniform1f(loc.uShim, num("data-xz-shimmer", 1));
        gl.uniform1f(loc.uThr, reveal < 1 ? 1.05 - easeInOutQuart(reveal) * 1.15 : -1);
        gl.uniform1f(loc.uZ0, z0);
        gl.uniform1f(loc.uZ1, z1);
        const t = tapeClock(performance.now());
        gl.uniform4f(loc.uTape, t.band, tape && H.motionOn() ? 1 : 0, t.frame, t.phase * Math.PI * 8);
        gl.bindBuffer(gl.ARRAY_BUFFER, still);
        gl.enableVertexAttribArray(loc.h);
        gl.vertexAttribPointer(loc.h, 3, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(loc.c);
        gl.vertexAttribPointer(loc.c, 3, gl.FLOAT, false, 24, 12);
        gl.disableVertexAttribArray(loc.o);
        gl.disableVertexAttribArray(loc.v);
        gl.vertexAttrib4f(loc.o, 0, 0, 0, 1);
        gl.vertexAttrib3f(loc.v, 0, 0, 0);
        gl.uniform1f(loc.uBack, 1);
        gl.drawArrays(gl.POINTS, 0, count2);
        gl.uniform1f(loc.uBack, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, moving);
        if (hi >= lo) {
          gl.bufferSubData(gl.ARRAY_BUFFER, lo * 28, dyn.subarray(lo * 7, (hi + 1) * 7));
          lo = Infinity;
          hi = -1;
        }
        gl.enableVertexAttribArray(loc.o);
        gl.vertexAttribPointer(loc.o, 4, gl.FLOAT, false, 28, 0);
        gl.enableVertexAttribArray(loc.v);
        gl.vertexAttribPointer(loc.v, 3, gl.FLOAT, false, 28, 16);
        gl.drawArrays(gl.POINTS, 0, count2);
        if (!portrait && active.size) {
          gl.disable(gl.DEPTH_TEST);
          gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
          gl.uniform1f(loc.uGlow, 1);
          gl.drawArrays(gl.POINTS, 0, count2);
          gl.uniform1f(loc.uGlow, 0);
        }
      };
      if (ready(box, "Voxels")) continue;
      const img = box.querySelector("img");
      if (!img) continue;
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
      const prog = gl && program(gl);
      if (!prog) continue;
      const portrait = box.getAttribute("data-xz-voxels") === "portrait";
      const tape = box.classList.contains("xz-crt--tape");
      box.classList.add("xz-voxels", portrait ? "xz-voxels--portrait" : "xz-voxels--relief");
      canvas.className = "xz-voxels__canvas";
      canvas.setAttribute("aria-hidden", "true");
      let grid = null;
      if (portrait) {
        grid = document.createElement("canvas");
        grid.className = "xz-voxels__grid";
        grid.setAttribute("aria-hidden", "true");
        img.after(grid);
        grid.after(canvas);
      } else img.after(canvas);
      const num = (name, fallback) => {
        const v = parseFloat(box.getAttribute(name));
        return Number.isFinite(v) ? v : fallback;
      };
      const loc = {};
      for (const a of ["h", "c", "o", "v"]) loc[a] = gl.getAttribLocation(prog, a);
      for (const u of ["uHalf", "uRot", "uPan", "uTape", "uP", "uCell", "uDpr", "uMode", "uBack", "uThr", "uZ0", "uZ1", "uShim", "uGlow"]) loc[u] = gl.getUniformLocation(prog, u);
      const still = gl.createBuffer();
      const moving = gl.createBuffer();
      let W = 0;
      let Hh = 0;
      let dpr = 1;
      let cell = 6;
      let cols = 0;
      let rows = 0;
      let count2 = 0;
      let P = 1600;
      let U = 1;
      let R = 1;
      let z0 = 0;
      let z1 = 1;
      let reach = 0;
      let mx = 0;
      let my = 0;
      let map = new Int32Array(0);
      let mask = null;
      let HX;
      let HY;
      let HZ;
      let OX;
      let OY;
      let OZ;
      let VX;
      let VY;
      let VZ;
      let LF;
      let LM;
      let EL;
      let dyn = new Float32Array(0);
      let lo = Infinity;
      let hi = -1;
      const active = /* @__PURE__ */ new Set();
      let yaw = 0;
      let pitch = 0;
      let aimYaw = 0;
      let aimPitch = 0;
      let tx = 0;
      let ty = 0;
      let px = 0;
      let py = 0;
      let lx = 0;
      let ly = 0;
      let vx = 0;
      let vy = 0;
      let inside = false;
      let touch = false;
      let frame2 = 0;
      let last = 0;
      let clock2 = 0;
      let carry = 0;
      let seen = true;
      let reveal = portrait && !box.hasAttribute("data-xz-no-reveal") ? 0 : 1;
      let wave = null;
      let panX = 0;
      let panY = 0;
      let aimX = 0;
      let aimY = 0;
      let dirX = 0;
      let dirY = 0;
      let dirZ = 1;
      let aimed = false;
      let swirl = 0;
      const sample = () => {
        W = box.clientWidth;
        Hh = box.clientHeight;
        if (!W || !Hh || !img.naturalWidth) return false;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(Hh * dpr);
        cell = Math.max(3, num("data-xz-cell", portrait ? Math.min(10, Math.max(5, Math.round(Hh / 110))) : 4));
        mx = portrait ? 0 : Math.ceil(0.15 * Hh / cell);
        my = portrait ? 0 : Math.ceil(0.075 * Hh / cell);
        cols = Math.ceil(W / cell) + 2 * mx;
        rows = Math.ceil(Hh / cell) + 2 * my;
        const off = document.createElement("canvas");
        off.width = cols;
        off.height = rows;
        const o = off.getContext("2d", { willReadFrequently: true });
        const nw = img.naturalWidth;
        const nh = img.naturalHeight;
        const s = (portrait ? Math.min : Math.max)(cols / nw, rows / nh);
        o.fillRect(0, 0, cols, rows);
        o.drawImage(img, (cols - nw * s) / 2, (rows - nh * s) / 2, nw * s, nh * s);
        let data;
        try {
          data = o.getImageData(0, 0, cols, rows).data;
        } catch {
          return false;
        }
        const n = cols * rows;
        const L = new Float32Array(n);
        for (let i = 0; i < n; i++) L[i] = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
        const soft = blur(L, cols, rows, 2);
        const relief = num("data-xz-relief", 1);
        const depth = relief * Math.min(W, Hh) * 0.22;
        let dome = null;
        mask = null;
        if (portrait) {
          const th = num("data-xz-threshold", 0.1);
          mask = new Uint8Array(n);
          for (let i = 0; i < n; i++) mask[i] = soft[i] > th ? 1 : 0;
          dome = blur(Float32Array.from(mask), cols, rows, Math.max(2, Math.round(Math.min(cols, rows) / 14)));
        }
        map = new Int32Array(n).fill(-1);
        const homes = [];
        z0 = Infinity;
        z1 = -Infinity;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const i = y * cols + x;
            if (mask && !mask[i]) continue;
            const hx = (x + 0.5 - mx) * cell - W / 2;
            const hy = (y + 0.5 - my) * cell - Hh / 2;
            const e = Math.min(1.2, Math.hypot(hx / W, hy / Hh) * 1.414);
            let z;
            let lit = 1;
            if (dome) {
              z = depth * (0.8 * dome[i] + 0.2 * soft[i]);
              const gx = (dome[Math.min(i + 1, n - 1)] - dome[Math.max(i - 1, 0)]) * depth * 0.35;
              const gy = (dome[Math.min(i + cols, n - 1)] - dome[Math.max(i - cols, 0)]) * depth * 0.35;
              const nl = Math.hypot(gx, gy, cell);
              lit = 0.72 + 0.55 * Math.max(0, (gx * 0.45 + gy * 0.6 + cell * 0.66) / nl);
            } else {
              const near2 = 0.5 + (clamp01(1.25 * e + 0.2 * soft[i] - 0.1) - 0.5) * relief;
              z = 1 / Math.exp(Math.log(6) + near2 * Math.log(0.9 / 6));
            }
            z0 = Math.min(z0, z);
            z1 = Math.max(z1, z);
            map[i] = homes.length / 6;
            homes.push(hx, hy, z, Math.min(1, data[i * 4] / 255 * lit), Math.min(1, data[i * 4 + 1] / 255 * lit), Math.min(1, data[i * 4 + 2] / 255 * lit));
          }
        }
        count2 = homes.length / 6;
        P = Math.max(W, Hh) * 1.6;
        U = Hh * 0.14;
        R = num("data-xz-radius", 1.1 * U);
        reach = portrait ? depth * 0.3 + cell * 2 : 0.16 * Hh + cell * 2;
        gl.bindBuffer(gl.ARRAY_BUFFER, still);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(homes), gl.STATIC_DRAW);
        HX = new Float32Array(count2);
        HY = new Float32Array(count2);
        HZ = new Float32Array(count2);
        for (let i = 0; i < count2; i++) HX[i] = homes[i * 6], HY[i] = homes[i * 6 + 1], HZ[i] = homes[i * 6 + 2];
        OX = new Float32Array(count2);
        OY = new Float32Array(count2);
        OZ = new Float32Array(count2);
        VX = new Float32Array(count2);
        VY = new Float32Array(count2);
        VZ = new Float32Array(count2);
        LF = new Float32Array(count2).fill(portrait ? 0 : 0.05);
        LM = new Float32Array(count2);
        EL = new Float32Array(count2);
        for (let i = 0; i < count2; i++) {
          const r = Math.random();
          if (portrait) LM[i] = (1 + (r - 0.5) * 1.2) * 1.06 * U;
          else EL[i] = 2 + 6 * r * r;
        }
        dyn = new Float32Array(count2 * 7);
        for (let i = 0; i < count2; i++) dyn[i * 7 + 3] = 1;
        gl.bindBuffer(gl.ARRAY_BUFFER, moving);
        gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
        active.clear();
        if (grid) drawGrid();
        return true;
      };
      const request = () => {
        if (!frame2) frame2 = requestAnimationFrame(step);
      };
      const project = (i) => {
        const x = HX[i] + OX[i];
        const y = HY[i] + OY[i];
        const z = HZ[i] + OZ[i];
        const cy = Math.cos(yaw);
        const sy = Math.sin(yaw);
        const cx = Math.cos(pitch);
        const sx = Math.sin(pitch);
        const x1 = x * cy + z * sy;
        const z12 = -x * sy + z * cy;
        const y2 = y * cx - z12 * sx;
        const z2 = y * sx + z12 * cx;
        const s = P / Math.max(P - z2, 1);
        return [x1 * s + W / 2, y2 * s + Hh / 2];
      };
      const near = (x, y, r, fn) => {
        const pad = r + reach;
        const f = Hh / (2 * TAN);
        for (let j = Math.max(0, Math.floor((y - pad) / cell) + my); j <= Math.min(rows - 1, Math.floor((y + pad) / cell) + my); j++) {
          for (let k = Math.max(0, Math.floor((x - pad) / cell) + mx); k <= Math.min(cols - 1, Math.floor((x + pad) / cell) + mx); k++) {
            const i = map[j * cols + k];
            if (i < 0) continue;
            let sx;
            let sy;
            if (portrait) [sx, sy] = project(i);
            else {
              sx = HX[i] + W / 2 + f * panX * HZ[i];
              sy = HY[i] + Hh / 2 + f * panY * HZ[i];
            }
            const d = Math.hypot(sx - x, sy - y);
            if (d < r) fn(i, d, sx, sy);
          }
        }
      };
      const mark = (i) => {
        if (i < lo) lo = i;
        if (i > hi) hi = i;
      };
      const rest = (i) => {
        OX[i] = OY[i] = OZ[i] = VX[i] = VY[i] = VZ[i] = 0;
        LF[i] = portrait ? 0 : 0.05;
        if (!portrait) LM[i] = 0;
        const b = i * 7;
        dyn.fill(0, b, b + 7);
        dyn[b + 3] = 1;
        mark(i);
      };
      const build2 = () => {
        if (sample()) {
          box.classList.add("is-ready");
          if (!H.motionOn()) reveal = 1;
          request();
        }
      };
      const begin = () => {
        build2();
        if (typeof ResizeObserver === "function") {
          let size = "";
          new ResizeObserver(() => {
            const s = `${box.clientWidth}x${box.clientHeight}`;
            if (s !== size) {
              size = s;
              build2();
            }
          }).observe(box);
        }
        if (typeof IntersectionObserver === "function") {
          new IntersectionObserver(([e]) => {
            seen = e.isIntersecting;
            if (seen) request();
          }).observe(box);
        }
      };
      if (img.complete && img.naturalWidth) begin();
      else img.addEventListener("load", begin, { once: true });
      const aim = (e) => {
        const r = box.getBoundingClientRect();
        tx = e.clientX - r.left;
        ty = e.clientY - r.top;
        const tilt = num("data-xz-tilt", 9) * Math.PI / 180;
        aimYaw = (tx / W - 0.5) * 2 * tilt;
        aimPitch = -(ty / Hh - 0.5) * 2 * tilt;
        aimX = -(tx / W - 0.5) * 2 * 0.15;
        aimY = (ty / Hh - 0.5) * 2 * 0.075;
      };
      const go = (e) => {
        aim(e);
        if (!inside) {
          inside = true;
          aimed = false;
          if (portrait && reveal >= 0.5 && !box.hasAttribute("data-xz-no-wave")) wave = { x: tx, y: ty, t: 0 };
          px = lx = tx;
          py = ly = ty;
          vx = vy = 0;
        }
        request();
      };
      const stop = () => {
        inside = false;
        vx = vy = 0;
        request();
      };
      const can = (e) => H.motionOn() && count2 && (e.pointerType !== "touch" || !portrait && touch);
      box.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "touch" || portrait || !H.motionOn() || !count2) return;
        touch = true;
        go(e);
      });
      box.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "touch") touch = false;
        if (can(e)) go(e);
      });
      box.addEventListener("pointerleave", stop);
      for (const type of ["pointerup", "pointercancel"]) {
        box.addEventListener(type, (e) => {
          if (e.pointerType === "touch") stop();
        });
      }
      H.onMotion((on) => {
        if (on) return request();
        inside = false;
        yaw = pitch = panX = panY = aimX = aimY = 0;
        reveal = 1;
        wave = null;
        for (const i of active) rest(i);
        active.clear();
        if (grid) grid.style.transform = "";
        draw();
      });
    }
  }

  // src/js/fx/tape.js
  var hash = (n) => {
    const x = Math.sin(n * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };
  function initTapes(root, H) {
    for (const box of $$(".xz-crt--tape", root)) {
      if (ready(box, "Tape")) continue;
      const canvas = document.createElement("canvas");
      canvas.className = "xz-crt__tape";
      canvas.setAttribute("aria-hidden", "true");
      const over = box.querySelector(":scope > .xz-crt__over");
      if (over) over.before(canvas);
      else box.append(canvas);
      const g = canvas.getContext("2d");
      let seen = false;
      let frame2 = 0;
      let shown = -1;
      const clear = () => {
        g.clearRect(0, 0, canvas.width, canvas.height);
        box.style.removeProperty("--xz-tape-x");
        box.style.removeProperty("--xz-tape-y");
      };
      const tick = (now) => {
        frame2 = 0;
        if (!seen || !H.motionOn()) return clear();
        frame2 = requestAnimationFrame(tick);
        const t = tapeClock(now);
        if (t.frame === shown) return;
        shown = t.frame;
        const w = box.clientWidth;
        const h = box.clientHeight;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, w, h);
        const a = t.phase * Math.PI * 2;
        box.style.setProperty("--xz-tape-x", `${(w * (3e-3 * Math.sin(a * 2 + 0.5) + 2e-3 * Math.sin(a * 3))).toFixed(2)}px`);
        box.style.setProperty("--xz-tape-y", `${(h * (2e-3 * Math.sin(a * 5 + 2) + 15e-4 * Math.sin(a * 7 + 1) + 75e-5 * Math.sin(a * 13))).toFixed(2)}px`);
        const hum = g.createLinearGradient(0, 0, 0, h);
        for (let k = 0; k <= 8; k++) hum.addColorStop(k / 8, `rgba(0,0,0,${(0.12 * (Math.sin(k / 8 * Math.PI * 2 - a * 3) * 0.5 + 0.5)).toFixed(3)})`);
        g.fillStyle = hum;
        g.fillRect(0, 0, w, h);
        const fl = (hash(t.frame + 4242) - 0.5) * 0.04;
        g.fillStyle = fl < 0 ? `rgba(0,0,0,${(-fl).toFixed(3)})` : `rgba(255,255,255,${(fl / 2).toFixed(3)})`;
        g.fillRect(0, 0, w, h);
        const seg = w / 40;
        const streak = (x, y, alpha) => {
          const s = g.createLinearGradient(x, 0, x + seg, 0);
          s.addColorStop(0, `rgba(255,255,255,${alpha})`);
          s.addColorStop(1, "rgba(255,255,255,0)");
          g.fillStyle = s;
          g.fillRect(x, y, seg, 1);
        };
        const n = Math.round(w * h / (1440 * 900) * 9 * (0.5 + hash(t.frame + 7)));
        for (let i = 0; i < n; i++) streak(hash(t.frame * 31 + i) * w, hash(t.frame * 57 + i + 0.5) * h, 0.7);
        const band = t.band * h;
        const spread = 0.07 * h;
        const m = Math.round(h / 900 * 60);
        for (let i = 0; i < m; i++) {
          const y = band + (hash(t.frame * 13 + i + 0.25) * 2 - 1) * spread;
          const weight = 1 - Math.abs(y - band) / spread;
          if (hash(t.frame * 17 + i + 0.75) < weight) streak(hash(t.frame * 91 + i) * w, y, 0.55);
        }
      };
      const go = () => frame2 || (frame2 = requestAnimationFrame(tick));
      if (typeof IntersectionObserver === "function") {
        new IntersectionObserver(([e]) => {
          seen = e.isIntersecting;
          if (seen) go();
        }).observe(box);
      } else {
        seen = true;
        go();
      }
      H.onMotion((on) => on ? go() : clear());
    }
  }

  // src/js/fx/ink.js
  var COLS = 192;
  var VS2 = `attribute vec2 a;varying vec2 vUv;void main(){vUv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
  var FS2 = `precision mediump float;uniform sampler2D uPhoto,uBrush;uniform vec2 uCrop,uOff,uRes;uniform float uT,uGrain,uRough,uDot;varying vec2 vUv;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
void main(){vec3 c=texture2D(uPhoto,uOff+vUv*uCrop).rgb;float l=dot(c,vec3(.2126,.7152,.0722));
vec2 q=vUv*vec2(uRes.x/uRes.y,1.);float r=.5*n(q*5.+1.3)+.3*n(q*16.+7.9)+.2*n(q*45.+3.1);
float k=mix(.5,.04+.92*r,uRough),w=texture2D(uBrush,vUv).r,m=w>0.?smoothstep(k-.05,k+.05,w):0.;
c+=(h(gl_FragCoord.xy+uT*17.31)-.5)*uGrain*.12;
float d=step(h(floor(gl_FragCoord.xy/uDot)+uT*.37),l*l*1.7+.03);
vec3 u=vec3(.08)+d*vec3(.62)*(.55+.45*l);
gl_FragColor=vec4(mix(c,u,m),1.);}`;
  function program2(gl) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS2], [gl.FRAGMENT_SHADER, FS2]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }
  var texture = (gl) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  };
  function initInks(root, H) {
    for (const box of $$("[data-xz-ink]", root)) {
      let paint = function(dt) {
        const moved = pointer && at2 && (pointer[0] - at2[0]) ** 2 + (pointer[1] - at2[1]) ** 2 > 25e-4;
        if (!moved && pointer && !at2) at2 = pointer.slice();
        if (!pointer) at2 = null;
        if (!live2 && !moved) return false;
        let any = false;
        if (dt > 0) {
          const fade2 = dt / Math.max(num("data-xz-trail", 2), 0.05);
          for (let i = 0; i < brush.length; i++) {
            if (brush[i] <= 0) continue;
            brush[i] = Math.max(0, brush[i] - fade2);
            if (brush[i] > 0) any = true;
          }
        }
        if (moved) {
          const cell = Hh / rows;
          const px = num("data-xz-radius", 0);
          const r = Math.max(1, px ? px / cell : 0.3 * rows / 2);
          const soft = Math.max(r * Math.min(Math.max(num("data-xz-softness", 0.6), 0.05), 1), 1);
          const [ax, ay] = at2;
          const [bx, by] = pointer;
          const mx = bx - ax;
          const my = by - ay;
          const len = mx * mx + my * my;
          const x0 = Math.max(0, Math.floor(Math.min(ax, bx) - r));
          const x1 = Math.min(COLS - 1, Math.ceil(Math.max(ax, bx) + r));
          const y0 = Math.max(0, Math.floor(Math.min(ay, by) - r));
          const y1 = Math.min(rows - 1, Math.ceil(Math.max(ay, by) + r));
          for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
              const ox = x + 0.5 - ax;
              const oy = y + 0.5 - ay;
              const t = len > 0 ? Math.min(Math.max((ox * mx + oy * my) / len, 0), 1) : 0;
              const v = Math.min(Math.max((r - Math.hypot(ox - mx * t, oy - my * t)) / soft, 0), 1) * 1.35;
              const i = y * COLS + x;
              if (v > brush[i]) brush[i] = v;
              if (v > 0) any = true;
            }
          }
          at2 = pointer.slice();
        }
        live2 = any;
        for (let i = 0; i < brush.length; i++) bytes[i] = Math.min(brush[i], 1) * 255;
        gl.bindTexture(gl.TEXTURE_2D, brushTex);
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, COLS, rows, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
        return true;
      }, draw = function(t) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(prog);
        const a = W / Hh;
        const ia = img.naturalWidth / img.naturalHeight;
        const cx = ia > a ? a / ia : 1;
        const cy = ia > a ? 1 : ia / a;
        gl.uniform2f(u.uCrop, cx, cy);
        gl.uniform2f(u.uOff, (1 - cx) / 2, (1 - cy) / 2);
        gl.uniform2f(u.uRes, W, Hh);
        gl.uniform1f(u.uT, t);
        gl.uniform1f(u.uGrain, num("data-xz-grain", 0.3) * dpr / Math.min(dpr, 1.5));
        gl.uniform1f(u.uRough, Math.min(Math.max(num("data-xz-rough", 0.7), 0), 1));
        gl.uniform1f(u.uDot, Math.max(1, 1.5 * dpr));
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, photo);
        gl.uniform1i(u.uPhoto, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, brushTex);
        gl.uniform1i(u.uBrush, 1);
        const loc = gl.getAttribLocation(prog, "a");
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }, step = function(now) {
        frame2 = 0;
        if (!loaded || !W) return;
        const dt = Math.min(0.1, last ? (now - last) / 1e3 : 0);
        last = now;
        const on = H.motionOn();
        const painted = on ? paint(dt) : false;
        const g = on ? Math.floor(now / (1e3 / 24)) % 241 : 0;
        if (painted || dirty || g !== grainFrame) {
          grainFrame = g;
          dirty = false;
          draw(g);
        }
        if (on && seen) request();
      };
      if (ready(box, "Ink")) continue;
      const img = box.querySelector("img");
      if (!img) continue;
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
      const prog = gl && program2(gl);
      if (!prog) continue;
      box.classList.add("xz-ink");
      canvas.className = "xz-ink__canvas";
      canvas.setAttribute("aria-hidden", "true");
      img.after(canvas);
      const num = (name, fallback) => {
        const v = parseFloat(box.getAttribute(name));
        return Number.isFinite(v) ? v : fallback;
      };
      const u = {};
      for (const k of ["uPhoto", "uBrush", "uCrop", "uOff", "uRes", "uT", "uGrain", "uRough", "uDot"]) u[k] = gl.getUniformLocation(prog, k);
      const quad = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const photo = texture(gl);
      const brushTex = texture(gl);
      let W = 0;
      let Hh = 0;
      let dpr = 1;
      let rows = 1;
      let brush = new Float32Array(0);
      let bytes = new Uint8Array(0);
      let live2 = false;
      let at2 = null;
      let pointer = null;
      let touch = false;
      let loaded = false;
      let seen = true;
      let frame2 = 0;
      let last = 0;
      let grainFrame = -1;
      let dirty = true;
      const size = () => {
        W = box.clientWidth;
        Hh = box.clientHeight;
        if (!W || !Hh) return false;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(Hh * dpr);
        const r = Math.max(1, Math.round(COLS / (W / Hh)));
        if (r !== rows || !brush.length) {
          rows = r;
          brush = new Float32Array(COLS * rows);
          bytes = new Uint8Array(COLS * rows);
          gl.bindTexture(gl.TEXTURE_2D, brushTex);
          gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, COLS, rows, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
          live2 = false;
          at2 = null;
        }
        dirty = true;
        return true;
      };
      const load = () => {
        gl.bindTexture(gl.TEXTURE_2D, photo);
        try {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        } catch {
          return false;
        }
        return true;
      };
      const request = () => {
        if (!frame2) frame2 = requestAnimationFrame(step);
      };
      const begin = () => {
        if (!size() || !load()) return;
        loaded = true;
        box.classList.add("is-ready");
        request();
        if (typeof ResizeObserver === "function") new ResizeObserver(() => size() && request()).observe(box);
        if (typeof IntersectionObserver === "function") {
          new IntersectionObserver(([e]) => {
            seen = e.isIntersecting;
            if (seen) request();
          }).observe(box);
        }
      };
      if (img.complete && img.naturalWidth) begin();
      else img.addEventListener("load", begin, { once: true });
      const aim = (e) => {
        const r = box.getBoundingClientRect();
        pointer = [(e.clientX - r.left) / r.width * COLS, (e.clientY - r.top) / r.height * rows];
        request();
      };
      box.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "touch" || !H.motionOn()) return;
        touch = true;
        aim(e);
      });
      box.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "touch") touch = false;
        if (!H.motionOn() || e.pointerType === "touch" && !touch) return;
        aim(e);
      });
      const stop = () => {
        pointer = null;
        request();
      };
      box.addEventListener("pointerleave", stop);
      for (const type of ["pointerup", "pointercancel"]) box.addEventListener(type, (e) => e.pointerType === "touch" && (touch = false, stop()));
      H.onMotion((on) => {
        if (on) return request();
        brush.fill(0);
        bytes.fill(0);
        live2 = false;
        pointer = at2 = null;
        gl.bindTexture(gl.TEXTURE_2D, brushTex);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, COLS, rows, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
        dirty = true;
        request();
      });
    }
  }

  // src/js/fx/film.js
  var LOOK = { curve: 0.04, overscan: 1.02, corner: 0.031, soft: 7e-3, edge: 0.06, edgeAmount: 0.58, vignette: 0.42 };
  var SIZE = 640;
  var smooth2 = (a, b, v) => {
    const t = Math.min(Math.max((v - a) / (b - a), 0), 1);
    return t * t * (3 - 2 * t);
  };
  function initFilms(root) {
    for (const box of $$(".xz-crt--film", root)) {
      if (ready(box, "Film")) continue;
      const canvas = document.createElement("canvas");
      canvas.className = "xz-crt__film";
      canvas.setAttribute("aria-hidden", "true");
      box.append(canvas);
      let shape = "";
      const draw = () => {
        const W = box.clientWidth;
        const H = box.clientHeight;
        if (!W || !H || shape === `${W}x${H}`) return;
        shape = `${W}x${H}`;
        const k = SIZE / Math.max(W, H);
        const w = Math.max(2, Math.round(W * k));
        const h = Math.max(2, Math.round(H * k));
        canvas.width = w;
        canvas.height = h;
        const g = canvas.getContext("2d");
        const image = g.createImageData(w, h);
        const px = image.data;
        const { curve, overscan, corner, soft, edge, edgeAmount, vignette } = LOOK;
        const m = Math.min(w, h);
        const hw = w / 2 * overscan;
        const hh = h / 2 * overscan;
        const r = Math.min(corner * m, hw, hh);
        const s = Math.max(soft * m, 0.75);
        const e = Math.max(edge * m, 1);
        for (let y = 0; y < h; y++) {
          const ny = (y + 0.5) / h * 2 - 1;
          for (let x = 0; x < w; x++) {
            const nx = (x + 0.5) / w * 2 - 1;
            const ax = Math.abs(nx * (1 + curve * ny * ny) * (w / 2)) - (hw - r);
            const ay = Math.abs(ny * (1 + curve * nx * nx) * (h / 2)) - (hh - r);
            const d = Math.hypot(Math.max(ax, 0), Math.max(ay, 0)) + Math.min(Math.max(ax, ay), 0) - r;
            const outside = smooth2(-s, s, d);
            const inner = 1 - smooth2(0, e, -d);
            const shade2 = edgeAmount * inner * inner;
            const corners = vignette * smooth2(0.45, 1, (nx * nx + ny * ny) / 2);
            px[(y * w + x) * 4 + 3] = Math.round((1 - (1 - outside) * (1 - shade2) * (1 - corners)) * 255);
          }
        }
        g.putImageData(image, 0, 0);
      };
      draw();
      if (typeof ResizeObserver === "function") new ResizeObserver(draw).observe(box);
    }
  }

  // src/js/fx/odometer.js
  var TURNS = 2;
  var STAGGER = 0.08;
  function initOdometers(root, H) {
    const queue = [];
    for (const el of $$("[data-xz-odometer]", root)) {
      if (ready(el, "Odometer")) continue;
      const text = el.textContent.trim();
      if (!text) continue;
      el.classList.add("xz-odometer");
      el.setAttribute("aria-label", text);
      el.textContent = "";
      const wheels = [];
      const marks = [];
      for (const ch of text) {
        const slot = document.createElement("span");
        slot.className = "xz-odometer__slot";
        slot.setAttribute("aria-hidden", "true");
        const sizer = document.createElement("span");
        sizer.className = "xz-odometer__size";
        sizer.textContent = ch;
        slot.append(sizer);
        if (/\d/.test(ch)) {
          const lines = (TURNS + 1) * 10;
          const reel = document.createElement("span");
          reel.className = "xz-odometer__reel";
          for (let i = 0; i < lines; i++) {
            const d = document.createElement("span");
            d.textContent = String(i % 10);
            reel.append(d);
          }
          slot.append(reel);
          wheels.push({ reel, stop: TURNS * 10 + Number(ch), lines });
        } else {
          sizer.classList.add("xz-odometer__mark");
          marks.push(sizer);
        }
        el.append(slot);
      }
      const set = (shown, instant) => {
        el.classList.toggle("is-instant", Boolean(instant));
        el.classList.toggle("is-in", shown);
        wheels.forEach((w, i) => {
          w.reel.style.transitionDelay = instant ? "" : `${((wheels.length - 1 - i) * STAGGER).toFixed(2)}s`;
          w.reel.style.transform = shown ? `translateY(${(-w.stop / w.lines * 100).toFixed(4)}%)` : "";
        });
      };
      el.xzOdometer = {
        play: () => {
          set(false, true);
          void el.offsetWidth;
          set(true, !H.motionOn());
        },
        show: () => set(true, true),
        reset: () => set(false, true)
      };
      if (el.getAttribute("data-xz-odometer") === "manual") continue;
      if (!H.motionOn() || typeof IntersectionObserver !== "function") set(true, true);
      else queue.push(el);
    }
    if (!queue.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          e.target.xzOdometer.play();
        }
      },
      { threshold: 0.6 }
    );
    for (const el of queue) io.observe(el);
  }

  // src/js/fx/goo.js
  var NS = "http://www.w3.org/2000/svg";
  var TIME = 1200;
  var STAGGER2 = 100;
  var defs = null;
  var uid2 = 0;
  var ease = (t) => 1 - (1 - t) ** 4;
  function filter() {
    if (!defs) {
      defs = document.createElementNS(NS, "svg");
      defs.setAttribute("aria-hidden", "true");
      defs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      document.body.prepend(defs);
    }
    const f = document.createElementNS(NS, "filter");
    f.id = `xz-goo-${++uid2}`;
    for (const [k, v] of [["x", "-50%"], ["y", "-50%"], ["width", "200%"], ["height", "200%"], ["color-interpolation-filters", "sRGB"]]) f.setAttribute(k, v);
    const blur2 = document.createElementNS(NS, "feGaussianBlur");
    blur2.setAttribute("in", "SourceGraphic");
    const matrix = document.createElementNS(NS, "feColorMatrix");
    matrix.setAttribute("type", "matrix");
    f.append(blur2, matrix);
    defs.append(f);
    return { f, blur: blur2, matrix };
  }
  function play(el, delay) {
    const fx = filter();
    const size = parseFloat(getComputedStyle(el).fontSize) || 16;
    const kept = getComputedStyle(el).filter;
    const extra = kept && kept !== "none" ? ` ${kept}` : "";
    let start = 0;
    const tick = (now) => {
      if (!start) start = now + delay;
      const t = Math.min(Math.max((now - start) / TIME, 0), 1);
      const n = Math.min(Math.max((t - 0.65) / 0.35, 0), 1);
      fx.blur.setAttribute("stdDeviation", (size * 0.5 * (1 - ease(t))).toFixed(2));
      fx.matrix.setAttribute("values", `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${(20 - 19 * n).toFixed(3)} ${(-8 * (1 - n)).toFixed(3)}`);
      if (now >= start) {
        el.classList.remove("is-waiting");
        el.style.filter = `url(#${fx.f.id})${extra}`;
      }
      if (t < 1) return requestAnimationFrame(tick);
      el.style.filter = "";
      fx.f.remove();
    };
    requestAnimationFrame(tick);
  }
  function initGoo(root, H) {
    const list = $$("[data-xz-goo]", root).filter((el) => !ready(el, "Goo"));
    if (!list.length || !H.motionOn() || typeof IntersectionObserver !== "function") return;
    for (const el of list) el.classList.add("xz-goo", "is-waiting");
    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        shown.sort((a, b) => a.compareDocumentPosition(b) & 4 ? -1 : 1);
        shown.forEach((el, i) => {
          io.unobserve(el);
          if (!H.motionOn()) el.classList.remove("is-waiting");
          else play(el, i * STAGGER2);
        });
      },
      { threshold: 0.4 }
    );
    for (const el of list) io.observe(el);
    H.onMotion((on) => on || list.forEach((el) => el.classList.remove("is-waiting")));
  }

  // src/js/fx/strip.js
  var STRIP = { wide: { cardW: 51.3, cardH: 31.8, pitch: 54.9, centerY: 1.48, frameW: 53, frameH: 33.5, cross: 1.6, frameZ: 6 }, narrow: { cardW: 30, cardH: 18.6, pitch: 32.4, centerY: 1, frameW: 31, frameH: 19.6, cross: 1.2, frameZ: 4 } };
  var GRID = { wide: { cardW: 64, gap: 3.2, top: 22.5, fold: 20, end: 8, captionTop: 1.4, text: 2, line: 2.6, rule: 1.2, rowGap: 4.6, radius: 9 }, narrow: { cardW: 0, edge: 2, gap: 2.4, top: 15, fold: 13, end: 10, captionTop: 1.2, text: 1.6, line: 2.1, rule: 1, rowGap: 3.6, radius: 7 } };
  var SPRING = { glide: 4.7, drag: 19.5, wheel: 6 };
  var PULL = { max: 0.335, speed: 3.35, follow: 0.19, release: 0.04 };
  var LENS = { strip: [0.65, 0.7, 0.029, 3.1, 1.8], grid: [0.1, 0.5, 0.05, 2, 1.6] };
  var ORBIT = { strip: [6.1, 3.9], grid: [3.2, 2.2] };
  var ASPECT = 51.3 / 31.8;
  var SLOTS = 4;
  var CARD_VS = `#version 300 es
in vec2 a;uniform vec4 uRect;uniform float uZ,uFold,uRad,uP,uZoom,uShift;uniform vec2 uSize,uCrop,uOff;uniform mat3 uRT;uniform vec3 uC;
out vec2 vUv,vA;out float vTurn;
void main(){vA=a;vec3 p=vec3(uRect.x+(a.x-.5)*uRect.z,uRect.y+(a.y-.5)*uRect.w,uZ);
float t=uRad>0.?min(max(p.y-uFold,0.)/uRad,3.):0.;vTurn=t;
if(t>0.){p.y=uFold+uRad*sin(t);p.z-=uRad*(1.-cos(t));}
vec3 v=uRT*(p-uC);vUv=.5+(uOff+a*uCrop-.5)/uZoom+vec2(0.,uShift);
gl_Position=vec4(v.x*2.*uP/uSize.x,v.y*2.*uP/uSize.y,0.,-v.z);}`;
  var CARD_FS = `#version 300 es
precision mediump float;uniform sampler2D map;uniform float uBias,uAlpha,uSolid,uShade,uTurnBlur,uDim,uRound;uniform vec2 uFade,uBox;uniform vec3 uColor;
in vec2 vUv,vA;in float vTurn;out vec4 o;
void main(){float al=uAlpha*(1.-smoothstep(uFade.x,uFade.y,vTurn)),sh=1.-uShade*(1.-cos(min(vTurn,1.5708)));
vec4 c=uSolid>.5?vec4(uColor,1.):texture(map,vUv,uBias+vTurn*uTurnBlur);vec2 q=abs(vA-.5)*uBox,e=uBox*.5-uRound;float r=length(max(q-e,0.))-uRound;al*=uRound>0.?1.-smoothstep(-.75,.75,r):1.;
o=vec4(c.rgb*sh*(1.-uDim),c.a)*al;}`;
  var POST_VS = `#version 300 es
in vec2 a;out vec2 vUv;void main(){vUv=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
  var POST_FS = `#version 300 es
precision mediump float;uniform sampler2D tStrip;uniform vec2 uCenter;uniform float uLens,uLensStart,uAberration,uEdgeBlur,uMotion;
in vec2 vUv;out vec4 o;
vec4 tap(vec2 uv,float b){vec2 i=step(vec2(0.),uv)*step(uv,vec2(1.));return texture(tStrip,uv,b)*i.x*i.y;}
void main(){float e=max(abs(vUv.x-.5)*2.-uLensStart,0.)/(1.-uLensStart);e*=e*e;
float m=1.+uLens*e,b=e*(uEdgeBlur+uMotion),ca=uAberration*e;vec2 d=vUv-uCenter;
vec4 g=tap(uCenter+vec2(d.x,d.y/m),b),r=tap(uCenter+vec2(d.x*(1.-ca*.5),d.y/(m*(1.+ca))),b),k=tap(uCenter+vec2(d.x*(1.+ca*.5),d.y/(m*(1.-ca))),b);
o=vec4(r.r,g.g,k.b,max(max(r.a,g.a),k.a));}`;
  function program3(gl, vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    const u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const name = gl.getActiveUniform(p, i).name;
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u, a: gl.getAttribLocation(p, "a") };
  }
  var smooth3 = (a, b, v) => {
    const t = Math.min(Math.max((v - a) / (b - a), 0), 1);
    return t * t * (3 - 2 * t);
  };
  var mod = (n, m) => (n % m + m) % m;
  var clamp2 = (v, a, b) => Math.min(Math.max(v, a), b);
  function initStrips(root, H) {
    for (const box of $$("[data-xz-strip]", root)) {
      let stepStrip = function(dt, still) {
        if (wheeling && performance.now() - wheelAt > 150) settleWheel();
        const k = drag ? SPRING.drag : wheeling ? SPRING.wheel : SPRING.glide;
        if (still) {
          offset = goal;
          velocity = 0;
        } else {
          const n = offset - goal;
          const r = (velocity + k * n) * dt;
          const e = Math.exp(-k * dt);
          offset = goal + (n + r) * e;
          velocity = (velocity - r * k) * e;
          if (Math.abs(offset - goal) < 1e-4 && Math.abs(velocity) < 1e-3) {
            offset = goal;
            velocity = 0;
          }
        }
        const target = still ? 0 : PULL.max * (1 - Math.exp(-Math.abs(velocity) / PULL.speed));
        const f = target > pull ? PULL.follow : PULL.release;
        pull += (target - pull) * (1 - (1 - f) ** (dt * 60));
        if (Math.abs(target - pull) < 1e-4) pull = target;
      }, settleWheel = function() {
        wheeling = false;
        const s = Math.sign(wheelSum);
        let t = Math.round(goal);
        if ((t - offset) * s < 0 && Math.abs(velocity) > 1) t += s;
        if (t === wheelFrom && Math.abs(wheelSum) >= 60) t += s;
        goal = anchor = t;
      }, draw = function(k, dt) {
        const L = { strip: LENS.strip, grid: LENS.grid };
        placeCamera(k);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(card.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf);
        gl.enableVertexAttribArray(card.a);
        gl.vertexAttribPointer(card.a, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(card.u.uSize, W, Hh);
        gl.uniform1f(card.u.uP, P);
        gl.uniformMatrix3fv(card.u.uRT, false, [R[0], R[3], R[6], R[1], R[4], R[7], R[2], R[5], R[8]]);
        gl.uniform3f(card.u.uC, C[0], C[1], C[2]);
        gl.uniform3f(card.u.uColor, ink[0], ink[1], ink[2]);
        gl.activeTexture(gl.TEXTURE0);
        gl.uniform1i(card.u.map, 0);
        const n = works.length;
        const s = STRIP[narrow ? "narrow" : "wide"];
        const push = (1 - k) * (1 - k) * 0.6 * P;
        if (k > 0 && n) {
          gl.uniform1f(card.u.uShade, 0);
          gl.uniform2f(card.u.uFade, 9, 10);
          gl.uniform1f(card.u.uTurnBlur, 0);
          const back = pull / (1 - pull) * P;
          const base = Math.floor(offset);
          for (let i = -SLOTS; i <= SLOTS; i++) {
            const idx = base + i;
            const w = works[mod(idx, n)];
            const rel = idx - offset;
            const x = rel * s.pitch * rem;
            const y = s.centerY * rem;
            const z = -back - push;
            const depth = depthOf(x, y, z);
            const tex = texFor(w);
            if (depth <= 5e-3 || !tex) continue;
            const o = { alpha: smooth3(0.06, 0.55, depth) * k * fade2, bias: clamp2(Math.abs(depth - 1), 0, 1) * 6 + (1 - k) * 5 };
            drawCard(tex, [x, y, s.cardW * rem, s.cardH * rem], z, { ...o, crop: cropFor(w, ASPECT), dim: 0.34 * w.show });
            if (Math.abs(rel) < 0.5) drawPeek(w, x, y, s.cardW * rem, s.cardH * rem, z, o);
          }
          const fz = s.frameZ * rem - push;
          const sc = (P - s.frameZ * rem) / P;
          const fw = s.frameW * rem * sc;
          const fh = s.frameH * rem * sc;
          const fy = s.centerY * rem;
          const px = 1 / dpr;
          const a = smooth3(0.06, 0.55, depthOf(0, fy, fz)) * k * fade2;
          const line2 = (x, y, w, h, al) => drawCard(null, [x, y, w, h], fz, { alpha: al });
          line2(0, fy + fh / 2, fw, px, 0.2 * a);
          line2(0, fy - fh / 2, fw, px, 0.2 * a);
          line2(-fw / 2, fy, px, fh, 0.2 * a);
          line2(fw / 2, fy, px, fh, 0.2 * a);
          const T2 = Math.min(Math.abs(velocity) * 0.6, 1);
          const ex = fw / 2 + T2 * 3 * rem * sc;
          const ey = fh / 2 + T2 * 3 * rem * sc;
          const cs = s.cross * rem * sc;
          for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
            line2(sx * ex, fy + sy * ey, cs, px * 1.5, a);
            line2(sx * ex, fy + sy * ey, px * 1.5, cs, a);
          }
        }
        let motion = 0;
        if (k < 1 && n) {
          const G = gridLayout();
          const fold = Hh / 2 - G.g.fold * rem;
          gl.uniform1f(card.u.uShade, 0.55);
          gl.uniform2f(card.u.uFade, 0.4, 1.4);
          gl.uniform1f(card.u.uTurnBlur, 2.4);
          const alpha = (1 - k) * fade2;
          const z = -(k * k) * 0.6 * P;
          works.forEach((w, i) => {
            const col = i % G.cols;
            const row = Math.floor(i / G.cols);
            const x = -G.total / 2 + G.cw / 2 + col * (G.cw + G.g.gap * rem);
            const top = Hh / 2 - G.g.top * rem - row * G.pitch + scroll;
            const cy = top - G.ch / 2;
            if (top - G.ch - G.capH < -Hh / 2 - G.pitch || top > fold + 1.5 * Math.PI * G.g.radius * rem + G.pitch) return;
            const tex = texFor(w);
            if (!tex) return;
            drawCard(tex, [x, cy, G.cw, G.ch], z, { alpha, radius: G.g.radius * rem, fold, crop: cropFor(w, ASPECT), zoom: 1.12, shift: clamp2(cy / Hh, -1, 1) * 0.07 * 0.5, dim: 0.34 * w.show });
            drawPeek(w, x, cy, G.cw, G.ch, z, { alpha, radius: G.g.radius * rem, fold });
            if (w.show > 0.01) {
              const px = 1 / dpr;
              const cs = 1.6 * rem;
              const pad = 0.9 * rem;
              const fh = G.ch + G.capH;
              const fcy = top - fh / 2;
              for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
                const mx = x + sx * (G.cw / 2 + pad);
                const my = fcy + sy * (fh / 2 + pad);
                drawCard(null, [mx, my, cs, px * 1.5], z, { alpha: alpha * w.show, radius: G.g.radius * rem, fold });
                drawCard(null, [mx, my, px * 1.5, cs], z, { alpha: alpha * w.show, radius: G.g.radius * rem, fold });
              }
            }
            const cap = captionFor(w, G.cw);
            drawCard(cap.tex, [x, top - G.ch - cap.h / 2, G.cw, cap.h], z, { alpha, radius: G.g.radius * rem, fold });
          });
          motion = Math.min(Math.abs(scrollVel) / (Hh * 2), 1);
        }
        gl.bindTexture(gl.TEXTURE_2D, fbTex);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(post.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(post.a);
        gl.vertexAttribPointer(post.a, 2, gl.FLOAT, false, 0, 0);
        const mix = (i) => L.strip[i] * k + L.grid[i] * (1 - k);
        const T = Math.min(Math.abs(velocity) * 0.6, 1);
        gl.uniform2f(post.u.uCenter, 0.5, 0.5 + k * s.centerY * rem / Hh);
        gl.uniform1f(post.u.uLens, mix(0));
        gl.uniform1f(post.u.uLensStart, Math.min(mix(1), 0.99));
        gl.uniform1f(post.u.uAberration, mix(2));
        gl.uniform1f(post.u.uEdgeBlur, mix(3));
        gl.uniform1f(post.u.uMotion, T * L.strip[4] * k + motion * L.grid[4] * (1 - k));
        gl.uniform1i(post.u.tStrip, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        const now = n ? mod(Math.round(offset), n) : -1;
        if (now !== active) {
          active = now;
          const w = works[now];
          caption.firstChild.textContent = w ? w.title : "";
          caption.lastChild.textContent = w ? w.sub : "";
        }
        caption.style.opacity = String(k * fade2 * (Math.abs(velocity) < 0.2 && Math.abs(offset - Math.round(offset)) < 0.04 ? 1 : 0.35));
        caption.style.top = `${Hh / 2 + s.cardH * rem / 2 * 1.06 - s.centerY * rem + 1.6 * rem}px`;
      }, step = function(now) {
        frame2 = 0;
        if (!W) return;
        const dt = Math.min(0.1, last ? (now - last) / 1e3 : 1 / 60);
        last = now;
        const motionOn2 = H.motionOn();
        stepStrip(dt, !motionOn2);
        const G = gridLayout();
        scrollGoal = clamp2(scrollGoal, 0, G.max);
        const before = scroll;
        scroll = motionOn2 ? scroll + (scrollGoal - scroll) * (1 - Math.exp(-7 * dt)) : scrollGoal;
        if (Math.abs(scrollGoal - scroll) < 0.1) scroll = scrollGoal;
        scrollVel = dt ? (scroll - before) / dt : 0;
        const target = view2 === "strip" ? 1 : 0;
        shown = motionOn2 ? shown + clamp2(target - shown, -dt / 0.6, dt / 0.6) : target;
        fade2 = motionOn2 ? fade2 + clamp2(fadeTo - fade2, -dt / 0.2, dt / 0.2) : fadeTo;
        if (fade2 === 0 && pending) {
          pending();
          pending = null;
          fadeTo = 1;
        }
        const ease3 = (t) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
        const k = ease3(shown);
        const o = 1 - Math.exp(-4 * dt);
        orbitX += ((motionOn2 ? aimX : 0) - orbitX) * o;
        orbitY += ((motionOn2 ? aimY : 0) - orbitY) * o;
        const settled = !drag && !wheeling && Math.abs(velocity) < 0.2 && Math.abs(offset - Math.round(offset)) < 0.04;
        const middle = works.length && k > 0.5 && settled ? works[mod(Math.round(offset), works.length)] : null;
        let peeking = false;
        for (const w of all) {
          if (!w.peek) continue;
          const want = motionOn2 && (w === middle || k < 0.5 && w === hover) ? 1 : 0;
          const next = w.show + (want - w.show) * (1 - Math.exp(-6 * dt));
          w.show = Math.abs(want - next) < 2e-3 ? want : next;
          if (w.show > 0) peeking = true;
          if (w.peek.tagName === "VIDEO") {
            if (want && w.peek.paused) w.peek.play().catch(() => {
            });
            else if (!want && w.show === 0 && !w.peek.paused) w.peek.pause();
          }
        }
        draw(k, dt);
        const busy = peeking || offset !== goal || velocity || pull || drag || wheeling || scroll !== scrollGoal || shown !== target || fade2 !== fadeTo || Math.abs(orbitX - aimX) + Math.abs(orbitY - aimY) > 1e-3;
        if (busy && seen) request();
      };
      if (ready(box, "Strip")) continue;
      box.classList.add("xz-strip");
      const list = box.querySelector(".xz-strip__list");
      if (!list) continue;
      const all = [...list.children].map((li) => {
        var _a, _b;
        const link = li.querySelector("a");
        const peek = li.querySelector(".xz-strip__peek");
        if (peek) peek.hidden = true;
        return { li, link, peek, show: 0, img: li.querySelector("img:not(.xz-strip__peek)"), title: ((_a = li.querySelector(".xz-strip__title")) == null ? void 0 : _a.textContent.trim()) || "", sub: ((_b = li.querySelector(".xz-strip__sub")) == null ? void 0 : _b.textContent.trim()) || "", kind: li.dataset.kind || "" };
      });
      let works = all;
      let view2 = box.getAttribute("data-xz-strip") === "grid" ? "grid" : "strip";
      const filters = $$("[data-xz-filter]", box);
      const views = $$("[data-xz-view]", box);
      const press = (btns, attr, value) => btns.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute(attr) === value)));
      let live2 = null;
      const setView = (v) => {
        view2 = v;
        box.classList.toggle("xz-strip--grid", v === "grid");
        press(views, "data-xz-view", v);
        live2 == null ? void 0 : live2.view(v);
      };
      const setFilter = (k) => {
        press(filters, "data-xz-filter", k);
        const next = k === "all" ? all : all.filter((w) => w.kind === k);
        if (!next.length) return;
        for (const w of all) w.li.hidden = !next.includes(w);
        works = next;
        live2 == null ? void 0 : live2.filter(next);
      };
      views.forEach((b) => b.addEventListener("click", () => setView(b.getAttribute("data-xz-view"))));
      filters.forEach((b) => b.addEventListener("click", () => setFilter(b.getAttribute("data-xz-filter"))));
      setView(view2);
      if (!finePointer()) continue;
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true });
      const card = gl && program3(gl, CARD_VS, CARD_FS);
      const post = gl && program3(gl, POST_VS, POST_FS);
      if (!card || !post) continue;
      const stage = box.querySelector(".xz-strip__stage") || box;
      canvas.className = "xz-strip__canvas";
      canvas.setAttribute("aria-hidden", "true");
      stage.prepend(canvas);
      const caption = document.createElement("p");
      caption.className = "xz-strip__caption";
      caption.setAttribute("aria-hidden", "true");
      caption.innerHTML = '<span class="xz-strip__caption-title"></span><span class="xz-strip__caption-sub"></span>';
      stage.append(caption);
      const rows = 32;
      const mesh = [];
      for (let i = 0; i < rows; i++) {
        const y0 = i / rows;
        const y1 = (i + 1) / rows;
        mesh.push(0, y0, 1, y0, 0, y1, 0, y1, 1, y0, 1, y1);
      }
      const cardBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW);
      const quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const fbTex = gl.createTexture();
      const fb = gl.createFramebuffer();
      const makeTex = (source, mips) => {
        const t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (mips) gl.generateMipmap(gl.TEXTURE_2D);
        return t;
      };
      let W = 0;
      let Hh = 0;
      let dpr = 1;
      let rem = 8;
      let narrow = false;
      let P = 1;
      let ink = [1, 1, 1];
      let offset = 0;
      let goal = 0;
      let anchor = 0;
      let velocity = 0;
      let pull = 0;
      let wheeling = false;
      let wheelAt = 0;
      let wheelFrom = 0;
      let wheelSum = 0;
      let drag = null;
      let scroll = 0;
      let scrollGoal = 0;
      let scrollVel = 0;
      let shown = view2 === "strip" ? 1 : 0;
      let fade2 = 1;
      let fadeTo = 1;
      let pending = null;
      let orbitX = 0;
      let orbitY = 0;
      let aimX = 0;
      let aimY = 0;
      let frame2 = 0;
      let last = 0;
      let seen = true;
      let active = -1;
      const R = [1, 0, 0, 0, 1, 0, 0, 0, 1];
      const C = [0, 0, 1];
      const texFor = (w) => {
        if (!w.img.complete || !w.img.naturalWidth) return null;
        if (w.tex === void 0) {
          try {
            w.tex = makeTex(w.img, true);
          } catch {
            w.tex = null;
          }
        }
        return w.tex;
      };
      const captionFor = (w, cw) => {
        const g = GRID[narrow ? "narrow" : "wide"];
        const key = `${cw}x${rem}`;
        if (w.capKey === key) return w.cap;
        const size2 = Math.max(g.text * rem, 13);
        const line2 = Math.max(g.line * rem, size2 * 1.25);
        const h = Math.ceil(g.captionTop * rem + line2 * 2 + g.rule * rem);
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(cw * dpr));
        c.height = Math.max(1, Math.round(h * dpr));
        const x = c.getContext("2d");
        x.scale(dpr, dpr);
        x.textBaseline = "middle";
        const font = getComputedStyle(box).fontFamily;
        const rgb2 = `rgb(${ink.map((v) => Math.round(v * 255)).join(",")})`;
        const soft = `rgba(${ink.map((v) => Math.round(v * 255)).join(",")},0.6)`;
        const y = g.captionTop * rem + line2 / 2;
        x.font = `500 ${size2}px ${font}`;
        x.fillStyle = rgb2;
        x.fillText(w.title, 0, y);
        x.font = `400 ${size2}px ${font}`;
        x.fillStyle = soft;
        x.fillText(w.sub, 0, y + line2);
        const e = size2 * 0.42;
        const ax = cw - e - 1;
        const ay = y + line2 - e / 2;
        x.strokeStyle = soft;
        x.lineWidth = Math.max(1, size2 / 16);
        x.beginPath();
        x.moveTo(ax, ay);
        x.lineTo(ax + e, ay + e);
        x.moveTo(ax + e * 0.35, ay + e);
        x.lineTo(ax + e, ay + e);
        x.lineTo(ax + e, ay + e * 0.35);
        x.stroke();
        x.fillStyle = `rgba(${ink.map((v) => Math.round(v * 255)).join(",")},0.2)`;
        x.fillRect(0, h - 1, cw, 1);
        if (w.cap) gl.deleteTexture(w.cap.tex);
        w.cap = { tex: makeTex(c, false), h };
        w.capKey = key;
        return w.cap;
      };
      const size = () => {
        W = stage.clientWidth;
        Hh = stage.clientHeight;
        if (!W || !Hh) return false;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(Hh * dpr);
        narrow = W < 720;
        rem = narrow ? W / 36 : W / 192;
        P = Hh;
        const m = getComputedStyle(box).color.match(/[\d.]+/g) || [255, 255, 255];
        ink = m.slice(0, 3).map((v) => Number(v) / 255);
        gl.bindTexture(gl.TEXTURE_2D, fbTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fbTex, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        return true;
      };
      const placeCamera = (k) => {
        const [yawDeg, pitchDeg] = [ORBIT.strip[0] * k + ORBIT.grid[0] * (1 - k), ORBIT.strip[1] * k + ORBIT.grid[1] * (1 - k)];
        const yaw = orbitX * yawDeg * Math.PI / 180;
        const pit = orbitY * pitchDeg * Math.PI / 180;
        const cy = Math.cos(yaw);
        const sy = Math.sin(yaw);
        const cx = Math.cos(pit);
        const sx = Math.sin(pit);
        R[0] = cy;
        R[1] = sy * sx;
        R[2] = sy * cx;
        R[3] = 0;
        R[4] = cx;
        R[5] = -sx;
        R[6] = -sy;
        R[7] = cy * sx;
        R[8] = cy * cx;
        C[0] = R[2] * P;
        C[1] = R[5] * P;
        C[2] = R[8] * P;
      };
      const toView = (x, y, z) => {
        const dx = x - C[0];
        const dy = y - C[1];
        const dz = z - C[2];
        return [R[0] * dx + R[3] * dy + R[6] * dz, R[1] * dx + R[4] * dy + R[7] * dz, R[2] * dx + R[5] * dy + R[8] * dz];
      };
      const depthOf = (x, y, z) => -toView(x, y, z)[2] / P;
      const toScreen = (x, y, z) => {
        const v = toView(x, y, z);
        return [W / 2 + v[0] * P / -v[2], Hh / 2 - v[1] * P / -v[2]];
      };
      const drawCard = (tex, rect, z, o) => {
        const u = card.u;
        gl.uniform4f(u.uRect, rect[0], rect[1], rect[2], rect[3]);
        gl.uniform1f(u.uZ, z);
        gl.uniform1f(u.uAlpha, o.alpha);
        gl.uniform1f(u.uBias, o.bias || 0);
        gl.uniform1f(u.uSolid, tex ? 0 : 1);
        gl.uniform1f(u.uRad, o.radius || 0);
        gl.uniform1f(u.uFold, o.fold || 0);
        gl.uniform2f(u.uCrop, o.crop ? o.crop[0] : 1, o.crop ? o.crop[1] : 1);
        gl.uniform2f(u.uOff, o.crop ? (1 - o.crop[0]) / 2 : 0, o.crop ? (1 - o.crop[1]) / 2 : 0);
        gl.uniform1f(u.uZoom, o.zoom || 1);
        gl.uniform1f(u.uShift, o.shift || 0);
        gl.uniform1f(u.uDim, o.dim || 0);
        gl.uniform1f(u.uRound, o.round || 0);
        gl.uniform2f(u.uBox, rect[2], rect[3]);
        if (tex) gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.drawArrays(gl.TRIANGLES, 0, rows * 6);
      };
      const peekTex = (w) => {
        const el = w.peek;
        if (!el) return null;
        const video = el.tagName === "VIDEO";
        const ok = video ? el.readyState >= 2 : el.complete && el.naturalWidth;
        if (!ok) return null;
        if (!w.peekTex || video) {
          try {
            if (!w.peekTex) w.peekTex = makeTex(el, false);
            else {
              gl.bindTexture(gl.TEXTURE_2D, w.peekTex);
              gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
              gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
              gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
              gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
            }
          } catch {
            w.peek = null;
            return null;
          }
        }
        return w.peekTex;
      };
      const drawPeek = (w, x, cy, cw, ch, z, o) => {
        if (w.show < 1e-3) return;
        const tex = peekTex(w);
        if (!tex) return;
        const pw = cw * 0.62;
        const ph = ch * 0.66;
        const py = cy - ch / 2 + ch * 0.07 + ph / 2;
        const ia = (w.peek.videoWidth || w.peek.naturalWidth) / (w.peek.videoHeight || w.peek.naturalHeight) || pw / ph;
        const a = pw / ph;
        drawCard(tex, [x, py, pw, ph], z, { ...o, alpha: o.alpha * w.show, round: ch * 0.035, crop: ia > a ? [a / ia, 1] : [1, ia / a] });
      };
      let hover = null;
      const cropFor = (w, aspect) => {
        const ia = w.img.naturalWidth / w.img.naturalHeight || aspect;
        return ia > aspect ? [aspect / ia, 1] : [1, ia / aspect];
      };
      const settle = () => {
        const e = goal - anchor;
        goal = e > 0.15 ? Math.ceil(goal) : e < -0.15 ? Math.floor(goal) : Math.round(goal);
        anchor = goal;
      };
      const stepTo = (n) => {
        goal = Math.round(goal) + n;
        anchor = goal;
        wheeling = false;
        request();
      };
      const goTo = (i) => {
        const n = works.length;
        if (i < 0 || !n) return;
        let d = i - mod(Math.round(goal), n);
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        stepTo(d);
      };
      const gridLayout = () => {
        const g = GRID[narrow ? "narrow" : "wide"];
        const cols = narrow ? 1 : 2;
        const cw = narrow ? W - 2 * g.edge * rem : g.cardW * rem;
        const ch = cw / ASPECT;
        const total = cols * cw + (cols - 1) * g.gap * rem;
        const capH = g.captionTop * rem + Math.max(g.line * rem, Math.max(g.text * rem, 13) * 1.25) * 2 + g.rule * rem;
        const pitch = ch + capH + g.rowGap * rem;
        const rowsN = Math.ceil(works.length / cols);
        const max = Math.max(0, g.top * rem + rowsN * pitch - Hh + g.end * rem);
        return { g, cols, cw, ch, total, capH, pitch, max };
      };
      const request = () => {
        if (!frame2) frame2 = requestAnimationFrame(step);
      };
      live2 = {
        view: () => request(),
        filter: (next) => {
          pending = () => {
            offset = goal = anchor = velocity = pull = 0;
            scroll = scrollGoal = 0;
            active = -1;
          };
          fadeTo = 0;
          if (!H.motionOn()) {
            pending();
            pending = null;
            fadeTo = 1;
          }
          works = next;
          request();
        }
      };
      const cardAt = (cx, cy) => {
        const n = works.length;
        if (!n) return null;
        if (view2 === "strip") {
          const s = STRIP[narrow ? "narrow" : "wide"];
          const base = Math.floor(offset);
          for (let i = -SLOTS; i <= SLOTS; i++) {
            const rel = base + i - offset;
            const x = rel * s.pitch * rem;
            const y = s.centerY * rem;
            const a = toScreen(x - s.cardW * rem / 2, y + s.cardH * rem / 2, 0);
            const b = toScreen(x + s.cardW * rem / 2, y - s.cardH * rem / 2, 0);
            if (cx >= a[0] && cx <= b[0] && cy >= a[1] && cy <= b[1]) return { w: works[mod(base + i, n)], rel };
          }
          return null;
        }
        const G = gridLayout();
        const fold = Hh / 2 - G.g.fold * rem;
        for (let i = 0; i < n; i++) {
          const col = i % G.cols;
          const row = Math.floor(i / G.cols);
          const x = -G.total / 2 + col * (G.cw + G.g.gap * rem);
          const top = Math.min(Hh / 2 - G.g.top * rem - row * G.pitch + scroll, fold);
          const bottom = Hh / 2 - G.g.top * rem - row * G.pitch + scroll - G.ch - G.capH;
          if (bottom >= fold) continue;
          const a = toScreen(x, top, 0);
          const b = toScreen(x + G.cw, bottom, 0);
          if (cx >= a[0] && cx <= b[0] && cy >= a[1] && cy <= b[1]) return { w: works[i], rel: 0 };
        }
        return null;
      };
      const local = (e) => {
        const r = stage.getBoundingClientRect();
        return [e.clientX - r.left, e.clientY - r.top];
      };
      canvas.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const [x, y] = local(e);
        drag = { x, y, offset: goal, scroll: scrollGoal, moved: false, t: performance.now(), last: view2 === "strip" ? x : y, v: 0 };
        canvas.setPointerCapture(e.pointerId);
        box.classList.add("is-dragging");
        request();
      });
      canvas.addEventListener("pointermove", (e) => {
        const [x, y] = local(e);
        aimX = x / W * 2 - 1;
        aimY = -(y / Hh * 2 - 1);
        if (drag) {
          const d = view2 === "strip" ? x - drag.x : y - drag.y;
          if (Math.abs(d) > 5) drag.moved = true;
          const now = performance.now();
          const span = Math.max(now - drag.t, 1) / 1e3;
          const pos = view2 === "strip" ? x : y;
          drag.v = (pos - drag.last) / span;
          drag.t = now;
          drag.last = pos;
          if (view2 === "strip") goal = drag.offset - d / (STRIP[narrow ? "narrow" : "wide"].pitch * rem);
          else scrollGoal = drag.scroll - d;
        } else {
          const hit = cardAt(x, y);
          hover = view2 === "grid" && hit ? hit.w : null;
          canvas.classList.toggle("is-pointing", Boolean(hit));
        }
        request();
      });
      canvas.addEventListener("pointerup", (e) => {
        var _a;
        const d = drag;
        drag = null;
        box.classList.remove("is-dragging");
        if (!d) return;
        if (d.moved) {
          if (view2 === "strip") {
            goal -= clamp2(d.v / (STRIP[narrow ? "narrow" : "wide"].pitch * rem) * 0.2, -1, 1);
            anchor = d.offset;
            settle();
          } else scrollGoal -= d.v * 0.3;
          request();
          return;
        }
        const [x, y] = local(e);
        const hit = cardAt(x, y);
        if (!hit) return;
        if (view2 === "strip" && Math.abs(hit.rel) >= 0.5) stepTo(Math.round(hit.rel));
        else (_a = hit.w.link) == null ? void 0 : _a.click();
      });
      canvas.addEventListener("pointerleave", () => {
        aimX = aimY = 0;
        hover = null;
        request();
      });
      stage.addEventListener(
        "wheel",
        (e) => {
          const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? Hh : 1;
          if (view2 === "strip") {
            if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
            e.preventDefault();
            const t = e.deltaX * unit;
            if (!wheeling) {
              wheeling = true;
              wheelFrom = Math.round(goal);
              wheelSum = 0;
            }
            wheelSum += t;
            wheelAt = performance.now();
            goal += t / (STRIP[narrow ? "narrow" : "wide"].pitch * rem);
          } else {
            const t = e.deltaY * unit;
            const max = gridLayout().max;
            if (t < 0 && scrollGoal <= 0 || t > 0 && scrollGoal >= max) return;
            e.preventDefault();
            scrollGoal = clamp2(scrollGoal + t, 0, max);
          }
          request();
        },
        { passive: false }
      );
      box.addEventListener("keydown", (e) => {
        var _a;
        if (view2 !== "strip" || !["ArrowLeft", "ArrowRight"].includes(e.key) || !list.contains(document.activeElement)) return;
        e.preventDefault();
        const n = works.length;
        const next = works[mod(mod(Math.round(goal), n) + (dirKey(e, box) === "next" ? 1 : -1), n)];
        (_a = next == null ? void 0 : next.link) == null ? void 0 : _a.focus();
      });
      list.addEventListener("focusin", (e) => {
        const i = works.findIndex((w) => w.li.contains(e.target));
        if (i < 0) return;
        if (view2 === "strip") goTo(i);
        else {
          const G = gridLayout();
          scrollGoal = clamp2(Math.floor(i / G.cols) * G.pitch, 0, G.max);
          request();
        }
      });
      const begin = () => {
        if (!size()) return;
        box.classList.add("is-live");
        request();
      };
      for (const w of all) {
        w.img.loading = "eager";
        if (!w.img.complete) w.img.addEventListener("load", () => request(), { once: true });
        if (w.peek && w.peek.tagName === "VIDEO") {
          w.peek.muted = true;
          w.peek.loop = true;
          w.peek.playsInline = true;
          w.peek.preload = "auto";
        } else if (w.peek) w.peek.loading = "eager";
      }
      begin();
      if (typeof ResizeObserver === "function") {
        new ResizeObserver(() => {
          if (size()) {
            for (const w of all) w.capKey = "";
            request();
          }
        }).observe(stage);
      }
      if (typeof IntersectionObserver === "function") {
        new IntersectionObserver(([e]) => {
          seen = e.isIntersecting;
          if (seen) request();
        }).observe(stage);
      }
      H.onMotion(() => request());
    }
  }

  // src/js/fx/split.js
  var VS3 = `attribute vec2 a;varying vec2 vUv;void main(){vUv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
  var FS3 = `precision mediump float;uniform sampler2D uPhoto;uniform vec2 uCrop,uOff,uRes;uniform vec3 uPush;uniform vec2 uMouse;uniform float uEdge,uSoft,uRough,uT,uDot,uDensity,uLight;uniform vec3 uPaper,uInk;varying vec2 vUv;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
void main(){vec3 c=texture2D(uPhoto,uOff+vUv*uCrop).rgb;
float y=vUv.y*uRes.y,x=vUv.x*uRes.x+uRough*(.7*(n(vec2(y*.004,uEdge*.002))*2.-1.)+.3*(n(vec2(y*.02,uEdge*.01+5.))*2.-1.));
float m=smoothstep(uEdge-uSoft*.5-.5,uEdge+uSoft*.5+.5,x);
vec2 v=gl_FragCoord.xy-uMouse;float g=length(v);
float b=(1.-smoothstep(0.,uPush.x,g))*uPush.z;
vec2 p=gl_FragCoord.xy/uDot,cell=floor(p);
float k=h(cell+floor(uT*.35+h(cell)*4.)*7.31);
vec2 j=(vec2(h(cell+k+1.7),h(cell-k+3.1))-.5)*(1.+b*1.6);
vec3 s=texture2D(uPhoto,uOff+(cell+.5)*uDot/uRes*vec2(1.,-1.)*uCrop+vec2(0.,uCrop.y)).rgb;
float l=dot(s,vec3(.2126,.7152,.0722)),on=step(k,pow(mix(1.-l,l,uLight),1.25)*uDensity*(1.+b*uPush.y)+b*.18);
float d=1.-smoothstep(.22,.38,length(fract(p)-.5-j*.35));
gl_FragColor=vec4(mix(c,mix(uPaper,uInk,on*d*.72),m),1.);}`;
  function program4(gl) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS3], [gl.FRAGMENT_SHADER, FS3]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }
  var rgb = (css, fallback) => {
    const m = String(css).match(/#([0-9a-f]{6})/i);
    if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
    const n = String(css).match(/[\d.]+/g);
    return n && n.length >= 3 ? n.slice(0, 3).map((v) => Number(v) / 255) : fallback;
  };
  var ease2 = (t) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  function initSplits(root, H) {
    for (const box of $$("[data-xz-split]", root)) {
      if (ready(box, "Split")) continue;
      const img = box.querySelector("img");
      if (!img) continue;
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
      const prog = gl && program4(gl);
      if (!prog) continue;
      box.classList.add("xz-split");
      canvas.className = "xz-split__canvas";
      canvas.setAttribute("aria-hidden", "true");
      img.after(canvas);
      const u = {};
      for (const k of ["uPhoto", "uCrop", "uOff", "uRes", "uEdge", "uSoft", "uRough", "uT", "uDot", "uDensity", "uLight", "uPaper", "uInk", "uPush", "uMouse"]) u[k] = gl.getUniformLocation(prog, k);
      const quad = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const tex = gl.createTexture();
      let W = 0;
      let Hh = 0;
      let dpr = 1;
      let sweep = H.motionOn() ? -1 : 1;
      let seen = false;
      let frame2 = 0;
      let start = 0;
      let loaded = false;
      let mx = 0;
      let my = 0;
      let tx = 0;
      let ty = 0;
      let hold = 0;
      let aim = 0;
      let lastNow = 0;
      const draw = (now) => {
        const raw = parseFloat(box.getAttribute("data-xz-split"));
        const at2 = Math.min(Math.max(Number.isFinite(raw) ? raw : 0.4, 0), 1);
        const t = sweep < 0 ? 0 : ease2(sweep);
        const rest = at2 * W;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(prog);
        const a = W / Hh;
        const ia = img.naturalWidth / img.naturalHeight;
        const cx = ia > a ? a / ia : 1;
        const cy = ia > a ? 1 : ia / a;
        gl.uniform2f(u.uCrop, cx, cy);
        const [fx, fy] = (box.getAttribute("data-xz-focus") || "0.5 0.5").split(/\s+/).map(Number);
        gl.uniform2f(u.uOff, (1 - cx) * (Number.isFinite(fx) ? fx : 0.5), (1 - cy) * (Number.isFinite(fy) ? fy : 0.5));
        gl.uniform2f(u.uRes, canvas.width, canvas.height);
        const soft = 800 / 1920 * W * (1 - t) * dpr;
        gl.uniform1f(u.uEdge, (W + 800 / 1920 * W) * dpr * (1 - t) + rest * dpr * t);
        gl.uniform1f(u.uSoft, soft);
        gl.uniform1f(u.uRough, 300 / 1920 * W * (1 - t) * dpr);
        gl.uniform1f(u.uT, H.motionOn() ? now / 1e3 : 0);
        gl.uniform1f(u.uDot, Math.max(2, 2.4 * dpr));
        gl.uniform2f(u.uMouse, mx, my);
        gl.uniform3f(u.uPush, 0.11 * canvas.height, 0.9, hold);
        gl.uniform1f(u.uLight, box.getAttribute("data-xz-dots") === "light" ? 1 : 0);
        gl.uniform1f(u.uDensity, parseFloat(getComputedStyle(box).getPropertyValue("--xz-split-density")) || 0.95);
        const cs = getComputedStyle(box);
        gl.uniform3fv(u.uPaper, rgb(cs.getPropertyValue("--xz-split-paper"), [0.86, 0.81, 0.72]));
        gl.uniform3fv(u.uInk, rgb(cs.getPropertyValue("--xz-split-ink"), [0.2, 0.18, 0.15]));
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(u.uPhoto, 0);
        const loc = gl.getAttribLocation(prog, "a");
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      let lastTick = -1;
      const step = (now) => {
        frame2 = 0;
        if (!loaded) return;
        if (sweep >= 0 && sweep < 1) {
          if (!start) start = now;
          sweep = Math.min(1, (now - start) / 1400);
        }
        const dt = Math.min(0.1, lastNow ? (now - lastNow) / 1e3 : 0);
        lastNow = now;
        const k = 1 - Math.exp(-6 * dt);
        hold += ((H.motionOn() ? aim : 0) - hold) * k;
        if (hold < 2e-3 && !aim) hold = 0;
        mx += (tx - mx) * (1 - Math.exp(-12 * dt));
        my += (ty - my) * (1 - Math.exp(-12 * dt));
        const tick = Math.floor(now / 120);
        if (sweep < 1 || tick !== lastTick || hold > 0 || !H.motionOn()) {
          lastTick = tick;
          draw(now);
        }
        if (H.motionOn() && seen) frame2 = requestAnimationFrame(step);
      };
      const request = () => frame2 || (frame2 = requestAnimationFrame(step));
      const size = () => {
        W = box.clientWidth;
        Hh = box.clientHeight;
        if (!W || !Hh) return false;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(Hh * dpr);
        return true;
      };
      const begin = () => {
        if (!size()) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
        try {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        } catch {
          return;
        }
        loaded = true;
        box.classList.add("is-ready");
        request();
        if (typeof ResizeObserver === "function") new ResizeObserver(() => size() && request()).observe(box);
        if (typeof IntersectionObserver === "function") {
          new IntersectionObserver(
            ([e]) => {
              seen = e.isIntersecting;
              if (seen && sweep < 0) sweep = 0;
              if (seen) request();
            },
            { threshold: 0.3 }
          ).observe(box);
        } else {
          seen = true;
          sweep = 1;
        }
      };
      const near = (e) => {
        if (!loaded || !seen || e.pointerType === "touch" || box.hasAttribute("data-xz-no-push")) return;
        const r = box.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        const x = (e.clientX - r.left) * dpr;
        const y = (r.bottom - e.clientY) * dpr;
        if (inside && !aim) {
          mx = x;
          my = y;
        }
        tx = x;
        ty = y;
        aim = inside ? 1 : 0;
        if (inside || hold > 0) request();
      };
      addEventListener("pointermove", near, { passive: true });
      document.addEventListener("pointerleave", () => (aim = 0, request()));
      if (img.complete && img.naturalWidth) begin();
      else img.addEventListener("load", begin, { once: true });
      H.onMotion((on) => {
        if (!on) sweep = 1;
        request();
      });
    }
  }

  // src/js/fx/talk.js
  var clock = (s) => {
    if (!Number.isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };
  function initTalks(root) {
    for (const box of $$("[data-xz-talk]", root)) {
      if (ready(box, "Talk")) continue;
      const audio2 = box.querySelector("audio");
      const btn = box.querySelector(".xz-talk__face");
      const time = box.querySelector(".xz-talk__time");
      if (!audio2 || !btn) continue;
      box.classList.add("xz-talk");
      audio2.controls = false;
      const name = btn.getAttribute("aria-label") || "Play";
      const show = () => {
        const playing = !audio2.paused && !audio2.ended;
        box.classList.toggle("is-playing", playing);
        btn.setAttribute("aria-pressed", String(playing));
        btn.setAttribute("aria-label", name);
        const share = audio2.duration ? audio2.currentTime / audio2.duration : 0;
        box.style.setProperty("--xz-talk-progress", `${(share * 100).toFixed(2)}%`);
        if (time) time.textContent = `${clock(audio2.currentTime)} / ${clock(audio2.duration)}`;
      };
      btn.addEventListener("click", () => audio2.paused ? audio2.play().catch(() => {
      }) : audio2.pause());
      for (const type of ["play", "pause", "ended", "timeupdate", "loadedmetadata", "durationchange"]) audio2.addEventListener(type, show);
      show();
    }
  }

  // src/js/fx/roll.js
  var FADE = [0.45, 1.45];
  var SHADE = 0.45;
  var smooth4 = (a, b, v) => {
    const t = Math.min(Math.max((v - a) / (b - a), 0), 1);
    return t * t * (3 - 2 * t);
  };
  function initRolls(root, H) {
    for (const box of $$("[data-xz-roll]", root)) {
      if (ready(box, "Roll")) continue;
      const items = $$(":scope > figure > img, :scope > img", box).map((img) => {
        const host = img.parentElement;
        const canvas = document.createElement("canvas");
        canvas.className = "xz-roll__canvas";
        canvas.setAttribute("aria-hidden", "true");
        host.classList.add("xz-roll__item");
        img.after(canvas);
        return { img, host, canvas, g: canvas.getContext("2d"), on: false };
      });
      if (!items.length) continue;
      box.classList.add("xz-roll");
      const num = (name, fallback) => {
        const v = parseFloat(box.getAttribute(name));
        return Number.isFinite(v) ? v : fallback;
      };
      let frame2 = 0;
      const off = (it) => {
        if (!it.on) return;
        it.on = false;
        it.img.style.opacity = "";
        it.canvas.style.display = "";
      };
      const draw = () => {
        frame2 = 0;
        const F = num("data-xz-fold", 64);
        const R = num("data-xz-radius", Math.min(110, Math.max(40, 9 * innerWidth / 192)));
        const dpr = Math.min(2, devicePixelRatio || 1);
        for (const it of items) {
          const r = it.host.getBoundingClientRect();
          const { img } = it;
          if (!H.motionOn() || r.top >= F || r.bottom <= F - R || !img.complete || !img.naturalWidth) {
            off(it);
            continue;
          }
          const w = r.width;
          const h = r.height;
          if (it.canvas.width !== Math.round(w * dpr) || it.canvas.height !== Math.round(h * dpr)) {
            it.canvas.width = Math.round(w * dpr);
            it.canvas.height = Math.round(h * dpr);
          }
          const g = it.g;
          g.setTransform(dpr, 0, 0, dpr, 0, 0);
          g.clearRect(0, 0, w, h);
          const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
          const sw = w / s;
          const sx = (img.naturalWidth - sw) / 2;
          const sy0 = (img.naturalHeight - h / s) / 2;
          const src = (y) => sy0 + y / s;
          const f = Math.min(F - r.top, h);
          if (f < h) g.drawImage(img, sx, src(f), sw, src(h) - src(f), 0, f, w, h - f);
          const last = Math.min(f, R * FADE[1]);
          for (let d = Math.ceil(last); d > 0; d--) {
            const t1 = (d - 1) / R;
            const t2 = d / R;
            const alpha = 1 - smooth4(FADE[0], FADE[1], t2);
            if (alpha <= 3e-3) continue;
            const yTop = f - R * Math.sin(Math.min(t2, Math.PI / 2));
            const yBot = f - R * Math.sin(Math.min(t1, Math.PI / 2));
            const row = f - d;
            if (row < 0) continue;
            const hgt = Math.max(yBot - yTop, 0.5);
            g.globalAlpha = alpha;
            g.drawImage(img, sx, src(row), sw, 1 / s, 0, yTop, w, hgt + 0.5);
            const dark = SHADE * (1 - Math.cos(Math.min(t2, Math.PI / 2)));
            if (dark > 2e-3) {
              g.globalAlpha = alpha * dark;
              g.fillStyle = "#000";
              g.fillRect(0, yTop, w, hgt + 0.5);
            }
          }
          g.globalAlpha = 1;
          if (!it.on) {
            it.on = true;
            it.img.style.opacity = "0";
            it.canvas.style.display = "block";
          }
        }
      };
      const request = () => frame2 || (frame2 = requestAnimationFrame(draw));
      addEventListener("scroll", request, { passive: true, capture: true });
      addEventListener("resize", request, { passive: true });
      for (const it of items) if (!it.img.complete) it.img.addEventListener("load", request, { once: true });
      H.onMotion(request);
      request();
    }
  }

  // src/js/fx/sway.js
  function initSways(root, H) {
    for (const box of $$("[data-xz-sway]", root)) {
      if (ready(box, "Sway")) continue;
      const media = box.querySelector(":scope > img, :scope > video, :scope > picture");
      if (!media) continue;
      box.classList.add("xz-sway");
      let tx = 0;
      let ty = 0;
      let x = 0;
      let y = 0;
      let frame2 = 0;
      const tick = () => {
        frame2 = 0;
        x += (tx - x) * 0.08;
        y += (ty - y) * 0.08;
        media.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(1.06)`;
        if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) frame2 = requestAnimationFrame(tick);
      };
      const go = () => frame2 || (frame2 = requestAnimationFrame(tick));
      box.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn()) return;
        const r = box.getBoundingClientRect();
        const far = parseFloat(box.getAttribute("data-xz-sway")) || 12;
        tx = -((e.clientX - r.left) / r.width * 2 - 1) * far;
        ty = -((e.clientY - r.top) / r.height * 2 - 1) * far;
        go();
      });
      box.addEventListener("pointerleave", () => (tx = ty = 0, go()));
      H.onMotion((on) => on || (tx = ty = x = y = 0, media.style.transform = ""));
    }
  }

  // src/js/fx/scramble.js
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_%#/<>";
  function initScrambles(root, H) {
    for (const el of $$("[data-xz-scramble]", root)) {
      if (ready(el, "Scramble")) continue;
      const target = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) ? el : el.querySelector(":scope > :not(i):not(svg):not(.xz-sr-only)") || el;
      const textNode = [...target.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!textNode) continue;
      const word = textNode.textContent;
      if (!el.hasAttribute("aria-label") && el.matches("a, button")) el.setAttribute("aria-label", el.textContent.trim().replace(/\s+/g, " "));
      let timer = 0;
      const run = () => {
        if (!H.motionOn()) return;
        clearInterval(timer);
        const set = parseFloat(el.getAttribute("data-xz-scramble"));
        const frames = set > 0 ? Math.round(set) : word.length + 4;
        let n = 0;
        timer = setInterval(() => {
          n += 1;
          const settled = Math.floor(n / frames * word.length);
          textNode.textContent = [...word].map((ch, i) => i < settled || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join("");
          if (n >= frames) {
            clearInterval(timer);
            textNode.textContent = word;
          }
        }, 32);
      };
      el.addEventListener("pointerenter", run);
      el.addEventListener("focus", run);
    }
  }

  // src/js/fx/lanyard.js
  function initLanyards(root, H) {
    for (const box of $$("[data-xz-lanyard]", root)) {
      if (ready(box, "Lanyard")) continue;
      const rig = box.querySelector(".xz-lanyard__rig");
      const card = box.querySelector(".xz-lanyard__card");
      if (!rig || !card) continue;
      box.classList.add("xz-lanyard");
      const front = card.querySelector(".xz-lanyard__face--front");
      const back = card.querySelector(".xz-lanyard__face--back");
      const strap = rig.querySelector(".xz-lanyard__strap");
      if (!box.hasAttribute("tabindex")) box.tabIndex = 0;
      if (!box.getAttribute("role")) box.setAttribute("role", "group");
      const hint = Object.assign(document.createElement("span"), { className: "xz-sr-only", id: nextId("lanyard") });
      hint.textContent = `Drag it or use the arrow keys to swing it.${back ? " Enter turns it over." : ""}`;
      box.append(hint);
      box.setAttribute("aria-describedby", [box.getAttribute("aria-describedby"), hint.id].filter(Boolean).join(" "));
      back == null ? void 0 : back.setAttribute("aria-hidden", "true");
      let t = 0, w = 0, r = 0, rv = 0, s = 0, sv = 0, f = 0, fv = 0, q = 0, qv = 0;
      let turned = false, drag = null, frame2 = 0, last = 0;
      const show = () => {
        rig.style.setProperty("--_t", `${t.toFixed(4)}rad`);
        rig.style.setProperty("--_s", `${s.toFixed(1)}px`);
        card.style.setProperty("--_r", `${r.toFixed(4)}rad`);
        card.style.setProperty("--_f", `${f.toFixed(2)}deg`);
        card.style.setProperty("--_y", `${clamp(w * 6, -18, 18).toFixed(2)}deg`);
        card.style.setProperty("--_g", clamp(t * 1.4 + r + w * 0.12, -1.5, 1.5).toFixed(3));
        const a = q * Math.PI / 180;
        rig.style.setProperty("--_k", Math.max(0.3, Math.abs(Math.cos(a))).toFixed(3));
        rig.style.setProperty("--_d", Math.min(1, Math.abs(Math.sin(a)) * 1.2).toFixed(3));
        if (strap) {
          if (Math.abs(q) < 0.5) strap.style.clipPath = "";
          else {
            const side = [];
            for (let i = 0; i <= 8; i++) {
              const k = i / 8;
              side.push([k * 100, 50 * Math.max(0.36, Math.abs(Math.cos(a * k * k)))]);
            }
            strap.style.clipPath = `polygon(${side.map(([y, h]) => `${(50 - h).toFixed(1)}% ${y}%`).concat(side.reverse().map(([y, h]) => `${(50 + h).toFixed(1)}% ${y}%`)).join(",")})`;
          }
        }
      };
      const step = (now) => {
        frame2 = 0;
        const dt = Math.min(0.033, (now - last) / 1e3 || 0.016);
        last = now;
        const before = w;
        if (drag) {
          const next = t + (drag.t - t) * 0.35;
          w = (next - t) / dt;
          t = next;
          s += (drag.s - s) * 0.35;
          sv = 0;
        } else {
          w += (-16 * Math.sin(t) - 1.1 * w) * dt;
          t += w * dt;
          sv += (-120 * s - 8 * sv) * dt;
          s += sv * dt;
        }
        const push = clamp((w - before) / dt, -60, 60);
        rv += (-70 * r - 7 * rv - 0.45 * push) * dt;
        r += rv * dt;
        const goal = turned ? 180 : 0;
        fv += (90 * (goal - f) - 9 * fv) * dt;
        f += fv * dt;
        qv += (120 * (fv * 0.12 + w * 5 - q) - 10 * qv) * dt;
        q += qv * dt;
        show();
        if (drag || Math.abs(t) + Math.abs(w) + Math.abs(r) + Math.abs(rv) > 2e-3 || Math.abs(s) + Math.abs(sv) > 0.05 || Math.abs(goal - f) + Math.abs(fv) + Math.abs(q) + Math.abs(qv) > 0.05) go();
        else {
          t = w = r = rv = s = sv = fv = q = qv = 0;
          f = goal;
          show();
        }
      };
      const go = () => {
        if (frame2) return;
        if (!last || performance.now() - last > 100) last = performance.now();
        frame2 = requestAnimationFrame(step);
      };
      const settle = () => {
        cancelAnimationFrame(frame2);
        frame2 = 0;
        t = w = r = rv = s = sv = fv = q = qv = 0;
        f = turned ? 180 : 0;
        show();
      };
      const turn = (to = !turned) => {
        if (!back || to === turned) return;
        turned = to;
        box.classList.toggle("is-turned", turned);
        front == null ? void 0 : front.setAttribute("aria-hidden", String(turned));
        back.setAttribute("aria-hidden", String(!turned));
        if (H.motionOn()) {
          w += turned ? 0.7 : -0.7;
          go();
        } else settle();
        H.fire(box, "xz:turn", { turned });
      };
      const anchor = () => {
        const b = box.getBoundingClientRect();
        return { x: b.left + rig.offsetLeft + rig.offsetWidth / 2, y: b.top + rig.offsetTop };
      };
      card.addEventListener("pointerdown", (e) => {
        var _a;
        if (e.button) return;
        const a = anchor();
        const dx = e.clientX - a.x;
        const dy = e.clientY - a.y;
        drag = { id: e.pointerId, a, g: Math.atan2(dx, dy), d: Math.hypot(dx, dy), t0: t, t, s, x: e.clientX, y: e.clientY, at: performance.now(), moved: false };
        (_a = card.setPointerCapture) == null ? void 0 : _a.call(card, e.pointerId);
        box.classList.add("is-dragging");
      });
      card.addEventListener("pointermove", (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) drag.moved = true;
        if (!H.motionOn() || !drag.moved) return;
        const dx = e.clientX - drag.a.x;
        const dy = Math.max(8, e.clientY - drag.a.y);
        drag.t = clamp(drag.t0 - (Math.atan2(dx, dy) - drag.g), -1.25, 1.25);
        const pull = Math.hypot(dx, dy) - drag.d;
        drag.s = pull > 0 ? 240 * (1 - Math.exp(-pull / 240)) : Math.max(-10, pull);
        go();
      });
      const end = (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        const far = drag.moved || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5;
        const tap = e.type === "pointerup" && !far && performance.now() - drag.at < 450;
        drag = null;
        box.classList.remove("is-dragging");
        if (tap) turn();
        else if (H.motionOn()) go();
      };
      card.addEventListener("pointerup", end);
      card.addEventListener("pointercancel", end);
      box.addEventListener("keydown", (e) => {
        if (e.target !== box) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          turn();
        } else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && H.motionOn()) {
          e.preventDefault();
          w += e.key === "ArrowLeft" ? 2.2 : -2.2;
          go();
        }
      });
      let swung = false;
      const io = H.watch(box, (seen) => {
        if (!seen || swung) return;
        swung = true;
        setTimeout(() => io == null ? void 0 : io.disconnect());
        if (H.motionOn()) {
          w = 1.3;
          go();
        }
      });
      document.addEventListener("xz:burst", (e) => {
        if (!H.motionOn() || drag || card.contains(e.target)) return;
        const c = card.getBoundingClientRect();
        const dx = c.left + c.width / 2 - e.detail.x;
        const far = Math.hypot(dx, c.top + c.height / 2 - e.detail.y);
        if (far > 700) return;
        w -= Math.sign(dx) * 2.4 * (1 - far / 700);
        go();
      });
      H.onMotion((on) => on || settle());
      box.xzLanyard = { turn, push: (v = 2) => H.motionOn() && (w += v, go()) };
    }
  }

  // src/js/fx/dottrail.js
  function initDotTrails(root, H) {
    for (const box of $$("[data-xz-dottrail]", root)) {
      if (ready(box, "Dottrail")) continue;
      const whole = box === document.body;
      box.classList.add("xz-dottrail");
      const canvas = document.createElement("canvas");
      canvas.className = "xz-dottrail__canvas" + (whole ? " xz-dottrail__canvas--fixed" : "");
      canvas.setAttribute("aria-hidden", "true");
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;
      box.prepend(canvas);
      const gap = parseFloat(box.getAttribute("data-xz-dottrail")) || 7;
      const radius = parseFloat(box.getAttribute("data-xz-dottrail-size")) || 64;
      const burstAttr = box.getAttribute("data-xz-dottrail-burst");
      const reach = burstAttr === null || burstAttr === "" ? Infinity : parseFloat(burstAttr) || 0;
      const bursts = [];
      let cols = 0, rows = 0, w = 0, h = 0, dpr = 1, frame2 = 0, last = 0, colour = "", px = null, py = null;
      let heat = new Float32Array(0), flash = new Float32Array(0), seed = new Float32Array(0);
      const size = () => {
        const r = whole ? { width: innerWidth, height: innerHeight } : box.getBoundingClientRect();
        if (r.width === w && r.height === h) return;
        w = r.width;
        h = r.height;
        dpr = Math.min(2, devicePixelRatio || 1);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        cols = Math.ceil(w / gap) + 1;
        rows = Math.ceil(h / gap) + 1;
        heat = new Float32Array(cols * rows);
        flash = new Float32Array(cols * rows);
        seed = Float32Array.from({ length: cols * rows }, Math.random);
      };
      const stamp = (x, y, peak = radius * 0.7, width = radius * 0.42, amount = 0.3, into = heat) => {
        const far = peak + width * 2.2;
        const c0 = Math.max(0, Math.floor((x - far) / gap)), c1 = Math.min(cols - 1, Math.ceil((x + far) / gap));
        const r0 = Math.max(0, Math.floor((y - far) / gap)), r1 = Math.min(rows - 1, Math.ceil((y + far) / gap));
        for (let j = r0; j <= r1; j++) {
          for (let i = c0; i <= c1; i++) {
            const d = (Math.hypot(i * gap - x, j * gap - y) - peak) / width;
            const n = j * cols + i;
            into[n] = Math.min(1, into[n] + Math.exp(-d * d) * amount);
          }
        }
      };
      const draw = (now) => {
        frame2 = 0;
        const fade2 = Math.pow(0.93, Math.min(4, (now - last) / 16.7 || 1));
        last = now;
        if (bursts.length) flash.fill(0);
        for (let b = bursts.length - 1; b >= 0; b--) {
          const wave = bursts[b];
          const age = (now - wave.at) / wave.life;
          if (age >= 1) bursts.splice(b, 1);
          else {
            const peak = 16 + (wave.max - 16) * (1 - Math.pow(1 - age, 1.5));
            stamp(wave.x, wave.y, peak, 24 + peak * 0.1, 1.3 * (1 - Math.pow(age, 4)) * (1 - 0.25 * age), flash);
          }
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = colour;
        ctx.beginPath();
        let warm = false;
        const dot = gap * 0.3;
        for (let n = 0; n < heat.length; n++) {
          const hot = heat[n];
          const v = hot + flash[n];
          if (v < 0.01) continue;
          if (hot >= 0.01) {
            warm = true;
            heat[n] = hot * fade2;
          }
          if (v < seed[n] * 0.85) continue;
          const x = n % cols * gap;
          const y = Math.floor(n / cols) * gap;
          const s = dot * Math.min(1, 0.45 + v);
          ctx.moveTo(x + s, y);
          ctx.arc(x, y, s, 0, Math.PI * 2);
        }
        ctx.fill();
        if (warm || bursts.length) frame2 = requestAnimationFrame(draw);
        else flash.fill(0);
      };
      const go = () => {
        if (frame2) return;
        last = performance.now();
        frame2 = requestAnimationFrame(draw);
      };
      const prep = () => {
        if (frame2) return;
        size();
        px = py = null;
        colour = getComputedStyle(box).getPropertyValue("--xz-dottrail-color").trim() || getComputedStyle(box).color;
      };
      const target = whole ? window : box;
      target.addEventListener("pointerdown", (e) => {
        if (!reach || !H.motionOn()) return;
        prep();
        const r = whole ? { left: 0, top: 0 } : box.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const max = Math.min(reach, Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y)) + 80);
        bursts.push({ x, y, max, life: Math.max(450, max / 1.2), at: performance.now() });
        H.fire(box, "xz:burst", { x: e.clientX, y: e.clientY });
        go();
      });
      target.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn()) return;
        prep();
        const r = whole ? { left: 0, top: 0 } : box.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const steps = px === null ? 1 : Math.min(12, Math.ceil(Math.hypot(x - px, y - py) / (gap * 3)));
        for (let k = 1; k <= steps; k++) stamp(px === null ? x : px + (x - px) * k / steps, py === null ? y : py + (y - py) * k / steps);
        px = x;
        py = y;
        go();
      });
      (whole ? document.documentElement : box).addEventListener("pointerleave", () => px = py = null);
      H.onMotion((on) => {
        if (on) return;
        bursts.length = 0;
        heat.fill(0);
        flash.fill(0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      });
    }
  }

  // src/js/fx/pagecover.js
  var KEY = "xz-pagecover";
  var session = {
    get: () => {
      try {
        return sessionStorage.getItem(KEY);
      } catch {
        return null;
      }
    },
    set: (v) => {
      try {
        sessionStorage.setItem(KEY, v);
      } catch {
      }
    }
  };
  var cover = null;
  var line = null;
  var count = null;
  var build = () => {
    if (cover) return;
    cover = Object.assign(document.createElement("div"), { className: "xz-pagecover" });
    count = Object.assign(document.createElement("span"), { className: "xz-pagecover__count" });
    line = Object.assign(document.createElement("div"), { className: "xz-pagecover__line" });
    cover.append(count);
    for (const el of [cover, line]) {
      el.setAttribute("aria-hidden", "true");
      document.body.append(el);
    }
  };
  var wait = (ms) => new Promise((done) => setTimeout(done, ms));
  var frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  var state = (name) => {
    cover.classList.remove("is-in", "is-shut", "is-out");
    if (name) cover.classList.add(name);
  };
  async function shut() {
    build();
    count.textContent = "";
    line.className = "xz-pagecover__line";
    state("");
    await frame();
    line.classList.add("is-running");
    state("is-in");
    await wait(560);
  }
  async function lift() {
    build();
    state("is-shut");
    document.documentElement.classList.remove("xz-pagecover-in");
    await frame();
    line.className = "xz-pagecover__line is-done";
    state("is-out");
    await wait(620);
    state("");
    count.textContent = "";
  }
  async function countUp() {
    build();
    state("is-shut");
    document.documentElement.classList.remove("xz-pagecover-in");
    const loaded = document.readyState === "complete" ? Promise.resolve() : new Promise((done2) => addEventListener("load", done2, { once: true }));
    let done = false;
    loaded.then(() => done = true);
    const start = performance.now();
    let n = 0;
    while (n < 100) {
      await new Promise((go) => requestAnimationFrame(go));
      const time = (performance.now() - start) / 1400;
      const clock2 = 100 * (1 - Math.pow(1 - Math.min(1, time), 3));
      const goal = time > 2.8 ? 100 : done ? clock2 : Math.min(90, clock2);
      n = Math.min(100, Math.max(n, Math.round(n + (goal - n) * 0.18 + (goal > n ? 0.5 : 0))));
      count.textContent = String(n).padStart(3, "0");
    }
    await wait(180);
    await lift();
  }
  function initPageCovers(root, H) {
    var _a;
    const scopes = [...((_a = root.matches) == null ? void 0 : _a.call(root, "[data-xz-pagecover]")) ? [root] : [], ...$$("[data-xz-pagecover]", root)].filter((el) => el.tagName !== "A" && el.getAttribute("data-xz-pagecover") !== "off");
    const plays = $$("[data-xz-pagecover-play]", root);
    if (!scopes.length && !plays.length) return;
    if (!ready(document.documentElement, "Pagecover")) {
      const arrived = session.get();
      const counted = scopes.some((el) => el.getAttribute("data-xz-pagecover") === "count");
      if (!H.motionOn()) document.documentElement.classList.remove("xz-pagecover-in");
      else if (arrived === "go") lift();
      else if (counted && arrived !== "seen") countUp();
      if (scopes.length || arrived === "go") session.set("seen");
      addEventListener("pageshow", (e) => {
        if (!e.persisted || !cover) return;
        state("");
        line.className = "xz-pagecover__line";
      });
    }
    for (const scope of scopes) {
      if (ready(scope, "Pagecover")) continue;
      scope.addEventListener("click", (e) => {
        var _a2, _b;
        const a = (_b = (_a2 = e.target).closest) == null ? void 0 : _b.call(_a2, "a[href]");
        if (!a || !scope.contains(a) || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (a.target && a.target !== "_self" || a.hasAttribute("download") || a.closest('[data-xz-pagecover="off"]') || !H.motionOn()) return;
        const to = new URL(a.href, location.href);
        if (to.origin !== location.origin || !/^https?:$/.test(to.protocol)) return;
        if (to.pathname === location.pathname && to.search === location.search && to.hash) return;
        e.preventDefault();
        session.set("go");
        shut().then(() => {
          location.href = to.href;
          setTimeout(() => {
            if (document.visibilityState === "visible") {
              session.set("seen");
              lift();
            }
          }, 4e3);
        });
      });
    }
    for (const btn of plays) {
      if (ready(btn, "Pagecover")) continue;
      btn.addEventListener("click", async () => {
        if (!H.motionOn() || btn.getAttribute("aria-busy") === "true") return;
        btn.setAttribute("aria-busy", "true");
        if (btn.getAttribute("data-xz-pagecover-play") === "count") await countUp();
        else {
          await shut();
          await wait(250);
          await lift();
        }
        btn.removeAttribute("aria-busy");
      });
    }
  }

  // src/js/fx/hud.js
  function initHuds(root, H) {
    for (const strip of $$("[data-xz-hud]", root)) {
      if (ready(strip, "Hud")) continue;
      strip.classList.add("xz-hud");
      if (strip.hasAttribute("aria-label") && !strip.getAttribute("role")) strip.setAttribute("role", "group");
      const values = {};
      for (const el of $$("[data-xz-hud-value]", strip)) values[el.getAttribute("data-xz-hud-value")] = el;
      const clock2 = values.clock;
      if (clock2) {
        const zone = clock2.getAttribute("data-zone") || void 0;
        let fmt;
        try {
          fmt = new Intl.DateTimeFormat(void 0, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: zone, timeZoneName: "short" });
        } catch {
          fmt = new Intl.DateTimeFormat(void 0, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "short" });
        }
        const tick = () => {
          var _a, _b;
          const now = /* @__PURE__ */ new Date();
          const p = Object.fromEntries(fmt.formatToParts(now).map((x) => [x.type, x.value]));
          clock2.textContent = `${p.hour}:${p.minute} ${(_b = (_a = clock2.getAttribute("data-zone-name")) != null ? _a : p.timeZoneName) != null ? _b : ""}`.trim();
          if (clock2.tagName === "TIME") clock2.dateTime = now.toISOString();
          setTimeout(tick, 6e4 - (now.getSeconds() * 1e3 + now.getMilliseconds()) + 50);
        };
        tick();
      }
      const fps = values.fps;
      if (fps) {
        let on = false, frames = 0, from = 0, loop = 0;
        const count2 = (now) => {
          frames++;
          if (now - from >= 500) {
            fps.textContent = String(Math.round(frames * 1e3 / (now - from)));
            frames = 0;
            from = now;
          }
          loop = on && document.visibilityState === "visible" ? requestAnimationFrame(count2) : 0;
        };
        const run = () => {
          if (on && !loop && document.visibilityState === "visible") {
            frames = 0;
            from = performance.now();
            loop = requestAnimationFrame(count2);
          }
        };
        H.watch(strip, (seen) => (on = seen, run()));
        document.addEventListener("visibilitychange", run);
      }
      const set = (name, value) => {
        const el = values[name];
        if (!el) return;
        const to = Number(value);
        const from = Number(el.textContent.replace(/[^\d.-]/g, ""));
        if (!Number.isFinite(to) || !Number.isFinite(from) || !H.motionOn() || String(value).trim() === "" || from === to) {
          el.textContent = value;
          return;
        }
        const start = performance.now();
        const run = (now) => {
          const k = Math.min(1, (now - start) / 400);
          el.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(run);
        };
        requestAnimationFrame(run);
      };
      for (const btn of $$("button[aria-pressed]", strip)) {
        btn.addEventListener("click", () => {
          const on = btn.getAttribute("aria-pressed") !== "true";
          btn.setAttribute("aria-pressed", String(on));
          const v = btn.querySelector(".xz-hud__value");
          if (v) v.textContent = on ? btn.getAttribute("data-on") || "On" : btn.getAttribute("data-off") || "Off";
          H.fire(btn, "xz:change", { name: btn.getAttribute("data-name") || "", on });
        });
      }
      strip.xzHud = { set };
    }
  }

  // src/js/fx/paycard.js
  var layout = (d) => /^3[47]/.test(d) ? [4, 6, 5] : d.length > 16 ? [4, 4, 4, 4, 3] : [4, 4, 4, 4];
  var split = (d, sizes) => sizes.map((s, g) => d.slice(sizes.slice(0, g).reduce((a, b) => a + b, 0)).slice(0, s)).filter(Boolean);
  var refill = (el, text, before) => {
    el.value = text;
    let p = 0;
    for (let n = 0; p < text.length && n < before; p++) if (/\d/.test(text[p])) n++;
    if (document.activeElement === el) el.setSelectionRange(p, p);
  };
  function initPayCards(root, H) {
    for (const box of $$("[data-xz-paycard]", root)) {
      if (ready(box, "Paycard")) continue;
      const card = box.querySelector(".xz-paycard__card");
      if (!card) continue;
      box.classList.add("xz-paycard");
      const front = $(".xz-paycard__face--front", card);
      const back = $(".xz-paycard__face--back", card);
      const field = (k) => $(`[data-xz-paycard-field="${k}"]`, card);
      const num = field("number");
      const tilt = box.hasAttribute("data-xz-paycard-tilt") ? parseFloat(box.getAttribute("data-xz-paycard-tilt")) || 0 : 14;
      const set = (k, v) => card.style.setProperty(k, v);
      const say = Object.assign(document.createElement("span"), { className: "xz-sr-only" });
      say.setAttribute("role", "status");
      box.append(say);
      const tell = (text) => {
        say.textContent = "";
        setTimeout(() => say.textContent = text, 50);
      };
      if (back) {
        if (!card.hasAttribute("tabindex")) card.tabIndex = 0;
        if (!card.getAttribute("role")) card.setAttribute("role", "group");
        if (!card.hasAttribute("aria-label") && !card.hasAttribute("aria-labelledby")) card.setAttribute("aria-label", "Payment card");
        const hint = Object.assign(document.createElement("span"), { className: "xz-sr-only", id: nextId("paycard"), textContent: "Enter turns it over." });
        box.append(hint);
        card.setAttribute("aria-describedby", [card.getAttribute("aria-describedby"), hint.id].filter(Boolean).join(" "));
        back.setAttribute("aria-hidden", "true");
      }
      let digits = "";
      let hidden = box.hasAttribute("data-xz-paycard-hidden");
      let drawn = false;
      const read = Object.assign(document.createElement("span"), { className: "xz-sr-only" });
      const draw = () => {
        if (!num) return;
        const sizes = layout(digits);
        const total = sizes.reduce((a, b) => a + b, 0);
        digits = digits.slice(0, total);
        if (num.dataset.layout !== sizes.join()) {
          num.dataset.layout = sizes.join();
          num.replaceChildren(read, ...sizes.map((s) => {
            const g = Object.assign(document.createElement("span"), { className: "xz-paycard__group" });
            g.setAttribute("aria-hidden", "true");
            g.append(...Array.from({ length: s }, () => Object.assign(document.createElement("span"), { className: "xz-paycard__digit" })));
            return g;
          }));
        }
        let k = 0;
        for (const [i, s] of $$(".xz-paycard__digit", num).entries()) {
          const c = i < digits.length && !(hidden && i < digits.length - 4) ? digits[i] : "\u2022";
          if (s.textContent === c) continue;
          s.textContent = c;
          if (!drawn || !H.motionOn()) continue;
          s.classList.remove("is-new");
          void s.offsetWidth;
          s.style.setProperty("--i", k++);
          s.classList.add("is-new");
        }
        drawn = true;
        read.textContent = !digits ? "Card number" : hidden ? `Card number ending ${digits.slice(-4)}` : split(digits, sizes).join(" ");
      };
      digits = ((num == null ? void 0 : num.textContent) || "").replace(/\D/g, "");
      draw();
      let turned = false;
      const turn = (to = !turned) => {
        if (!back || to === turned) return;
        turned = to;
        box.classList.toggle("is-turned", turned);
        set("--_f", turned ? "180deg" : "0deg");
        front == null ? void 0 : front.setAttribute("aria-hidden", String(turned));
        back.setAttribute("aria-hidden", String(!turned));
        for (const b of $$('[data-xz-paycard-action="turn"]', box)) b.setAttribute("aria-pressed", String(turned));
        H.fire(box, "xz:turn", { turned });
      };
      const hide = (to = !hidden) => {
        hidden = to;
        for (const b of $$('[data-xz-paycard-action="hide"]', box)) b.setAttribute("aria-pressed", String(hidden));
        draw();
      };
      const rest = () => {
        box.classList.remove("is-over");
        set("--_x", "0deg");
        set("--_y", "0deg");
        set("--_z", "1");
        set("--_l", "0");
        set("--_px", "0px");
        set("--_py", "0px");
      };
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn()) return;
        const b = box.getBoundingClientRect();
        const nx = clamp((e.clientX - b.left - card.offsetLeft) / card.offsetWidth * 2 - 1, -1, 1);
        const ny = clamp((e.clientY - b.top - card.offsetTop) / card.offsetHeight * 2 - 1, -1, 1);
        box.classList.add("is-over");
        set("--_x", `${(-ny * tilt * 0.8).toFixed(2)}deg`);
        set("--_y", `${(nx * tilt).toFixed(2)}deg`);
        set("--_z", "1.04");
        set("--_l", "1");
        set("--_gx", `${((nx + 1) * 50).toFixed(1)}%`);
        set("--_gy", `${((ny + 1) * 50).toFixed(1)}%`);
        set("--_px", `${(-nx * 5).toFixed(1)}px`);
        set("--_py", `${(-ny * 4).toFixed(1)}px`);
      });
      card.addEventListener("pointerleave", rest);
      card.addEventListener("click", () => turn());
      card.addEventListener("keydown", (e) => {
        if (e.target !== card || e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        turn();
      });
      H.onMotion((on) => on || rest());
      for (const btn of $$("[data-xz-paycard-action]", box)) {
        const act = btn.getAttribute("data-xz-paycard-action");
        if (act === "turn" && !back) btn.hidden = true;
        if (act !== "copy") btn.setAttribute("aria-pressed", String(act === "hide" ? hidden : turned));
        btn.addEventListener("click", async () => {
          var _a, _b;
          if (act === "turn") return turn();
          if (act === "hide") return hide();
          if (act !== "copy" || !digits) return;
          const label = [...btn.children].find((c) => c.tagName === "SPAN");
          try {
            await navigator.clipboard.writeText(digits);
            tell("Card number copied");
            if (label) {
              (_b = (_a = label.dataset).was) != null ? _b : _a.was = label.textContent;
              label.textContent = btn.getAttribute("data-done") || "Copied";
              clearTimeout(btn._t);
              btn._t = setTimeout(() => label.textContent = label.dataset.was, 1600);
            }
          } catch {
            tell("The number could not be copied");
          }
        });
      }
      const put = (k, v, empty) => {
        const el = field(k);
        if (el) el.textContent = v || el.getAttribute("data-empty") || empty;
      };
      const form = document.getElementById(box.getAttribute("data-xz-paycard-for") || "");
      if (form) {
        const input = (t) => $(`[autocomplete~="${t}"]`, form);
        const inNum = input("cc-number"), inName = input("cc-name"), inExp = input("cc-exp"), inCvc = input("cc-csc");
        const onNum = (e) => {
          var _a;
          const at2 = (_a = inNum.selectionStart) != null ? _a : inNum.value.length;
          let before = inNum.value.slice(0, at2).replace(/\D/g, "").length;
          let d = inNum.value.replace(/\D/g, "");
          if ((e == null ? void 0 : e.inputType) === "deleteContentBackward" && d === digits && before > 0) {
            d = d.slice(0, before - 1) + d.slice(before);
            before--;
          }
          digits = d.slice(0, 19);
          draw();
          refill(inNum, split(digits, layout(digits)).join(" "), before);
        };
        const onExp = () => {
          let d = inExp.value.replace(/\D/g, "").slice(0, 4);
          if (/^[2-9]/.test(d)) d = "0" + d;
          const text = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
          refill(inExp, text, 4);
          put("expiry", text, "MM/YY");
        };
        const onName = () => put("name", inName.value.trim(), "Your name");
        const onCvc = () => put("cvv", inCvc.value.replace(/\D/g, ""), "\u2022\u2022\u2022");
        inNum == null ? void 0 : inNum.addEventListener("input", onNum);
        inExp == null ? void 0 : inExp.addEventListener("input", onExp);
        inName == null ? void 0 : inName.addEventListener("input", onName);
        inCvc == null ? void 0 : inCvc.addEventListener("input", onCvc);
        inCvc == null ? void 0 : inCvc.addEventListener("focus", () => turn(true));
        inCvc == null ? void 0 : inCvc.addEventListener("blur", () => turn(false));
        inNum && onNum();
        inExp && onExp();
        inName && onName();
        inCvc && onCvc();
      }
      box.xzPayCard = {
        turn,
        hide,
        set(o = {}) {
          if (o.number != null) {
            digits = String(o.number).replace(/\D/g, "");
            draw();
          }
          for (const k of ["name", "expiry", "cvv"]) if (o[k] != null) put(k, String(o[k]), "");
        }
      };
    }
  }

  // src/js/fx/splittext.js
  function initSplitText(root, H) {
    for (const el of $$("[data-xz-words], [data-xz-letters]", root)) {
      if (ready(el, "Split")) continue;
      const letters = el.hasAttribute("data-xz-letters");
      const kind = el.getAttribute(letters ? "data-xz-letters" : "data-xz-words") || "rise";
      const text = el.textContent.replace(/\s+/g, " ").trim();
      if (!text) continue;
      if (!el.hasAttribute("aria-label")) el.setAttribute("aria-label", text);
      let i = 0;
      const unit = (t) => `<span class="xz-words__unit" aria-hidden="true" style="--i: ${i++}">${t.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`;
      el.innerHTML = letters ? text.split(" ").map((w) => `<span style="display: inline-block; white-space: nowrap">${[...w].map(unit).join("")}</span>`).join(" ") : text.split(" ").map(unit).join(" ");
      el.classList.add("xz-words", `xz-words--${kind}`);
      if (kind === "wave") continue;
      if (!H.motionOn()) {
        el.classList.add("is-in");
        continue;
      }
      el.classList.add("is-waiting");
      const io = H.watch(el, (on) => {
        if (!on) return;
        el.classList.remove("is-waiting");
        el.classList.add("is-in");
        io == null ? void 0 : io.disconnect();
      }, { threshold: 0.3 });
    }
    for (const el of $$(".xz-marker, .xz-wipe", root)) {
      if (ready(el, "Onscreen") || !H.motionOn()) continue;
      el.classList.add("is-waiting");
      const io = H.watch(el, (on) => {
        if (!on) return;
        el.classList.remove("is-waiting");
        io == null ? void 0 : io.disconnect();
      }, { threshold: 0.4 });
    }
  }

  // src/js/fx/pointerfx.js
  var at = (e, el) => {
    const b = el.getBoundingClientRect();
    return { x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height };
  };
  function initPointerFx(root, H) {
    const live2 = (e) => e.pointerType !== "touch" && finePointer() && H.motionOn();
    for (const el of $$("[data-xz-spotlight]", root)) {
      if (ready(el, "Spotlight")) continue;
      el.addEventListener("pointermove", (e) => {
        if (!live2(e)) return;
        const p = at(e, el);
        el.style.setProperty("--xz-spot-x", `${(p.x * 100).toFixed(1)}%`);
        el.style.setProperty("--xz-spot-y", `${(p.y * 100).toFixed(1)}%`);
      });
    }
    for (const el of $$("[data-xz-tilt]", root)) {
      if (ready(el, "Tilt")) continue;
      const most = parseFloat(el.getAttribute("data-xz-tilt")) || 10;
      const rest = () => {
        el.classList.remove("is-over");
        for (const [k, v] of [["--_rx", "0deg"], ["--_ry", "0deg"], ["--_g", "0"]]) el.style.setProperty(k, v);
      };
      el.addEventListener("pointermove", (e) => {
        if (!live2(e)) return;
        const p = at(e, el);
        el.classList.add("is-over");
        el.style.setProperty("--_rx", `${((0.5 - p.y) * most * 1.6).toFixed(2)}deg`);
        el.style.setProperty("--_ry", `${((p.x - 0.5) * most * 2).toFixed(2)}deg`);
        el.style.setProperty("--_gx", `${(p.x * 100).toFixed(1)}%`);
        el.style.setProperty("--_gy", `${(p.y * 100).toFixed(1)}%`);
        el.style.setProperty("--_g", "1");
      });
      el.addEventListener("pointerleave", rest);
      H.onMotion((on) => on || rest());
    }
    for (const el of $$("[data-xz-magnet]", root)) {
      if (ready(el, "Magnet")) continue;
      const pull = parseFloat(el.getAttribute("data-xz-magnet")) || 8;
      const rest = () => {
        el.style.setProperty("--_mx", "0px");
        el.style.setProperty("--_my", "0px");
      };
      el.addEventListener("pointermove", (e) => {
        if (!live2(e)) return;
        const p = at(e, el);
        el.style.setProperty("--_mx", `${(clamp(p.x, 0, 1) - 0.5) * 2 * pull}px`);
        el.style.setProperty("--_my", `${(clamp(p.y, 0, 1) - 0.5) * 2 * pull}px`);
      });
      el.addEventListener("pointerleave", rest);
    }
    for (const area of $$("[data-xz-cursor]", root)) {
      if (ready(area, "Cursor")) continue;
      const ring = Object.assign(document.createElement("span"), { className: "xz-cursor-ring" });
      ring.setAttribute("aria-hidden", "true");
      document.body.append(ring);
      let x = 0, y = 0, rx = 0, ry = 0, frame2 = 0;
      const step = () => {
        rx += (x - rx) * 0.25;
        ry += (y - ry) * 0.25;
        ring.style.transform = `translate(${rx}px, ${ry}px)`;
        frame2 = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(step) : 0;
      };
      area.addEventListener("pointermove", (e) => {
        if (!live2(e)) return ring.classList.remove("is-on");
        x = e.clientX;
        y = e.clientY;
        ring.classList.add("is-on");
        ring.classList.toggle("is-big", Boolean(e.target.closest('a, button, [role="button"], input, select, textarea, label')));
        if (!frame2) frame2 = requestAnimationFrame(step);
      });
      area.addEventListener("pointerleave", () => ring.classList.remove("is-on"));
    }
  }

  // src/js/fx/deck.js
  function initDecks(root, H) {
    for (const deck of $$("[data-xz-deck]", root)) {
      if (ready(deck, "Deck")) continue;
      const cards = [...deck.children];
      if (cards.length < 2) continue;
      deck.classList.add("xz-deck");
      if (!deck.hasAttribute("tabindex")) deck.tabIndex = 0;
      if (!deck.getAttribute("role")) deck.setAttribute("role", "group");
      if (!deck.hasAttribute("aria-roledescription")) deck.setAttribute("aria-roledescription", "pile of cards");
      const say = Object.assign(document.createElement("span"), { className: "xz-sr-only" });
      say.setAttribute("role", "status");
      deck.after(say);
      let order = cards.slice();
      const lay = () => order.forEach((c, d) => {
        c.style.setProperty("--d", d);
        c.dataset.d = d;
        c.setAttribute("aria-hidden", String(d > 0));
        if (d > 0) c.setAttribute("inert", "");
        else c.removeAttribute("inert");
      });
      const turn = (back) => {
        if (back) order.unshift(order.pop());
        else {
          const top = order[0];
          if (H.motionOn()) {
            top.classList.add("is-leaving");
            setTimeout(() => top.classList.remove("is-leaving"), 300);
          }
          order.push(order.shift());
        }
        lay();
        const index = cards.indexOf(order[0]);
        say.textContent = `Card ${index + 1} of ${cards.length}`;
        H.fire(deck, "xz:deck", { index });
      };
      deck.addEventListener("click", (e) => {
        if (!e.target.closest("a, button, input, select, textarea")) turn(false);
      });
      deck.addEventListener("keydown", (e) => {
        if (e.target !== deck) return;
        const d = dirKey(e, deck);
        if (e.key === "Enter" || e.key === " " || d === "next") turn(false);
        else if (d === "prev") turn(true);
        else return;
        e.preventDefault();
      });
      lay();
    }
  }

  // src/js/fx/gallery.js
  function initGalleries(root, H) {
    var _a, _b, _c;
    for (const box of $$("[data-xz-orbit]", root)) {
      if (ready(box, "Orbit")) continue;
      const cards = [...box.children];
      if (cards.length < 3) continue;
      const n = cards.length;
      const step = 360 / n;
      box.classList.add("xz-orbit");
      if (!box.hasAttribute("tabindex")) box.tabIndex = 0;
      if (!box.getAttribute("role")) box.setAttribute("role", "group");
      if (!box.hasAttribute("aria-roledescription")) box.setAttribute("aria-roledescription", "carousel");
      const ring = Object.assign(document.createElement("div"), { className: "xz-orbit__ring" });
      ring.append(...cards);
      cards.forEach((c, i) => c.style.setProperty("--i", i * step));
      const bar = Object.assign(document.createElement("div"), { className: "xz-orbit__bar" });
      const button = (dir, label, icon) => `<button class="xz-btn xz-btn--icon xz-btn--sm" type="button" data-dir="${dir}" aria-label="${label}"><i data-xz-icon="${icon}" data-size="sm"></i></button>`;
      bar.innerHTML = button(-1, "Previous card", "arrow-left") + button(1, "Next card", "arrow-right");
      const say = Object.assign(document.createElement("span"), { className: "xz-sr-only" });
      say.setAttribute("role", "status");
      box.append(ring, bar, say);
      (_b = (_a = window.Xsenze) == null ? void 0 : _a.init) == null ? void 0 : _b.call(_a, bar);
      let turn = 0;
      let index = 0;
      const size = () => {
        const w = cards[0].offsetWidth || 192;
        box.style.setProperty("--_r", `${Math.round(w / 2 / Math.tan(Math.PI / n) + w * 0.15)}px`);
      };
      const show = (announce) => {
        ring.style.setProperty("--_turn", turn);
        index = (Math.round(turn / step) % n + n) % n;
        cards.forEach((c, i) => {
          const front = i === index;
          c.classList.toggle("is-front", front);
          c.setAttribute("aria-hidden", String(!front));
          if (front) c.removeAttribute("inert");
          else c.setAttribute("inert", "");
        });
        if (announce) {
          say.textContent = `Card ${index + 1} of ${n}`;
          H.fire(box, "xz:orbit", { index });
        }
      };
      const go = (by) => {
        turn = Math.round(turn / step) * step + by * step;
        show(true);
      };
      bar.addEventListener("click", (e) => {
        const b = e.target.closest("[data-dir]");
        if (b) go(Number(b.dataset.dir));
      });
      box.addEventListener("keydown", (e) => {
        if (e.target !== box) return;
        const back = isRtl(box) ? "ArrowRight" : "ArrowLeft";
        const fwd = isRtl(box) ? "ArrowLeft" : "ArrowRight";
        if (e.key === fwd) go(1);
        else if (e.key === back) go(-1);
        else return;
        e.preventDefault();
      });
      let start = null;
      ring.addEventListener("pointerdown", (e) => {
        if (e.button) return;
        start = { x: e.clientX, turn, moved: false };
      });
      addEventListener("pointermove", (e) => {
        var _a2;
        if (!start) return;
        const dx = e.clientX - start.x;
        if (!start.moved && Math.abs(dx) < 6) return;
        if (!start.moved) (_a2 = ring.setPointerCapture) == null ? void 0 : _a2.call(ring, e.pointerId);
        start.moved = true;
        box.classList.add("is-dragging");
        turn = start.turn - dx * 0.35;
        ring.style.setProperty("--_turn", turn);
      });
      addEventListener("pointerup", (e) => {
        var _a2, _b2;
        if (!start) return;
        const { moved } = start;
        start = null;
        box.classList.remove("is-dragging");
        if (moved) return go(0);
        const card = (_b2 = (_a2 = e.target).closest) == null ? void 0 : _b2.call(_a2, ".xz-orbit__ring > *");
        if (card && !card.classList.contains("is-front")) {
          let by = cards.indexOf(card) - index;
          if (by > n / 2) by -= n;
          if (by < -n / 2) by += n;
          go(by);
        }
      });
      ring.addEventListener("click", (e) => {
        if (box.classList.contains("is-dragging")) e.preventDefault();
      });
      size();
      show(false);
      new ResizeObserver(size).observe(cards[0]);
    }
    for (const area of $$("[data-xz-trail]", root)) {
      if (ready(area, "Trail")) continue;
      const pics = [...((_c = area.querySelector("template")) == null ? void 0 : _c.content.querySelectorAll("img")) || []];
      if (!pics.length) continue;
      area.classList.add("xz-trail");
      const gap = parseFloat(area.getAttribute("data-xz-trail")) || 90;
      let last = null;
      let next = 0;
      const alive = [];
      area.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn()) return;
        const b = area.getBoundingClientRect();
        const x2 = e.clientX - b.left;
        const y2 = e.clientY - b.top;
        if (last && Math.hypot(x2 - last.x, y2 - last.y) < gap) return;
        last = { x: x2, y: y2 };
        const pic = pics[next++ % pics.length].cloneNode();
        pic.className = "xz-trail__pic";
        pic.alt = "";
        pic.setAttribute("aria-hidden", "true");
        pic.style.left = `${x2}px`;
        pic.style.top = `${y2}px`;
        pic.style.setProperty("--_spin", `${(Math.random() * 16 - 8).toFixed(1)}deg`);
        area.append(pic);
        alive.push(pic);
        const out = (p) => {
          p.classList.add("is-out");
          setTimeout(() => p.remove(), 500);
        };
        setTimeout(() => alive.includes(pic) && (alive.splice(alive.indexOf(pic), 1), out(pic)), 700);
        if (alive.length > 7) out(alive.shift());
      });
      area.addEventListener("pointerleave", () => last = null);
    }
    const labelled = $$("[data-xz-cursor-label]", root).filter((el) => !ready(el, "CursorLabel"));
    if (!labelled.length) return;
    let pill = document.querySelector(".xz-cursor-label");
    if (!pill) {
      pill = Object.assign(document.createElement("span"), { className: "xz-cursor-label" });
      pill.setAttribute("aria-hidden", "true");
      document.body.append(pill);
    }
    let x = 0, y = 0, px = 0, py = 0, frame2 = 0;
    const follow = () => {
      px += (x - px) * 0.3;
      py += (y - py) * 0.3;
      pill.style.transform = `translate(${px}px, ${py}px)`;
      frame2 = Math.abs(x - px) + Math.abs(y - py) > 0.3 ? requestAnimationFrame(follow) : 0;
    };
    for (const el of labelled) {
      el.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn()) return;
        pill.textContent = el.getAttribute("data-xz-cursor-label") || "View";
        px = x = e.clientX;
        py = y = e.clientY;
        pill.style.transform = `translate(${px}px, ${py}px)`;
        pill.classList.add("is-on");
        el.classList.add("is-cursor-labelled");
      });
      el.addEventListener("pointermove", (e) => {
        if (!el.classList.contains("is-cursor-labelled")) return;
        x = e.clientX;
        y = e.clientY;
        if (!frame2) frame2 = requestAnimationFrame(follow);
      });
      el.addEventListener("pointerleave", () => {
        pill.classList.remove("is-on");
        el.classList.remove("is-cursor-labelled");
      });
    }
  }

  // src/js/fx/scroll.js
  var scroller = (el) => {
    var _a;
    const marked = (_a = el.parentElement) == null ? void 0 : _a.closest("[data-xz-scroller]");
    if (marked) return marked;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if ((o === "auto" || o === "scroll") && p.scrollHeight > p.clientHeight) return p;
    }
    return null;
  };
  var view = (box) => box ? { top: box.getBoundingClientRect().top, h: box.clientHeight } : { top: 0, h: innerHeight };
  var onScroll = (box, fn) => {
    let frame2 = 0;
    const run = () => {
      if (!frame2) frame2 = requestAnimationFrame(() => (frame2 = 0, fn()));
    };
    (box || window).addEventListener("scroll", run, { passive: true });
    addEventListener("resize", run);
    fn();
  };
  var audio = null;
  var TONES = { tick: [1400, 0.03, "square"], pop: [520, 0.08, "sine"], chime: [880, 0.35, "triangle"] };
  var play2 = (kind) => {
    if (store.get("xz-sound") !== "on") return;
    try {
      audio || (audio = new (window.AudioContext || window.webkitAudioContext)());
      const [hz, len, type] = TONES[kind] || TONES.tick;
      const t = audio.currentTime;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(hz, t);
      if (kind === "pop") osc.frequency.exponentialRampToValueAtTime(hz * 1.8, t + len);
      gain.gain.setValueAtTime(1e-4, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 5e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, t + len);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + len + 0.02);
    } catch {
    }
  };
  function initScrollFx(root, H) {
    var _a;
    if (!((_a = CSS.supports) == null ? void 0 : _a.call(CSS, "animation-timeline: scroll()"))) {
      for (const line2 of $$(".xz-progress-line", root)) {
        if (ready(line2, "ProgressLine")) continue;
        const box = scroller(line2);
        onScroll(box, () => {
          const el = box || document.documentElement;
          line2.style.setProperty("--_p", clamp(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)));
        });
      }
    }
    for (const story of $$("[data-xz-story]", root)) {
      if (ready(story, "Story")) continue;
      story.classList.add("xz-story", "is-live");
      const steps = $$(".xz-story__step", story);
      const frames = $$(".xz-story__frame", story);
      let at2 = -1;
      const set = (i) => {
        if (i === at2) return;
        at2 = i;
        steps.forEach((s, n) => s.classList.toggle("is-active", n === i));
        frames.forEach((f, n) => {
          f.classList.toggle("is-active", n === Math.min(i, frames.length - 1));
          f.setAttribute("aria-hidden", String(n !== Math.min(i, frames.length - 1)));
        });
        H.fire(story, "xz:story", { index: i });
      };
      const box = scroller(story);
      onScroll(box, () => {
        const { top, h } = view(box);
        const mid = top + h / 2;
        let best = 0;
        steps.forEach((s, n) => {
          if (s.getBoundingClientRect().top < mid) best = n;
        });
        set(best);
      });
    }
    for (const sec of $$("[data-xz-hscroll]", root)) {
      if (ready(sec, "HScroll")) continue;
      const pin = sec.querySelector(".xz-hscroll__pin");
      const track = sec.querySelector(".xz-hscroll__track");
      if (!pin || !track) continue;
      sec.classList.add("xz-hscroll");
      const box = scroller(sec);
      let span = 0;
      const measure = () => {
        const on = H.motionOn();
        sec.classList.toggle("is-pinned", on);
        if (!on) return;
        const { h } = view(box);
        span = Math.max(0, track.scrollWidth - pin.clientWidth);
        sec.style.setProperty("--_vh", `${h}px`);
        sec.style.setProperty("--_h", `${h + span}px`);
      };
      measure();
      new ResizeObserver(measure).observe(pin);
      H.onMotion(measure);
      onScroll(box, () => {
        if (!sec.classList.contains("is-pinned")) return;
        const { top } = view(box);
        const p = clamp((top - sec.getBoundingClientRect().top) / Math.max(1, span));
        sec.style.setProperty("--_x", `${(getComputedStyle(sec).direction === "rtl" ? 1 : -1) * p * span}px`);
      });
    }
    for (const t of $$("[data-xz-sound-toggle]", root)) {
      if (ready(t, "SoundToggle")) continue;
      const show = () => t.setAttribute("aria-pressed", String(store.get("xz-sound") === "on"));
      show();
      t.addEventListener("click", () => {
        store.set("xz-sound", store.get("xz-sound") === "on" ? "off" : "on");
        for (const other of document.querySelectorAll("[data-xz-sound-toggle]")) other.setAttribute("aria-pressed", String(store.get("xz-sound") === "on"));
        play2("pop");
      });
      show();
    }
    for (const el of $$("[data-xz-sound]", root)) {
      if (ready(el, "Sound")) continue;
      el.addEventListener("click", () => play2(el.getAttribute("data-xz-sound")));
    }
  }

  // src/js/fx/parts.js
  var STATES = {
    JK: ["Jammu and Kashmir", 0, 2],
    LA: ["Ladakh", 0, 3],
    CH: ["Chandigarh", 1, 0],
    PB: ["Punjab", 1, 1],
    HP: ["Himachal Pradesh", 1, 2],
    UK: ["Uttarakhand", 1, 3],
    HR: ["Haryana", 2, 1],
    DL: ["Delhi", 2, 2],
    UP: ["Uttar Pradesh", 2, 3],
    BR: ["Bihar", 2, 4],
    SK: ["Sikkim", 2, 5],
    AR: ["Arunachal Pradesh", 2, 7],
    RJ: ["Rajasthan", 3, 1],
    MP: ["Madhya Pradesh", 3, 2],
    CG: ["Chhattisgarh", 3, 3],
    JH: ["Jharkhand", 3, 4],
    WB: ["West Bengal", 3, 5],
    AS: ["Assam", 3, 6],
    NL: ["Nagaland", 3, 7],
    DN: ["Dadra and Nagar Haveli and Daman and Diu", 4, 0],
    GJ: ["Gujarat", 4, 1],
    MH: ["Maharashtra", 4, 2],
    OD: ["Odisha", 4, 4],
    ML: ["Meghalaya", 4, 6],
    MN: ["Manipur", 4, 7],
    GA: ["Goa", 5, 1],
    KA: ["Karnataka", 5, 2],
    TG: ["Telangana", 5, 3],
    AP: ["Andhra Pradesh", 5, 4],
    TR: ["Tripura", 5, 6],
    MZ: ["Mizoram", 5, 7],
    LD: ["Lakshadweep", 6, 0],
    KL: ["Kerala", 6, 2],
    TN: ["Tamil Nadu", 6, 3],
    PY: ["Puducherry", 6, 4],
    AN: ["Andaman and Nicobar Islands", 6, 6]
  };
  var live = (e, H) => e.pointerType !== "touch" && finePointer() && H.motionOn();
  function initParts(root, H) {
    var _a, _b;
    for (const dock of $$("[data-xz-dock]", root)) {
      if (ready(dock, "Dock")) continue;
      dock.classList.add("xz-dock");
      const items = $$(".xz-dock__item", dock);
      const rest = () => items.forEach((i) => i.style.removeProperty("--_s"));
      dock.addEventListener("pointermove", (e) => {
        var _a2;
        if (!live(e, H)) return;
        const reach = ((_a2 = items[0]) == null ? void 0 : _a2.offsetWidth) * 2.5 || 120;
        for (const i of items) {
          const b = i.getBoundingClientRect();
          const d = Math.abs(e.clientX - (b.left + b.width / 2));
          i.style.setProperty("--_s", (1 + 0.6 * clamp(1 - d / reach)).toFixed(3));
        }
      });
      dock.addEventListener("pointerleave", rest);
      H.onMotion((on) => on || rest());
    }
    for (const box of $$("[data-xz-globe]", root)) {
      if (ready(box, "Globe")) continue;
      box.classList.add("xz-globe");
      const canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      box.prepend(canvas);
      const ctx = canvas.getContext("2d");
      const pins = $$("li[data-lat][data-lon]", box).map((li) => {
        const la = parseFloat(li.dataset.lat) * Math.PI / 180;
        const lo = parseFloat(li.dataset.lon) * Math.PI / 180;
        return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
      });
      const N = 900;
      const dots = Array.from({ length: N }, (_, i) => {
        const y = 1 - 2 * (i + 0.5) / N;
        const r = Math.sqrt(1 - y * y);
        const t = i * Math.PI * (3 - Math.sqrt(5));
        return [Math.cos(t) * r, y, Math.sin(t) * r];
      });
      const start = pins.length ? Math.atan2(pins[0][0], pins[0][2]) : 0;
      let turn = -start;
      const tilt = -0.35;
      let ink = "#888";
      let pinInk = "#f60";
      const colours = () => {
        const cs = getComputedStyle(box);
        ink = cs.color;
        pinInk = cs.getPropertyValue("--xz-accent-2").trim() || pinInk;
      };
      const project = ([x, y, z]) => {
        const cx = x * Math.cos(turn) + z * Math.sin(turn);
        const cz = -x * Math.sin(turn) + z * Math.cos(turn);
        const yy = y * Math.cos(tilt) - cz * Math.sin(tilt);
        const zz = y * Math.sin(tilt) + cz * Math.cos(tilt);
        return [cx, yy, zz];
      };
      let size = 0;
      const draw = () => {
        const w = canvas.clientWidth;
        const dpr = Math.min(2, devicePixelRatio || 1);
        if (Math.round(w * dpr) !== canvas.width) {
          canvas.width = canvas.height = Math.round(w * dpr);
          size = w;
        }
        const r = size / 2 * 0.92;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, size, size);
        ctx.fillStyle = ink;
        for (const d of dots) {
          const [x, y, z] = project(d);
          if (z < -0.15) continue;
          ctx.globalAlpha = 0.12 + 0.55 * clamp((z + 0.15) / 1.15);
          ctx.beginPath();
          ctx.arc(size / 2 + x * r, size / 2 - y * r, 1.1 + z * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = pinInk;
        ctx.strokeStyle = pinInk;
        for (const p of pins) {
          const [x, y, z] = project(p);
          if (z < 0) continue;
          const px = size / 2 + x * r;
          const py = size / 2 - y * r;
          ctx.beginPath();
          ctx.arc(px, py, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          ctx.arc(px, py, 8, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      };
      let on = false;
      let frame2 = 0;
      let last = 0;
      const loop = (t) => {
        frame2 = 0;
        if (!on || !H.motionOn() || box.classList.contains("is-dragging")) return;
        turn += Math.min(50, t - (last || t)) * 12e-5;
        last = t;
        draw();
        frame2 = requestAnimationFrame(loop);
      };
      const run = () => {
        last = 0;
        if (!frame2) frame2 = requestAnimationFrame(loop);
      };
      H.watch(box, (v) => {
        on = v;
        if (v) {
          colours();
          draw();
          run();
        }
      });
      H.onMotion(() => (draw(), run()));
      const themed = new MutationObserver(() => (colours(), draw()));
      themed.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      if ((_a = box.parentElement) == null ? void 0 : _a.closest("[data-theme]")) themed.observe(box.parentElement.closest("[data-theme]"), { attributes: true, attributeFilter: ["data-theme"] });
      let grab = null;
      canvas.addEventListener("pointerdown", (e) => {
        grab = { x: e.clientX, turn };
        canvas.setPointerCapture(e.pointerId);
        box.classList.add("is-dragging");
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!grab) return;
        turn = grab.turn + (e.clientX - grab.x) * 0.01;
        draw();
      });
      const drop = () => {
        grab = null;
        box.classList.remove("is-dragging");
        run();
      };
      canvas.addEventListener("pointerup", drop);
      canvas.addEventListener("pointercancel", drop);
      new ResizeObserver(draw).observe(canvas);
    }
    for (const map of $$("[data-xz-statemap]", root)) {
      if (ready(map, "StateMap")) continue;
      const table = map.querySelector("table");
      if (!table) continue;
      const values = {};
      for (const tr of $$("tr[data-state]", table)) {
        const v = parseFloat(tr.lastElementChild.textContent.replace(/[^\d.-]/g, ""));
        if (!Number.isNaN(v)) values[tr.dataset.state.toUpperCase()] = { v, text: tr.lastElementChild.textContent.trim(), name: (_b = tr.querySelector("th")) == null ? void 0 : _b.textContent.trim() };
      }
      const nums = Object.values(values).map((x) => x.v);
      const lo = Math.min(...nums);
      const hi = Math.max(...nums);
      const unit = map.getAttribute("data-xz-statemap") || "";
      const grid = document.createElement("div");
      grid.className = "xz-statemap__grid";
      grid.setAttribute("aria-hidden", "true");
      grid.style.setProperty("--_cols", 8);
      grid.innerHTML = Object.entries(STATES).map(([code, [name, row, col]]) => {
        const x = values[code];
        const share = x ? hi === lo ? 1 : 0.15 + 0.85 * ((x.v - lo) / (hi - lo)) : 0;
        return `<span class="xz-statemap__tile${x ? "" : " is-empty"}" data-code="${code}" style="grid-area: ${row + 1} / ${col + 1}; --_v: ${share.toFixed(3)}${share > 0.55 ? "; --_ink: var(--xz-on-accent-2, #111)" : ""}" title="${name}${x ? `: ${x.text}${unit}` : ""}">${code}</span>`;
      }).join("");
      const readout = Object.assign(document.createElement("p"), { className: "xz-statemap__readout" });
      readout.setAttribute("aria-hidden", "true");
      const legend = document.createElement("div");
      legend.className = "xz-statemap__legend";
      legend.setAttribute("aria-hidden", "true");
      legend.innerHTML = `<span>${lo.toLocaleString("en-IN")}${unit}</span><i></i><span>${hi.toLocaleString("en-IN")}${unit}</span>`;
      const toggle = Object.assign(document.createElement("button"), { type: "button", className: "xz-btn xz-btn--ghost xz-btn--sm", textContent: "Show as a table" });
      toggle.setAttribute("aria-pressed", "false");
      map.classList.add("xz-statemap", "is-live");
      map.prepend(grid, readout, legend, toggle);
      grid.addEventListener("pointerover", (e) => {
        const t = e.target.closest(".xz-statemap__tile");
        if (!t) return;
        const x = values[t.dataset.code];
        readout.textContent = `${STATES[t.dataset.code][0]}: ${x ? x.text + unit : "no figure"}`;
      });
      grid.addEventListener("pointerleave", () => readout.textContent = "");
      toggle.addEventListener("click", () => {
        const table2 = map.classList.toggle("is-live");
        toggle.setAttribute("aria-pressed", String(!table2));
      });
    }
    for (const ring of $$("[data-xz-ringline]", root)) {
      if (ready(ring, "Ringline")) continue;
      const list = ring.querySelector("ol, ul");
      const steps = list ? [...list.children] : [];
      if (steps.length < 3) continue;
      ring.classList.add("xz-ringline");
      list.classList.add("xz-ringline__steps");
      const centre = Object.assign(document.createElement("div"), { className: "xz-ringline__centre" });
      centre.setAttribute("role", "tabpanel");
      centre.setAttribute("aria-live", "polite");
      const dots = steps.map((li, i) => {
        var _a2;
        li.classList.add("xz-ringline__step");
        li.style.setProperty("--_t", `${360 / steps.length * i}deg`);
        const body = document.createElement("div");
        body.className = "xz-ringline__body";
        body.append(...li.childNodes);
        const dot = Object.assign(document.createElement("button"), { type: "button", className: "xz-ringline__dot", textContent: li.dataset.label || String(i + 1) });
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", ((_a2 = body.querySelector("h1, h2, h3, h4, h5, h6, strong")) == null ? void 0 : _a2.textContent.trim()) || `Step ${i + 1}`);
        li.append(dot, body);
        return dot;
      });
      ring.append(centre);
      const pick = (n, focus) => {
        dots.forEach((d, i) => {
          d.setAttribute("aria-selected", String(i === n));
          d.tabIndex = i === n ? 0 : -1;
        });
        centre.innerHTML = steps[n].querySelector(".xz-ringline__body").innerHTML;
        if (focus) dots[n].focus();
      };
      list.addEventListener("click", (e) => {
        const d = e.target.closest(".xz-ringline__dot");
        if (d) pick(dots.indexOf(d));
      });
      list.addEventListener("keydown", (e) => {
        const at2 = dots.indexOf(document.activeElement);
        if (at2 < 0) return;
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (step) pick((at2 + step + dots.length) % dots.length, true);
        else if (e.key === "Home") pick(0, true);
        else if (e.key === "End") pick(dots.length - 1, true);
        else return;
        e.preventDefault();
      });
      const fit = () => {
        const wide = ring.parentElement.clientWidth >= 280;
        ring.classList.toggle("is-live", wide);
        list.setAttribute("role", wide ? "tablist" : "list");
        steps.forEach((li) => li.setAttribute("role", wide ? "presentation" : "listitem"));
        dots.forEach((d) => d.hidden = !wide);
        centre.hidden = !wide;
      };
      pick(0);
      fit();
      new ResizeObserver(fit).observe(ring.parentElement);
    }
  }

  // src/js/fx/more.js
  function initMore(root, H) {
    var _a;
    for (const btn of $$("[data-xz-hold]", root)) {
      if (ready(btn, "Hold")) continue;
      const time = parseInt(btn.getAttribute("data-xz-hold"), 10) || 1200;
      btn.style.setProperty("--_time", `${time}ms`);
      let timer = 0;
      let passed = false;
      let via = "";
      const start = (how) => {
        if (btn.disabled || timer) return;
        via = how;
        btn.classList.add("is-holding");
        timer = setTimeout(() => {
          timer = 0;
          passed = true;
          btn.classList.remove("is-holding");
          btn.classList.add("is-done");
          H.fire(btn, "xz:hold", {});
          btn.click();
          setTimeout(() => btn.classList.remove("is-done"), 700);
        }, time);
      };
      const stop = (how) => {
        if (how && how !== via) return;
        clearTimeout(timer);
        timer = 0;
        btn.classList.remove("is-holding");
      };
      btn.addEventListener("pointerdown", (e) => e.button === 0 && start("pointer"));
      for (const t of ["pointerup", "pointerleave", "pointercancel"]) btn.addEventListener(t, () => stop("pointer"));
      btn.addEventListener("blur", () => stop());
      btn.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
          e.preventDefault();
          start("key");
        }
      });
      btn.addEventListener("keyup", (e) => (e.key === "Enter" || e.key === " ") && stop("key"));
      btn.addEventListener("click", (e) => {
        if (passed) {
          passed = false;
          return;
        }
        e.preventDefault();
        e.stopImmediatePropagation();
      }, true);
    }
    for (const input of $$("[data-xz-hints]", root)) {
      if (ready(input, "Hints")) continue;
      const hints = input.getAttribute("data-xz-hints").split("|").map((h) => h.trim()).filter(Boolean);
      const base = input.getAttribute("placeholder") || "";
      if (!hints.length || !H.motionOn()) continue;
      let n = 0;
      let i = 0;
      let typing = true;
      let on = false;
      const tick = () => {
        if (!on || input.value || document.activeElement === input || !H.motionOn()) {
          input.setAttribute("placeholder", base || hints[0]);
          return setTimeout(tick, 1200);
        }
        const word = hints[n % hints.length];
        i += typing ? 1 : -1;
        input.setAttribute("placeholder", `${base}${word.slice(0, i)}`);
        let wait2 = typing ? 70 : 30;
        if (typing && i >= word.length) typing = false, wait2 = 1600;
        else if (!typing && i <= 0) typing = true, n += 1, wait2 = 300;
        setTimeout(tick, wait2);
      };
      H.watch(input, (v) => on = v);
      tick();
    }
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    for (const btn of $$("[data-xz-voice]", root)) {
      if (ready(btn, "Voice")) continue;
      const field = document.querySelector(btn.getAttribute("data-xz-voice"));
      const wrap = btn.closest(".xz-voice") || btn.parentElement;
      if (!Speech || !field) {
        btn.hidden = true;
        continue;
      }
      if (!wrap.querySelector(".xz-voice__wave")) {
        const wave = document.createElement("span");
        wave.className = "xz-voice__wave";
        wave.setAttribute("aria-hidden", "true");
        wave.innerHTML = "<i></i><i></i><i></i><i></i><i></i>";
        btn.after(wave);
      }
      let rec = null;
      btn.setAttribute("aria-pressed", "false");
      const end = () => {
        wrap.classList.remove("is-listening");
        btn.setAttribute("aria-pressed", "false");
        rec = null;
      };
      btn.addEventListener("click", () => {
        if (rec) return rec.stop();
        rec = new Speech();
        rec.lang = btn.getAttribute("lang") || document.documentElement.lang || "en-IN";
        rec.interimResults = true;
        rec.onresult = (e) => {
          const text = [...e.results].map((r) => r[0].transcript).join("");
          field.value = text;
          field.dispatchEvent(new Event("input", { bubbles: true }));
          if (e.results[e.results.length - 1].isFinal) H.fire(btn, "xz:voice", { text });
        };
        rec.onend = end;
        rec.onerror = end;
        wrap.classList.add("is-listening");
        btn.setAttribute("aria-pressed", "true");
        rec.start();
      });
    }
    for (const el of $$("[data-xz-weight]", root)) {
      if (ready(el, "Weight")) continue;
      const text = el.textContent;
      el.setAttribute("aria-label", text.trim());
      el.innerHTML = [...text].map((c) => `<span class="xz-weight__unit" aria-hidden="true">${c.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`).join("");
      const units = $$(".xz-weight__unit", el);
      const [lo, hi] = (el.getAttribute("data-xz-weight") || "300 700").split(/\s+/).map(Number);
      units.forEach((u) => u.style.setProperty("--_w", lo || 300));
      el.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || !finePointer() || !H.motionOn()) return;
        const reach = parseFloat(getComputedStyle(el).fontSize) * 3;
        for (const u of units) {
          const b = u.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
          u.style.setProperty("--_w", Math.round((lo || 300) + ((hi || 700) - (lo || 300)) * clamp(1 - d / reach)));
        }
      });
      el.addEventListener("pointerleave", () => units.forEach((u) => u.style.setProperty("--_w", lo || 300)));
    }
    for (const el of $$("[data-xz-countup]", root)) {
      if (ready(el, "CountUp")) continue;
      const text = el.textContent.trim();
      const m = /-?[\d,]*\.?\d+/.exec(text);
      if (!m) continue;
      const target = parseFloat(m[0].replace(/,/g, ""));
      const places = (m[0].split(".")[1] || "").length;
      const fmt = (v) => text.slice(0, m.index) + v.toLocaleString("en-IN", { minimumFractionDigits: places, maximumFractionDigits: places, useGrouping: m[0].includes(",") }) + text.slice(m.index + m[0].length);
      const shown = Object.assign(document.createElement("span"), { className: "xz-countup__shown" });
      shown.setAttribute("aria-hidden", "true");
      const said = Object.assign(document.createElement("span"), { className: "xz-sr-only", textContent: text });
      el.textContent = "";
      el.append(shown, said);
      shown.textContent = fmt(H.motionOn() ? 0 : target);
      const time = parseInt(el.getAttribute("data-xz-countup"), 10) || 1400;
      let done = false;
      const io = H.watch(el, (v) => {
        if (!v || done) return;
        done = true;
        io == null ? void 0 : io.disconnect();
        if (!H.motionOn()) return shown.textContent = fmt(target);
        const t0 = performance.now();
        const step = (t) => {
          const p = clamp((t - t0) / time);
          shown.textContent = fmt(target * (1 - (1 - p) ** 3));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }
    for (const box of $$("[data-xz-canvasbg]", root)) {
      if (ready(box, "CanvasBg")) continue;
      const kind = box.getAttribute("data-xz-canvasbg") || "waves";
      box.classList.add("xz-canvasbg");
      const canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      box.prepend(canvas);
      const ctx = canvas.getContext("2d");
      let w = 0;
      let h = 0;
      let ink = "#888";
      let glow = "#f60";
      let pace = 1;
      const size = () => {
        const dpr = Math.min(2, devicePixelRatio || 1);
        w = box.clientWidth;
        h = box.clientHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const cs = getComputedStyle(box);
        ink = cs.color;
        glow = cs.getPropertyValue("--xz-accent-2").trim() || glow;
        pace = parseFloat(cs.getPropertyValue("--xz-bg-pace")) || 1;
      };
      const draw = (t) => {
        ctx.clearRect(0, 0, w, h);
        const s = t / 1e3 / pace;
        if (kind === "dots") {
          const gap = 22;
          for (let x = gap / 2; x < w; x += gap)
            for (let y = gap / 2; y < h; y += gap) {
              const z = Math.sin(x * 0.02 + s) * Math.cos(y * 0.025 + s * 0.8);
              ctx.globalAlpha = 0.15 + 0.35 * (z + 1) / 2;
              ctx.fillStyle = z > 0.6 ? glow : ink;
              ctx.beginPath();
              ctx.arc(x, y + z * 4, 1 + (z + 1) * 0.8, 0, Math.PI * 2);
              ctx.fill();
            }
        } else {
          const lines = kind === "lines" ? 18 : 6;
          for (let i = 0; i < lines; i++) {
            const k = i / lines;
            ctx.globalAlpha = kind === "lines" ? 0.18 + 0.25 * k : 0.25 + 0.4 * k;
            ctx.strokeStyle = i === lines - 1 ? glow : ink;
            ctx.lineWidth = kind === "lines" ? 1 : 1.5;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 8) {
              const y = kind === "lines" ? h * (0.1 + 0.8 * k) + Math.sin(x * 6e-3 + s * 0.6 + i * 0.4) * 30 * Math.sin(s * 0.3 + i) : h * (0.3 + 0.08 * i) + Math.sin(x * (5e-3 + k * 4e-3) + s * (0.5 + k) + i) * h * 0.16 * (1 - k * 0.4);
              x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
            }
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      };
      let on = false;
      let frame2 = 0;
      const loop = (t) => {
        frame2 = 0;
        draw(t);
        if (on && H.motionOn()) frame2 = requestAnimationFrame(loop);
      };
      const run = () => {
        if (!frame2) frame2 = requestAnimationFrame(loop);
      };
      H.watch(box, (v) => {
        on = v;
        if (v) size(), run();
      });
      H.onMotion(run);
      new ResizeObserver(() => (size(), draw(performance.now()))).observe(box);
      const themed = new MutationObserver(() => (size(), draw(performance.now())));
      themed.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      if ((_a = box.parentElement) == null ? void 0 : _a.closest("[data-theme]")) themed.observe(box.parentElement.closest("[data-theme]"), { attributes: true, attributeFilter: ["data-theme"] });
    }
  }

  // src/js/fx/index.js
  var plugin = {
    name: "fx",
    init(root, helpers) {
      initPreloaders(root, helpers);
      initDotImages(root, helpers);
      initGlitches(root, helpers);
      initRipples(root, helpers);
      initShowcases(root, helpers);
      initScenes(root, helpers);
      initBeads(root, helpers);
      initVoxels(root, helpers);
      initTapes(root, helpers);
      initInks(root, helpers);
      initFilms(root, helpers);
      initOdometers(root, helpers);
      initGoo(root, helpers);
      initStrips(root, helpers);
      initSplits(root, helpers);
      initTalks(root, helpers);
      initRolls(root, helpers);
      initSways(root, helpers);
      initScrambles(root, helpers);
      initLanyards(root, helpers);
      initDotTrails(root, helpers);
      initPageCovers(root, helpers);
      initHuds(root, helpers);
      initPayCards(root, helpers);
      initSplitText(root, helpers);
      initPointerFx(root, helpers);
      initDecks(root, helpers);
      initGalleries(root, helpers);
      initScrollFx(root, helpers);
      initParts(root, helpers);
      initMore(root, helpers);
    }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
