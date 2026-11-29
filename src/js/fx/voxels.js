// Voxel picture: a photo rebuilt in depth on the GPU, in two variants.
//
// Relief (data-xz-voxels): the photo as a fine grid of cells, each placed in depth in front of a camera, so at rest
// it reads as the photo. The pointer casts a cone into the scene; every cell inside it lifts into dust. Dust is
// pulled towards the middle of the view, carried by the pointer's motion and curled by a slowly changing swirl, in
// world units and steps of at most 1/120 s; it turns from a square into a soft round blob as it speeds up, glows
// brighter the faster it goes, blooms once it is brighter than white, and grows as it comes towards the camera. A grain that slows down or travels a unit
// from home fades out in 0.3 s and comes back home, fading in again. A resting pointer keeps lifting dust; the scene
// pans a little against the pointer, near things more than far ones. Touch works while a finger is down.
//
// Portrait (data-xz-voxels="portrait"): the subject, cut from a dark background, built from rounded cubes in two
// layers in front of a curved grid that splits into smaller squares around its outline. It builds itself from the
// nearest point back when it first shows, ignoring the pointer until it is half built, and drifts a little on its own.
// Coming in sends one ring outwards. A moving pointer pushes the cubes near it:
// a slow one carries a shimmering disc of cubes with rainbow edges, a fast one throws a burst of streaks.
//
// Still with less motion. The photo stays in the page under the canvas for screen readers, and shows as it is
// without WebGL.
import { $$, ready } from '../shared.js';

const STEP = 1 / 120;
const TAN = Math.tan((60.655 * Math.PI) / 360); // The relief camera: a 60.655 degree view, as in the reference scene.

const VS = `attribute vec3 h;attribute vec3 c;attribute vec4 o;attribute vec3 v;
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

const FS = `precision mediump float;uniform float uMode,uShim,uGlow;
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

// A box blur over a grid of numbers, run twice: soft depth from a sharp picture.
function blur(src, cols, rows, r) {
  let a = src;
  for (let pass = 0; pass < 2; pass++) {
    const b = new Float32Array(a.length);
    const out = new Float32Array(a.length);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let s = 0;
        let n = 0;
        for (let k = Math.max(0, x - r); k <= Math.min(cols - 1, x + r); k++) (s += a[y * cols + k]), n++;
        b[y * cols + x] = s / n;
      }
    }
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let s = 0;
        let n = 0;
        for (let k = Math.max(0, y - r); k <= Math.min(rows - 1, y + r); k++) (s += b[k * cols + x]), n++;
        out[y * cols + x] = s / n;
      }
    }
    a = out;
  }
  return a;
}

// Gradient noise in three dimensions, about -1 to 1: the swirl the dust curls in.
const PERM = new Uint8Array(512);
{
  const p = Array.from({ length: 256 }, (_, i) => i);
  let s = 7;
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
}
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const mixf = (a, b, t) => a + (b - a) * t;
const grad = (h, x, y, z) => {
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
    w,
  );
}

const smooth = (e0, e1, v) => {
  const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOutQuart = (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);

// The worn-tape timing shared with the tape layer: a 12 s loop drawn at 30 pictures a second.
export const tapeClock = (now) => {
  const phase = (now / 12000) % 1;
  return { phase, frame: Math.floor(phase * 360), band: 0.5 + 0.55 * Math.sin(phase * Math.PI * 2 + 0.6) };
};

export function initVoxels(root, H) {
  for (const box of $$('[data-xz-voxels]', root)) {
    if (ready(box, 'Voxels')) continue;
    const img = box.querySelector('img');
    if (!img) continue;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    const prog = gl && program(gl);
    if (!prog) continue; // No WebGL: the photo stays as it is.
    const portrait = box.getAttribute('data-xz-voxels') === 'portrait';
    const tape = box.classList.contains('xz-crt--tape');
    box.classList.add('xz-voxels', portrait ? 'xz-voxels--portrait' : 'xz-voxels--relief');
    canvas.className = 'xz-voxels__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    let grid = null;
    if (portrait) {
      grid = document.createElement('canvas');
      grid.className = 'xz-voxels__grid';
      grid.setAttribute('aria-hidden', 'true');
      img.after(grid);
      grid.after(canvas);
    } else img.after(canvas);
    const num = (name, fallback) => {
      const v = parseFloat(box.getAttribute(name));
      return Number.isFinite(v) ? v : fallback;
    };
    const loc = {};
    for (const a of ['h', 'c', 'o', 'v']) loc[a] = gl.getAttribLocation(prog, a);
    for (const u of ['uHalf', 'uRot', 'uPan', 'uTape', 'uP', 'uCell', 'uDpr', 'uMode', 'uBack', 'uThr', 'uZ0', 'uZ1', 'uShim', 'uGlow']) loc[u] = gl.getUniformLocation(prog, u);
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
    let U = 1; // Portrait: one unit of the reference scene, in pixels.
    let R = 1; // Portrait: reach of the pointer, in pixels.
    let z0 = 0;
    let z1 = 1;
    let reach = 0;
    let mx = 0; // Relief: cells beyond each side of the box, so the pan never opens an edge.
    let my = 0;
    let map = new Int32Array(0);
    let mask = null;
    let HX; // Home on screen, from the middle, in pixels.
    let HY;
    let HZ; // Portrait: depth in pixels. Relief: 1 / distance from the camera.
    let OX; // Portrait: offset in pixels. Relief: offset in world units.
    let OY;
    let OZ;
    let VX;
    let VY;
    let VZ;
    let LF; // Relief: life, 0 to 1. Portrait: fade-in left after a reset.
    let LM; // Portrait: how far this cube may be pushed. Relief: last speed.
    let EL; // Relief: how much bigger the grain grows when it is round.
    let dyn = new Float32Array(0);
    let lo = Infinity;
    let hi = -1;
    const active = new Set();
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
    let touch = false; // The relief follows a finger while it is down.
    let frame = 0;
    let last = 0;
    let clock = 0;
    let carry = 0;
    let seen = true;
    let reveal = portrait && !box.hasAttribute('data-xz-no-reveal') ? 0 : 1;
    let wave = null; // Portrait: the ring that runs out from where the pointer came in.
    // Relief: the scene's pan (world units), the pointer's ray and its speed, and the swirl's clock.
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
      cell = Math.max(3, num('data-xz-cell', portrait ? Math.min(10, Math.max(5, Math.round(Hh / 110))) : 4));
      mx = portrait ? 0 : Math.ceil((0.15 * Hh) / cell);
      my = portrait ? 0 : Math.ceil((0.075 * Hh) / cell);
      cols = Math.ceil(W / cell) + 2 * mx;
      rows = Math.ceil(Hh / cell) + 2 * my;
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true });
      // A relief fills the box like object-fit: cover; a portrait fits inside it, so a tall box never crops the head.
      const nw = img.naturalWidth;
      const nh = img.naturalHeight;
      const s = (portrait ? Math.min : Math.max)(cols / nw, rows / nh);
      o.fillRect(0, 0, cols, rows);
      o.drawImage(img, (cols - nw * s) / 2, (rows - nh * s) / 2, nw * s, nh * s);
      let data;
      try {
        data = o.getImageData(0, 0, cols, rows).data;
      } catch {
        return false; // A photo from another site without CORS: leave it plain.
      }
      const n = cols * rows;
      const L = new Float32Array(n);
      for (let i = 0; i < n; i++) L[i] = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
      const soft = blur(L, cols, rows, 2);
      const relief = num('data-xz-relief', 1);
      const depth = relief * Math.min(W, Hh) * 0.22;
      let dome = null;
      mask = null;
      if (portrait) {
        const th = num('data-xz-threshold', 0.1);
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
            // The middle of the subject comes forward, lit from the top left.
            z = depth * (0.8 * dome[i] + 0.2 * soft[i]);
            const gx = (dome[Math.min(i + 1, n - 1)] - dome[Math.max(i - 1, 0)]) * depth * 0.35;
            const gy = (dome[Math.min(i + cols, n - 1)] - dome[Math.max(i - cols, 0)]) * depth * 0.35;
            const nl = Math.hypot(gx, gy, cell);
            lit = 0.72 + 0.55 * Math.max(0, (gx * 0.45 + gy * 0.6 + cell * 0.66) / nl);
          } else {
            // Distance from the camera, as if it stood in a street or a corridor: 0.9 units at the edges, 6 down the
            // middle, a little nearer where it is bright.
            const near = 0.5 + (clamp01(1.25 * e + 0.2 * soft[i] - 0.1) - 0.5) * relief;
            z = 1 / Math.exp(Math.log(6) + near * Math.log(0.9 / 6));
          }
          z0 = Math.min(z0, z);
          z1 = Math.max(z1, z);
          map[i] = homes.length / 6;
          homes.push(hx, hy, z, Math.min(1, (data[i * 4] / 255) * lit), Math.min(1, (data[i * 4 + 1] / 255) * lit), Math.min(1, (data[i * 4 + 2] / 255) * lit));
        }
      }
      count = homes.length / 6;
      P = Math.max(W, Hh) * 1.6;
      U = Hh * 0.14;
      R = num('data-xz-radius', 1.1 * U);
      reach = portrait ? depth * 0.3 + cell * 2 : 0.16 * Hh + cell * 2;
      gl.bindBuffer(gl.ARRAY_BUFFER, still);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(homes), gl.STATIC_DRAW);
      HX = new Float32Array(count);
      HY = new Float32Array(count);
      HZ = new Float32Array(count);
      for (let i = 0; i < count; i++) (HX[i] = homes[i * 6]), (HY[i] = homes[i * 6 + 1]), (HZ[i] = homes[i * 6 + 2]);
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
        // A splat is long and thin at rest; made round at speed it keeps its size, so it grows: 2 to 8 times.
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

    // The curved grid behind a portrait: squares that split into smaller ones where the outline crosses them.
    function drawGrid() {
      grid.width = Math.round(W * 1.06 * dpr);
      grid.height = Math.round(Hh * 1.06 * dpr);
      const g = grid.getContext('2d');
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.strokeStyle = 'rgba(255,255,255,0.55)';
      g.lineWidth = 1;
      const size = num('data-xz-grid', 48);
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
        const step = Math.max(1, Math.floor(s / cell / 3));
        for (let y = Math.max(0, Math.floor(y0 / cell)); y < Math.min(rows, Math.ceil((y0 + s) / cell)); y += step) {
          for (let x = Math.max(0, Math.floor(x0 / cell)); x < Math.min(cols, Math.ceil((x0 + s) / cell)); x += step) {
            all++;
            on += mask[y * cols + x];
          }
        }
        return all ? on / all : 0;
      };
      const square = (x0, y0, s) => {
        const pts = [];
        for (let k = 0; k <= 4; k++) pts.push(bend(x0 + (s * k) / 4, y0));
        for (let k = 1; k <= 4; k++) pts.push(bend(x0 + s, y0 + (s * k) / 4));
        for (let k = 1; k <= 4; k++) pts.push(bend(x0 + s - (s * k) / 4, y0 + s));
        for (let k = 1; k <= 4; k++) pts.push(bend(x0, y0 + s - (s * k) / 4));
        g.moveTo(pts[0][0], pts[0][1]);
        for (const [x, y] of pts) g.lineTo(x, y);
      };
      const split = (x0, y0, s, depth) => {
        const c = cover(x0, y0, s);
        if (c > 0.97) return; // Behind the subject: unseen.
        if (c > 0.02 && depth < 3 && s > 6) {
          const half = s / 2;
          split(x0, y0, half, depth + 1);
          split(x0 + half, y0, half, depth + 1);
          split(x0, y0 + half, half, depth + 1);
          split(x0 + half, y0 + half, half, depth + 1);
        } else square(x0, y0, s);
      };
      g.beginPath();
      const sx = ((W / 2) % size) - size;
      const sy = ((Hh / 2) % size) - size;
      for (let y = sy; y < Hh; y += size) for (let x = sx; x < W; x += size) split(x, y, size, 0);
      g.stroke();
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    // Portrait: where a cube is on screen now, with the view turned.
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
    // Every cell within r of (x, y) on screen, found by its home plus the furthest the view can move it.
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

    // Portrait, one fixed step: the moving pointer pushes the cubes near it along its path, harder the faster it
    // goes (up to two units a second). A cube is pulled back home and slowed, so a slow pointer carries a shimmering
    // disc of cubes with it; one pushed past its own limit starts again at home and fades in, so a fast sweep leaves
    // a short burst of streaks and the picture closes behind it. Speeds are in pixels per second.
    function stepPortrait(push) {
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
      // The ring: 18 units across in 1.5 s (easing out), 2.3 units deep, pushing the cubes it passes outwards.
      if (wave) {
        const front = (1 - (1 - wave.t) * (1 - wave.t)) * 18 * U;
        const g = (1 - wave.t) * 0.015 * U * 40 * STEP * push;
        near(wave.x, wave.y, front + 2.3 * U, (i, d, sx, sy) => {
          const f = smooth(2.3 * U, 0, Math.abs(d - front)) * g;
          if (f <= 0 || !d) return;
          VX[i] += ((sx - wave.x) / d) * f;
          VY[i] += ((sy - wave.y) / d) * f;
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
    }

    // Relief, one picture's worth of time, in world units with the camera at the origin looking along z. The scene
    // is panned by (panX, panY), so in scene space the camera sits at (-panX, -panY, 0).
    function stepRelief(dt, push) {
      const f = Hh / (2 * TAN);
      // How wide the pointer's cone is: 0.42 of half the view, 0.252 for a finger, or data-xz-radius in pixels.
      const cone = (num('data-xz-radius', 0) / (Hh / 2) || (touch ? 0.252 : 0.42)) * TAN;
      let ux = 0;
      let uy = 0;
      let uz = 0;
      if (inside) {
        const qx = (tx - W / 2) / f;
        const qy = (ty - Hh / 2) / f;
        const l = Math.hypot(qx, qy, 1);
        // How fast the pointer's ray turns: it carries the dust at every depth.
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
        const x0 = (HX[i] * z0r) / f;
        const y0 = (HY[i] * z0r) / f;
        let x = x0 + OX[i];
        let y = y0 + OY[i];
        let z = z0r + OZ[i];
        const was = LM[i];
        const l = LF[i];
        // Resting, in its normal life and out of the cone: nothing to do.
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
        let mx = VX[i];
        let my = VY[i];
        let mz = VZ[i];
        for (let s = 0; s < steps; s++) {
          const k = cone1(x, y, z) * push;
          // Towards the camera's axis, a constant pull once it is further than 0.48.
          const rx = cx - x;
          const ry = cy - y;
          const pull = (7.9 * k) / Math.max(Math.hypot(rx, ry), 0.48);
          // Carried by the pointer, at the speed its ray sweeps at this depth.
          const wind = Math.max((x - cx) * dirX + (y - cy) * dirY + z * dirZ, 0) * k * 8.1;
          ax = rx * pull + ux * wind + (ny * mz - nz * my) * 11.5 - mx * 2.5;
          ay = ry * pull + uy * wind + (nz * mx - nx * mz) * 11.5 - my * 2.5;
          az = uz * wind + (nx * my - ny * mx) * 11.5 - mz * 2.5;
          mx += ax * h;
          my += ay * h;
          mz += az * h;
          x += mx * h;
          y += my * h;
          z += mz * h;
        }
        const speed = Math.hypot(mx, my, mz);
        const away = Math.hypot(x - x0, y - y0, z - z0r);
        // Fading out once a unit from home, behind the camera, or slowing below 0.1 a second away from home.
        const stop = speed < 0.1 && speed < was && away > 0.001;
        const next = l >= 0.95 || away >= 0.95 || z < 0.3 || stop ? Math.max(l, 0.95) + life : l;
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
        if (speed < 0.001 && cone1(x, y, z) === 0) {
          // Stopped where it is; one that stopped at home is simply home again.
          VX[i] = VY[i] = VZ[i] = 0;
          LM[i] = 0;
          if (away < 0.001) OX[i] = OY[i] = OZ[i] = 0;
        } else {
          VX[i] = mx;
          VY[i] = my;
          VZ[i] = mz;
          LM[i] = speed;
        }
      }
    }

    function step(now) {
      frame = 0;
      if (!count) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      clock += dt;
      const on = H.motionOn();
      const push = num('data-xz-push', 1);
      // The first time a portrait shows, it builds from the nearest point back over three seconds.
      if (reveal < 1) reveal = on && seen ? Math.min(1, reveal + dt / 3) : on ? reveal : 1;
      let ay = 0;
      let ap = 0;
      if (portrait) {
        // The view turns towards the pointer and drifts a little on its own.
        ay = (inside ? aimYaw : 0) + (on ? Math.sin(clock * 0.5) * 0.035 : 0);
        ap = (inside ? aimPitch : 0) + (on ? Math.sin(clock * 0.37) * 0.02 : 0);
        const k = 1 - Math.exp(-4 * dt);
        yaw += (ay - yaw) * k;
        pitch += (ap - pitch) * k;
        grid.style.transform = `translate3d(${(-yaw * W * 0.06).toFixed(2)}px, ${(pitch * Hh * 0.06).toFixed(2)}px, 0)`;
        // A smoothed pointer whose speed fades when it stops.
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
        // The scene pans against the pointer: 0.15 units across, 0.075 up and down, easing in at 5 a second.
        const k = 1 - Math.exp(-5 * dt);
        const pan = num('data-xz-pan', 1);
        panX += (aimX * pan - panX) * k;
        panY += (aimY * pan - panY) * k;
        stepRelief(dt, push);
      }
      // Hand the moved cells to the GPU, and let settled ones go.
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
          // Where the grain is on screen now, against where the shader draws its home, and how big and bright.
          const z0r = 1 / HZ[i];
          const z = Math.max(z0r + OZ[i], 0.3);
          const x = (HX[i] * z0r) / f + OX[i];
          const y = (HY[i] * z0r) / f + OY[i];
          const speed = LM[i];
          const round = smooth(0.1, 2, speed);
          dyn[b] = (f * (x + panX)) / z - HX[i] - f * panX * HZ[i];
          dyn[b + 1] = (f * (y + panY)) / z - HY[i] - f * panY * HZ[i];
          dyn[b + 2] = Math.min((z0r / Math.max(z, 0.6)) * (1 + (EL[i] - 1) * round), 16) - 1;
          dyn[b + 3] = smooth(0, 0.05, l) * (1 - smooth(0.95, 1, l));
          dyn[b + 4] = Math.pow(speed + 1, 1 / 2.4);
          dyn[b + 5] = 0;
          dyn[b + 6] = round;
        }
        mark(i);
      }
      draw();
      const settling = portrait ? Math.abs(ay - yaw) + Math.abs(ap - pitch) > 1e-4 : Math.abs(aimX - panX) + Math.abs(aimY - panY) > 1e-4;
      if (settling || active.size || wave || reveal < 1 || inside || (on && seen && (portrait || tape))) request();
    }

    function draw() {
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
      gl.uniform1f(loc.uShim, num('data-xz-shimmer', 1));
      gl.uniform1f(loc.uThr, reveal < 1 ? 1.05 - easeInOutQuart(reveal) * 1.15 : -1);
      gl.uniform1f(loc.uZ0, z0);
      gl.uniform1f(loc.uZ1, z1);
      // Worn tape: every line shifts a little, and the lines in the tracking band that drifts up and down shift a lot.
      const t = tapeClock(performance.now());
      gl.uniform4f(loc.uTape, t.band, tape && H.motionOn() ? 1 : 0, t.frame, t.phase * Math.PI * 8);
      gl.bindBuffer(gl.ARRAY_BUFFER, still);
      gl.enableVertexAttribArray(loc.h);
      gl.vertexAttribPointer(loc.h, 3, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(loc.c);
      gl.vertexAttribPointer(loc.c, 3, gl.FLOAT, false, 24, 12);
      // A still layer behind, so the dust and the launched cubes leave a darker picture, not a hole.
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
      // Bloom: dust brighter than 1 (fast dust is up to twice as bright) glows, added on top, while dust is moving.
      if (!portrait && active.size) {
        gl.disable(gl.DEPTH_TEST);
        gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
        gl.uniform1f(loc.uGlow, 1);
        gl.drawArrays(gl.POINTS, 0, count);
        gl.uniform1f(loc.uGlow, 0);
      }
    }

    const build = () => {
      if (sample()) {
        box.classList.add('is-ready');
        if (!H.motionOn()) reveal = 1;
        request();
      }
    };
    const begin = () => {
      build();
      if (typeof ResizeObserver === 'function') {
        let size = '';
        new ResizeObserver(() => {
          const s = `${box.clientWidth}x${box.clientHeight}`;
          if (s !== size) {
            size = s;
            build();
          }
        }).observe(box);
      }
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
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      const tilt = (num('data-xz-tilt', 9) * Math.PI) / 180;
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
        // Coming into a portrait that is half built or more sends one ring outwards.
        if (portrait && reveal >= 0.5 && !box.hasAttribute('data-xz-no-wave')) wave = { x: tx, y: ty, t: 0 };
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
    // Mouse and pen as they move; a finger only on the relief, while it is down.
    const can = (e) => H.motionOn() && count && (e.pointerType !== 'touch' || (!portrait && touch));
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || portrait || !H.motionOn() || !count) return;
      touch = true;
      go(e);
    });
    box.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'touch') touch = false;
      if (can(e)) go(e);
    });
    box.addEventListener('pointerleave', stop);
    for (const type of ['pointerup', 'pointercancel']) {
      box.addEventListener(type, (e) => {
        if (e.pointerType === 'touch') stop();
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
      if (grid) grid.style.transform = '';
      draw();
    });
  }
}
