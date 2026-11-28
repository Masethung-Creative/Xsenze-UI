/*! Xsenze UI Kit effects v0.10.0 | MIT */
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/js/fx/index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default,
    fx: () => plugin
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

  // src/js/fx/dotimage.js
  var TAU = Math.PI * 2;
  function initDotImages(root, H) {
    for (const box of $$("[data-xz-dotimage]", root)) {
      let draw = function(now) {
        frame = 0;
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
          const lift = p.l * depth * cell * 1.6;
          const x = p.x + px * lift;
          const y = p.y + py * lift;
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
      let frame = 0;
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
        const rgb = (ink.match(/\d+(\.\d+)?/g) || [255, 255, 255]).map(Number);
        const invert = mono && (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255 < 0.5;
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
        if (!frame) frame = requestAnimationFrame(draw);
      };
      const build = () => {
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
        build();
        H.watch(box, (visible) => visible && first(), { threshold: 0.2 });
        if (box.hasAttribute("data-xz-mono") && typeof MutationObserver === "function") {
          new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"], subtree: true });
        }
        if (typeof ResizeObserver === "function") {
          let last = "";
          new ResizeObserver(() => {
            const size = `${box.clientWidth}x${box.clientHeight}`;
            if (size !== last) {
              last = size;
              build();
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
      box.xzDotImage = { redraw: build };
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
      let frame = 0;
      let visible = false;
      let t0 = performance.now();
      const draw = (now = 0) => {
        frame = 0;
        const W = box.clientWidth;
        const Hh = box.clientHeight;
        const nw = img.naturalWidth;
        const nh = img.naturalHeight;
        if (!W || !Hh || !nw) return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const waterH = Math.round(Hh * share);
        const line = Hh - waterH;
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
          const mirrorY = Math.max(0, line - 1 - j * 0.92);
          const sy = Math.max(0, Math.min(nh - 1, (mirrorY - oy) / s));
          ctx.drawImage(img, -ox / s, sy, W / s, Math.max(1, 1 / s), wave, j, W, 1.02);
        }
        const g = ctx.createLinearGradient(0, 0, 0, waterH);
        g.addColorStop(0, "rgba(0,0,0,0.25)");
        g.addColorStop(1, "rgba(0,0,0,0.65)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, waterH);
        if (visible && H.motionOn()) frame = requestAnimationFrame(draw);
      };
      const go = () => {
        if (!frame) frame = requestAnimationFrame(draw);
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
      let frame = 0;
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
        frame = 0;
        shown = H.motionOn() ? shown + (target - shown) * 0.12 : target;
        if (target - shown < 2e-3) shown = target;
        paint();
        if (shown < target) frame = requestAnimationFrame(step);
        else if (finished && shown >= 1) hide();
      };
      const set = (share) => {
        target = Math.max(target, Math.min(1, Number(share) || 0));
        if (!frame) frame = requestAnimationFrame(step);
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
        const count = () => set(pics.filter((i) => i.complete).length / total * 0.95);
        pics.forEach((i) => i.complete || i.addEventListener("load", count, { once: true }) || i.addEventListener("error", count, { once: true }));
        count();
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
      let frame = 0;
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
        frame = 0;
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
        if (!frame) frame = requestAnimationFrame(draw);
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
    }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
