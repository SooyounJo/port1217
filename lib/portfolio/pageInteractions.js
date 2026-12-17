export function initPageInteractions() {
document.addEventListener('click', e => {
  const b = e.target.closest('.nmAngle .mpick button');
  if (b) { const sec = b.closest('.nmAngle'); sec.querySelectorAll('.mpick button').forEach(x => x.classList.toggle('on', x === b)); const cv = sec.querySelector('canvas.nm3d'); if (cv) cv.dataset.vid = 'img/mute-ui-' + b.dataset.m + '.mp4'; return; }
  const c = e.target.closest('.muUi .mcard'); if (c) c.classList.toggle('flip');
});
document.addEventListener('keydown', e => { const c = e.target.closest && e.target.closest('.muUi .mcard'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.classList.toggle('flip'); } });
}
