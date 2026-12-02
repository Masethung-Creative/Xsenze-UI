// Project strip: a list of projects shown two ways, on the graphics card.
//
// Strip: the projects sit side by side on one long band seen through a wide lens, so the cards bulge taller and
// fringe red and blue towards the sides, and blur as they go. Drag it, flick it, scroll sideways or use the arrow
// keys: it glides on a spring and settles on a card, which gets a thin frame with a "+" at each corner. The faster it
// moves, the further it falls back and the wider the frame's corners spread. It loops round. The view turns a
// little with the pointer.
//
// Grid: two columns that scroll inside the box. Near the top, cards roll back over a fold like paper going round a
// drum, darkening and fading as they turn, with their captions.
//
// Hover preview: a project can carry a second picture or a short muted video (.xz-strip__peek). On the middle card
// of the strip, or the grid card under the pointer, it opens as a smaller rounded window near the bottom while the
// card dims round it, and the grid card gets a "+" at each corner.
//
// Filters (data-xz-filter) show one kind of project; view buttons (data-xz-view) switch between strip and grid.
// The links stay in the page for keyboards and screen readers; focusing one brings its card forward. Without
// WebGL 2, on touch screens or without the script, the same list shows as a plain row or grid, and the filters and
// view buttons still work.
import { $$, ready, finePointer, dirKey } from '../shared.js';

const STRIP = { wide: { cardW: 51.3, cardH: 31.8, pitch: 54.9, centerY: 1.48, frameW: 53, frameH: 33.5, cross: 1.6, frameZ: 6 }, narrow: { cardW: 30, cardH: 18.6, pitch: 32.4, centerY: 1, frameW: 31, frameH: 19.6, cross: 1.2, frameZ: 4 } };
const GRID = { wide: { cardW: 64, gap: 3.2, top: 22.5, fold: 20, end: 8, captionTop: 1.4, text: 2, line: 2.6, rule: 1.2, rowGap: 4.6, radius: 9 }, narrow: { cardW: 0, edge: 2, gap: 2.4, top: 15, fold: 13, end: 10, captionTop: 1.2, text: 1.6, line: 2.1, rule: 1, rowGap: 3.6, radius: 7 } };
const SPRING = { glide: 4.7, drag: 19.5, wheel: 6 };
const PULL = { max: 0.335, speed: 3.35, follow: 0.19, release: 0.04 };
const LENS = { strip: [0.65, 0.7, 0.029, 3.1, 1.8], grid: [0.1, 0.5, 0.05, 2, 1.6] }; // amount, start, aberration, edge blur, motion blur
const ORBIT = { strip: [6.1, 3.9], grid: [3.2, 2.2] };
const ASPECT = 51.3 / 31.8;
const SLOTS = 4;

const CARD_VS = `#version 300 es
in vec2 a;uniform vec4 uRect;uniform float uZ,uFold,uRad,uP,uZoom,uShift;uniform vec2 uSize,uCrop,uOff;uniform mat3 uRT;uniform vec3 uC;
out vec2 vUv,vA;out float vTurn;
void main(){vA=a;vec3 p=vec3(uRect.x+(a.x-.5)*uRect.z,uRect.y+(a.y-.5)*uRect.w,uZ);
float t=uRad>0.?min(max(p.y-uFold,0.)/uRad,3.):0.;vTurn=t;
if(t>0.){p.y=uFold+uRad*sin(t);p.z-=uRad*(1.-cos(t));}
vec3 v=uRT*(p-uC);vUv=.5+(uOff+a*uCrop-.5)/uZoom+vec2(0.,uShift);
gl_Position=vec4(v.x*2.*uP/uSize.x,v.y*2.*uP/uSize.y,0.,-v.z);}`;
const CARD_FS = `#version 300 es
precision mediump float;uniform sampler2D map;uniform float uBias,uAlpha,uSolid,uShade,uTurnBlur,uDim,uRound;uniform vec2 uFade,uBox;uniform vec3 uColor;
in vec2 vUv,vA;in float vTurn;out vec4 o;
void main(){float al=uAlpha*(1.-smoothstep(uFade.x,uFade.y,vTurn)),sh=1.-uShade*(1.-cos(min(vTurn,1.5708)));
vec4 c=uSolid>.5?vec4(uColor,1.):texture(map,vUv,uBias+vTurn*uTurnBlur);vec2 q=abs(vA-.5)*uBox,e=uBox*.5-uRound;float r=length(max(q-e,0.))-uRound;al*=uRound>0.?1.-smoothstep(-.75,.75,r):1.;
o=vec4(c.rgb*sh*(1.-uDim),c.a)*al;}`;
const POST_VS = `#version 300 es
in vec2 a;out vec2 vUv;void main(){vUv=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const POST_FS = `#version 300 es
precision mediump float;uniform sampler2D tStrip;uniform vec2 uCenter;uniform float uLens,uLensStart,uAberration,uEdgeBlur,uMotion;
in vec2 vUv;out vec4 o;
vec4 tap(vec2 uv,float b){vec2 i=step(vec2(0.),uv)*step(uv,vec2(1.));return texture(tStrip,uv,b)*i.x*i.y;}
void main(){float e=max(abs(vUv.x-.5)*2.-uLensStart,0.)/(1.-uLensStart);e*=e*e;
float m=1.+uLens*e,b=e*(uEdgeBlur+uMotion),ca=uAberration*e;vec2 d=vUv-uCenter;
vec4 g=tap(uCenter+vec2(d.x,d.y/m),b),r=tap(uCenter+vec2(d.x*(1.-ca*.5),d.y/(m*(1.+ca))),b),k=tap(uCenter+vec2(d.x*(1.+ca*.5),d.y/(m*(1.-ca))),b);
o=vec4(r.r,g.g,k.b,max(max(r.a,g.a),k.a));}`;

function program(gl, vs, fs) {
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
  return { p, u, a: gl.getAttribLocation(p, 'a') };
}

const smooth = (a, b, v) => {
  const t = Math.min(Math.max((v - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};
const mod = (n, m) => ((n % m) + m) % m;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

export function initStrips(root, H) {
  for (const box of $$('[data-xz-strip]', root)) {
    if (ready(box, 'Strip')) continue;
    box.classList.add('xz-strip');
    const list = box.querySelector('.xz-strip__list');
    if (!list) continue;
    const all = [...list.children].map((li) => {
      const link = li.querySelector('a');
      const peek = li.querySelector('.xz-strip__peek');
      if (peek) peek.hidden = true;
      return { li, link, peek, show: 0, img: li.querySelector('img:not(.xz-strip__peek)'), title: li.querySelector('.xz-strip__title')?.textContent.trim() || '', sub: li.querySelector('.xz-strip__sub')?.textContent.trim() || '', kind: li.dataset.kind || '' };
    });
    let works = all;
    let view = box.getAttribute('data-xz-strip') === 'grid' ? 'grid' : 'strip';
    const filters = $$('[data-xz-filter]', box);
    const views = $$('[data-xz-view]', box);
    const press = (btns, attr, value) => btns.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === value)));
    let live = null; // The WebGL drawing, when it runs.

    const setView = (v) => {
      view = v;
      box.classList.toggle('xz-strip--grid', v === 'grid');
      press(views, 'data-xz-view', v);
      live?.view(v);
    };
    const setFilter = (k) => {
      press(filters, 'data-xz-filter', k);
      const next = k === 'all' ? all : all.filter((w) => w.kind === k);
      if (!next.length) return;
      for (const w of all) w.li.hidden = !next.includes(w);
      works = next;
      live?.filter(next);
    };
    views.forEach((b) => b.addEventListener('click', () => setView(b.getAttribute('data-xz-view'))));
    filters.forEach((b) => b.addEventListener('click', () => setFilter(b.getAttribute('data-xz-filter'))));
    setView(view);

    // The drawing needs WebGL 2, a mouse or pen, and every picture loaded from this site.
    if (!finePointer()) continue;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { antialias: true, premultipliedAlpha: true });
    const card = gl && program(gl, CARD_VS, CARD_FS);
    const post = gl && program(gl, POST_VS, POST_FS);
    if (!card || !post) continue;
    const stage = box.querySelector('.xz-strip__stage') || box;
    canvas.className = 'xz-strip__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    stage.prepend(canvas);
    const caption = document.createElement('p');
    caption.className = 'xz-strip__caption';
    caption.setAttribute('aria-hidden', 'true');
    caption.innerHTML = '<span class="xz-strip__caption-title"></span><span class="xz-strip__caption-sub"></span>';
    stage.append(caption);

    // A card is a strip of 32 rows, so it can bend round the fold; the post pass is one big square.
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
    // Strip motion, in cards.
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
    // Grid motion, in pixels.
    let scroll = 0;
    let scrollGoal = 0;
    let scrollVel = 0;
    let shown = view === 'strip' ? 1 : 0; // 1 is the strip, 0 the grid.
    let fade = 1;
    let fadeTo = 1;
    let pending = null;
    let orbitX = 0;
    let orbitY = 0;
    let aimX = 0;
    let aimY = 0;
    let frame = 0;
    let last = 0;
    let seen = true;
    let active = -1;
    const R = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    const C = [0, 0, 1];

    const texFor = (w) => {
      if (!w.img.complete || !w.img.naturalWidth) return null;
      if (w.tex === undefined) {
        try {
          w.tex = makeTex(w.img, true);
        } catch {
          w.tex = null; // A picture from another site without CORS: the card stays dark.
        }
      }
      return w.tex;
    };
    // A caption for the grid: the title, the kind of work, an arrow, and a rule under them, drawn once per size.
    const captionFor = (w, cw) => {
      const g = GRID[narrow ? 'narrow' : 'wide'];
      const key = `${cw}x${rem}`;
      if (w.capKey === key) return w.cap;
      const size = Math.max(g.text * rem, 13);
      const line = Math.max(g.line * rem, size * 1.25);
      const h = Math.ceil(g.captionTop * rem + line * 2 + g.rule * rem);
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(cw * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      const x = c.getContext('2d');
      x.scale(dpr, dpr);
      x.textBaseline = 'middle';
      const font = getComputedStyle(box).fontFamily;
      const rgb = `rgb(${ink.map((v) => Math.round(v * 255)).join(',')})`;
      const soft = `rgba(${ink.map((v) => Math.round(v * 255)).join(',')},0.6)`;
      const y = g.captionTop * rem + line / 2;
      x.font = `500 ${size}px ${font}`;
      x.fillStyle = rgb;
      x.fillText(w.title, 0, y);
      x.font = `400 ${size}px ${font}`;
      x.fillStyle = soft;
      x.fillText(w.sub, 0, y + line);
      const e = size * 0.42;
      const ax = cw - e - 1;
      const ay = y + line - e / 2;
      x.strokeStyle = soft;
      x.lineWidth = Math.max(1, size / 16);
      x.beginPath();
      x.moveTo(ax, ay);
      x.lineTo(ax + e, ay + e);
      x.moveTo(ax + e * 0.35, ay + e);
      x.lineTo(ax + e, ay + e);
      x.lineTo(ax + e, ay + e * 0.35);
      x.stroke();
      x.fillStyle = `rgba(${ink.map((v) => Math.round(v * 255)).join(',')},0.2)`;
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

    // The camera sits P in front of the band and turns round its middle with the pointer.
    const placeCamera = (k) => {
      const [yawDeg, pitchDeg] = [ORBIT.strip[0] * k + ORBIT.grid[0] * (1 - k), ORBIT.strip[1] * k + ORBIT.grid[1] * (1 - k)];
      const yaw = ((orbitX * yawDeg) * Math.PI) / 180;
      const pit = ((orbitY * pitchDeg) * Math.PI) / 180;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cx = Math.cos(pit);
      const sx = Math.sin(pit);
      // R = Ry(yaw) · Rx(pitch), as rows.
      R[0] = cy; R[1] = sy * sx; R[2] = sy * cx;
      R[3] = 0; R[4] = cx; R[5] = -sx;
      R[6] = -sy; R[7] = cy * sx; R[8] = cy * cx;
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
      return [W / 2 + (v[0] * P) / -v[2], Hh / 2 - (v[1] * P) / -v[2]];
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
    // The preview's texture: a picture once, a video every frame while it shows.
    const peekTex = (w) => {
      const el = w.peek;
      if (!el) return null;
      const video = el.tagName === 'VIDEO';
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
    // The window: 62% of the card's width and 66% of its height, 7% up from its bottom, corners 3.5% of its height.
    const drawPeek = (w, x, cy, cw, ch, z, o) => {
      if (w.show < 0.001) return;
      const tex = peekTex(w);
      if (!tex) return;
      const pw = cw * 0.62;
      const ph = ch * 0.66;
      const py = cy - ch / 2 + ch * 0.07 + ph / 2;
      const ia = (w.peek.videoWidth || w.peek.naturalWidth) / (w.peek.videoHeight || w.peek.naturalHeight) || pw / ph;
      const a = pw / ph;
      drawCard(tex, [x, py, pw, ph], z, { ...o, alpha: o.alpha * w.show, round: ch * 0.035, crop: ia > a ? [a / ia, 1] : [1, ia / a] });
    };
    let hover = null; // The grid card under the pointer.
    const cropFor = (w, aspect) => {
      const ia = w.img.naturalWidth / w.img.naturalHeight || aspect;
      return ia > aspect ? [aspect / ia, 1] : [1, ia / aspect];
    };

    // Strip: a spring towards the goal card, softer while dragging, a little pulled back when it moves fast.
    function stepStrip(dt, still) {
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
        if (Math.abs(offset - goal) < 1e-4 && Math.abs(velocity) < 0.001) {
          offset = goal;
          velocity = 0;
        }
      }
      const target = still ? 0 : PULL.max * (1 - Math.exp(-Math.abs(velocity) / PULL.speed));
      const f = target > pull ? PULL.follow : PULL.release;
      pull += (target - pull) * (1 - (1 - f) ** (dt * 60));
      if (Math.abs(target - pull) < 1e-4) pull = target;
    }
    function settleWheel() {
      wheeling = false;
      const s = Math.sign(wheelSum);
      let t = Math.round(goal);
      if ((t - offset) * s < 0 && Math.abs(velocity) > 1) t += s;
      if (t === wheelFrom && Math.abs(wheelSum) >= 60) t += s;
      goal = anchor = t;
    }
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

    // Grid layout: where each card and its caption sit, in world units with y up and the box's middle at 0.
    const gridLayout = () => {
      const g = GRID[narrow ? 'narrow' : 'wide'];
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

    function draw(k, dt) {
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
      const s = STRIP[narrow ? 'narrow' : 'wide'];
      // The strip, while it is (partly) shown.
      const push = (1 - k) * (1 - k) * 0.6 * P;
      if (k > 0 && n) {
        gl.uniform1f(card.u.uShade, 0);
        gl.uniform2f(card.u.uFade, 9, 10);
        gl.uniform1f(card.u.uTurnBlur, 0);
        const back = (pull / (1 - pull)) * P;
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
          if (depth <= 0.005 || !tex) continue;
          const o = { alpha: smooth(0.06, 0.55, depth) * k * fade, bias: clamp(Math.abs(depth - 1), 0, 1) * 6 + (1 - k) * 5 };
          drawCard(tex, [x, y, s.cardW * rem, s.cardH * rem], z, { ...o, crop: cropFor(w, ASPECT), dim: 0.34 * w.show });
          if (Math.abs(rel) < 0.5) drawPeek(w, x, y, s.cardW * rem, s.cardH * rem, z, o);
        }
        // The frame round the middle card: faint sides, and a "+" at each corner that spreads with speed.
        const fz = s.frameZ * rem - push;
        const sc = (P - s.frameZ * rem) / P;
        const fw = s.frameW * rem * sc;
        const fh = s.frameH * rem * sc;
        const fy = s.centerY * rem;
        const px = 1 / dpr;
        const a = smooth(0.06, 0.55, depthOf(0, fy, fz)) * k * fade;
        const line = (x, y, w, h, al) => drawCard(null, [x, y, w, h], fz, { alpha: al });
        line(0, fy + fh / 2, fw, px, 0.2 * a);
        line(0, fy - fh / 2, fw, px, 0.2 * a);
        line(-fw / 2, fy, px, fh, 0.2 * a);
        line(fw / 2, fy, px, fh, 0.2 * a);
        const T = Math.min(Math.abs(velocity) * 0.6, 1);
        const ex = fw / 2 + T * 3 * rem * sc;
        const ey = fh / 2 + T * 3 * rem * sc;
        const cs = s.cross * rem * sc;
        for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
          line(sx * ex, fy + sy * ey, cs, px * 1.5, a);
          line(sx * ex, fy + sy * ey, px * 1.5, cs, a);
        }
      }
      // The grid, while it is (partly) shown: cards above the fold roll back over it.
      let motion = 0;
      if (k < 1 && n) {
        const G = gridLayout();
        const fold = Hh / 2 - G.g.fold * rem;
        gl.uniform1f(card.u.uShade, 0.55);
        gl.uniform2f(card.u.uFade, 0.4, 1.4);
        gl.uniform1f(card.u.uTurnBlur, 2.4);
        const alpha = (1 - k) * fade;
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
          drawCard(tex, [x, cy, G.cw, G.ch], z, { alpha, radius: G.g.radius * rem, fold, crop: cropFor(w, ASPECT), zoom: 1.12, shift: clamp(cy / Hh, -1, 1) * 0.07 * 0.5, dim: 0.34 * w.show });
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
      // The lens: everything goes through one wide lens, stronger for the strip.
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
      gl.uniform2f(post.u.uCenter, 0.5, 0.5 + (k * s.centerY * rem) / Hh);
      gl.uniform1f(post.u.uLens, mix(0));
      gl.uniform1f(post.u.uLensStart, Math.min(mix(1), 0.99));
      gl.uniform1f(post.u.uAberration, mix(2));
      gl.uniform1f(post.u.uEdgeBlur, mix(3));
      gl.uniform1f(post.u.uMotion, T * L.strip[4] * k + motion * L.grid[4] * (1 - k));
      gl.uniform1i(post.u.tStrip, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      // The caption under the middle card, and the matching link for the page.
      const now = n ? mod(Math.round(offset), n) : -1;
      if (now !== active) {
        active = now;
        const w = works[now];
        caption.firstChild.textContent = w ? w.title : '';
        caption.lastChild.textContent = w ? w.sub : '';
      }
      caption.style.opacity = String(k * fade * (Math.abs(velocity) < 0.2 && Math.abs(offset - Math.round(offset)) < 0.04 ? 1 : 0.35));
      caption.style.top = `${Hh / 2 + (s.cardH * rem) / 2 * 1.06 - s.centerY * rem + 1.6 * rem}px`;
    }

    function step(now) {
      frame = 0;
      if (!W) return;
      const dt = Math.min(0.1, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const motionOn = H.motionOn();
      stepStrip(dt, !motionOn);
      // Grid scroll eases to its goal.
      const G = gridLayout();
      scrollGoal = clamp(scrollGoal, 0, G.max);
      const before = scroll;
      scroll = motionOn ? scroll + (scrollGoal - scroll) * (1 - Math.exp(-7 * dt)) : scrollGoal;
      if (Math.abs(scrollGoal - scroll) < 0.1) scroll = scrollGoal;
      scrollVel = dt ? (scroll - before) / dt : 0;
      // The view and the filter fade.
      const target = view === 'strip' ? 1 : 0;
      shown = motionOn ? shown + clamp(target - shown, -dt / 0.6, dt / 0.6) : target;
      fade = motionOn ? fade + clamp(fadeTo - fade, -dt / 0.2, dt / 0.2) : fadeTo;
      if (fade === 0 && pending) {
        pending();
        pending = null;
        fadeTo = 1;
      }
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
      const k = ease(shown);
      const o = 1 - Math.exp(-4 * dt);
      orbitX += ((motionOn ? aimX : 0) - orbitX) * o;
      orbitY += ((motionOn ? aimY : 0) - orbitY) * o;
      // Previews open on the settled middle card (strip) or the card under the pointer (grid), at a rate of 6.
      const settled = !drag && !wheeling && Math.abs(velocity) < 0.2 && Math.abs(offset - Math.round(offset)) < 0.04;
      const middle = works.length && k > 0.5 && settled ? works[mod(Math.round(offset), works.length)] : null;
      let peeking = false;
      for (const w of all) {
        if (!w.peek) continue;
        const want = motionOn && (w === middle || (k < 0.5 && w === hover)) ? 1 : 0;
        const next = w.show + (want - w.show) * (1 - Math.exp(-6 * dt));
        w.show = Math.abs(want - next) < 0.002 ? want : next;
        if (w.show > 0) peeking = true;
        if (w.peek.tagName === 'VIDEO') {
          if (want && w.peek.paused) w.peek.play().catch(() => {});
          else if (!want && w.show === 0 && !w.peek.paused) w.peek.pause();
        }
      }
      draw(k, dt);
      const busy = peeking || offset !== goal || velocity || pull || drag || wheeling || scroll !== scrollGoal || shown !== target || fade !== fadeTo || Math.abs(orbitX - aimX) + Math.abs(orbitY - aimY) > 1e-3;
      if (busy && seen) request();
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    live = {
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
      },
    };

    // Which card is under a point: the middle one, another one, or none.
    const cardAt = (cx, cy) => {
      const n = works.length;
      if (!n) return null;
      if (view === 'strip') {
        const s = STRIP[narrow ? 'narrow' : 'wide'];
        const base = Math.floor(offset);
        for (let i = -SLOTS; i <= SLOTS; i++) {
          const rel = base + i - offset;
          const x = rel * s.pitch * rem;
          const y = s.centerY * rem;
          const a = toScreen(x - (s.cardW * rem) / 2, y + (s.cardH * rem) / 2, 0);
          const b = toScreen(x + (s.cardW * rem) / 2, y - (s.cardH * rem) / 2, 0);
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
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const [x, y] = local(e);
      drag = { x, y, offset: goal, scroll: scrollGoal, moved: false, t: performance.now(), last: view === 'strip' ? x : y, v: 0 };
      canvas.setPointerCapture(e.pointerId);
      box.classList.add('is-dragging');
      request();
    });
    canvas.addEventListener('pointermove', (e) => {
      const [x, y] = local(e);
      aimX = (x / W) * 2 - 1;
      aimY = -((y / Hh) * 2 - 1);
      if (drag) {
        const d = view === 'strip' ? x - drag.x : y - drag.y;
        if (Math.abs(d) > 5) drag.moved = true;
        const now = performance.now();
        const span = Math.max(now - drag.t, 1) / 1000;
        const pos = view === 'strip' ? x : y;
        drag.v = (pos - drag.last) / span;
        drag.t = now;
        drag.last = pos;
        if (view === 'strip') goal = drag.offset - d / (STRIP[narrow ? 'narrow' : 'wide'].pitch * rem);
        else scrollGoal = drag.scroll - d;
      } else {
        const hit = cardAt(x, y);
        hover = view === 'grid' && hit ? hit.w : null;
        canvas.classList.toggle('is-pointing', Boolean(hit));
      }
      request();
    });
    canvas.addEventListener('pointerup', (e) => {
      const d = drag;
      drag = null;
      box.classList.remove('is-dragging');
      if (!d) return;
      if (d.moved) {
        if (view === 'strip') {
          goal -= clamp((d.v / (STRIP[narrow ? 'narrow' : 'wide'].pitch * rem)) * 0.2, -1, 1);
          anchor = d.offset;
          settle();
        } else scrollGoal -= d.v * 0.3;
        request();
        return;
      }
      const [x, y] = local(e);
      const hit = cardAt(x, y);
      if (!hit) return;
      if (view === 'strip' && Math.abs(hit.rel) >= 0.5) stepTo(Math.round(hit.rel));
      else hit.w.link?.click();
    });
    canvas.addEventListener('pointerleave', () => {
      aimX = aimY = 0;
      hover = null;
      request();
    });
    // Sideways scrolling moves the strip; up and down scroll the grid while it can, then the page.
    stage.addEventListener(
      'wheel',
      (e) => {
        const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? Hh : 1;
        if (view === 'strip') {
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
          goal += t / (STRIP[narrow ? 'narrow' : 'wide'].pitch * rem);
        } else {
          const t = e.deltaY * unit;
          const max = gridLayout().max;
          if ((t < 0 && scrollGoal <= 0) || (t > 0 && scrollGoal >= max)) return;
          e.preventDefault();
          scrollGoal = clamp(scrollGoal + t, 0, max);
        }
        request();
      },
      { passive: false },
    );
    box.addEventListener('keydown', (e) => {
      if (view !== 'strip' || !['ArrowLeft', 'ArrowRight'].includes(e.key) || !list.contains(document.activeElement)) return;
      e.preventDefault();
      const n = works.length;
      const next = works[mod(mod(Math.round(goal), n) + (dirKey(e, box) === 'next' ? 1 : -1), n)];
      next?.link?.focus();
    });
    // A link with focus brings its card to the middle, or into the grid's view.
    list.addEventListener('focusin', (e) => {
      const i = works.findIndex((w) => w.li.contains(e.target));
      if (i < 0) return;
      if (view === 'strip') goTo(i);
      else {
        const G = gridLayout();
        scrollGoal = clamp(Math.floor(i / G.cols) * G.pitch, 0, G.max);
        request();
      }
    });

    const begin = () => {
      if (!size()) return;
      box.classList.add('is-live');
      request();
    };
    // Pictures load now, not when they would scroll into view; each card fills in as its picture arrives.
    for (const w of all) {
      w.img.loading = 'eager';
      if (!w.img.complete) w.img.addEventListener('load', () => request(), { once: true });
      if (w.peek && w.peek.tagName === 'VIDEO') {
        w.peek.muted = true;
        w.peek.loop = true;
        w.peek.playsInline = true;
        w.peek.preload = 'auto';
      } else if (w.peek) w.peek.loading = 'eager';
    }
    begin();
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(() => {
        if (size()) {
          for (const w of all) w.capKey = '';
          request();
        }
      }).observe(stage);
    }
    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver(([e]) => {
        seen = e.isIntersecting;
        if (seen) request();
      }).observe(stage);
    }
    H.onMotion(() => request());
  }
}
