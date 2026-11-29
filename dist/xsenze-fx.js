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
            const gain = smooth3(0, 60, speed) * Math.min(speed, 2400) * 1.6 * push;
            const ux = vx / speed;
            const uy = vy / speed;
            near(px, py, R, (c) => {
              const f = smooth3(R, 0, Math.hypot(c.hx + c.ox - px, c.hy + c.oy - py));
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
              const f = smooth3(cell * 2, 0, Math.abs(d - front)) * (1 - wave.t);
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
      const smooth3 = (e0, e1, v) => {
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
        const cover = (x0, y0, s) => {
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
        frame = 0;
        if (!count) return;
        const dt = Math.min(0.05, last ? (now - last) / 1e3 : 1 / 60);
        last = now;
        clock += dt;
        const on = H.motionOn();
        const push = num("data-xz-push", 1);
        if (reveal < 1) reveal = on && seen ? Math.min(1, reveal + dt / 3) : on ? reveal : 1;
        let ay = 0;
        let ap = 0;
        if (portrait) {
          ay = (inside ? aimYaw : 0) + (on ? Math.sin(clock * 0.5) * 0.035 : 0);
          ap = (inside ? aimPitch : 0) + (on ? Math.sin(clock * 0.37) * 0.02 : 0);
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
        if (!count) return;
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
        gl.drawArrays(gl.POINTS, 0, count);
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
        gl.drawArrays(gl.POINTS, 0, count);
        if (!portrait && active.size) {
          gl.disable(gl.DEPTH_TEST);
          gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
          gl.uniform1f(loc.uGlow, 1);
          gl.drawArrays(gl.POINTS, 0, count);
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
      let count = 0;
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
      let frame = 0;
      let last = 0;
      let clock = 0;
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
        count = homes.length / 6;
        P = Math.max(W, Hh) * 1.6;
        U = Hh * 0.14;
        R = num("data-xz-radius", 1.1 * U);
        reach = portrait ? depth * 0.3 + cell * 2 : 0.16 * Hh + cell * 2;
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
        LF = new Float32Array(count).fill(portrait ? 0 : 0.05);
        LM = new Float32Array(count);
        EL = new Float32Array(count);
        for (let i = 0; i < count; i++) {
          const r = Math.random();
          if (portrait) LM[i] = (1 + (r - 0.5) * 1.2) * 1.06 * U;
          else EL[i] = 2 + 6 * r * r;
        }
        dyn = new Float32Array(count * 7);
        for (let i = 0; i < count; i++) dyn[i * 7 + 3] = 1;
        gl.bindBuffer(gl.ARRAY_BUFFER, moving);
        gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
        active.clear();
        if (grid) drawGrid();
        return true;
      };
      const request = () => {
        if (!frame) frame = requestAnimationFrame(step);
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
      const build = () => {
        if (sample()) {
          box.classList.add("is-ready");
          if (!H.motionOn()) reveal = 1;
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
      const can = (e) => H.motionOn() && count && (e.pointerType !== "touch" || !portrait && touch);
      box.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "touch" || portrait || !H.motionOn() || !count) return;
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
      let frame = 0;
      let shown = -1;
      const clear = () => {
        g.clearRect(0, 0, canvas.width, canvas.height);
        box.style.removeProperty("--xz-tape-x");
        box.style.removeProperty("--xz-tape-y");
      };
      const tick = (now) => {
        frame = 0;
        if (!seen || !H.motionOn()) return clear();
        frame = requestAnimationFrame(tick);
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
      const go = () => frame || (frame = requestAnimationFrame(tick));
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
        const moved = pointer && at && (pointer[0] - at[0]) ** 2 + (pointer[1] - at[1]) ** 2 > 25e-4;
        if (!moved && pointer && !at) at = pointer.slice();
        if (!pointer) at = null;
        if (!live && !moved) return false;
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
          const [ax, ay] = at;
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
          at = pointer.slice();
        }
        live = any;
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
        frame = 0;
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
      let live = false;
      let at = null;
      let pointer = null;
      let touch = false;
      let loaded = false;
      let seen = true;
      let frame = 0;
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
          live = false;
          at = null;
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
        if (!frame) frame = requestAnimationFrame(step);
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
        live = false;
        pointer = at = null;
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
  var uid = 0;
  var ease = (t) => 1 - (1 - t) ** 4;
  function filter() {
    if (!defs) {
      defs = document.createElementNS(NS, "svg");
      defs.setAttribute("aria-hidden", "true");
      defs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      document.body.prepend(defs);
    }
    const f = document.createElementNS(NS, "filter");
    f.id = `xz-goo-${++uid}`;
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
      initTapes(root, helpers);
      initInks(root, helpers);
      initFilms(root, helpers);
      initOdometers(root, helpers);
      initGoo(root, helpers);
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
