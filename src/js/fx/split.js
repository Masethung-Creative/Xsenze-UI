// Photo and dots: one picture, two ways. To the left of a line the photo; to the right the same picture drawn in
// fine ink dots on paper, thicker where the photo is darker (or lighter, with data-xz-dots="light"), each dot wandering a little now and then. When it first
// comes into view the line sweeps in from the right edge, wide and ragged, and settles sharp and straight.
// The pointer stirs the dots near it, so a darker patch of them follows it and fades when it leaves;
// it works through words laid over the picture. data-xz-no-push turns it off.
// data-xz-split="0.4" sets where the line rests, as a share of the width. Still with less motion. Without WebGL,
// or with a photo from another site that does not allow it, the photo stays as it is.
import { $$, ready } from '../shared.js';

const VS = `attribute vec2 a;varying vec2 vUv;void main(){vUv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const FS = `precision mediump float;uniform sampler2D uPhoto;uniform vec2 uCrop,uOff,uRes;uniform vec3 uPush;uniform vec2 uMouse;uniform float uEdge,uSoft,uRough,uT,uDot,uDensity,uLight;uniform vec3 uPaper,uInk;varying vec2 vUv;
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
const rgb = (css, fallback) => {
  const m = String(css).match(/#([0-9a-f]{6})/i);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
  const n = String(css).match(/[\d.]+/g);
  return n && n.length >= 3 ? n.slice(0, 3).map((v) => Number(v) / 255) : fallback;
};
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function initSplits(root, H) {
  for (const box of $$('[data-xz-split]', root)) {
    if (ready(box, 'Split')) continue;
    const img = box.querySelector('img');
    if (!img) continue;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    const prog = gl && program(gl);
    if (!prog) continue; // No WebGL: the photo stays as it is.
    box.classList.add('xz-split');
    canvas.className = 'xz-split__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    img.after(canvas);
    const u = {};
    for (const k of ['uPhoto', 'uCrop', 'uOff', 'uRes', 'uEdge', 'uSoft', 'uRough', 'uT', 'uDot', 'uDensity', 'uLight', 'uPaper', 'uInk', 'uPush', 'uMouse']) u[k] = gl.getUniformLocation(prog, k);
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const tex = gl.createTexture();
    let W = 0;
    let Hh = 0;
    let dpr = 1;
    let sweep = H.motionOn() ? -1 : 1; // -1 waits to be seen, then 0 to 1.
    let seen = false;
    let frame = 0;
    let start = 0;
    let loaded = false;
    // The pointer in canvas pixels (y up), eased; how strongly it pushes now, 0 to 1.
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let hold = 0;
    let aim = 0;
    let lastNow = 0;

    const draw = (now) => {
      const raw = parseFloat(box.getAttribute('data-xz-split'));
      const at = Math.min(Math.max(Number.isFinite(raw) ? raw : 0.4, 0), 1);
      const t = sweep < 0 ? 0 : ease(sweep);
      const rest = at * W;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      const a = W / Hh;
      const ia = img.naturalWidth / img.naturalHeight;
      const cx = ia > a ? a / ia : 1;
      const cy = ia > a ? 1 : ia / a;
      gl.uniform2f(u.uCrop, cx, cy);
      // data-xz-focus="0.5 0.3" picks which part of the photo stays in view, like object-position.
      const [fx, fy] = (box.getAttribute('data-xz-focus') || '0.5 0.5').split(/\s+/).map(Number);
      gl.uniform2f(u.uOff, (1 - cx) * (Number.isFinite(fx) ? fx : 0.5), (1 - cy) * (Number.isFinite(fy) ? fy : 0.5));
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      // The line starts past the right edge, 800/1920 of the width soft and 300/1920 ragged, and settles sharp.
      const soft = ((800 / 1920) * W * (1 - t)) * dpr;
      gl.uniform1f(u.uEdge, (W + (800 / 1920) * W) * dpr * (1 - t) + rest * dpr * t);
      gl.uniform1f(u.uSoft, soft);
      gl.uniform1f(u.uRough, ((300 / 1920) * W * (1 - t)) * dpr);
      gl.uniform1f(u.uT, H.motionOn() ? now / 1000 : 0);
      gl.uniform1f(u.uDot, Math.max(2, 2.4 * dpr));
      // The pointer stirs the dots within 0.11 of the height: more of them, and wandering further, so a darker
      // patch follows it.
      gl.uniform2f(u.uMouse, mx, my);
      gl.uniform3f(u.uPush, 0.11 * canvas.height, 0.9, hold);
      // Dots where the photo is dark, or with data-xz-dots="light" where it is light (a pale subject on black).
      gl.uniform1f(u.uLight, box.getAttribute('data-xz-dots') === 'light' ? 1 : 0);
      gl.uniform1f(u.uDensity, parseFloat(getComputedStyle(box).getPropertyValue('--xz-split-density')) || 0.95);
      const cs = getComputedStyle(box);
      gl.uniform3fv(u.uPaper, rgb(cs.getPropertyValue('--xz-split-paper'), [0.86, 0.81, 0.72]));
      gl.uniform3fv(u.uInk, rgb(cs.getPropertyValue('--xz-split-ink'), [0.2, 0.18, 0.15]));
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(u.uPhoto, 0);
      const loc = gl.getAttribLocation(prog, 'a');
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    // The dots wander a few times a second; the sweep runs once, over 1.4 s.
    let lastTick = -1;
    const step = (now) => {
      frame = 0;
      if (!loaded) return;
      if (sweep >= 0 && sweep < 1) {
        if (!start) start = now;
        sweep = Math.min(1, (now - start) / 1400);
      }
      const dt = Math.min(0.1, lastNow ? (now - lastNow) / 1000 : 0);
      lastNow = now;
      const k = 1 - Math.exp(-6 * dt);
      hold += ((H.motionOn() ? aim : 0) - hold) * k;
      if (hold < 0.002 && !aim) hold = 0;
      mx += (tx - mx) * (1 - Math.exp(-12 * dt));
      my += (ty - my) * (1 - Math.exp(-12 * dt));
      const tick = Math.floor(now / 120);
      if (sweep < 1 || tick !== lastTick || hold > 0 || !H.motionOn()) {
        lastTick = tick;
        draw(now);
      }
      if (H.motionOn() && seen) frame = requestAnimationFrame(step);
    };
    const request = () => frame || (frame = requestAnimationFrame(step));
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
        return; // A photo from another site without CORS: leave it plain.
      }
      loaded = true;
      box.classList.add('is-ready');
      request();
      if (typeof ResizeObserver === 'function') new ResizeObserver(() => size() && request()).observe(box);
      if (typeof IntersectionObserver === 'function') {
        new IntersectionObserver(
          ([e]) => {
            seen = e.isIntersecting;
            if (seen && sweep < 0) sweep = 0;
            if (seen) request();
          },
          { threshold: 0.3 },
        ).observe(box);
      } else {
        seen = true;
        sweep = 1;
      }
    };
    // Follow a mouse or pen anywhere over the box, even under words laid on top of it.
    const near = (e) => {
      if (!loaded || !seen || e.pointerType === 'touch' || box.hasAttribute('data-xz-no-push')) return;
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
    addEventListener('pointermove', near, { passive: true });
    document.addEventListener('pointerleave', () => ((aim = 0), request()));
    if (img.complete && img.naturalWidth) begin();
    else img.addEventListener('load', begin, { once: true });
    H.onMotion((on) => {
      if (!on) sweep = 1;
      request();
    });
  }
}
