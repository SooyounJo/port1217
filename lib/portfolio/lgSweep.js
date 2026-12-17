/* LG topic: drag the vertical bar across the room; the phone values change with it */
export function initLgSweep() {
  let el=null, cur=1, tgt=1, raf=0, drag=null;
  function paint(){
    const i=Math.min(2,Math.floor(cur)), f=cur-i, w=k=>k===i?1-f:k===i+1?f:0;
    el.querySelectorAll('.sweep img').forEach((im,k)=>{ im.style.zIndex = k===i?1:k===i+1?2:0; im.style.opacity = k===i?1:k===i+1?f:0; });
    const nn=Math.round(cur); el.querySelectorAll('.scr').forEach((sc,k)=>{ sc.classList.toggle('on', k===nn); sc.style.opacity=''; });
    const bar=el.querySelector('.vbar'); bar.style.left=(cur/3*100)+'%'; bar.querySelector('.tag').style.transform=`translateX(${-cur/3*100}%)`;
    const n=Math.round(cur); bar.querySelector('.tag').textContent=['Calm Blue','Neutral White','Warm Pink','Golden Evening'][n]; bar.setAttribute('aria-valuenow',n);
  }
  function loop(){ cur+=(tgt-cur)*0.2; if(Math.abs(tgt-cur)<0.002) cur=tgt; paint(); raf = cur===tgt?0:requestAnimationFrame(loop); }
  const go=()=>{ if(!raf) raf=requestAnimationFrame(loop); };
  function setX(sw,x){ const r=sw.getBoundingClientRect(); tgt=Math.max(0,Math.min(3,(x-r.left)/r.width*3)); go(); }
  document.addEventListener('pointerdown',e=>{
    const sw=e.target.closest&&e.target.closest('.lgTopic .sweep'); if(!sw) return;
    el=sw.closest('.lgTopic'); drag=sw; sw.classList.add('drag'); sw.setPointerCapture(e.pointerId); setX(sw,e.clientX); e.preventDefault();
  });
  document.addEventListener('pointermove',e=>{ if(drag) setX(drag,e.clientX); });
  document.addEventListener('pointerup',()=>{ if(drag){ drag.classList.remove('drag'); drag=null; tgt=Math.round(tgt); go(); } });
  document.addEventListener('keydown',e=>{
    const b=document.activeElement; if(!b||!b.classList||!b.classList.contains('vbar')) return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.stopPropagation(); e.preventDefault(); el=b.closest('.lgTopic'); tgt=Math.max(0,Math.min(3,Math.round(tgt)+(e.key==='ArrowRight'?1:-1))); go(); }
  },true);
}
