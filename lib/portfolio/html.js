export const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
export const colsHtml = rows => `<div class="cols">${rows.map(([h, p], i) => `<div class="rv" style="left:${[26.4, 50, 73.6][i]}vw;transition-delay:${0.15 + i*0.12}s"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>`;
export const svgT = (x, y, t, cls = 't') => `<text class="${cls}" x="${x}" y="${y}">${esc(t)}</text>`;
export const svgLn = (d, delay) => `<path class="ln" pathLength="1" d="${d}" style="transition-delay:${delay}s"/>`;
export const svgNode = (inner, delay) => `<g class="n" style="transition-delay:${delay}s">${inner}</g>`;
