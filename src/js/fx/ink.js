// Ink brush: a fourth pointer photo. Where the pointer passes, the photo wears away in a rough ink stroke and shows
// the same picture underneath as grey dust on near black; the stroke fades back to the photo in two seconds. The
// photo carries a fine moving film grain, 24 pictures a second.
//
// How it works: the pointer paints its path into a small grid (192 cells across), each step a line as thick as
// data-xz-radius with a soft edge. Every cell fades by its share of data-xz-trail each frame. On the graphics card
// the grid wears the photo through a three-layer noise threshold, so the stroke edge is torn rather than round.
// Mouse and pen as they move; a finger while it is down. Still with less motion. Without WebGL, or with a photo from
// another site that does not allow it, the photo stays as it is.
import { $$, ready } from '../shared.js';

const COLS = 192;

const VS = `attribute vec2 a;varying vec2 vUv;void main(){vUv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const FS = `precision mediump float;uniform sampler2D uPhoto,uBrush;uniform vec2 uCrop,uOff,uRes;uniform float uT,uGrain,uRough,uDot;varying vec2 vUv;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
void main(){vec3 c=texture2D(uPhoto,uOff+vUv*uCrop).rgb;float l=dot(c,vec3(.2126,.7152,.0722));
vec2 q=vUv*vec2(uRes.x/uRes.y,1.);float r=.5*n(q*5.+1.3)+.3*n(q*16.+7.9)+.2*n(q*45.+3.1);
float k=mix(.5,.04+.92*r,uRough),w=texture2D(uBrush,vUv).r,m=w>0.?smoothstep(k-.05,k+.05,w):0.;
c+=(h(gl_FragCoord.xy+uT*17.31)-.5)*uGrain*.12;
float d=step(h(floor(gl_FragCoord.xy/uDot)+uT*.37),l*l*1.7+.03);
vec3 u=vec3(.08)+d*vec3(.62)*(.55+.45*l);
gl_FragColor=vec4(mix(c,u,m),1.);}`;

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

const texture = (gl) => {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  return t;
};

export function initInks(root, H) {
  for (const box of $$('[data-xz-ink]', root)) {
    if (ready(box, 'Ink')) continue;
    const img = box.querySelector('img');
    if (!img) continue;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    const prog = gl && program(gl);
    if (!prog) continue; // No WebGL: the photo stays as it is.
    box.classList.add('xz-ink');
    canvas.className = 'xz-ink__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    img.after(canvas);
    const num = (name, fallback) => {
      const v = parseFloat(box.getAttribute(name));
      return Number.isFinite(v) ? v : fallback;
    };
    const u = {};
    for (const k of ['uPhoto', 'uBrush', 'uCrop', 'uOff', 'uRes', 'uT', 'uGrain', 'uRough', 'uDot']) u[k] = gl.getUniformLocation(prog, k);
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
    let at = null; // The last painted point, in cells.
    let pointer = null; // The pointer now, in cells, while it is over the photo.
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
        return false; // A photo from another site without CORS: leave it plain.
      }
      return true;
    };

    // One stroke from the last point to the pointer: a capsule with a soft edge, kept at its highest value.
    // Every cell fades by dt / trail.
    function paint(dt) {
      const moved = pointer && at && (pointer[0] - at[0]) ** 2 + (pointer[1] - at[1]) ** 2 > 0.0025;
      if (!moved && pointer && !at) at = pointer.slice();
      if (!pointer) at = null;
      if (!live && !moved) return false;
      let any = false;
      if (dt > 0) {
        const fade = dt / Math.max(num('data-xz-trail', 2), 0.05);
        for (let i = 0; i < brush.length; i++) {
          if (brush[i] <= 0) continue;
          brush[i] = Math.max(0, brush[i] - fade);
          if (brush[i] > 0) any = true;
        }
      }
      if (moved) {
        const cell = Hh / rows;
        const px = num('data-xz-radius', 0);
        const r = Math.max(1, px ? px / cell : (0.3 * rows) / 2);
        const soft = Math.max(r * Math.min(Math.max(num('data-xz-softness', 0.6), 0.05), 1), 1);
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
    }

    function draw(t) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      // Cropped like object-fit: cover.
      const a = W / Hh;
      const ia = img.naturalWidth / img.naturalHeight;
      const cx = ia > a ? a / ia : 1;
      const cy = ia > a ? 1 : ia / a;
      gl.uniform2f(u.uCrop, cx, cy);
      gl.uniform2f(u.uOff, (1 - cx) / 2, (1 - cy) / 2);
      gl.uniform2f(u.uRes, W, Hh);
      gl.uniform1f(u.uT, t);
      gl.uniform1f(u.uGrain, num('data-xz-grain', 0.3) * dpr / Math.min(dpr, 1.5));
      gl.uniform1f(u.uRough, Math.min(Math.max(num('data-xz-rough', 0.7), 0), 1));
      gl.uniform1f(u.uDot, Math.max(1, 1.5 * dpr));
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, photo);
      gl.uniform1i(u.uPhoto, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, brushTex);
      gl.uniform1i(u.uBrush, 1);
      const loc = gl.getAttribLocation(prog, 'a');
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    function step(now) {
      frame = 0;
      if (!loaded || !W) return;
      const dt = Math.min(0.1, last ? (now - last) / 1000 : 0);
      last = now;
      const on = H.motionOn();
      const painted = on ? paint(dt) : false;
      // Film grain moves 24 times a second while the photo is in view.
      const g = on ? Math.floor(now / (1000 / 24)) % 241 : 0;
      if (painted || dirty || g !== grainFrame) {
        grainFrame = g;
        dirty = false;
        draw(g);
      }
      if (on && seen) request();
    }

    const begin = () => {
      if (!size() || !load()) return;
      loaded = true;
      box.classList.add('is-ready');
      request();
      if (typeof ResizeObserver === 'function') new ResizeObserver(() => size() && request()).observe(box);
      if (typeof IntersectionObserver === 'function') {
        new IntersectionObserver(([e]) => {
          seen = e.isIntersecting;
          if (seen) request();
        }).observe(box);
      }
    };
    if (img.complete && img.naturalWidth) begin();
    else img.addEventListener('load', begin, { once: true });

    const aim = (e) => {
      const r = box.getBoundingClientRect();
      pointer = [((e.clientX - r.left) / r.width) * COLS, ((e.clientY - r.top) / r.height) * rows];
      request();
    };
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || !H.motionOn()) return;
      touch = true;
      aim(e);
    });
    box.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'touch') touch = false;
      if (!H.motionOn() || (e.pointerType === 'touch' && !touch)) return;
      aim(e);
    });
    const stop = () => {
      pointer = null;
      request();
    };
    box.addEventListener('pointerleave', stop);
    for (const type of ['pointerup', 'pointercancel']) box.addEventListener(type, (e) => e.pointerType === 'touch' && ((touch = false), stop()));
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
