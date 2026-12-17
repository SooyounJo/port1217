// ---------- helpers ----------
export const H = Math.hypot, ab = Math.abs, mx = Math.max, mn = Math.min;
export const small = innerWidth < 760, N = small ? 8000 : 14000, G = 0.064;
let seed = 11;
export const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const box = (x,y,z,bx,by,bz) => { const qx=ab(x)-bx, qy=ab(y)-by, qz=ab(z)-bz; return H(mx(qx,0),mx(qy,0),mx(qz,0)) + mn(mx(qx,qy,qz),0); };
export const box2 = (x,y,bx,by) => { const qx=ab(x)-bx, qy=ab(y)-by; return H(mx(qx,0),mx(qy,0)) + mn(mx(qx,qy),0); };
export const cylY = (x,y,z,r,h) => { const dx=H(x,z)-r, dy=ab(y)-h; return mn(mx(dx,dy),0) + H(mx(dx,0),mx(dy,0)); };
export const cap = (x,y,z,ax,ay,bx,by,r) => { const px=x-ax, py=y-ay, vx=bx-ax, vy=by-ay; const h = mn(mx((px*vx+py*vy)/(vx*vx+vy*vy),0),1); return H(px-vx*h, py-vy*h, z) - r; };
export const ext = (d2, z, t) => mx(d2, ab(z) - t);
export const rot2 = (x,y,a) => [x*Math.cos(a)-y*Math.sin(a), x*Math.sin(a)+y*Math.cos(a)];
export const fract = x => x - Math.floor(x);
export const sstep = x => x*x*(3-2*x);
export const vh3 = (i,j,k) => { const v = Math.sin(i*127.1 + j*311.7 + k*74.7)*43758.5453; return v - Math.floor(v); };
export const vnoise = (x,y,z) => {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
  let fx = x-i, fy = y-j, fz = z-k; fx = sstep(fx); fy = sstep(fy); fz = sstep(fz);
  const L = (a,b,t) => a + (b-a)*t;
  return L(L(L(vh3(i,j,k),vh3(i+1,j,k),fx), L(vh3(i,j+1,k),vh3(i+1,j+1,k),fx), fy),
           L(L(vh3(i,j,k+1),vh3(i+1,j,k+1),fx), L(vh3(i,j+1,k+1),vh3(i+1,j+1,k+1),fx), fy), fz)*2 - 1;
};
export const fbm = (x,y,z) => vnoise(x,y,z)*0.55 + vnoise(x*2.1,y*2.1,z*2.1)*0.28 + vnoise(x*4.3,y*4.3,z*4.3)*0.14;
