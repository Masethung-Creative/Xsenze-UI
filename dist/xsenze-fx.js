/*! Xsenze UI Kit effects v0.11.0 | MIT */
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
        frame = 0;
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
            const gain = smooth(0, 60, speed) * Math.min(speed, 2400) * 1.6 * push;
            const ux = vx / speed;
            const uy = vy / speed;
            near(px, py, R, (c) => {
              const f = smooth(R, 0, Math.hypot(c.hx + c.ox - px, c.hy + c.oy - py));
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
              const f = smooth(cell * 2, 0, Math.abs(d - front)) * (1 - wave.t);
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
      let frame = 0;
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
        if (!frame) frame = requestAnimationFrame(step);
      };
      const near = (x, y, r, fn) => {
        const x0 = Math.max(0, Math.floor((x - r) / cell));
        const x1 = Math.min(cols - 1, Math.floor((x + r) / cell));
        const y0 = Math.max(0, Math.floor((y - r) / cell));
        const y1 = Math.min(rows - 1, Math.floor((y + r) / cell));
        for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) fn(cells[j * cols + i]);
      };
      const smooth = (e0, e1, v) => {
        const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
        return t * t * (3 - 2 * t);
      };
      const build = () => {
        if (sample()) box.classList.add("is-ready");
      };
      const begin = () => {
        build();
        if (typeof ResizeObserver === "function") {
          let size = "";
          new ResizeObserver(() => {
            const s = `${box.clientWidth}x${box.clientHeight}`;
            if (s !== size) {
              size = s;
              build();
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
  var VS = `attribute vec3 h;attribute vec3 c;attribute vec4 o;attribute vec2 v;
uniform vec2 uHalf,uRot;uniform float uP,uCell,uDpr,uSize;
varying vec3 vC;varying float vA,vS,vM;varying vec2 vD;
void main(){vec3 p=h+o.xyz;float cy=cos(uRot.x),sy=sin(uRot.x),cx=cos(uRot.y),sx=sin(uRot.y);
p=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);p=vec3(p.x,p.y*cx-p.z*sx,p.y*sx+p.z*cx);
float s=uP/max(uP-p.z,1.),sp=length(v);vS=1.+min(1.4,sp/260.);vD=sp>.01?v/sp:vec2(1.,0.);
vC=c;vA=o.w;vM=clamp(length(o.xyz)/(uCell*3.),0.,1.);
gl_Position=vec4(p.x*s/uHalf.x,-p.y*s/uHalf.y,-p.z/(uP*2.),1.);gl_PointSize=uCell*s*uDpr*uSize*vS;}`;
  var FS = `precision mediump float;uniform float uCube,uIri;
varying vec3 vC;varying float vA,vS,vM;varying vec2 vD;
void main(){vec2 q=gl_PointCoord*2.-1.,n=vec2(-vD.y,vD.x),u=vD*dot(q,vD)+n*dot(q,n)*vS;vec3 col=vC;
if(uCube<.5){float d=dot(u,u);if(d>1.)discard;vec3 N=vec3(u,sqrt(1.-d)),L=normalize(vec3(-.45,-.55,.75));
col=col*(.6+.55*max(dot(N,L),0.))+pow(max(reflect(-L,N).z,0.),14.)*.2;}
else{float e=max(abs(u.x),abs(u.y));if(e>1.)discard;float f=1.;
if(e>.66)f=-u.y>abs(u.x)?1.18:(u.x<-abs(u.y)?1.06:.8);if(e>.94)f*=.7;col*=f;}
vec3 iri=.5+.5*cos(6.2832*(atan(vD.y,vD.x)/6.2832+vM*.5+vec3(0.,.33,.67)));
float l=dot(vC,vec3(.33));gl_FragColor=vec4(mix(col,mix(vec3(l),iri,.75)*(.5+l),uIri*vM),vA);}`;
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
  function initVoxels(root, H) {
    for (const box of $$("[data-xz-voxels]", root)) {
      let drawGrid = function() {
        grid.width = Math.round(W * 1.06 * dpr);
        grid.height = Math.round(Hh * 1.06 * dpr);
        const g = grid.getContext("2d");
        const gw = W * 1.06;
        const gh = Hh * 1.06;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, gw, gh);
        g.strokeStyle = "rgba(255,255,255,0.4)";
        g.lineWidth = 1;
        const size = num("data-xz-grid", 48);
        const ox = W * 0.03;
        const oy = Hh * 0.03;
        const bend = (x, y) => {
          const nx = (x / W - 0.5) * 2;
          const ny = (y / Hh - 0.5) * 2;
          return [ox + (nx * (1 + 0.08 * ny * ny) * 0.5 + 0.5) * W, oy + (ny * (1 + 0.05 * nx * nx) * 0.5 + 0.5) * Hh];
        };
        const cover = (x0, y0, s) => {
          let on = 0;
          let all = 0;
          const step2 = Math.max(1, Math.floor(s / cell / 3));
          for (let y = Math.floor(y0 / cell); y < Math.min(rows, Math.ceil((y0 + s) / cell)); y += step2) {
            for (let x = Math.floor(x0 / cell); x < Math.min(cols, Math.ceil((x0 + s) / cell)); x += step2) {
              if (x < 0 || y < 0) continue;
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
        const split = (x0, y0, s, depth) => {
          const c = cover(x0, y0, s);
          if (c > 0.97) return;
          if (c > 0.02 && depth < 3 && s > 6) {
            const half = s / 2;
            split(x0, y0, half, depth + 1);
            split(x0 + half, y0, half, depth + 1);
            split(x0, y0 + half, half, depth + 1);
            split(x0 + half, y0 + half, half, depth + 1);
          } else square(x0, y0, s);
        };
        g.beginPath();
        const sx = W / 2 % size - size;
        const sy = Hh / 2 % size - size;
        for (let y = sy; y < Hh; y += size) for (let x = sx; x < W; x += size) split(x, y, size, 0);
        g.stroke();
      }, step = function(now) {
        frame = 0;
        if (!count) return;
        const dt = Math.min(0.05, last ? (now - last) / 1e3 : 1 / 60);
        last = now;
        clock += dt;
        const R = num("data-xz-radius", 110);
        const push = num("data-xz-push", 1);
        const on = H.motionOn();
        let ay = inside ? aimYaw : 0;
        let ap = inside ? aimPitch : 0;
        if (portrait && on) {
          ay += Math.sin(clock * 0.5) * 0.035;
          ap += Math.sin(clock * 0.37) * 0.02;
        }
        const k = 1 - Math.exp(-4 * dt);
        yaw += (ay - yaw) * k;
        pitch += (ap - pitch) * k;
        if (grid) grid.style.transform = `translate3d(${(-yaw * W * 0.06).toFixed(2)}px, ${(pitch * Hh * 0.06).toFixed(2)}px, 0)`;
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
          const speed = Math.hypot(vx, vy);
          if (speed > 1) {
            const gain = smooth(0, 60, speed) * Math.min(speed, 2400) * 1.6 * push * dt * 6;
            near(px, py, R, (i, d) => {
              const f = smooth(R, 0, d) * gain * (0.35 + RN[i]);
              const a = Math.atan2(vy, vx) + (RN[i * 7 % count] - 0.5) * 1.4;
              VX[i] += Math.cos(a) * f * 0.7;
              VY[i] += Math.sin(a) * f * 0.7;
              VZ[i] += f * (0.4 + RN[i]);
              active.add(i);
            });
          }
        }
        if (wave) {
          wave.t += dt / 1.5;
          if (wave.t >= 1) wave = null;
          else {
            const front = (1 - (1 - wave.t) * (1 - wave.t)) * Math.max(W, Hh) * 0.9;
            near(wave.x, wave.y, front + cell * 2, (i, d, dx, dy) => {
              const f = smooth(cell * 2, 0, Math.abs(d - front)) * (1 - wave.t) * (portrait ? 35 : 70) * dt * 6;
              if (f <= 0) return;
              VX[i] += dx / (d || 1) * f;
              VY[i] += dy / (d || 1) * f;
              VZ[i] += f * 0.8;
              active.add(i);
            });
          }
        }
        const damp = Math.exp(-7 * dt);
        const spring = 30 * dt;
        const limit = R * 1.4;
        for (const i of active) {
          VX[i] = (VX[i] - OX[i] * spring) * damp;
          VY[i] = (VY[i] - OY[i] * spring) * damp;
          VZ[i] = (VZ[i] - OZ[i] * spring) * damp;
          OX[i] += VX[i] * dt;
          OY[i] += VY[i] * dt;
          OZ[i] += VZ[i] * dt;
          if (Math.hypot(OX[i], OY[i], OZ[i]) > limit) {
            OX[i] = OY[i] = OZ[i] = VX[i] = VY[i] = VZ[i] = 0;
            AL[i] = 0;
          }
          if (AL[i] < 1) AL[i] = Math.min(1, AL[i] + dt * 1.6);
          const rest = Math.abs(OX[i]) + Math.abs(OY[i]) + Math.abs(OZ[i]) < 0.15 && Math.abs(VX[i]) + Math.abs(VY[i]) + Math.abs(VZ[i]) < 2 && AL[i] >= 1;
          if (rest) {
            OX[i] = OY[i] = OZ[i] = VX[i] = VY[i] = VZ[i] = 0;
            active.delete(i);
          }
          const b = i * 6;
          dyn[b] = OX[i];
          dyn[b + 1] = OY[i];
          dyn[b + 2] = OZ[i];
          dyn[b + 3] = AL[i];
          dyn[b + 4] = VX[i];
          dyn[b + 5] = VY[i];
          dirty = true;
        }
        draw();
        const turning = Math.abs(ay - yaw) + Math.abs(ap - pitch) > 1e-4;
        if (turning || active.size || wave || inside && Math.hypot(vx, vy) > 1 || portrait && on && seen) request();
      }, draw = function() {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        if (!count) return;
        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(prog);
        gl.uniform2f(loc.uHalf, W / 2, Hh / 2);
        gl.uniform2f(loc.uRot, yaw, pitch);
        gl.uniform1f(loc.uP, P);
        gl.uniform1f(loc.uCell, cell);
        gl.uniform1f(loc.uDpr, dpr);
        gl.uniform1f(loc.uSize, portrait ? 1 : 1.3);
        gl.uniform1f(loc.uCube, portrait ? 1 : 0);
        gl.uniform1f(loc.uIri, num("data-xz-shimmer", portrait ? 0.7 : 0.35));
        gl.bindBuffer(gl.ARRAY_BUFFER, still);
        gl.enableVertexAttribArray(loc.h);
        gl.vertexAttribPointer(loc.h, 3, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(loc.c);
        gl.vertexAttribPointer(loc.c, 3, gl.FLOAT, false, 24, 12);
        gl.bindBuffer(gl.ARRAY_BUFFER, moving);
        if (dirty) {
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn);
          dirty = false;
        }
        gl.enableVertexAttribArray(loc.o);
        gl.vertexAttribPointer(loc.o, 4, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(loc.v);
        gl.vertexAttribPointer(loc.v, 2, gl.FLOAT, false, 24, 16);
        gl.drawArrays(gl.POINTS, 0, count);
      };
      if (ready(box, "Voxels")) continue;
      const img = box.querySelector("img");
      if (!img) continue;
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
      const prog = gl && program(gl);
      if (!prog) continue;
      const portrait = box.getAttribute("data-xz-voxels") === "portrait";
      box.classList.add("xz-voxels");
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
      for (const u of ["uHalf", "uRot", "uP", "uCell", "uDpr", "uSize", "uCube", "uIri"]) loc[u] = gl.getUniformLocation(prog, u);
      const still = gl.createBuffer();
      const moving = gl.createBuffer();
      let W = 0;
      let Hh = 0;
      let dpr = 1;
      let cell = 8;
      let cols = 0;
      let rows = 0;
      let count = 0;
      let P = 1600;
      let reach = 0;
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
      let AL;
      let RN;
      let dyn = new Float32Array(0);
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
      let wave = null;
      let frame = 0;
      let last = 0;
      let clock = 0;
      let seen = true;
      let dirty = false;
      const sample = () => {
        W = box.clientWidth;
        Hh = box.clientHeight;
        if (!W || !Hh || !img.naturalWidth) return false;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(Hh * dpr);
        cell = Math.max(4, num("data-xz-cell", 6));
        cols = Math.ceil(W / cell);
        rows = Math.ceil(Hh / cell);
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
        const depth = num("data-xz-relief", 1) * Math.min(W, Hh) * 0.22;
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
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const i = y * cols + x;
            if (mask && !mask[i]) continue;
            const e = Math.hypot((x + 0.5) / cols - 0.5, (y + 0.5) / rows - 0.5) * 1.414;
            const z = dome ? depth * (0.8 * dome[i] + 0.2 * soft[i]) : depth * (0.55 * e + 0.45 * soft[i] - 0.3);
            map[i] = homes.length / 6;
            homes.push((x + 0.5) * cell - W / 2, (y + 0.5) * cell - Hh / 2, z, data[i * 4] / 255, data[i * 4 + 1] / 255, data[i * 4 + 2] / 255);
          }
        }
        count = homes.length / 6;
        P = Math.max(W, Hh) * 1.6;
        reach = depth * 0.3 + cell * 2;
        gl.bindBuffer(gl.ARRAY_BUFFER, still);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(homes), gl.STATIC_DRAW);
        HX = new Float32Array(count);
        HY = new Float32Array(count);
        HZ = new Float32Array(count);
        for (let i = 0; i < count; i++) HX[i] = homes[i * 6], HY[i] = homes[i * 6 + 1], HZ[i] = homes[i * 6 + 2];
        OX = new Float32Array(count);
        OY = new Float32Array(count);
        OZ = new Float32Array(count);
        VX = new Float32Array(count);
        VY = new Float32Array(count);
        VZ = new Float32Array(count);
        AL = new Float32Array(count).fill(1);
        RN = new Float32Array(count);
        for (let i = 0; i < count; i++) RN[i] = Math.random();
        dyn = new Float32Array(count * 6);
        for (let i = 0; i < count; i++) dyn[i * 6 + 3] = 1;
        gl.bindBuffer(gl.ARRAY_BUFFER, moving);
        gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
        active.clear();
        if (grid) drawGrid();
        return true;
      };
      const request = () => {
        if (!frame) frame = requestAnimationFrame(step);
      };
      const smooth = (e0, e1, v) => {
        const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
        return t * t * (3 - 2 * t);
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
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const s = P / Math.max(P - z2, 1);
        return [x1 * s + W / 2, y2 * s + Hh / 2];
      };
      const near = (x, y, r, fn) => {
        const pad = r + reach;
        for (let j = Math.max(0, Math.floor((y - pad) / cell)); j <= Math.min(rows - 1, Math.floor((y + pad) / cell)); j++) {
          for (let k = Math.max(0, Math.floor((x - pad) / cell)); k <= Math.min(cols - 1, Math.floor((x + pad) / cell)); k++) {
            const i = map[j * cols + k];
            if (i < 0) continue;
            const [sx, sy] = project(i);
            const d = Math.hypot(sx - x, sy - y);
            if (d < r) fn(i, d, sx - x, sy - y);
          }
        }
      };
      const build = () => {
        if (sample()) {
          box.classList.add("is-ready");
          request();
        }
      };
      const begin = () => {
        build();
        if (typeof ResizeObserver === "function") {
          let size = "";
          new ResizeObserver(() => {
            const s = `${box.clientWidth}x${box.clientHeight}`;
            if (s !== size) {
              size = s;
              build();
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
        const tilt = num("data-xz-tilt", portrait ? 9 : 6) * Math.PI / 180;
        aimYaw = (tx / W - 0.5) * 2 * tilt;
        aimPitch = -(ty / Hh - 0.5) * 2 * tilt;
      };
      const can = (e) => e.pointerType !== "touch" && finePointer() && H.motionOn() && count;
      box.addEventListener("pointerenter", (e) => {
        if (!can(e)) return;
        aim(e);
        px = lx = tx;
        py = ly = ty;
        inside = true;
        if (!box.hasAttribute("data-xz-no-wave")) wave = { x: tx, y: ty, t: 0 };
        request();
      });
      box.addEventListener("pointermove", (e) => {
        if (!can(e)) return;
        aim(e);
        if (!inside) {
          inside = true;
          px = lx = tx;
          py = ly = ty;
        }
        request();
      });
      box.addEventListener("pointerleave", () => {
        inside = false;
        vx = vy = 0;
        request();
      });
      H.onMotion((on) => {
        if (on) return request();
        inside = false;
        wave = null;
        yaw = pitch = 0;
        for (const i of active) {
          OX[i] = OY[i] = OZ[i] = VX[i] = VY[i] = VZ[i] = 0;
          AL[i] = 1;
          dyn.fill(0, i * 6, i * 6 + 6);
          dyn[i * 6 + 3] = 1;
        }
        active.clear();
        dirty = true;
        if (grid) grid.style.transform = "";
        draw();
      });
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
      let frame = 0;
      const tick = () => {
        frame = 0;
        x += (tx - x) * 0.08;
        y += (ty - y) * 0.08;
        media.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(1.06)`;
        if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) frame = requestAnimationFrame(tick);
      };
      const go = () => frame || (frame = requestAnimationFrame(tick));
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
      initSways(root, helpers);
      initScrambles(root, helpers);
    }
  };
  var index_default = plugin;
  if (typeof window !== "undefined") {
    if (window.Xsenze && typeof window.Xsenze.use === "function") window.Xsenze.use(plugin);
    else (window.XsenzePlugins = window.XsenzePlugins || []).push(plugin);
  }
  return __toCommonJS(index_exports);
})();
