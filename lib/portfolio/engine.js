import { projects } from '@/data/projects';
import { RES, DST } from '@/data/content';
import { CONCEPT } from '@/data/concept';
import { H, ab, mx, mn, N, rnd, fract, sstep } from '@/lib/portfolio/math';
import { shapes, normalize, meshShape, logoShape, robotCk, podCk, nudgeCk, nudgeLive, phoneCk, blobInit, lgLive } from '@/lib/portfolio/shapes';
import { scenes, SC, ZM } from '@/lib/portfolio/scenes';
import { esc } from '@/lib/portfolio/html';
import { PAGESETS, coverSection, endSection, conceptLayer, cvHtml } from '@/lib/portfolio/templates';

export function initPortfolio() {

const P = projects;

// project colour, eased between projects
const hex = c => [1,3,5].map(i => parseInt(c.slice(i, i+2), 16));
const tone = hex(P[0].col), toneT = hex(P[0].col), ink = hex(P[0].dot), inkT = ink.slice();
const dark = (c, k) => `rgb(${c.map(v => Math.round(v*k)).join(',')})`;
const rgb = (c, k = 0) => `rgb(${c.map(v => Math.round(v + (255 - v)*k)).join(',')})`;

// stitch blues, palest to deepest
const BLUES = ['#d3e0fc', '#a9c4f2', '#5b8cff', '#0b46ff', '#08268f'];

// shared horizontal middle line for the left object and the right picture
const MID = (0.093 + 0.814)/2;

// ---------- canvases ----------
const lc = document.getElementById('lc'), rc = document.getElementById('rc'), R = document.getElementById('stage');
const lx = lc.getContext('2d'), rx = rc.getContext('2d');
const DPR = mn(devicePixelRatio, 1.25), RDPR = 1;
P[0].pos = shapes[P[0].k](); if (P[0].k === 'robots') P[0].ck = robotCk(P[0].pos); normalize(P[0].pos);
const rnd4 = new Float32Array(N*4); for (let i = 0; i < N*4; i++) rnd4[i] = rnd();
const from = new Float32Array(P[0].pos), to = new Float32Array(P[0].pos);
const off = new Float32Array(N*2), vel = new Float32Array(N*2);
const NOCK = new Int32Array(N).fill(-1); let ckFrom = P[0].ck || NOCK, ckTo = ckFrom, nFrom = P[0].pos.nrm, nTo = nFrom;
let prog = 1, t0 = 0, burst = 0.55;

// ---------- left: cross-stitch that turns like 3D ----------
const SS = 0.074, GW = 380, GH = 380, GWH = GW*GH, lb = new Float32Array(GWH);
const zb = new Float32Array(GW*GH), cb = new Int32Array(GW*GH);
let yaw = 0.3, pitch = 0.12, drag = false, px0 = 0, py0 = 0, mwx = 99, mwy = 99, layout = { cx:0, cy:0, px:1 };
function drawStitch(t) {
  const W = lc.width/DPR, Hh = lc.height/DPR;
  lx.setTransform(DPR,0,0,DPR,0,0); lx.clearRect(0, 0, W, Hh);
  zb.fill(-1e9); cb.fill(0); let gx0 = GW, gx1 = 0, gy0 = GH, gy1 = 0;
  const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), ss = P[cur].ss || SS;
  for (let i = 0, j = 0; i < N; i++, j += 3) {
    let pp = 1, sw = 0, bx = to[j], by = to[j+1], bz = to[j+2], x = bx, y = by, z = bz;
    if (prog < 1) {
      const r = i*4, pd = 0.5*mn(mx(0.55*rnd4[r] + 0.45*((from[j]+5)/10), 0), 1);
      pp = sstep(mn(mx((prog - pd)/0.5, 0), 1));
      sw = Math.sin(Math.PI*Math.pow(pp, 0.55))*burst;
      bx = from[j] + (to[j]-from[j])*pp; by = from[j+1] + (to[j+1]-from[j+1])*pp; bz = from[j+2] + (to[j+2]-from[j+2])*pp;
      const dx = bx + (rnd4[r+1]-0.5)*0.8, dy = by + (rnd4[r+2]-0.5)*0.8, dz = bz + (rnd4[r+3]-0.5)*0.8, dl = H(dx,dy,dz) + 1e-3, bm = 0.3 + rnd4[r]*0.5;
      x = bx + (Math.sin(rnd4[r+1]*40 + t*0.7)*0.25 + dx/dl*bm)*sw;
      y = by + (Math.cos(rnd4[r+2]*40 + t*0.9)*0.25 + dy/dl*bm)*sw;
      z = bz + (Math.sin(rnd4[r+3]*40 + t*0.5)*0.25 + dz/dl*bm)*sw;
    }
    if (cvK > 0.001) { const rq = rnd4[i*4], e2 = cvK*cvK; y += e2*(1.4 + rq*4.2); x += (rnd4[i*4+1] - 0.5)*e2*1.6; z += (rnd4[i*4+2] - 0.5)*e2; }
    const x1 = x*cyw + z*syw, z1 = -x*syw + z*cyw;
    const y2 = y*cp - z1*sp, z2 = y*sp + z1*cp;
    const o = i*2;
    const ddx = x1 + off[o] - mwx, ddy = y2 + off[o+1] - mwy, d2 = ddx*ddx + ddy*ddy;
    if (d2 < 0.81 && !drag) { const d = Math.sqrt(d2) + 1e-3, f = (0.9 - d)*0.05; vel[o] += ddx/d*f; vel[o+1] += ddy/d*f + 0.004; }
    if (off[o] || off[o+1] || vel[o] || vel[o+1]) {
      vel[o] = (vel[o] - off[o]*0.04)*0.88; vel[o+1] = (vel[o+1] - off[o+1]*0.04)*0.88;
      off[o] += vel[o]; off[o+1] += vel[o+1];
      if (ab(off[o]) + ab(off[o+1]) < 0.002 && ab(vel[o]) + ab(vel[o+1]) < 0.0005) off[o] = off[o+1] = vel[o] = vel[o+1] = 0;
    }
    const gx = Math.round((x1 + off[o])/ss) + (GW>>1), gy = Math.round((y2 + off[o+1])/ss) + (GH>>1);
    if (gx < 0 || gy < 0 || gx >= GW || gy >= GH) continue;
    const k = gy*GW + gx;
    // back faces never show through gaps between front stitches
    if (sw < 0.05) { const nq = pp > 0.5 ? nTo : nFrom, nzq = nq[j+1]*sp + (-nq[j]*syw + nq[j+2]*cyw)*cp; if (nzq < -0.08) continue; }
    if (z2 <= zb[k]) continue;
    zb[k] = z2; if (gx < gx0) gx0 = gx; if (gx > gx1) gx1 = gx; if (gy < gy0) gy0 = gy; if (gy > gy1) gy1 = gy;
    const ckv = (pp > 0.5 ? ckTo : ckFrom)[i], nn = pp > 0.5 ? nTo : nFrom;
    cb[k] = ckv >= 0 ? 10 + ckv : 1;
    // light from the surface normal, turned with the object
    const nx = nn[j], ny = nn[j+1], nz = nn[j+2], nx1 = nx*cyw + nz*syw, nz1 = -nx*syw + nz*cyw, ny2 = ny*cp - nz1*sp, nz2 = ny*sp + nz1*cp;
    lb[k] = sw > 0.4 ? 0.5 : mx(0, -0.42*nx1 + 0.56*ny2 + 0.71*nz2);
  }
  const px = mn(W/5.3, Hh/5.9), cx = W*0.528, cy = Hh*MID, cs = ss*px, rr = cs*0.34;
  layout = { cx, cy, px };
  const paths = new Map();
  for (let gy = gy0; gy <= gy1; gy++) for (let gx = gx0; gx <= gx1; gx++) {
    const k = gy*GW + gx; let c0 = cb[k];
    if (!c0) { // close pinholes: an empty stitch boxed in by three or four neighbours takes their look
      const nb = (cb[k-1] ? 1 : 0) + (cb[k+1] ? 1 : 0) + (cb[k-GW] ? 1 : 0) + (cb[k+GW] ? 1 : 0);
      if (nb < 3) continue;
      const src = cb[k-1] ? k-1 : cb[k+1] ? k+1 : cb[k-GW] ? k-GW : k+GW; c0 = cb[src]; lb[k] = lb[src];
    }
    // outline where the silhouette ends; inside, tone from light, darkened by the part's own colour
    const edge = !(cb[k-1] && cb[k+1] && cb[k-GW] && cb[k+GW]);
    const L = lb[k], lv = L > 0.82 ? 0 : L > 0.62 ? 1 : L > 0.4 ? 2 : L > 0.18 ? 3 : 4;
    let v;
    if (edge) v = 5;
    else if (c0 >= 10) { const c = c0 - 10, cl = ((c >> 8)*0.3 + (c >> 4 & 15)*0.59 + (c & 15)*0.11)/15; v = mn(5, lv + (cl > 0.7 ? 0 : cl > 0.45 ? 1 : cl > 0.22 ? 2 : 3)) + 1; v = mn(v, 5); }
    else v = lv + 1;
    const X = cx + (gx - (GW>>1))*cs, Y = cy - (gy - (GH>>1))*cs;
    let p = paths.get(v); if (!p) paths.set(v, p = new Path2D());
    p.moveTo(X - rr, Y - rr); p.lineTo(X + rr, Y + rr); p.moveTo(X + rr, Y - rr); p.lineTo(X - rr, Y + rr);
  }
  // five stitch shades from the project's own colour, palest to deepest
  const SHADES = [rgb(tone, 0.8), rgb(tone, 0.55), rgb(tone, 0.15), dark(tone, 0.72), dark(tone, 0.45)];
  if (tone[0] + tone[1] + tone[2] < 90) { SHADES[0] = '#d6d6d8'; SHADES[1] = '#a6a6aa'; SHADES[2] = '#6a6a70'; SHADES[3] = '#2c2c30'; SHADES[4] = '#0d0d0f'; }
  lx.lineWidth = mx(1.2, cs*0.24); lx.lineCap = 'round';
  for (const [v, p] of paths) {
    lx.strokeStyle = SHADES[v - 1];
    lx.stroke(p);
  }
}

// ---------- right: a halftone that says what each project is about ----------
const MS = 0.08, MW = 140;
function maskOf(st) {
  if (st._mask) return st._mask;
  const m = new Uint8Array(MW*MW), pos = st.pos;
  for (let i = 0; i < N; i++) {
    const gx = Math.round(pos[i*3]/MS) + MW/2, gy = Math.round(pos[i*3+1]/MS) + MW/2;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const X = gx+a, Y = gy+b; if (X >= 0 && Y >= 0 && X < MW && Y < MW) m[Y*MW + X] = 1; }
  }
  return st._mask = m;
}
const sampleM = (m, wx, wy) => { if (!m) return 0; const gx = Math.round(wx/MS) + MW/2, gy = Math.round(wy/MS) + MW/2; return gx < 0 || gy < 0 || gx >= MW || gy >= MW ? 0 : m[gy*MW + gx]; };
const sceneC = {};
function sceneLum(i, cols, rows, t) {
  let e = sceneC[i];
  if (!e) { const c = document.createElement('canvas'); e = sceneC[i] = { c, g: c.getContext('2d', { willReadFrequently: true }) }; }
  if (e.c.width !== cols || e.c.height !== rows) { e.c.width = cols; e.c.height = rows; e.lum = new Float32Array(cols*rows); }
  const g = e.g; g.setTransform(1,0,0,1,0,0); g.fillStyle = '#000'; g.fillRect(0, 0, cols, rows);
  // scenes are drawn for a 0.89 wide panel; a narrower panel shrinks them instead of cropping
  const k0 = P[i].k, sw = rows*0.89, Z = ZM[k0]*mn(1, cols/sw), ax = cols*0.5, ay = rows*MID, bx = sw*0.5, by = rows*SC[k0];
  g.translate(ax, ay); g.scale(Z, Z); g.translate(-bx, -by);
  const post = scenes[k0](g, sw, rows, t);
  g.setTransform(1,0,0,1,0,0);
  const d = g.getImageData(0, 0, cols, rows).data, lum = e.lum;
  for (let k = 0; k < lum.length; k++) lum[k] = (d[k*4]*0.299 + d[k*4+1]*0.587 + d[k*4+2]*0.114)/255;
  if (post) { const fwd = (X, Y) => [(X - bx)*Z + ax, (Y - by)*Z + ay]; fwd.k = Z; post(lum, (x, y) => [(x - ax)/Z + bx, (y - ay)/Z + by], cols, rows, fwd); }
  return lum;
}
const motifs = {
  // two robots talking: their voices ripple out and interfere
  // clothes going round: a turning loop of arrows around the shirt
};
// project images (optional) are read as a brightness field
const imgs = {};
function useImage(i, src) {
  const im = new Image();
  im.onload = () => { imgs[i] = { im, key:'', lum:null }; };
  im.src = src;
}
P.forEach((st, i) => { if (st.img) useImage(i, st.img); });
function lumOf(i, cols, rows) {
  const e = imgs[i]; if (!e) return null;
  const key = cols + 'x' + rows; if (e.key === key) return e.lum;
  const c = document.createElement('canvas'); c.width = cols; c.height = rows;
  const g = c.getContext('2d'), s = mx(cols/e.im.width, rows/e.im.height), w = e.im.width*s, h = e.im.height*s;
  g.drawImage(e.im, (cols - w)/2, (rows - h)/2, w, h);
  const d = g.getImageData(0, 0, cols, rows).data, lum = new Float32Array(cols*rows);
  for (let k = 0; k < lum.length; k++) lum[k] = (d[k*4]*0.299 + d[k*4+1]*0.587 + d[k*4+2]*0.114)/255;
  e.key = key; e.lum = lum; return lum;
}
let prev = 0, mT0 = -9;
const valueOf = (i, x, y, t, k, lum) => lum ? lum[k] : motifs[P[i].k] ? motifs[P[i].k](x, y, t, P[i]) : 0;
// project page: the cover photo read as a brightness field over the whole screen
const coverC = {};
function imgLum(im, cols, rows) {
  im._id = im._id || Math.random(); const key = im._id + 'x' + cols + 'x' + rows; if (coverC.key === key) return coverC.lum;
  const c = document.createElement('canvas'); c.width = cols; c.height = rows;
  const g = c.getContext('2d'), s = mx(cols/im.width, rows/im.height), w = im.width*s, h = im.height*s;
  g.drawImage(im, (cols - w)/2, (rows - h)/2, w, h);
  const d = g.getImageData(0, 0, cols, rows).data, lum = new Float32Array(cols*rows);
  for (let k = 0; k < lum.length; k++) lum[k] = (d[k*4]*0.299 + d[k*4+1]*0.587 + d[k*4+2]*0.114)/255;
  coverC.key = key; coverC.lum = lum; return lum;
}
let detailOn = false, dT = -99;
// the last page shows the live main screen through a clear section; detailOn is off meanwhile so it animates
let endView = false, endFrom = 0;
const PT = { key: -1, src: null };
function drawParticles(t, dtt, W, Hh, sp, cols, rows, c0, hc, src, dst) {
  if (PT.key !== dT) {
    PT.key = dT; PT.src = src;
    const S = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < hc; c++) { const v = src ? src[r*hc + c] : 0; if (v > 0.25) S.push((c0 + c)*sp + sp/2, r*sp + sp/2, v); }
    const T = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const v = dst[r*cols + c]; if (v > 0.08) T.push(c*sp + sp/2, r*sp + sp/2, v); }
    // each cover dot starts from the matching spot of the picture, so the picture opens out into the photo
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < S.length; i += 3) { x0 = mn(x0, S[i]); x1 = mx(x1, S[i]); y0 = mn(y0, S[i+1]); y1 = mx(y1, S[i+1]); }
    if (x0 > x1) { x0 = W*0.55; x1 = W*0.95; y0 = Hh*0.2; y1 = Hh*0.75; }
    const n = T.length/3, P2 = new Float32Array(n*8);
    for (let i = 0; i < n; i++) {
      const tx = T[i*3], ty = T[i*3+1], sx = x0 + tx/W*(x1 - x0), sy = y0 + ty/Hh*(y1 - y0);
      const sc2 = Math.round((sx - sp/2)/sp) - c0, sr = Math.round((sy - sp/2)/sp), v = src && sc2 >= 0 && sc2 < hc && sr >= 0 && sr < rows ? src[sr*hc + sc2] : 0;
      const a = Math.random()*Math.PI*2, d = (0.006 + Math.random()*0.02)*Hh;
      P2.set([sx, sy, v, tx, ty, T[i*3+2], Math.cos(a)*d, Math.sin(a)*d], i*8);
    }
    PT.p = P2; PT.n = n;
  }
  const P2 = PT.p, n = PT.n;
  rx.beginPath();
  for (let i = 0; i < n; i++) {
    const o = i*8, dl = (i % 97)/97*0.12, k = sstep(mn(1, mx(0, (dtt - 0.1 - dl)/1.1))), b = Math.sin(Math.PI*k);
    const x = P2[o] + (P2[o+3] - P2[o])*k + P2[o+6]*b, y = P2[o+1] + (P2[o+4] - P2[o+1])*k + P2[o+7]*b;
    const v = P2[o+2] + (P2[o+5] - P2[o+2])*k, rad = sp*0.12 + mn(v, 1)*sp*0.4*(0.7 + 0.3*k);
    rx.moveTo(x + rad, y); rx.arc(x, y, rad, 0, 6.2832);
  }
  rx.fill(); rx.globalAlpha = 1;
}
function drawDots(t) {
  const W = rc.width/RDPR, Hh = rc.height/RDPR;
  rx.setTransform(RDPR,0,0,RDPR,0,0);
  const fx = (detailOn || t - dT < 2.2) ? 0 : W/2;
  rx.fillStyle = rgb(tone); rx.fillRect(fx, 0, W - fx, Hh); R.style.background = rgb(tone);
  const sp = 6, cols = Math.ceil(W/sp), rows = Math.ceil(Hh/sp), c0 = Math.floor(cols/2), hc = cols - c0;
  const dtt = t - dT, mv = 0, sc = 0;
  const scale = mn(Hh/3.6, W*0.5/3.2), ox = W*(0.75 - 0.25*mv), oy = Hh*MID + 0.1*scale;
  const lum = i => lumOf(i, hc, rows) || (scenes[P[i].k] ? sceneLum(i, hc, rows, t) : null);
  const cov = P[cur].coverIm, lD = cov && (detailOn || dtt < 2.4) ? imgLum(cov, cols, rows) : null;
  const mainOn = !detailOn || dtt < 2.2;
  const lA = mainOn && mT0 + 1.4 > t ? lum(prev) : null, lB = mainOn ? lum(cur) : null;
  // opening a project: the picture scatters away as the field spreads, and the cover arrives straight away as dots
  // organic diagonal sweep: top-right to bottom-left, with a soft uneven edge
  const swp = (x, y) => 0.55*(1 - x/W) + 0.45*(y/Hh) + 0.09*(Math.sin(x*0.011 + y*0.008) + Math.sin(x*0.006 - y*0.014 + 1.7)) + 0.07*fract(Math.sin(x*12.9 + y*78.2)*43758.5);
  if (detailOn && lD && dtt < 2.4) {
    rx.fillStyle = rgb(ink); rx.globalAlpha = 0.95; rx.beginPath();
    // the picture wipes out from left to right, then the cover's dots wipe in the same way
    if (lB) for (let c = 0; c < hc; c++) {
      const x = (c0 + c)*sp + sp/2;
      for (let r = 0; r < rows; r++) {
        const v = lB[r*hc + c]; if (v < 0.05) continue;
        const y = r*sp + sp/2, k = sstep(mn(1, mx(0, (dtt - swp(x, y)*0.5)/0.3))); if (k >= 1) continue; const _u = 0, rad = (sp*0.12 + mn(v, 1)*sp*0.4)*(1 - k); if (rad < 0.4) continue;
        rx.moveTo(x + rad, y); rx.arc(x, y, rad, 0, 6.2832);
      }
    }
    for (let c = 0; c < cols; c++) {
      const x = c*sp + sp/2;
      for (let r = 0; r < rows; r++) {
        const y = r*sp + sp/2, q = sstep(mn(1, mx(0, (dtt - 0.5 - swp(x, y)*0.75)/0.4))); if (q <= 0) continue; const rad = (sp*0.12 + mn(lD[r*cols + c]*1.25, 1)*sp*0.4)*q; if (rad < 0.4) continue;
        rx.moveTo(x + rad, y); rx.arc(x, y, rad, 0, 6.2832);
      }
    }
    rx.fill(); rx.globalAlpha = 1; return;
  }
  rx.fillStyle = rgb(ink); rx.globalAlpha = 0.95; rx.beginPath();
  for (let c = lD || sc ? 0 : c0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const x = c*sp + sp/2, y = r*sp + sp/2, wx = (x - ox)/scale, wy = (oy - y)/scale, rn = fract(Math.sin(x*12.9 + y*78.2)*43758.5);
    let v = 0;
    let qd = 0;
    if (lD) qd = detailOn ? mn(mx((dtt - 0.95 - 0.3*rn - swp(x, y)*0.6)/0.55, 0), 1) : 1 - mn(mx((dtt - 0.3*rn - (1 - swp(x, y))*0.6)/0.55, 0), 1);
    const cs = c - c0 + sc;
    if (cs >= 0 && cs < hc && qd < 1 && mainOn) {
      const k = r*hc + cs, q = mn(mx((t - mT0 - 0.45*rn - (x/W)*0.4)/0.4, 0), 1);
      if (q < 1) v += valueOf(prev, wx, wy, t, k, lA)*(1 - q);
      if (q > 0) v += valueOf(cur, wx, wy, t, k, lB)*q;
    }
    if (lD) v = v*(1 - qd) + lD[r*cols + c]*1.25*qd;
    const n = 0.94 + 0.06*Math.sin(wx*3.1 + wy*2.2 + t*0.6);
    const rad = sp*0.12 + mn(v, 1)*sp*0.4*n;
    if (rad < 0.6) continue;
    rx.moveTo(x + rad, y); rx.arc(x, y, rad, 0, Math.PI*2);
  }
  rx.fill(); rx.globalAlpha = 1;
}
// drop an image on the right to preview it for the current project
R.addEventListener('dragover', e => { e.preventDefault(); R.classList.add('over'); });
R.addEventListener('dragleave', () => R.classList.remove('over'));
R.addEventListener('drop', e => {
  e.preventDefault(); R.classList.remove('over');
  const f = [...e.dataTransfer.files].find(f => f.type.startsWith('image/'));
  if (f) { useImage(cur, URL.createObjectURL(f)); prev = cur; mT0 = clock; }
});

// ---------- text ----------
const head = document.getElementById('head'), titleEl = document.getElementById('title'), tagsEl = document.getElementById('tags'), countEl = { style: {}, textContent: '' };
const promptEl = document.getElementById('prompt'), left = document.getElementById('left');
let swapT = null, typer = null;
function fit() {
  titleEl.style.fontSize = '';
  const avail = left.clientWidth*0.96 - 32, w = titleEl.scrollWidth;
  if (w > avail) titleEl.style.fontSize = (parseFloat(getComputedStyle(titleEl).fontSize)*avail/w) + 'px';
  // put the ink of the first letter on the margin line and the cap height on the lower band line
  const cs = getComputedStyle(titleEl), fs = parseFloat(cs.fontSize);
  mctx.font = `${cs.fontWeight} ${fs}px "Wanted Sans"`;
  const m = mctx.measureText(titleEl.textContent[0] || 'H'), H0 = mctx.measureText('H');
  const base = (fs - (H0.fontBoundingBoxAscent + H0.fontBoundingBoxDescent))/2 + H0.fontBoundingBoxAscent;
  head.style.left = (innerWidth*0.024 + m.actualBoundingBoxLeft) + 'px';
  head.style.top = (innerHeight*0.837 - (base - H0.actualBoundingBoxAscent)) + 'px';
  head.style.transformOrigin = `${-m.actualBoundingBoxLeft}px ${base - H0.actualBoundingBoxAscent}px`;
  if (detailOn) head.style.transform = `scale(${innerHeight*0.078/fs})`;
}
const mctx = document.createElement('canvas').getContext('2d');
function show(st) {
  clearTimeout(swapT); head.style.opacity = 0; head.style.transform = 'translateY(8px)';
  tagsEl.style.opacity = countEl.style.opacity = 0;
  swapT = setTimeout(() => { const em = body.classList.contains('endMode'); titleEl.textContent = em ? 'Sooyoun Jo' : st.title; tagsEl.textContent = em ? 'dus10167@naver.com' : st.tags; const kd = document.getElementById('kind'); kd.textContent = em ? 'Interaction Designer' : (st.kind || ''); kd.style.display = (em || st.kind) ? '' : 'none'; document.querySelector('#metaMain b').textContent = em ? 'Thank you' : 'SooyounJo Portfolio'; countEl.textContent = String(P.indexOf(st) + 1).padStart(2, '0') + ' / ' + String(P.length).padStart(2, '0'); tagsEl.style.opacity = countEl.style.opacity = 1; fit(); head.style.opacity = 1; head.style.transform = 'none'; }, 220);
  clearInterval(typer); let i = 0; promptEl.textContent = '';
  typer = setInterval(() => { promptEl.textContent = st.p.slice(0, ++i); if (i >= st.p.length) clearInterval(typer); }, 28);
}
function size() {
  lc.width = lc.clientWidth*DPR; lc.height = lc.clientHeight*DPR;
  rc.width = rc.clientWidth*RDPR; rc.height = rc.clientHeight*RDPR;
  fit();
}

// ---------- nav ----------
const dotsEl = document.getElementById('dots');
dotsEl.innerHTML = P.map((st,i) => `<button data-i="${i}" aria-label="${st.title}"></button>`).join('');
const dots = [...dotsEl.children];
const menu = document.getElementById('menu'), menuBtn = document.getElementById('menuBtn'), menuList = document.getElementById('menuList');
menuList.innerHTML = ['Physical Experience', 'Agent Experience', 'Industry Experience', 'Exhibition'].map(c => `<li><button disabled>${c}</button></li>`).join('') + `<li><button data-cv style="--hc:#fff">CV</button></li>`;
// the menu opens as pixels spreading from the X, and closes by dissolving back into it
const mpx = document.getElementById('menuPix'), mpg = mpx.getContext('2d');
let mpState = 0, mpTarget = 0, mpRaf = 0, mpLast = 0, mpCells = null;
function mpLayout() {
  const W = innerWidth, Hh = innerHeight, c = Math.ceil(mn(W, Hh)/18); mpx.width = W; mpx.height = Hh;
  const ox = W - 32, oy = 32, maxD = H(W, Hh), cells = [];
  for (let y = 0; y < Hh; y += c) for (let x = 0; x < W; x += c) cells.push([x, y, H(x + c/2 - ox, y + c/2 - oy)/maxD*0.75 + Math.random()*0.25]);
  mpCells = { c, cells };
}
function mpDraw(now) {
  const dt = mn(0.05, (now - mpLast)/1000 || 0); mpLast = now;
  mpState += Math.sign(mpTarget - mpState)*dt/0.5; mpState = mn(1, mx(0, mpState));
  const { c, cells } = mpCells; mpg.clearRect(0, 0, mpx.width, mpx.height); mpg.fillStyle = '#0d0d0f';
  for (const [x, y, d] of cells) { const k = mn(1, mx(0, (mpState - d*0.85)/0.15)); if (k <= 0) continue; const sz = c*k; mpg.fillRect(x + (c - sz)/2, y + (c - sz)/2, sz + 0.5, sz + 0.5); }
  if (mpState !== mpTarget) mpRaf = requestAnimationFrame(mpDraw); else mpRaf = 0;
}
function mpGo(t) { if (!mpCells || mpx.width !== innerWidth) mpLayout(); mpTarget = t; if (!mpRaf) { mpLast = performance.now(); mpRaf = requestAnimationFrame(mpDraw); } }
const setMenu = open => { mpGo(open ? 1 : 0); menu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); menu.inert = !open; if (open) menuList.querySelector('[data-cv]').focus(); };
menu.inert = true;
menuBtn.onclick = () => detailOn || endView ? closeDetail() : cvOn ? setCV(false) : setMenu(!menu.classList.contains('open'));

// ---------- project page ----------
// click: the stage spreads over the screen, the dots regroup into the cover photo, the photo resolves, then the info arrives in order
const body = document.body, metaD = document.getElementById('metaDetail'), info = document.getElementById('info'), coverEl = document.getElementById('cover');
P.forEach(st => { if (st.cover) { const im = new Image(); im.onload = () => st.coverIm = im; im.src = st.cover; } });
const timers = [];
const later = (ms, f) => timers.push(setTimeout(f, ms));
function openDetail() {
  const st = P[cur]; if (detailOn || prog < 1 || cvOn) return;
  document.documentElement.classList.add('lock');
  if (!st.cover) {
    const W = innerWidth, Hh = innerHeight, c = document.createElement('canvas'); c.width = W/6; c.height = Hh/6;
    const g = c.getContext('2d'), sw = c.height*0.89, Z = mn(c.width/sw, 1.6);
    g.translate(c.width/2, c.height*MID); g.scale(Z, Z); g.translate(-sw/2, -c.height*SC[st.k]);
    if (scenes[st.k]) scenes[st.k](g, sw, c.height, clock);
    st.coverIm = c;
  }
  if (!st.coverIm) return;
  timers.forEach(clearTimeout); timers.length = 0;
  detailOn = true; dT = clock; idle = 0; setMenu(false);
  metaD.innerHTML = (st.meta || []).map((l, i) => i ? `<span>${esc(l)}</span>` : `<b>${esc(l)}</b>`).join('');
  info.innerHTML = (st.role ? `<div class="role"><h2>${esc(st.roleH || 'Team Project Role')}</h2><div class="pills">${st.role.map(r => `<span>${esc(r)}</span>`).join('')}</div></div>` : '') +
    (st.topic ? `<div class="topic"><h2>Topic</h2><p>${esc(st.topic)}</p></div>` : '');
  if (st.cover) coverEl.src = st.cover;
  toneT.splice(0, 3, 18, 18, 20); inkT.splice(0, 3, 255, 250, 244);
  body.classList.add('detail');
  head.style.transform = `scale(${innerHeight*0.078/parseFloat(getComputedStyle(titleEl).fontSize)})`;
  menuBtn.setAttribute('aria-label', 'Close project');
  if (st.cover) later(1800, () => body.classList.add('photo'));
  later(2300, () => body.classList.add('info-on'));
  mountPages(st); later(2300, () => body.classList.add('pages-on'));
}
function closeDetail() {
  if (!detailOn && !endView) return;
  timers.forEach(clearTimeout); timers.length = 0;
  if (endView) { endView = false; detailOn = true; stopEndMode(); }
  body.classList.remove('info-on', 'photo', 'pages-on');
  pagesEl.scrollTop = 0; R.style.transform = uiEl.style.transform = ''; { const c = document.getElementById('cover'); if (c) c.style.scale = ''; } uiEl.style.opacity = '';
  head.style.transform = 'none';
  later(450, () => {
    detailOn = false; dT = clock; body.classList.remove('detail'); document.documentElement.classList.remove('lock');
    toneT.splice(0, 3, ...hex(P[cur].col)); inkT.splice(0, 3, ...hex(P[cur].dot));
    menuBtn.setAttribute('aria-label', 'Menu');
  });
}
function enterEnd() {
  if (endView || !detailOn) return;
  timers.forEach(clearTimeout); timers.length = 0;
  endView = true; endFrom = cur; detailOn = false; dT = clock; idle = 0;
  body.classList.remove('detail', 'photo', 'info-on'); body.classList.add('endMode');
  R.style.transform = uiEl.style.transform = ''; uiEl.style.opacity = '';
  toneT.splice(0, 3, ...hex(P[cur].col)); inkT.splice(0, 3, ...hex(P[cur].dot));
  show(P[cur]);
}
// scrolling back up from the last page: the opened project's detail view returns as it was
function exitEnd() {
  if (!endView) return;
  endView = false;
  body.classList.remove('endMode');
  if (cur !== endFrom) {
    const i = endFrom; prev = cur; cur = i; from.set(P[i].pos); to.set(P[i].pos); prog = 1;
    ckFrom = ckTo = P[i].ck || NOCK; nFrom = nTo = P[i].pos.nrm; mT0 = clock; mark();
  }
  detailOn = true; dT = clock - 9;
  body.classList.add('detail', 'photo', 'info-on');
  toneT.splice(0, 3, 18, 18, 20); inkT.splice(0, 3, 255, 250, 244);
  clearTimeout(swapT); titleEl.textContent = P[cur].title; tagsEl.textContent = P[cur].tags;
  fit(); head.style.opacity = 1;
}

// ---------- Resonance pages: scroll after the cover ----------
const pagesEl = document.getElementById('pages'), uiEl = document.getElementById('ui');
function stopEndMode() { if (!body.classList.contains('endMode')) return; body.classList.remove('endMode'); show(P[cur]); }
function buildPages(st) {
  if (!st.pages) return '';
  const i = P.indexOf(st), later = P.slice(i + 1).filter(p => p.pages && p.cover);
  return `<section data-proj="${esc(st.title)}" class="spacer dual${CONCEPT[st.pages] && (CONCEPT[st.pages].bg3 || CONCEPT[st.pages].vid2) ? ' tri' : ''}"><div class="pin"><div class="sc2"></div>${conceptLayer(st)}</div></section>` + PAGESETS[st.pages]() + later.map(p => coverSection(p) + PAGESETS[p.pages]()).join('') + endSection();
}
let io = null;
function mountPages(st) {
  if (window.__dropEmbeds) window.__dropEmbeds();
  pagesEl.innerHTML = buildPages(st); pagesEl.scrollTop = 0;
  if (window.__mountEmbeds) window.__mountEmbeds();
  { const nav = document.getElementById('pnav'); nav.innerHTML = '';
    pagesEl.querySelectorAll('section[data-proj]').forEach(sec => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', sec.dataset.proj); b.innerHTML = `<i></i><span>${esc(sec.dataset.proj)}</span>`; b.onclick = () => pagesEl.scrollTo({ top: sec.offsetTop, behavior: 'smooth' }); b._sec = sec; nav.appendChild(b); }); }
  if (window.__nm3d) window.__nm3d();
  if (!pagesEl.innerHTML) return;
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { const vis = e.isIntersecting && e.intersectionRect.height > innerHeight*0.3; e.target.classList.toggle('in', vis); const v = e.target.querySelector('video'); if (v) { if (v.dataset.rate) v.playbackRate = +v.dataset.rate; if (vis) v.play().catch(() => {}); else v.pause(); } }), { root: pagesEl, threshold: [0, 0.1, 0.2, 0.3, 0.35, 0.5, 0.7, 1] });
  // step snap points inside the long pinned pages
  pagesEl.querySelectorAll('.lgFlow, .clFlow, .dsFlow, .dual, .nmForm:not(.nmSheet), .dsRd, .swf, .nmAngle').forEach(sec => { const n = Math.round(sec.offsetHeight/innerHeight); for (let k = 1; k < n; k++) { const m = document.createElement('i'); m.className = 'snap'; m.style.top = k*100 + 'vh'; sec.appendChild(m); } });
  pagesEl.querySelectorAll('section:not(.spacer)').forEach(sec => io.observe(sec));
  onScroll();
}
// chip home positions per flow step: scattered over the table, travelling, settled in the middle, gone
const lerp = (a, b, k) => a + (b - a)*k;
function chipPos(i, step, k, W, Hh) {
  const n = RES.chips.length, a = i/n*Math.PI*2;
  const L = [W*0.36, Hh*0.36], Rr = [W*0.64, Hh*0.36];
  const s0 = [W*(0.5 + Math.cos(a)*0.38), Hh*(0.42 + Math.sin(a)*0.3)];
  const side = i % 2 ? Rr : L, other = i % 2 ? L : Rr;
  const s1 = [lerp(side[0], other[0], fract(clock*0.25 + i/n)), Hh*0.2 + Math.sin(clock*1.5 + i)*Hh*0.03 + (i % 3)*Hh*0.04];
  const s2 = [W*0.5 + ((i % 3) - 1)*W*0.1, Hh*(0.64 + Math.floor(i/3)*0.06)];
  const S = [s0, s1, s2, s2], A = S[step], B = S[mn(3, step + 1)];
  return [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
}
function onScroll() {
  const y = pagesEl.scrollTop, vh = innerHeight;
  // the cover drifts up and fades as the first page arrives
  const sp0 = pagesEl.firstElementChild, hold = sp0 ? sp0.offsetHeight - vh : vh, c = mn(1, mx(0, (y - hold)/vh)), f = mn(1, y/(vh*0.5));
  if (endView) return flowFrame();
  R.style.transform = `translateY(${-c*vh*0.25}px)`; coverEl.style.scale = 1 + mn(1, y/vh)*0.09; uiEl.style.transform = `translateY(${-f*vh*0.03}px)`; uiEl.style.opacity = 1 - f;
  pagesEl.querySelectorAll('[data-par]').forEach(el => { const r = el.closest('section').getBoundingClientRect(); el.style.translate = `0 ${r.top*parseFloat(el.dataset.par)}px`; });
  flowFrame();
}
function clFlowFrame() {}
function dsFlowFrame() {
  pagesEl.querySelectorAll('.dsFlow').forEach(sec => {
    const r = sec.getBoundingClientRect(), p = mn(1, mx(0, -r.top/(sec.offsetHeight - innerHeight))), n = mn(9, Math.round(p*9));
    if (sec.dataset.s === String(n)) return; sec.dataset.s = n;
    sec.querySelectorAll('.stage img').forEach((im, i) => { if (i === n || i === n + 1) im.loading = 'eager'; im.classList.toggle('on', i === n); });
    sec.querySelector('.sn').textContent = `${String(n + 1).padStart(2, '0')} / 10`; sec.querySelector('.sh').textContent = DST.flow[n][0]; sec.querySelector('.sp').textContent = DST.flow[n][1];
    sec.querySelectorAll('.ticks span').forEach((t, i) => { t.className = i === n ? 'on' : i < n ? 'done' : ''; });
  });
}

function lgFlowFrame() {
  clFlowFrame();
  pagesEl.querySelectorAll('.lgFlow, .clFlow').forEach(sec => {
    const r = sec.getBoundingClientRect(), p = mn(1, mx(0, -r.top/(sec.offsetHeight - innerHeight)));
    const n = mn(4, Math.round(p*3) + 1);
    sec.querySelectorAll('.st').forEach((el, i) => {
      const on = i < n, act = i === n - 1;
      el.style.opacity = act ? 1 : 0.42; el.style.transform = act ? 'none' : 'scale(.92)'; el.style.filter = act ? 'none' : 'brightness(.6) grayscale(.35)';
    });
  });
}

// every project cover arrives as halftone dots first, then the photo resolves (same as opening a project)
function coverDots(sec) {
  const cv = sec.querySelector('.dotc'), im = sec.querySelector('.pin>img'); if (!cv || !im.complete) return;
  const W = innerWidth, Hh = innerHeight, dpr = mn(devicePixelRatio, 2); cv.width = W*dpr; cv.height = Hh*dpr;
  const g = cv.getContext('2d'); g.scale(dpr, dpr);
  const cell = mx(6, W/170), cols = Math.ceil(W/cell), rows = Math.ceil(Hh/cell);
  const sm = document.createElement('canvas'); sm.width = cols; sm.height = rows; const sg = sm.getContext('2d', { willReadFrequently: true });
  const k = mx(cols/im.naturalWidth, rows/im.naturalHeight), dw = im.naturalWidth*k, dh = im.naturalHeight*k;
  sg.drawImage(im, (cols - dw)/2, (rows - dh)/2, dw, dh);
  const px = sg.getImageData(0, 0, cols, rows).data, lum = new Float32Array(cols*rows);
  for (let i = 0; i < cols*rows; i++) lum[i] = (px[i*4]*0.3 + px[i*4 + 1]*0.59 + px[i*4 + 2]*0.11)/255;
  cv.classList.remove('done'); const t0 = performance.now(), id = (sec._dotId || 0) + 1; sec._dotId = id;
  (function frame(now) {
    if (sec._dotId !== id) return;
    const t = (now - t0)/1000;
    g.fillStyle = '#121214'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#f4efe6';
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const d = 0.55*(1 - x/cols) + 0.45*(y/rows) + 0.09*(Math.sin(x*0.07 + y*0.05) + Math.sin(x*0.04 - y*0.09 + 1.7)) + 0.07*fract(Math.sin(x*12.9 + y*78.2)*43758.5);
      const a = sstep(mn(1, mx(0, (t - d*0.85)/0.35))); if (!a) continue;
      const r = cell*0.52*Math.sqrt(lum[y*cols + x])*a; if (r < 0.4) continue;
      g.beginPath(); g.arc(x*cell + cell/2, y*cell + cell/2, r, 0, 6.283); g.fill();
    }
    if (t > 1.6) { cv.classList.add('done'); return; }
    requestAnimationFrame(frame);
  })(t0);
}
function coverWatch() {
  pagesEl.querySelectorAll('.pcover').forEach(sec => {
    const r = sec.getBoundingClientRect(), vh = innerHeight;
    if (!sec._played && r.top < vh*0.55 && r.top > -vh*0.5) { sec._played = true; coverDots(sec); }
    else if (!sec._played && r.top <= -vh*0.5 && r.bottom > 0) { sec._played = true; const cv = sec.querySelector('.dotc'); if (cv) cv.classList.add('done'); }
    if (sec._played && (r.top > vh || r.bottom < 0)) { sec._played = false; sec._dotId = (sec._dotId || 0) + 1; const cv = sec.querySelector('.dotc'); if (cv) { cv.classList.remove('done'); const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); } }
  });
}
function placePins() {
  const W = innerWidth, Hh = innerHeight, k = mx(W/1920, Hh/1080), ox = (W - 1920*k)/2, oy = (Hh - 1080*k)/2;
  pagesEl.querySelectorAll('.pinl').forEach(el => { const t3 = el.closest('.three'), x = t3 ? el.dataset.x2 : el.dataset.x, y = t3 ? el.dataset.y2 : el.dataset.y; el.style.left = (ox + x*1920*k) + 'px'; el.style.top = (oy + y*1080*k) + 'px'; });
}
function nmFormFrame() {
  pagesEl.querySelectorAll('.nmForm:not(.nmSheet)').forEach(sec => {
    const r = sec.getBoundingClientRect(), p = mn(1, mx(0, -r.top/(sec.offsetHeight - innerHeight))), n = mn(7, Math.round(p*7));
    if (sec.dataset.s === String(n)) return; sec.dataset.s = n;
    sec.querySelectorAll('.idx li').forEach((li, i) => li.classList.toggle('on', i === n));
    sec.querySelectorAll('.grid').forEach((g, i) => g.classList.toggle('on', i === n));
    sec.querySelector('.cnt').textContent = `${String(n + 1).padStart(2, '0')} / 08`;
  });
}
function coverZoom() {
  const vh = innerHeight;
  pagesEl.querySelectorAll('.pcover').forEach(sec => { const t = mn(1, mx(0, -sec.getBoundingClientRect().top/vh)), im = sec.querySelector('.pin>img:not(.plogo)'); if (im) im.style.scale = 1 + t*0.09; });
}
function navFrame() {
  coverZoom();
  const y = pagesEl.scrollTop + innerHeight*0.5; let cur = null;
  for (const b of document.getElementById('pnav').children) { if (b._sec.offsetTop <= y) cur = b; }
  for (const b of document.getElementById('pnav').children) b.classList.toggle('on', b === cur);
}
function nmTopicFrame() {
  pagesEl.querySelectorAll('.nmAngle').forEach(sec => {
    const p = mn(1, mx(0, -sec.getBoundingClientRect().top/innerHeight)), k = sstep(p);
    sec.style.setProperty('--p', k.toFixed(3)); sec.classList.toggle('two', p > 0.45);
    const cv = sec.querySelector('canvas.nm3d'); if (cv) cv.dataset.spin = p*p*(3 - 2*p);
  });
}
function swfFrame() {
  pagesEl.querySelectorAll('.swf').forEach(sec => {
    const n0 = sec.querySelectorAll('.sf0 img').length, n = mn(n0 - 1, mx(0, Math.round(-sec.getBoundingClientRect().top/innerHeight)));
    if (sec.dataset.s === String(n)) return; sec.dataset.s = n;
    sec.querySelectorAll('figure').forEach(f => f.querySelectorAll('img').forEach((im, i) => { if (Math.abs(i - n) < 2) im.loading = 'eager'; im.classList.toggle('on', i === n); }));
    sec.querySelectorAll('.sc0, .sc1').forEach(c => [...c.children].forEach((d, i) => d.classList.toggle('on', i === n)));
    sec.querySelectorAll('.sdots i').forEach((d, i) => d.classList.toggle('on', i === n));
  });
}
function rdFrame() {
  pagesEl.querySelectorAll('.dsRd').forEach(sec => { const r = sec.getBoundingClientRect(), p = mn(1, mx(0, -r.top/(sec.offsetHeight - innerHeight))), st = sec.querySelector('.strip'); const over = mx(0, st.scrollWidth - innerWidth*0.952); st.style.translate = `${-p*over}px 0`; });
}
function flowFrame() {
  rdFrame(); swfFrame(); nmTopicFrame();
  pagesEl.querySelectorAll('.pEnd').forEach(sec => { const top = sec.getBoundingClientRect().top; if (!endView && top < innerHeight*0.4) enterEnd(); else if (endView && top > innerHeight*0.6) exitEnd(); });
  navFrame();
  coverWatch(); placePins(); nmFormFrame();
  pagesEl.querySelectorAll('.dual').forEach(sec => { const t = -sec.getBoundingClientRect().top; sec.classList.toggle('two', t > innerHeight*0.5); sec.classList.toggle('three', t > innerHeight*1.5); });
  lgFlowFrame(); dsFlowFrame();
  const sec = document.getElementById('pFlow'); if (!sec) return;
  const r = sec.getBoundingClientRect(), span = sec.offsetHeight - innerHeight, p = mn(1, mx(0, -r.top/span));
  const f = p*4, step = mn(3, Math.floor(f)), k = sstep(mn(1, mx(0, (f - step - 0.55)/0.45)));
  const W = innerWidth, Hh = innerHeight;
  document.getElementById('stepn').firstChild.nodeValue = `0${step + 1} / 04`;
  document.querySelector('#stepn i').style.setProperty('--p', (p*100).toFixed(1) + '%');
  const h = document.getElementById('flowH');
  if (h.dataset.s !== String(step)) { h.dataset.s = step; h.textContent = RES.flow[step][0]; document.getElementById('flowP').textContent = RES.flow[step][1]; }
  [...document.querySelectorAll('#chips .chip')].forEach((el, i) => {
    const [x, yy] = chipPos(i, step, k, W, Hh);
    el.style.left = x + 'px'; el.style.top = yy + 'px';
    el.style.opacity = step === 3 ? 1 - k : step === 0 ? 0.5 + 0.5*sstep(mn(1, f*1.5)) : 1;
  });
  const dim = step === 3 ? k : 0;
  ['botA', 'botB'].forEach((id, i) => {
    const b = document.getElementById(id), scr = b.querySelector('.scr');
    scr.style.filter = `saturate(${1 - dim*0.8}) brightness(${1 - dim*0.6})`;
    b.style.transform = `translateY(${(step === 1 ? Math.sin(clock*2 + i*1.6)*0.8 : 0)}vh)`;
    scr.querySelector('span').style.opacity = step === 2 ? 0.8 : 0;
  });
  // a thin line between the two screens while they talk
  const wire = document.getElementById('wire'), on = step === 1 || step === 2 ? 1 : 0;
  wire.innerHTML = on ? `<path d="M${W*0.36 + Hh*0.12} ${Hh*0.36} Q ${W*0.5} ${Hh*(0.28 + Math.sin(clock)*0.02)} ${W*0.64 - Hh*0.12} ${Hh*0.36}" stroke="rgba(255,255,255,.45)" stroke-dasharray="4 6" stroke-dashoffset="${-clock*30}" fill="none"/>` : '';
}
pagesEl.addEventListener('scroll', onScroll, { passive: true });
document.getElementById('backBtn').onclick = () => closeDetail();

const cvEl = document.getElementById('cvp');
cvEl.innerHTML = cvHtml();
// the CV comes in place: the stitches drift up and away, the title becomes CV, the blue field takes three columns
let cvOn = false, cvK = 0, cvLock = 0;
function setCV(on) {
  if (on === cvOn || detailOn || clock < cvLock) return;
  if (on && prog < 1) return;
  cvOn = on; cvLock = clock + 0.9; idle = 0;
  toneT.splice(0, 3, ...hex(on ? '#111113' : P[cur].col));
  body.classList.toggle('cv', on);
  titleEl.textContent = on ? 'CV' : P[cur].title; fit();
  tagsEl.textContent = on ? 'Agent Designer' : P[cur].tags;
  const kd = document.getElementById('kind'); kd.textContent = on ? '2023–2026' : (P[cur].kind || ''); kd.style.display = on || P[cur].kind ? '' : 'none';
  menuBtn.setAttribute('aria-label', on ? 'Back to works' : 'Menu');
}
// CV -> project pages: one more scroll down opens Resonance's cover, and its pages scroll on from there
const PAGE_ORDER = [0];
function startPages() {
  if (cvOn || detailOn || endView || clock < cvLock) return;
  cvLock = clock + 1.2; stopEndMode();
  const i = PAGE_ORDER[0];
  if (cur !== i) {
    prev = cur; cur = i; from.set(P[i].pos); to.set(P[i].pos); prog = 1; ckFrom = ckTo = P[i].ck || NOCK; nFrom = nTo = P[i].pos.nrm; mT0 = clock;
    mark(); show(P[i]); toneT.splice(0, 3, ...hex(P[i].col));
    setTimeout(openDetail, 450);
  } else openDetail();
}
addEventListener('wheel', e => {
  if (menu.classList.contains('open') || detailOn || endView) return;
  if (e.deltaY > 12 && !cvOn) startPages();
  else if (e.deltaY < -12 && cvOn) setCV(false);
}, { passive: true });
// scrolling back up past the top of a project returns to the CV
// one wheel gesture = one page: move to the next or previous snap point
let pageLock = 0;
const snapTops = () => [...pagesEl.querySelectorAll('section, .snap')].map(el => el.classList.contains('snap') ? el.parentElement.offsetTop + el.offsetTop : el.offsetTop).sort((a, b) => a - b);
function pageStep(dir) {
  const y = pagesEl.scrollTop, T = snapTops();
  const next = dir > 0 ? T.find(v => v > y + 4) : [...T].reverse().find(v => v < y - 4);
  if (next === undefined) return false;
  pagesEl.scrollTo({ top: next, behavior: 'smooth' }); return true;
}
pagesEl.addEventListener('wheel', e => {
  if (!detailOn && !endView) return;
  e.preventDefault();
  if (Math.abs(e.deltaY) < 8 || performance.now() < pageLock) return;
  pageLock = performance.now() + 750;
  if (e.deltaY < 0 && pagesEl.scrollTop < 4) { if (clock >= cvLock) { cvLock = clock + 1.2; closeDetail(); } return; }
  pageStep(e.deltaY > 0 ? 1 : -1);
}, { passive: false });
addEventListener('keydown', e => {
  if (!detailOn && !endView) return;
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); pageStep(1); }
  if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); pageStep(-1); }
});
let ty0 = null;
addEventListener('touchstart', e => { ty0 = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', e => { if (ty0 === null || detailOn || endView) return; const d = ty0 - e.changedTouches[0].clientY; if (d > 50 && !cvOn) startPages(); else if (d < -50) setCV(false); ty0 = null; }, { passive: true });
const heroHidden = false;
document.getElementById('card').onclick = openDetail;
R.addEventListener('click', () => { if (!detailOn && !cvOn) openDetail(); });
menuList.onclick = e => { const b = e.target.closest('button[data-cv]'); if (!b) return; setMenu(false); setTimeout(() => { cvLock = 0; setCV(true); }, 350); };
let cur = 0, auto = !matchMedia('(prefers-reduced-motion: reduce)').matches, idle = 0, clock = 0;
const mark = () => { dots.forEach((d,i) => d.setAttribute('aria-current', String(i === cur))); };

const queue = P.filter(st => !st.pos);
const build = () => { const st = queue.shift(); if (!st) return; if (st.mesh) meshShape(st, () => setTimeout(build, 16)); else if (st.logo) logoShape(st, () => setTimeout(build, 16)); else { st.pos = shapes[st.k](); if (st.k === 'phone') st.ck = phoneCk(st.pos, st); if (st.k === 'robots') st.ck = robotCk(st.pos); if (st.k === 'nudge') st.ck = nudgeCk(st.pos); if (st.k === 'pod') st.ck = podCk(st.pos); normalize(st.pos); if (st.k === 'phone') blobInit(st); setTimeout(build, 16); } };
setTimeout(build, 60);

function goTo(i) {
  i = (i + P.length) % P.length;
  if (i === cur || !P[i].pos || prog < 1) return;
  from.set(to); to.set(P[i].pos); prog = 0; t0 = -1;
  ckFrom = ckTo; ckTo = P[i].ck || NOCK; nFrom = nTo; nTo = P[i].pos.nrm;
  prev = cur; mT0 = clock;
  cur = i; idle = 0; mark(); show(P[i]); toneT.splice(0, 3, ...hex(P[i].col)); inkT.splice(0, 3, ...hex(P[i].dot));
}
const userGo = i => { idle = 0; goTo(i); };
dotsEl.onclick = e => { const b = e.target.closest('button'); if (b) { stopEndMode(); userGo(+b.dataset.i); } };
addEventListener('keydown', e => {
  if (e.key === 'Escape') return detailOn || endView ? closeDetail() : cvOn ? setCV(false) : setMenu(false);
  if (e.key === 'g' || e.key === 'G') return document.getElementById('gridov').classList.toggle('on');
  if (menu.classList.contains('open') || detailOn || endView) return;
  if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); if (!cvOn) startPages(); return; }
  if (e.key === 'ArrowUp' || e.key === 'PageUp') return setCV(false);
  if (cvOn) return;
  if (e.key === 'Enter' && document.activeElement === document.body) return openDetail();
  if (e.key === 'ArrowRight') userGo(cur + 1);
  if (e.key === 'ArrowLeft') userGo(cur - 1);
  if (/^[1-9]$/.test(e.key) && +e.key <= P.length) userGo(+e.key - 1);
});

let downX = 0, downY = 0;
lc.addEventListener('pointerdown', e => { drag = true; px0 = downX = e.clientX; py0 = downY = e.clientY; lc.setPointerCapture(e.pointerId); });
lc.addEventListener('pointermove', e => {
  const r = lc.getBoundingClientRect();
  mwx = (e.clientX - r.left - layout.cx)/layout.px; mwy = (layout.cy - (e.clientY - r.top))/layout.px;
  if (!drag) return;
  yaw += (e.clientX - px0)*0.006; pitch = mn(mx(pitch + (e.clientY - py0)*0.004, -0.9), 0.9); px0 = e.clientX; py0 = e.clientY;
});
const end = e => { drag = false; if (e && e.type === 'pointerup' && H(e.clientX - downX, e.clientY - downY) < 6) openDetail(); };
lc.addEventListener('pointerup', end); lc.addEventListener('pointercancel', end);
lc.addEventListener('pointerleave', () => { mwx = mwy = 99; });

// ---------- grid overlay (press G) ----------
document.getElementById('gridov').innerHTML = [2.4, 26.4, 50, 73.6, 97.6].map(v => `<i style="left:${v}vw;top:0;bottom:0;width:1px"></i>`).join('') + [6.7, 9.3, 81.4, 83.7].map(v => `<i style="top:${v}vh;left:0;right:0;height:1px"></i>`).join('');

// ---------- loop ----------
size(); new ResizeObserver(size).observe(document.body);
if (document.fonts) document.fonts.ready.then(fit);
mark(); show(P[0]);
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  if (now - last < 30) return;
  const dt = mn((now - last)/1000, 0.05); last = now; clock += dt;
  if (prog < 1) { if (t0 < 0) t0 = clock; prog = mn((clock - t0)/2.4, 1); }
  else if (auto && !detailOn && !cvOn) { idle += dt; if (idle > 3.5) goTo(cur + 1); }
  if (!drag) {
    if (P[cur].spin === false) { const tgt = Math.round(yaw/(Math.PI*2))*Math.PI*2 + Math.sin(clock*0.6)*0.16; yaw += (tgt - yaw)*0.03; pitch += (0 - pitch)*0.03; }
    else { yaw += dt*0.55; pitch += (0.18 - pitch)*0.02; }
  }
  for (let k = 0; k < 3; k++) { tone[k] += (toneT[k] - tone[k])*mn(1, dt*2.5); ink[k] += (inkT[k] - ink[k])*mn(1, dt*2.5); }
  if (heroHidden) return;
  const settled = detailOn && clock - dT > 3.6 && P[cur].cover;
  if (body.classList.contains('pages-on')) flowFrame();
  if (P[cur].k === 'nudge' && P[cur].ck) nudgeLive(P[cur].ck, clock);
  if (P[cur].k === 'phone' && P[cur].blob) lgLive(P[cur], clock, to);
  cvK += ((cvOn ? 1 : 0) - cvK)*mn(1, dt*2.2); lc.style.opacity = mx(0, 1 - cvK*1.15);
  if (!(detailOn && clock - dT > 1.2) && cvK < 0.97) drawStitch(clock);
  if (!settled && ((odd = !odd) || prog < 1 || detailOn || clock - dT < 2.2)) drawDots(clock);
}
let odd = false;
requestAnimationFrame(frame);
document.getElementById('scrollHint').addEventListener('click', () => startPages());
}
