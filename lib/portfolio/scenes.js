import { ab, mx, mn, fract, sstep } from '@/lib/portfolio/math';

export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
const KR = '"Wanted Sans","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';
// what each robot's screen shows; the two run different loops so they never match
const pill = (g, x, y, w, h) => { rr(g, x, y, w, h, h/2); g.fill(); };
function botScreen(g, x, y, r, t, warm) {
  const T = warm ? 3.1 : 2.7, k = (t + (warm ? 1.3 : 0))/T, a = Math.floor(k) % 3, f = sstep(mn(1, mx(0, (fract(k) - 0.82)/0.18)));
  const draw = (st, al) => {
    if (al <= 0) return; g.globalAlpha = al;
    if (!warm) {
      // reasoning: keywords it has read off the table
      if (st === 0) { g.fillStyle = 'rgba(110,40,40,.8)'; pill(g, x + r*0.02, y - r*0.2, r*0.62, r*0.2); pill(g, x - r*0.72, y + r*0.08, r*0.7, r*0.2); g.fillStyle = '#3a2a2a'; g.fillRect(x - r*0.72, y - r*0.13, r*0.62, mx(1, r*0.07)); g.fillRect(x + r*0.05, y + r*0.15, r*0.55, mx(1, r*0.07)); }
      else if (st === 1) { for (let i = 0; i < 3; i++) { g.fillStyle = i === Math.floor(t*1.5) % 3 ? 'rgba(90,25,25,.95)' : 'rgba(150,70,70,.5)'; pill(g, x - r*0.45, y - r*0.42 + i*r*0.3, r*0.9, r*0.2); } }
      else { g.strokeStyle = 'rgba(80,25,25,.9)'; g.lineWidth = mx(1, r*0.07); g.beginPath(); g.arc(x, y - r*0.05, r*0.32, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - r*0.14, y - r*0.05); g.lineTo(x - r*0.03, y + r*0.07); g.lineTo(x + r*0.16, y - r*0.15); g.stroke(); g.fillStyle = '#3a2a2a'; g.fillRect(x - r*0.4, y + r*0.42, r*0.8, mx(1, r*0.07)); }
    } else {
      // generative: what it proposes to play
      if (st === 0) { const o = fract(t*0.25)*r*0.5; for (let i = -2; i <= 2; i++) { g.fillStyle = ['#7a3a28', '#b25a32', '#5a2a3a'][(i + 3) % 3]; rr(g, x + i*r*0.5 - o, y - r*0.24, r*0.42, r*0.42, r*0.06); g.fill(); } g.fillStyle = '#3a2a2a'; g.fillRect(x - r*0.4, y + r*0.32, r*0.8, mx(1, r*0.07)); }
      else if (st === 1) { g.fillStyle = 'rgba(110,45,30,.9)'; for (let i = 0; i < 9; i++) { const hh = r*(0.12 + 0.38*ab(Math.sin(t*4 + i*0.9))); g.fillRect(x - r*0.6 + i*r*0.15, y - hh/2, mx(1, r*0.08), hh); } }
      else { const p = 1 + 0.08*Math.sin(t*2.2), gr = g.createRadialGradient(x, y, 0, x, y, r*0.5*p); gr.addColorStop(0, '#fffaf2'); gr.addColorStop(1, 'rgba(240,150,100,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r*2, r*2); g.fillStyle = 'rgba(110,45,30,.8)'; pill(g, x - r*0.55, y + r*0.3, r*1.1, r*0.2); }
    }
    g.globalAlpha = 1;
  };
  draw(a, 1 - f); draw((a + 1) % 3, f);
}
function bot(g, x, y, u, t, front, warm) {
  const B = warm ? ['#9a4626', '#d97a4e', '#f6b48c', '#6a2a14'] : ['#6b625d', '#cfc5bd', '#f4eee8', '#5a514c'];
  const hr = 0.72*u, hy = y - 0.3*u + Math.sin(t*1.3 + (front ? 0 : 1.5))*0.02*u;
  const bw = 0.4*u, bt = y + 0.1*u, bb = y + 1.12*u;
  const lg = g.createLinearGradient(x - bw, 0, x + bw, 0);
  lg.addColorStop(0, B[0]); lg.addColorStop(0.32, B[1]); lg.addColorStop(0.5, B[2]); lg.addColorStop(1, B[3]);
  rr(g, x - bw, bt, bw*2, bb - bt, [bw, bw, u*0.05, u*0.05]); g.fillStyle = lg; g.fill();
  g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x - bw, bb - 0.15*u, bw*2, mx(1, u*0.025));
  if (!front) { g.fillStyle = '#111'; g.beginPath(); g.arc(x - 0.07*u, bb - 0.07*u, 0.025*u, 0, 7); g.arc(x + 0.07*u, bb - 0.07*u, 0.035*u, 0, 7); g.fill(); }
  const sh = g.createRadialGradient(x, hy + hr*0.95, 0, x, hy + hr*0.95, bw*1.3);
  sh.addColorStop(0, 'rgba(0,0,0,.55)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(x - bw, hy, bw*2, hr*2);
  const rg = g.createRadialGradient(x - hr*0.38, hy - hr*0.42, hr*0.05, x, hy, hr);
  rg.addColorStop(0, B[2]); rg.addColorStop(0.55, B[1]); rg.addColorStop(1, B[3]);
  g.fillStyle = rg; g.beginPath(); g.arc(x, hy, hr, 0, 7); g.fill();
  if (front) {
    g.fillStyle = '#121212'; g.beginPath(); g.arc(x, hy, hr*0.95, 0, 7); g.fill();
    const sr = hr*0.88; g.save(); g.beginPath(); g.arc(x, hy, sr, 0, 7); g.clip();
    g.fillStyle = warm ? '#f2c19a' : '#e6a39f'; g.fillRect(x - sr, hy - sr, sr*2, sr*2);
    const blob = (bx, by, r, c) => { const b = g.createRadialGradient(bx, by, 0, bx, by, r); b.addColorStop(0, c); b.addColorStop(1, 'rgba(230,163,159,0)'); g.fillStyle = b; g.fillRect(bx - r, by - r, r*2, r*2); };
    blob(x - sr*0.35 + Math.sin(t*0.7)*sr*0.2, hy - sr*0.3, sr*0.9, '#fff4f0');
    blob(x + sr*0.4, hy + sr*0.35 + Math.cos(t*0.9)*sr*0.15, sr*0.7, '#c9615c');
    g.fillStyle = '#3a2a2a'; g.fillRect(x - sr*0.06, hy - sr*0.82, sr*0.12, mx(1, sr*0.05));
    botScreen(g, x, hy, sr, t, warm);
    g.restore();
  } else {
    g.save(); g.beginPath(); g.arc(x, hy, hr*0.55, 0, 7); g.arc(x, hy, hr*0.27, 0, 7, true); g.clip();
    g.fillStyle = '#1c1918'; for (let k = -hr*0.55; k < hr*0.55; k += u*0.05) g.fillRect(x + k, hy - hr*0.6, mx(1, u*0.022), hr*1.2);
    g.restore();
  }
}
// small garment icons for Closie, drawn around the origin, size u
const garments = [
  (g, u) => { g.beginPath(); g.moveTo(-u*0.35, -u*0.5); g.lineTo(-u*0.9, -u*0.2); g.lineTo(-u*0.7, u*0.15); g.lineTo(-u*0.45, 0); g.lineTo(-u*0.45, u*0.75); g.lineTo(u*0.45, u*0.75); g.lineTo(u*0.45, 0); g.lineTo(u*0.7, u*0.15); g.lineTo(u*0.9, -u*0.2); g.lineTo(u*0.35, -u*0.5); g.quadraticCurveTo(0, -u*0.2, -u*0.35, -u*0.5); g.fill(); },
  (g, u) => { g.beginPath(); g.moveTo(-u*0.45, -u*0.7); g.lineTo(u*0.45, -u*0.7); g.lineTo(u*0.55, u*0.75); g.lineTo(u*0.1, u*0.75); g.lineTo(0, -u*0.1); g.lineTo(-u*0.1, u*0.75); g.lineTo(-u*0.55, u*0.75); g.closePath(); g.fill(); },
  (g, u) => { g.beginPath(); g.moveTo(-u*0.2, -u*0.75); g.lineTo(u*0.2, -u*0.75); g.lineTo(u*0.3, -u*0.2); g.lineTo(u*0.7, u*0.75); g.lineTo(-u*0.7, u*0.75); g.lineTo(-u*0.3, -u*0.2); g.closePath(); g.fill(); },
  (g, u) => { g.beginPath(); g.moveTo(-u*0.3, -u*0.7); g.lineTo(-u*0.9, -u*0.35); g.lineTo(-u*0.8, u*0.75); g.lineTo(u*0.8, u*0.75); g.lineTo(u*0.9, -u*0.35); g.lineTo(u*0.3, -u*0.7); g.lineTo(0, -u*0.1); g.closePath(); g.fill(); g.fillStyle = '#333'; g.fillRect(-1, -u*0.1, 1, u*0.85); }
];
export const scenes = {
  // Nudge Mute: the device from the front, its screen changing with each notification, read as the same white halftone
  nudge(g, w, h, t) {
    const sh = h*0.7, sw = sh/2, x = w*0.5 - sw/2, y = h*0.45 - sh/2, fr = sw*0.07;
    g.fillStyle = '#5e5e5e'; g.fillRect(x - fr, y - fr, sw + fr*2, sh + fr*2); g.fillStyle = '#000'; g.fillRect(x, y, sw, sh);
    g.fillStyle = '#7a7a7a'; g.fillRect(x - fr*0.4, y + sh + fr, sw + fr*0.8, fr*1.6);
    ledFrame(t);
    g.imageSmoothingEnabled = false; g.drawImage(ledC, x, y, sw, sh);
    g.globalCompositeOperation = 'lighter'; g.drawImage(ledC, x, y, sw, sh); g.globalAlpha = 0.6; g.drawImage(ledC, x, y, sw, sh);
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = true;
  },
  // Closie: a shirt on a hanger in the middle, garments travelling round the loop
  logo(g, w, h, t) {
    const cx = w*0.5, cy = h*0.47, R = mn(w, h)*0.38, u = R*0.2;
    g.strokeStyle = '#7a7a7a'; g.lineWidth = mx(1, u*0.12); g.setLineDash([u*0.3, u*0.3]); g.lineDashOffset = -t*u*0.8;
    g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.setLineDash([]);
    for (let k = 0; k < 6; k++) {
      const a = t*0.25 + k*Math.PI/3, x = cx + Math.cos(a)*R, y = cy + Math.sin(a)*R;
      g.save(); g.translate(x + u*0.14, y + u*0.18); g.fillStyle = '#2a2a2a'; garments[k % 4](g, u*1.1); g.restore();
      g.save(); g.translate(x, y); const gg = g.createLinearGradient(-u, -u, u, u); gg.addColorStop(0, '#ffffff'); gg.addColorStop(0.55, '#d8d8d8'); gg.addColorStop(1, '#8e8e8e'); g.fillStyle = gg; garments[k % 4](g, u*1.1); g.restore();
    }
    g.save(); g.translate(cx, cy + R*0.08);
    const s = R*0.42;
    g.strokeStyle = '#e8e8e8'; g.lineWidth = mx(1.2, s*0.06); g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, -s*0.62); g.lineTo(0, -s*0.8); g.arc(s*0.12, -s*0.8, s*0.12, Math.PI, Math.PI*2.1); g.stroke();
    g.beginPath(); g.moveTo(-s*0.85, -s*0.2); g.lineTo(0, -s*0.62); g.lineTo(s*0.85, -s*0.2); g.stroke();
    g.save(); g.translate(s*0.1, s*0.12); g.fillStyle = '#262626'; garments[0](g, s*1.05); g.restore();
    const sg = g.createLinearGradient(-s, -s*0.6, s*0.8, s); sg.addColorStop(0, '#f2f2f2'); sg.addColorStop(0.5, '#bdbdbd'); sg.addColorStop(1, '#707070'); g.fillStyle = sg; garments[0](g, s*1.05);
    g.fillStyle = '#7a7a7a'; g.fillRect(-s*0.3, s*0.05, s*0.6, mx(1, s*0.05));
    g.restore();
  },
  // DoongSil: the Incheon T1 airside map, pods driving along the concourse and the two piers
  pod(g, w, h, t) {
    const cx = w*0.5, cy = h*1.3, R = h*0.75, bw = h*0.045, pw = w*0.035;
    const ang = a => [cx + Math.sin(a)*R, cy - Math.cos(a)*R], A = 0.53, J = 0.31;
    const pier = s => { const [x0, y0] = ang(s*J); return [[x0, y0], [cx + s*w*0.4, h*0.09]]; };
    // concourse band and piers
    g.strokeStyle = '#8c8c8c'; g.lineCap = 'round';
    g.lineWidth = bw*2; g.beginPath(); g.arc(cx, cy, R, -Math.PI/2 - A, -Math.PI/2 + A); g.stroke();
    g.lineWidth = pw*2; for (const s of [-1, 1]) { const [[x0, y0], [x1, y1]] = pier(s); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
    // centre lane, dashed
    g.strokeStyle = '#6a6a6a'; g.lineWidth = 1; g.setLineDash([3, 3]);
    g.beginPath(); g.arc(cx, cy, R, -Math.PI/2 - A, -Math.PI/2 + A); g.stroke();
    for (const s of [-1, 1]) { const [[x0, y0], [x1, y1]] = pier(s); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
    g.setLineDash([]);
    // docks with parked pods
    const docks = [pier(-1)[1], pier(1)[1], ang(-A), ang(A)];
    for (const [x, y] of docks) {
      g.fillStyle = '#9a9a9a'; g.beginPath(); g.arc(x, y, h*0.075, 0, 7); g.fill();
      g.fillStyle = '#5a5a5a'; g.beginPath(); g.arc(x, y, h*0.075, 0, 7); g.lineWidth = 1; g.strokeStyle = '#5a5a5a'; g.setLineDash([2, 2]); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#ffffff'; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) g.fillRect(Math.round(x + i*h*0.03) - 1, Math.round(y + j*h*0.03) - 1, 2, 2);
    }
    // gates along the concourse
    g.fillStyle = '#222'; for (let i = 0; i < 6; i++) { const [x, y] = ang(-0.42 + i*0.168); g.beginPath(); g.arc(x, y + bw*0.1, h*0.022, 0, 7); g.fill(); }
    // T1
    g.fillStyle = '#e6e6e6'; g.font = `600 ${h*0.12}px "Wanted Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.textAlign = 'left';
    // pods on the move: concourse ping-pong, piers up and down
    const pods = [];
    for (let i = 0; i < 4; i++) { const p = Math.abs(fract(t*0.05 + i*0.27)*2 - 1); pods.push(ang(-A*0.9 + p*A*1.8)); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const [[x0, y0], [x1, y1]] = pier(s), p = Math.abs(fract(t*0.07 + i*0.33 + (s > 0 ? 0.15 : 0))*2 - 1);
      pods.push([x0 + (x1 - x0)*p, y0 + (y1 - y0)*p]);
    }
    for (const [x, y] of pods) {
      const gl = g.createRadialGradient(x, y, 0, x, y, h*0.022); gl.addColorStop(0, 'rgba(255,255,255,.5)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gl; g.fillRect(x - h*0.022, y - h*0.022, h*0.044, h*0.044);
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, mx(0.8, h*0.009), 0, 7); g.fill();
    }
  },
  // Resonance: the talking robot's screen sends ripples to the other one
  robots(g, w, h, t) {
    const u = mn(w/2.9, h/4.4), cx = w*0.5, cy = h*0.42;
    g.lineWidth = 1;
    for (let k = 0; k < 5; k++) {
      const f = fract(t*0.22 + k/5); g.strokeStyle = `rgba(255,255,255,${0.16*(1 - f)})`;
      g.beginPath(); g.arc(cx - 0.78*u, cy - 0.3*u, u*(0.7 + f*1.8), 0, 7); g.stroke();
    }
    bot(g, cx - 0.78*u, cy, u, t, true, false); bot(g, cx + 0.78*u, cy, u, t, true, true);
  },
  // LG: an isometric room; walls and floor stay dim, the appliances are shaded white boxes, a small phone pings each in turn
  phone(g, w, h, t) {
    const S = mn(w*0.5, h*0.46), cx = w*0.5, oy = h*0.4;
    const P = (x, y, z) => [cx + (x - z)*0.866*S, oy + (x + z)*0.5*S - y*S];
    const poly = (pts, f) => { g.beginPath(); pts.forEach(([x, y, z], i) => { const [X, Y] = P(x, y, z); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fillStyle = f; g.fill(); };
    // room: back-left wall, back-right wall, floor
    poly([[0,0,0],[0,0,1],[0,0.62,1],[0,0.62,0]], '#3a3a3a');
    poly([[0,0,0],[1,0,0],[1,0.62,0],[0,0.62,0]], '#4e4e4e');
    poly([[0,0,0],[1,0,0],[1,0,1],[0,0,1]], '#2a2a2a');
    poly([[0.45,0.24,0],[0.8,0.24,0],[0.8,0.5,0],[0.45,0.5,0]], '#6a6a6a');
    poly([[0.3,0,0.35],[0.72,0,0.35],[0.72,0,0.75],[0.3,0,0.75]], '#333');
    // an iso box: top, left face, right face; shade 0..1
    const box = (x, y, z, dx, dy, dz, k) => {
      const c = v => `rgb(${v},${v},${v})`;
      poly([[x, y + dy, z],[x + dx, y + dy, z],[x + dx, y + dy, z + dz],[x, y + dy, z + dz]], c(Math.round(255*k)));
      poly([[x, y, z + dz],[x + dx, y, z + dz],[x + dx, y + dy, z + dz],[x, y + dy, z + dz]], c(Math.round(200*k)));
      poly([[x + dx, y, z],[x + dx, y, z + dz],[x + dx, y + dy, z + dz],[x + dx, y + dy, z]], c(Math.round(150*k)));
    };
    // sofa, dim
    box(0.05, 0, 0.42, 0.18, 0.12, 0.36, 0.32); box(0.02, 0, 0.42, 0.05, 0.22, 0.36, 0.28);
    // appliances: the four things the phone reaches
    const T = 1.3, seq = t/T, idx = Math.floor(seq) % 4, p = fract(seq);
    const D = [
      { at:[0.1, 0.5, 0.08], draw:k => box(0.05, 0, 0.04, 0.12, 0.48, 0.1, k) },
      { at:[0.86, 0.3, 0.12], draw:k => box(0.8, 0, 0.06, 0.12, 0.28, 0.12, k) },
      { at:[0.86, 0.55, 0.82], draw:k => { box(0.85, 0, 0.8, 0.02, 0.48, 0.02, k*0.8); box(0.8, 0.46, 0.75, 0.12, 0.08, 0.12, k); } },
      { at:[0.5, 0.25, 0.9], draw:k => { box(0.4, 0, 0.84, 0.22, 0.12, 0.12, 0.4); box(0.46, 0.12, 0.86, 0.08, 0.13, 0.07, k); } }
    ];
    D.forEach((d, i) => { const lit = i === idx && p > 0.5 ? 1 - (p - 0.5)/0.5 : 0; d.draw(0.78 + 0.22*lit); });
    // the phone, held in the middle of the room
    box(0.44, 0.34, 0.5, 0.1, 0.006, 0.17, 0.95);
    const [px, py] = P(0.49, 0.36, 0.58), d = D[idx], [dx, dy] = P(...d.at);
    g.lineWidth = mx(1, h*0.006);
    if (p < 0.5) {
      const k = sstep(p/0.5);
      g.strokeStyle = `rgba(255,255,255,${0.6*(1 - k)})`; g.beginPath(); g.ellipse(px, py, S*0.1*(0.5 + k), S*0.05*(0.5 + k), 0, 0, 7); g.stroke();
      for (let j = 0; j < 3; j++) {
        const q = mx(0, k - j*0.08), x = px + (dx - px)*q, y = py + (dy - py)*q - Math.sin(q*Math.PI)*h*0.1;
        g.fillStyle = `rgba(255,255,255,${1 - j*0.3})`; g.beginPath(); g.arc(x, y, h*(0.013 - j*0.003), 0, 7); g.fill();
      }
    } else {
      const k = (p - 0.5)/0.5;
      for (let j = 0; j < 2; j++) { const r = S*(0.06 + (k + j*0.35)*0.14); g.strokeStyle = `rgba(255,255,255,${mx(0, 1 - k - j*0.35)})`; g.beginPath(); g.ellipse(dx, dy, r, r*0.55, 0, 0, 7); g.stroke(); }
    }
  },
};
// where each scene's picture is centred, so it can sit on the shared middle line
export const SC = { robots:0.435, phone:0.47, pod:0.4, nudge:0.47, logo:0.47 }, ZM = { robots:1.15, phone:1.0, pod:1.0, nudge:1.0, logo:1.1 };
// Nudge Mute: the front of its LED matrix, changing with each notification
const LED = { w: 32, h: 64 }, ledC = document.createElement('canvas'); ledC.width = LED.w; ledC.height = LED.h;
const lg = ledC.getContext('2d', { willReadFrequently: true });
const DIG = { 0:'111101101101111', 1:'010110010010111', 2:'111001111100111', 3:'111001111001111', 4:'101101111001001', 5:'111100111001111', 6:'111100111101111', 7:'111001001001001', 8:'111101111101111', 9:'111101111001111' };
const ledStates = [
  // clock over a dusk glow
  (g, w, h, t) => {
    let gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1014'); gr.addColorStop(0.55, '#2a0f14'); gr.addColorStop(0.75, '#6e1a12'); gr.addColorStop(1, '#2a0f10'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    gr = g.createLinearGradient(0, h*0.6, w, h); gr.addColorStop(0, '#e6b8ff'); gr.addColorStop(0.35, '#ffb23a'); gr.addColorStop(0.6, '#ff5a12'); gr.addColorStop(1, 'rgba(255,90,18,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, h*(0.62 + 0.02*Math.sin(t))); g.quadraticCurveTo(w*0.5, h*(0.86 + 0.03*Math.sin(t*1.3)), w, h*0.82); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.fillStyle = 'rgba(255,128,24,.85)'; g.fillRect(0, 0, 2, h); g.fillRect(w - 2, 0, 2, h);
    const d = new Date(), hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0');
    g.fillStyle = '#ffffff';
    [[hh, 25], [mm, 33]].forEach(([str, y]) => [...str].forEach((ch, k) => { const m = DIG[ch]; for (let p = 0; p < 15; p++) if (m[p] === '1') g.fillRect(12 + k*4 + p % 3, y + Math.floor(p/3), 1, 1); }));
  },
  // a breathing blob
  (g, w, h, t) => {
    g.fillStyle = '#050507'; g.fillRect(0, 0, w, h);
    const s = 1 + 0.06*Math.sin(t*1.6); g.save(); g.translate(w/2, h*0.46); g.scale(1, 1.9*s);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, w*0.48*s); gr.addColorStop(0, '#ff8a00'); gr.addColorStop(0.3, '#ffd21a'); gr.addColorStop(0.5, '#ffb8d8'); gr.addColorStop(0.68, '#7a6cff'); gr.addColorStop(0.85, '#2a2aa8'); gr.addColorStop(1, 'rgba(10,10,40,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, w*0.48*s, 0, 7); g.fill(); g.restore();
  },
  // a soft card
  (g, w, h, t) => {
    g.fillStyle = '#050507'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#7a3cff'; rr(g, 3.5, 12, w - 7, h - 24, 4); g.fill();
    const gr = g.createLinearGradient(0, 14 + Math.sin(t)*2, 0, h - 14); gr.addColorStop(0, '#0a2fb0'); gr.addColorStop(0.2, '#0a8cf0'); gr.addColorStop(0.5, '#b8b8ff'); gr.addColorStop(0.75, '#ffc8b0'); gr.addColorStop(1, '#ff8a2a');
    g.fillStyle = gr; rr(g, 5, 14, w - 10, h - 28, 3); g.fill();
  },
  // a colour square over a dim field
  (g, w, h, t) => {
    let gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a4a2a'); gr.addColorStop(0.3, '#1a1012'); gr.addColorStop(0.6, '#2a1022'); gr.addColorStop(1, '#3a2266'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    gr = g.createLinearGradient(4, 34, 28, 12); gr.addColorStop(0, '#ffb020'); gr.addColorStop(0.45, '#ff2a6a'); gr.addColorStop(0.75, '#e020c0'); gr.addColorStop(1, '#8a3cff');
    g.fillStyle = 'rgba(255,90,160,.6)'; rr(g, 3, 11, w - 6, 25, 2); g.fill();
    g.fillStyle = gr; rr(g, 4 + Math.sin(t)*0.5, 12, w - 8, 23, 2); g.fill();
  }
];
function ledFrame(t) {
  const n = ledStates.length, T = 3.6, k = t/T, a = Math.floor(k) % n, b = (a + 1) % n, f = sstep(mn(1, mx(0, (fract(k) - 0.8)/0.2)));
  lg.globalAlpha = 1; ledStates[a](lg, LED.w, LED.h, t);
  if (f > 0) { lg.globalAlpha = f; ledStates[b](lg, LED.w, LED.h, t); lg.globalAlpha = 1; }
  return lg.getImageData(0, 0, LED.w, LED.h).data;
}
