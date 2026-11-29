// Voxel picture: a photo rebuilt in depth from thousands of small shaded beads (relief) or cubes (portrait), drawn
// on the GPU. The depth comes from the photo itself: brighter and nearer the edges comes forward in a relief; in a
// portrait the subject is cut from a dark background and rounded like a head. The view turns a little with the
// pointer. Moving the pointer throws the beads near it along its path and towards the viewer, stretched with their
// speed and tinted like oil on water; they slow down and settle home, and one thrown too far starts again at home
// and fades back in. Entering sends one ring outwards. A portrait stands in front of a curved grid that breaks into
// smaller squares around its outline, and drifts a little on its own. Mouse and pen only; still with less motion.
import { $$, ready, finePointer } from '../shared.js';

const VS = `attribute vec3 h;attribute vec3 c;attribute vec4 o;attribute vec2 v;
uniform vec2 uHalf,uRot;uniform float uP,uCell,uDpr,uSize;
varying vec3 vC;varying float vA,vS,vM;varying vec2 vD;
void main(){vec3 p=h+o.xyz;float cy=cos(uRot.x),sy=sin(uRot.x),cx=cos(uRot.y),sx=sin(uRot.y);
p=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);p=vec3(p.x,p.y*cx-p.z*sx,p.y*sx+p.z*cx);
float s=uP/max(uP-p.z,1.),sp=length(v);vS=1.+min(1.4,sp/260.);vD=sp>.01?v/sp:vec2(1.,0.);
vC=c;vA=o.w;vM=clamp(length(o.xyz)/(uCell*3.),0.,1.);
gl_Position=vec4(p.x*s/uHalf.x,-p.y*s/uHalf.y,-p.z/(uP*2.),1.);gl_PointSize=uCell*s*uDpr*uSize*vS;}`;
const FS = `precision mediump float;uniform float uCube,uIri;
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
    box.classList.add('xz-voxels');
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
    for (const u of ['uHalf', 'uRot', 'uP', 'uCell', 'uDpr', 'uSize', 'uCube', 'uIri']) loc[u] = gl.getUniformLocation(prog, u);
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
      cell = Math.max(4, num('data-xz-cell', 6));
      cols = Math.ceil(W / cell);
      rows = Math.ceil(Hh / cell);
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
      const depth = num('data-xz-relief', 1) * Math.min(W, Hh) * 0.22;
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
      for (let i = 0; i < count; i++) (HX[i] = homes[i * 6]), (HY[i] = homes[i * 6 + 1]), (HZ[i] = homes[i * 6 + 2]);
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

    // The curved grid behind a portrait: squares that split into smaller ones where the outline crosses them.
    function drawGrid() {
      grid.width = Math.round(W * 1.06 * dpr);
      grid.height = Math.round(Hh * 1.06 * dpr);
      const g = grid.getContext('2d');
      const gw = W * 1.06;
      const gh = Hh * 1.06;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, gw, gh);
      g.strokeStyle = 'rgba(255,255,255,0.4)';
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
        for (let y = Math.floor(y0 / cell); y < Math.min(rows, Math.ceil((y0 + s) / cell)); y += step) {
          for (let x = Math.floor(x0 / cell); x < Math.min(cols, Math.ceil((x0 + s) / cell)); x += step) {
            if (x < 0 || y < 0) continue;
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
    const smooth = (e0, e1, v) => {
      const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };
    // Where a bead is on screen now, with the view turned.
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

    function step(now) {
      frame = 0;
      if (!count) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      clock += dt;
      const R = num('data-xz-radius', 110);
      const push = num('data-xz-push', 1);
      const on = H.motionOn();
      // The view turns towards the pointer; a portrait also drifts a little on its own.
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
        // Throw the beads near the pointer along its path and towards the viewer, harder the faster it moves.
        if (speed > 1) {
          const gain = smooth(0, 60, speed) * Math.min(speed, 2400) * 1.6 * push * dt * 6;
          near(px, py, R, (i, d) => {
            // Each bead has its own strength and angle, so they scatter instead of sliding as a sheet.
            const f = smooth(R, 0, d) * gain * (0.35 + RN[i]);
            const a = Math.atan2(vy, vx) + (RN[(i * 7) % count] - 0.5) * 1.4;
            VX[i] += Math.cos(a) * f * 0.7;
            VY[i] += Math.sin(a) * f * 0.7;
            VZ[i] += f * (0.4 + RN[i]);
            active.add(i);
          });
        }
      }
      // One ring that runs outwards from where the pointer came in.
      if (wave) {
        wave.t += dt / 1.5;
        if (wave.t >= 1) wave = null;
        else {
          const front = (1 - (1 - wave.t) * (1 - wave.t)) * Math.max(W, Hh) * 0.9;
          near(wave.x, wave.y, front + cell * 2, (i, d, dx, dy) => {
            const f = smooth(cell * 2, 0, Math.abs(d - front)) * (1 - wave.t) * (portrait ? 35 : 70) * dt * 6;
            if (f <= 0) return;
            VX[i] += (dx / (d || 1)) * f;
            VY[i] += (dy / (d || 1)) * f;
            VZ[i] += f * 0.8;
            active.add(i);
          });
        }
      }
      // Move, slow and settle every thrown bead; one thrown too far starts again at home and fades in.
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
      if (turning || active.size || wave || (inside && Math.hypot(vx, vy) > 1) || (portrait && on && seen)) request();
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
      gl.uniform2f(loc.uHalf, W / 2, Hh / 2);
      gl.uniform2f(loc.uRot, yaw, pitch);
      gl.uniform1f(loc.uP, P);
      gl.uniform1f(loc.uCell, cell);
      gl.uniform1f(loc.uDpr, dpr);
      gl.uniform1f(loc.uSize, portrait ? 1 : 1.3);
      gl.uniform1f(loc.uCube, portrait ? 1 : 0);
      gl.uniform1f(loc.uIri, num('data-xz-shimmer', portrait ? 0.7 : 0.35));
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
    }

    const build = () => {
      if (sample()) {
        box.classList.add('is-ready');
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
      const tilt = (num('data-xz-tilt', portrait ? 9 : 6) * Math.PI) / 180;
      aimYaw = (tx / W - 0.5) * 2 * tilt;
      aimPitch = -(ty / Hh - 0.5) * 2 * tilt;
    };
    const can = (e) => e.pointerType !== 'touch' && finePointer() && H.motionOn() && count;
    box.addEventListener('pointerenter', (e) => {
      if (!can(e)) return;
      aim(e);
      px = lx = tx;
      py = ly = ty;
      inside = true;
      if (!box.hasAttribute('data-xz-no-wave')) wave = { x: tx, y: ty, t: 0 };
      request();
    });
    box.addEventListener('pointermove', (e) => {
      if (!can(e)) return;
      aim(e);
      if (!inside) {
        inside = true;
        px = lx = tx;
        py = ly = ty;
      }
      request();
    });
    box.addEventListener('pointerleave', () => {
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
      if (grid) grid.style.transform = '';
      draw();
    });
  }
}
