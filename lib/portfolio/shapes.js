import { H, ab, mx, mn, N, G, rnd, box, box2, cylY, cap, ext, rot2, fract, sstep, vh3, vnoise, fbm } from '@/lib/portfolio/math';

// one point per surface voxel, so the visible skin is evenly covered with no gaps
function sample(sdf, b) {
  const out = new Float32Array(N*3), nrm = new Float32Array(N*3); out.nrm = nrm;
  const pts = [];
  for (let x = -b[0]; x <= b[0]; x += G) for (let y = -b[1]; y <= b[1]; y += G) for (let z = -b[2]; z <= b[2]; z += G) {
    // jitter inside the voxel so the points never line up into a lattice that beats against the stitch grid
    const jx = x + (rnd() - 0.5)*G, jy = y + (rnd() - 0.5)*G, jz = z + (rnd() - 0.5)*G, d = sdf(jx, jy, jz); if (d < 0 && d > -G*1.1) pts.push(jx, jy, jz);
  }
  const cnt = pts.length/3, idx = Array.from({ length: cnt }, (_, i) => i);
  for (let i = cnt - 1; i > 0; i--) { const j = Math.floor(rnd()*(i+1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  for (let i = 0; i < N; i++) {
    const k = idx[i % mx(cnt, 1)]*3, x = pts[k], y = pts[k+1], z = pts[k+2];
    out[i*3] = x; out[i*3+1] = y; out[i*3+2] = z;
    const e = 0.02, nx = sdf(x+e,y,z) - sdf(x-e,y,z), ny = sdf(x,y+e,z) - sdf(x,y-e,z), nz = sdf(x,y,z+e) - sdf(x,y,z-e), l = H(nx, ny, nz) || 1;
    nrm[i*3] = nx/l; nrm[i*3+1] = ny/l; nrm[i*3+2] = nz/l;
  }
  return out;
}
const planes = [];
for (let i = 0; i < 18; i++) { const u = rnd()*2-1, a = rnd()*Math.PI*2, s = Math.sqrt(1-u*u); planes.push([s*Math.cos(a), u, s*Math.sin(a), 1.35 + rnd()*0.8]); }


// ---------- shapes ----------
export const shapes = {
  rock: () => sample((x,y,z) => {
    const px = x*0.82, py = y*1.12 + x*0.25, pz = z*1.35;
    let d = -1e9; for (const p of planes) d = mx(d, p[0]*px + p[1]*py + p[2]*pz - p[3]);
    return d + fbm(x*0.9+3.1, y*0.9, z*0.9)*0.55 + mx(0, vnoise(x*3, y*3, z*3))*0.18;
  }, [3.0,2.8,2.2], 0.45),
  // Resonance: two robots (sphere head with a round screen on a dome-topped base), turned toward each other
  robots: () => sample((x,y,z) => {
    const bot = (cx, face) => {
      const [u, w] = rot2(x - cx, z, face), v = y;
      const head = mx(H(u, v-0.45, w) - 0.95, w - 0.55);
      const screen = mx(H(u, v-0.45) - 0.66, -(w - 0.5));
      const bezel = mx(H(u, v-0.45) - 0.78, ab(w - 0.55) - 0.05);
      const base = mn(cylY(u, v+1.02, w, 0.52, 0.52), H(u, v+0.5, w) - 0.52);
      const plate = cylY(u, v+1.5, w, 0.54, 0.05);
      return mn(mx(head, -screen), bezel, base, plate);
    };
    return mn(bot(-1.2, 0.35), bot(1.2, -0.35));
  }, [2.3,1.85,1.0], 0.3),
  // LG: a phone, slightly tilted, screen facing out
  phone: () => sample((x,y,z) => mn(phoneSdf(x, y, z), H(x - 1.05, y - 0.1, z - 0.15) - 0.82), [2.1,2.0,1.1], 0.3),
  // DoongSil: the rest pod ride, a narrow rounded top over a wide rounded base
  pod: () => sample((x,y,z) => {
    const top = box(x + 0.1, y - 0.55, z, 0.7, 0.75, 0.62) - 0.42;
    const low = box(x, y + 0.75, z, 1.2, 0.42, 0.78) - 0.48;
    const k = 0.45, hh = mn(mx(0.5 + 0.5*(low - top)/k, 0), 1), body = low + (top - low)*hh - k*hh*(1 - hh);
    const door = mx(box2(x + 0.3, y - 0.05, 0.3, 1.1) - 0.08, -(z - 1.02));
    return mx(body, -door);
  }, [2.0,2.0,1.4], 0.3),
  // Nudge Mute: tall black device, slanted back, plinth and a side lever
  nudge: () => sample((x,y,z) => {
    const [u, w] = rot2(x, z, -0.62);
    const yb = y + 1.3, depth = yb < 2.55 ? 1.05 - yb*0.27 : 0.55;
    const body = mx(ab(u) - 0.8, y - 1.85, -(y + 1.3), w - 0.45, -(w - 0.45 + depth));
    const cap = mx(ab(u) - 0.8, ab(y - 1.55) - 0.3, w - 0.45, -(w - 0.45 + 0.6));
    const screen = mx(ab(u) - 0.66, ab(y - 0.3) - 1.4, -(w - 0.38));
    const plinth = mx(ab(u) - 0.72, ab(y + 1.48) - 0.18, w - 0.3, -(w + 0.72));
    const hole = mn(H(u, y - 0.25) - 0.2, mx(ab(u) - 0.05, ab(y + 0.05) - 0.25));
    const holeCut = mx(hole, w - 0.2);
    const pin = mx(H(y + 1.18, w + 0.25) - 0.05, ab(u - 0.92) - 0.14);
    return mn(mx(mn(body, cap), -screen, -holeCut), plinth, pin);
  }, [1.3,2.1,1.3], 0.26),
  // Closie: T-shirt on a hanger
  shirt: () => sample((x,y,z) => {
    const v = y + 0.35;
    const torso = box2(x, v+0.5, 0.82, 1.1) - 0.05;
    const sl = s => { const [a,b] = rot2(x - s*1.02, v-0.2, s*0.8); return box2(a, b, 0.32, 0.55) - 0.05; };
    let d = mn(torso, sl(1), sl(-1));
    d = mx(d, ab(x)*0.38 + v - 0.72);
    d = mx(d, -(H(x, v-0.72) - 0.32));
    const shirt = ext(d, z - 0.08*Math.sin(x*2.2 + v*1.4), 0.1);
    const bar = mn(cap(x,v,z, 0,0.98, -1.15,0.42, 0.06), cap(x,v,z, 0,0.98, 1.15,0.42, 0.06));
    const ring = H(ab(H(x-0.17, v-1.32) - 0.19), z) - 0.06;
    const hook = mn(cap(x,v,z, 0,0.95, 0,1.2, 0.06), mx(ring, -mx(v-1.32, 0.17-x)));
    return mn(shirt, bar, hook);
  }, [2.0,2.2,0.4], 0.3)
};

// Closie: the logo, extruded, keeping its own colours
// every object gets the same footprint so projects feel like one set
export function normalize(pos, fit = 3.3) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let i = 0; i < N; i++) { const x = pos[i*3], y = pos[i*3+1]; x0 = mn(x0, x); x1 = mx(x1, x); y0 = mn(y0, y); y1 = mx(y1, y); }
  const k = mn(fit/(y1 - y0), fit*1.25/(x1 - x0)), ox = (x0 + x1)/2, oy = (y0 + y1)/2;
  for (let i = 0; i < N; i++) { pos[i*3] = (pos[i*3] - ox)*k; pos[i*3+1] = (pos[i*3+1] - oy)*k; pos[i*3+2] *= k; }
  return pos;
}
// Nudge Mute: points sampled from the real CAD model (STL), screen facing the viewer
export function meshShape(st, done) {
  fetch(st.mesh).then(r => r.json()).then(j => {
    const bin = atob(j.b64), buf = new Uint8Array(bin.length).map((_, i) => bin.charCodeAt(i)).buffer;
    const M = j.n, q = new Int16Array(buf, 0, M*3), nq = new Int8Array(buf, M*6, M*3);
    const pos = new Float32Array(N*3), nrm = new Float32Array(N*3); pos.nrm = nrm;
    for (let i = 0; i < N*3; i++) { const k = i % (M*3); pos[i] = q[k]/8000; nrm[i] = nq[k]/127; }
    const ck = new Int32Array(N).fill(-1);
    for (let i = 0; i < N; i++) {
      const x = pos[i*3], y = pos[i*3+1];
      if (nrm[i*3+2] > 0.85 && ab(x) < 0.6 && y > -1.12 && y < 1.42) { ck.front = ck.front || []; ck.front.push(i, x, (y + 1.12)/2.54); }
    }
    nudgeLive(ck, 0);
    st.ck = ck; st.pos = normalize(pos); done();
  }).catch(() => { st.pos = shapes[st.k](); st.ck = nudgeCk(st.pos); normalize(st.pos); done(); });
}
export function logoShape(st, done) {
  const im = new Image();
  im.onload = () => {
    const w = 380, h = Math.round(w*im.height/im.width), c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, px = [];
    for (let i = 0; i < w*h; i++) if (d[i*4+3] > 140) px.push(i);
    const pos = new Float32Array(N*3), ck = new Int32Array(N), s = 4.6/w;
    for (let n = 0; n < N; n++) {
      const i = px[Math.floor(rnd()*px.length)], X = i % w, Y = (i/w)|0;
      pos[n*3] = (X - w/2 + rnd() - 0.5)*s; pos[n*3+1] = (h/2 - Y + rnd() - 0.5)*s + 0.2; pos[n*3+2] = (rnd()*2-1)*0.06;
      ck[n] = (d[i*4] >> 4) << 8 | (d[i*4+1] >> 4) << 4 | (d[i*4+2] >> 4);
    }
    const nrm = new Float32Array(N*3); for (let n = 0; n < N; n++) nrm[n*3+2] = pos[n*3+2] >= 0 ? 1 : -1; pos.nrm = nrm;
    st.ck = ck; st.pos = normalize(pos); done();
  };
  im.src = st.logo;
}

export function robotCk(pos) {
  const ck = new Int32Array(N).fill(-1);
  for (let i = 0; i < N; i++) {
    const x = pos[i*3], y = pos[i*3+1], z = pos[i*3+2], L = x < 0;
    const [u, w] = rot2(x - (L ? -1.2 : 1.2), z, L ? 0.35 : -0.35);
    const body = L ? 0xA98 : 0xC63;
    if (y > -0.5 && w > 0.42) {
      const r = H(u, y - 0.45), sv = (y - 0.45)/1.32, uu = u/1.32;
      if (r < 0.66) {
        const pill = (cx, cy, hw) => box2(uu - cx, sv - cy, hw, 0.05) < 0.03;
        if (pill(0.13, 0.07, 0.2) || pill(-0.14, -0.1, 0.22)) ck[i] = L ? 0xB45 : 0xB54;
        else if ((ab(sv - 0.07) < 0.03 && uu > -0.42 && uu < -0.12) || (ab(sv + 0.1) < 0.03 && uu > 0.13 && uu < 0.42) || (ab(sv - 0.38) < 0.025 && ab(uu) < 0.07)) ck[i] = 0x433;
        else { const b = Math.exp(-((uu + 0.15)**2 + (sv - 0.15)**2)*6); ck[i] = L ? (b > 0.5 ? 0xFDD : uu > 0.1 ? 0xE66 : 0xF9A) : (b > 0.5 ? 0xFEC : uu > 0.1 ? 0xF96 : 0xFB8); }
      } else ck[i] = r < 0.8 ? 0x111 : body;
    } else ck[i] = ab(y + 1.44) < 0.04 ? 0x322 : body;
  }
  return ck;
}
export function podCk(pos) {
  const ck = new Int32Array(N).fill(-1);
  for (let i = 0; i < N; i++) {
    const x = pos[i*3], y = pos[i*3+1], z = pos[i*3+2];
    if (z < 0.85) continue;
    if (ab(x + 0.3) < 0.3 && ab(y - 0.05) < 1.1) ck[i] = fract((x + 0.6)*11) < 0.5 ? 0x334 : 0x9AB;
    else if (x > 0.15 && x < 1.2 && y < -0.95 && y > -1.2) ck[i] = fract((y + 1.2)*14) < 0.5 ? 0x333 : -1;
  }
  return ck;
}
export function nudgeCk(pos) {
  const ck = new Int32Array(N).fill(-1);
  for (let i = 0; i < N; i++) {
    const [u, w] = rot2(pos[i*3], pos[i*3+2], -0.62), y = pos[i*3+1];
    if (w < 0.3 || ab(u) > 0.64 || y < -1.08 || y > 1.68) continue;
    const t = (y + 1.08)/2.76;
    ck.front = ck.front || []; ck.front.push(i, u, t);
  }
  nudgeLive(ck, 0);
  return ck;
}
// the screen of the left device: light pooled at the bottom, sloshing side to side
export function nudgeLive(ck, time) {
  const f = ck.front; if (!f) return;
  for (let n = 0; n < f.length; n += 3) {
    const i = f[n], u = f[n+1], t = f[n+2];
    const lvl = 0.32 + 0.09*Math.sin(time*1.1)*u + 0.03*Math.sin(u*6 + time*2.4);
    ck[i] = t < lvl - 0.06 ? 0xF71 : t < lvl ? 0xFFE : t < 0.6 ? 0x423 : 0x212;
  }
}
export const phoneSdf = (x, y, z) => {
  const s = 0.72, [u, v] = rot2((x + 1.0)/s, y/s, 0.3), w = z/s;
  const body = ext(box2(u, v, 0.86, 1.8) - 0.22, w, 0.12);
  const screen = mx(box2(u, v, 0.78, 1.72) - 0.16, -(w - 0.07));
  const hole = H(u, v - 1.58, w - 0.1) - 0.07;
  return mx(body, -screen, -hole)*s;
};
// LG blobs: the points beside the phone gather into one light and split into several, then gather again
export function blobInit(st) {
  const pos = st.pos, nr = pos.nrm, idx = [];
  for (let i = 0; i < N; i++) if (st.isBlob[i]) idx.push(i);
  let cx = 0, cy = 0, cz = 0; idx.forEach(i => { cx += pos[i*3]; cy += pos[i*3+1]; cz += pos[i*3+2]; }); cx /= idx.length; cy /= idx.length; cz /= idx.length;
  let r = 0; const dir = new Float32Array(idx.length*3), grp = new Uint8Array(idx.length);
  idx.forEach((i, n) => { const dx = pos[i*3] - cx, dy = pos[i*3+1] - cy, dz = pos[i*3+2] - cz, l = H(dx, dy, dz) || 1; r += l; dir[n*3] = dx/l; dir[n*3+1] = dy/l; dir[n*3+2] = dz/l; grp[n] = Math.floor(rnd()*4); });
  st.blob = { idx: Int32Array.from(idx), dir, grp, c: [cx, cy, cz], r: r/idx.length };
}
export const BLOB_OFF = [[-0.35, 1.25, 0.2], [0.75, 0.55, -0.2], [0.6, -0.7, 0.25], [-0.3, -1.25, -0.1]];
export function lgLive(st, t, to) {
  const b = st.blob; if (!b) return;
  const ph = (t % 9)/9, m = sstep(mn(1, mx(0, ph < 0.5 ? (ph - 0.12)/0.3 : 1 - (ph - 0.62)/0.3)));
  const pos = st.pos, nr = pos.nrm, R0 = b.r, R1 = b.r*0.42;
  for (let n = 0; n < b.idx.length; n++) {
    const i = b.idx[n], g = b.grp[n], o = BLOB_OFF[g], wob = Math.sin(t*1.3 + g*1.7)*0.06;
    const cx = b.c[0] + o[0]*R0*m + wob, cy = b.c[1] + o[1]*R0*m + Math.cos(t*1.1 + g)*0.05, cz = b.c[2] + o[2]*R0*m;
    const rr = (R0 + (R1 - R0)*m)*(1 + 0.04*Math.sin(t*2 + n*0.01));
    const j = i*3, x = cx + b.dir[n*3]*rr, y = cy + b.dir[n*3+1]*rr, z = cz + b.dir[n*3+2]*rr;
    pos[j] = x; pos[j+1] = y; pos[j+2] = z; nr[j] = b.dir[n*3]; nr[j+1] = b.dir[n*3+1]; nr[j+2] = b.dir[n*3+2];
    if (to) { to[j] = x; to[j+1] = y; to[j+2] = z; }
  }
}
export function phoneCk(pos, st) {
  const ck = new Int32Array(N).fill(-1), isBlob = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const x = pos[i*3], y = pos[i*3+1], z = pos[i*3+2];
    if (phoneSdf(x, y, z) > 0.04) { isBlob[i] = 1; const f = vh3(Math.round(x*4), Math.round(y*4), Math.round(z*4)); ck[i] = f < 0.4 ? 0xFCE : f < 0.75 ? 0xF9C : 0xE6A; continue; }
    const [u, v] = rot2((x + 1.0)/0.72, y/0.72, 0.3), d = H(u, v + 0.15);
    if (z > 0.02 && d < 0.6) { const f = mn(1, d/0.6 + 0.25*Math.sin(u*4)); ck[i] = f < 0.55 ? 0xE7A : f < 0.85 ? 0xC6A : 0x8CB; }
  }
  if (st) st.isBlob = isBlob;
  return ck;
}
