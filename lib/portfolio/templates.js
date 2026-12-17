import { esc, colsHtml } from '@/lib/portfolio/html';
import { CONCEPT } from '@/data/concept';
import { RES, NMT, LGMOOD, LGT, CLT, DST, DSF } from '@/data/content';
import { CV } from '@/data/cv';

export const DEV_ICON = [
  '<svg viewBox="0 0 40 40"><rect x="4" y="9" width="32" height="19" rx="2"/><path d="M15 33h10M20 28v5"/></svg>',
  '<svg viewBox="0 0 40 40"><rect x="13" y="3" width="14" height="34" rx="3"/><circle cx="20" cy="11" r="3"/><path d="M16 20h8M16 24h8M16 28h8"/></svg>',
  '<svg viewBox="0 0 40 40"><rect x="11" y="5" width="18" height="30" rx="5"/><circle cx="20" cy="24" r="5.5"/><circle cx="20" cy="12" r="2"/></svg>'
];
export const mindMap = m => { const Y = [12, 50, 88]; return `<div class="mm">
  <div class="it rv" style="left:var(--m);top:50%"><h3>Agent</h3><p>${esc(m.root)}</p></div>
  <i class="hl" style="left:24.6vw;width:24.2vw;top:50%;transition-delay:.25s"></i>
  <i class="vl" style="left:48.8vw;top:${Y[0]}%;height:${Y[2] - Y[0]}%;transition-delay:.6s"></i>
  ${m.leaves.map(([d, t, src], i) => `<i class="hl" style="left:48.8vw;width:1.2vw;top:${Y[i]}%;transition-delay:${0.85 + i*0.1}s"></i>
  <div class="it ic rv" style="left:var(--c3);top:${Y[i]}%;transition-delay:${0.95 + i*0.1}s">${DEV_ICON[i]}<h3>${esc(d)}</h3><p>${esc(t)}</p></div>
  <figure class="rv" style="top:${Y[i]}%;transition-delay:${1.1 + i*0.1}s"><img src="${src}" alt="${esc(d)} screen"></figure>`).join('')}
</div>`; };
export const conceptLayer = st => { const c = CONCEPT[st.pages]; if (!c) return ''; return `<div class="cx">${c.bg ? `<img class="cbg" src="${c.bg}" alt=""><i class="cbgs"></i>` : ''}${c.quote ? `<p class="quote rv">${esc(c.quote).replace(/\n/g, '<br>')}</p>` : ''}${c.bg3 ? `<img class="cbg3" src="${c.bg3}" alt=""><i class="cbg3s"></i>` : ''}${(c.pins || []).map(([x, y, a, b, x2, y2]) => `<span class="pinl rv" data-x="${x}" data-y="${y}" data-x2="${x2 || x}" data-y2="${y2 || y}"><b>${esc(a)}</b>${esc(b)}</span>`).join('')}${c.map ? mindMap(c.map) : ''}${c.vid ? `<figure class="cvid rv"><video src="${c.vid}" muted loop playsinline autoplay preload="auto" aria-label="T1 airside crowding heatmap over a day"></video>${c.vid2 ? `<img class="v2" src="${c.vid2}" alt="Personal mobility charging zone with four DoongSil rides">` : ''}</figure>` : ''}<p class="key rv">Concept</p><div class="info rv" style="transition-delay:.12s"><div class="role"><h2>Keywords</h2><div class="pills">${c.pillars.map(([k]) => `<span>${esc(k)}</span>`).join('')}</div></div><div class="topic"><h2>${esc(c.paraH || 'Concept')}</h2><p>${esc(c.para)}</p></div></div></div>`; };
export const conceptSection = st => { const c = CONCEPT[st.pages]; if (!c) return ''; return `<section class="pConcept" style="background:${st.col};--pc:${st.col}"><h2 class="ptitle rv">${esc(st.title)} : Concept</h2>
  <div class="lc"><p class="lbl rv">Concept</p><h3 class="stmt rv">${c.stmt}</h3><p class="para rv">${esc(c.para)}</p></div>
  <div class="dia"><svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${c.svg()}</svg></div>
  <p class="key rv">${esc(c.key)}</p>${colsHtml(c.pillars)}</section>`; };
// scroll-pinned pair flow: only the pictures and words change as you scroll
export const swapFlow = (title, steps) => `<section class="swf" style="height:${steps.length*100}vh"><div class="pin"><h2 class="ptitle">${esc(title)}</h2>
  ${[0, 1].map(side => `<figure class="sf${side}">${steps.map((st, i) => `<img src="${st[side][2]}" alt="${esc(st[side][0])}"${i ? ' loading="lazy"' : ' class="on"'}>`).join('')}</figure>
  <div class="sc${side}">${steps.map((st, i) => `<div${i ? '' : ' class="on"'}><h3>${esc(st[side][0])}</h3><p>${esc(st[side][1])}</p></div>`).join('')}</div>`).join('')}
  ${steps.length > 2 ? `<div class="sdots">${steps.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>` : ''}
</div></section>`;
export const PAGESETS = {
  nudge: () => `<section class="nmAngle"><div class="pin"><h2 class="ptitle rv"><span class="t1">Alert Blur : Topic</span><span class="t2">Alert Blur : UI</span></h2>
    <div class="stage" aria-label="3D model of Alert Blur, drag to rotate"><canvas class="nm3d" data-src="img/nm-model.json"></canvas></div>
    <div class="mpick" role="group" aria-label="Notification screens">${NMT.modes.map(([t, m], i) => `<button type="button" data-m="${m}"${i ? '' : ' class="on"'} style="transition-delay:${0.1 + i*0.08}s"><img src="img/mute-scr-${m}${m < 4 ? 'c' : ''}.jpg" alt=""><span>${esc(t)}</span></button>`).join('')}</div>
    <div class="tx"><p class="big rv">Light Instead<br>of a Ring</p>${colsHtml(NMT.topic)}</div></div></section>
  ${swapFlow('Alert Blur : Flow', NMT.flow)}
  <section class="pEx abView"><h2 class="ptitle">Alert Blur : View</h2>
    <figure class="f1"><img src="img/mute-vw-a.jpg" alt="The Alert Blur prototype showing a large blurred clock on its LED panel"></figure>
    <figure class="f2"><img src="img/mute-vw-b.jpg" alt="The LED panel being tested next to a laptop"></figure>
    <figure class="f3 fgrid"><img src="img/nm-f00.jpg" alt="" loading="lazy"><img src="img/nm-f01.jpg" alt="" loading="lazy"><img src="img/nm-f02.jpg" alt="" loading="lazy"><img src="img/nm-f10.jpg" alt="" loading="lazy"><img src="img/nm-f11.jpg" alt="" loading="lazy"><img src="img/nm-f12.jpg" alt="" loading="lazy"><img src="img/nm-f13.jpg" alt="" loading="lazy"><img src="img/nm-f20.jpg" alt="" loading="lazy"><img src="img/nm-f21.jpg" alt="" loading="lazy"><img src="img/nm-f22.jpg" alt="" loading="lazy"><img src="img/nm-f23.jpg" alt="" loading="lazy"><img src="img/nm-f30.jpg" alt="" loading="lazy"><img src="img/nm-f31.jpg" alt="" loading="lazy"><img src="img/nm-f32.jpg" alt="" loading="lazy"><img src="img/nm-f33.jpg" alt="" loading="lazy"><img src="img/nm-f40.jpg" alt="" loading="lazy"><img src="img/nm-f41.jpg" alt="" loading="lazy"><img src="img/nm-f42.jpg" alt="" loading="lazy"><img src="img/nm-f43.jpg" alt="" loading="lazy"><img src="img/nm-f50.jpg" alt="" loading="lazy"><img src="img/nm-f51.jpg" alt="" loading="lazy"><img src="img/nm-f52.jpg" alt="" loading="lazy"><img src="img/nm-f53.jpg" alt="" loading="lazy"><img src="img/nm-f60.jpg" alt="" loading="lazy"><img src="img/nm-f61.jpg" alt="" loading="lazy"><img src="img/nm-f62.jpg" alt="" loading="lazy"><img src="img/nm-f63.jpg" alt="" loading="lazy"><img src="img/nm-f70.jpg" alt="" loading="lazy"><img src="img/nm-f71.jpg" alt="" loading="lazy"><img src="img/nm-f72.jpg" alt="" loading="lazy"></figure>
  </section>
`,
  doongsil: () => `<section class="dsTopic"><h2 class="ptitle rv">DoongSil : Topic</h2>
    <div class="hero" style="height:72.1vh"><img src="img/ds2-topic.jpg" alt="A traveller resting in the DoongSil ride beside its mobile screens"></div>
    <p class="big rv">My own space<br>at the airport</p>${colsHtml(DST.topic)}</section>
  <section class="pEx dsRide"><h2 class="ptitle">Ride Branding</h2>
    <figure class="f1" style="width:25.9vw;height:83.7vh"><img src="img/ds2-ride-a.jpg" alt="The ride seat in soft blue velvet"></figure>
    <figure class="f3" style="left:29.6vw;width:68vw;height:83.8vh"><img src="img/ds2-ride-b.jpg" alt="The DoongSil ride with its motif and style cards"></figure>
  </section>
  <section class="dsUiB"><img src="img/ds2-ui.jpg" alt="A hand holding the DoongSil app at the airport with floating ride cards"><h2 class="ptitle rv">UI Branding</h2></section>
  <section class="pEx dsAx"><h2 class="ptitle">AX Branding</h2>
    <figure class="f3" style="left:2.7vw;width:94.9vw;height:72.1vh"><img src="img/ds2-ax.jpg" alt="The cabin in four lighting stages, from bright to dim"></figure>
    <div class="cols"><div class="rv" style="left:2.4vw"><h3>Fade</h3><p>사용자가 잠들기까지, 소리 및 조명을 단계적으로 차단하여 온전히 외부와 차단된채 본인만의 휴식을 취할 수 있도록 도움</p></div></div>
  </section>
  ${swapFlow('DoongSil : Flow', DSF)}
  <section class="pEx"><h2 class="ptitle">DoongSil : Detail View</h2>
    <figure class="f1"><img src="img/ds2-ex-a.jpg" alt="Mobile screens in the cloud, blur and cabin window style"></figure>
    <figure class="f2"><img src="img/ds2-ex-b.jpg" alt="Ride display screens for listening and mute"></figure>
    <figure class="f3"><img src="img/ds2-ex-c.jpg" alt="The DoongSil ride model"></figure>
  </section>`,
  closie: () => `<section class="clTopic"><h2 class="ptitle rv">Closie : Topic</h2>
    <figure class="wv"><video data-rate="2" src="img/cl-topic.mp4" muted loop playsinline preload="auto" aria-label="Closie web: sliding through the wardrobes to meet clothes"></video></figure>
    <p class="big rv">Clothes That<br>Remember</p>${colsHtml(CLT.topic)}</section>
  <section class="clFlow"><div class="pin"><h2 class="ptitle">Closie : Flow</h2>
    ${CLT.flow.map(([h, p, src], i) => `<div class="st" style="left:${[2.4, 26.35, 50, 73.6][i]}vw"><figure><img src="${src}" alt=""></figure><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}
  </div></section>
  <section class="pEx clEx"><h2 class="ptitle">Closie : Exhibition View</h2>
    <figure class="f1"><img src="img/cl-ex-1.jpg" alt="The Closie Station booth with a projected puffer jacket"></figure>
    <figure class="f2"><video src="img/cl-ex-v.mp4" muted loop playsinline autoplay preload="auto" aria-label="Visitors using Closie at the exhibition"></video></figure>
    <figure class="f3"><img src="img/cl-ex-3.jpg" alt="The Closie web on an iMac and a tablet, with name tags on a denim mat"></figure>
  </section>`,
  resonance: () => `
  <section id="pTopic"><h2 class="ptitle rv">Resonance : Topic</h2>
    <div class="pair rv" style="left:2.4vw;transition-delay:.1s"><img class="bk" src="img/res-beige-back.jpg" alt="Beige Resonance robot, back"><img class="fr" src="img/res-beige-front.jpg" alt="Beige Resonance robot, front display"><span class="ptag"><b>추론형</b>Reasoning AI</span></div>
    <div class="pair rv" style="left:50vw;transition-delay:.22s"><img class="bk" src="img/res-terra-back.jpg" alt="Terracotta Resonance robot, back"><img class="fr" src="img/res-terra-front.jpg" alt="Terracotta Resonance robot, front display"><span class="ptag"><b>창의형</b>Creative AI</span></div>
    <p class="big rv">Two Minds<br>at the Table</p>${colsHtml(RES.topic)}</section>
  <section id="pVid"><h2 class="ptitle">Resonance : Flow</h2>
    <div class="vbox"><video class="vid" src="img/res-flow.mp4" muted loop playsinline preload="metadata"></video></div>
    <div class="cols flow4">${RES.vflow.map(([h, p], i) => `<div class="rv" style="left:${[2.4, 26.4, 50, 73.6][i]}vw;transition-delay:${0.15 + i*0.12}s"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </section>
  <section id="pEx" class="pEx"><h2 class="ptitle">Resonance : Exhibition View</h2>
    <figure class="f1"><img src="img/res-ex-robot.jpg" alt="Resonance robot on its exhibition stand"></figure>
    <figure class="f2"><img src="img/res-ex-monitor.jpg" alt="Exhibition table with the web prototype and the robot"></figure>
    <figure class="f3"><video src="img/res-ex-video.mp4" muted loop playsinline preload="auto" aria-label="The Resonance prototype running at the exhibition"></video></figure>
  </section>`,
  lg: () => `<section class="lgTopic"><h2 class="ptitle rv">LG : Topic</h2>
    <div class="lgPhone rv">${LGMOOD.map((m, k) => `<div class="scr${k === 1 ? ' on' : ''}" style="background-image:url(img/lg-scr-${m.img}.jpg)">${m.vals.map((v, j) => `<b style="left:${[40, 69, 30, 70][j]}%;top:${[25, 41, 51, 64][j]}%">${esc(v)}</b>`).join('')}<p><strong>'${esc(m.word)}'</strong>에 맞춰 집을 조성하였어요!<br>집안을 둘러보며 확인해주세요</p></div>`).join('')}<img class="frame" src="img/lg-phone.png" alt="Mobile screen showing the values the agent set for the room"></div>
    <div class="sweep"><img src="img/lg-mood-blue.jpg" alt="The living room in a calm blue mood"><img src="img/lg-mood-white.jpg" alt="The living room installation in white light"><img src="img/lg-mood-pink.jpg" alt="The same room shifted to a warm pink"><img src="img/lg-mood-yellow.jpg" alt="The same room in a golden evening mood"><div class="vbar" role="slider" aria-label="Room mood, drag left or right" aria-valuemin="0" aria-valuemax="3" aria-valuenow="1" tabindex="0"><i class="kn"></i><span class="tag">Neutral White</span></div></div>
    <p class="big rv">Orchestrating<br>One Room for Everyone</p>${colsHtml(LGT.topic)}</section>
  <section class="lgFlow"><div class="pin"><h2 class="ptitle">LG : Flow</h2>
    ${LGT.flow.map(([h, p, src], i) => `<div class="st" style="left:${[2.4, 26.35, 50, 73.6][i]}vw"><figure><img src="${src}" alt=""></figure><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}
  </div></section>
  <section id="lgEx" class="pEx"><h2 class="ptitle">LG : Exhibition View</h2>
    <figure class="f1"><img src="img/lg-ex-1.jpg" alt="A visitor in front of the landscape screen"></figure>
    <figure class="f2"><img src="img/lg-ex-2.jpg" alt="A visitor scanning the QR code"></figure>
    <figure class="f3"><img src="img/lg-ex-3.jpg" alt="Two visitors on the sofas in the living room installation"></figure>
  </section>`
};
export const coverSection = st => `<section data-proj="${esc(st.title)}" class="pcover${CONCEPT[st.pages] ? ' dual' : ''}${CONCEPT[st.pages] && (CONCEPT[st.pages].vid2 || CONCEPT[st.pages].bg3) ? ' tri' : ''}"><div class="pin"><img src="${st.cover}" alt=""><canvas class="dotc" aria-hidden="true"></canvas><div class="sc"></div><div class="sc2"></div>
  <p class="pm">${(st.meta || []).map((l, i) => i ? `<span>${esc(l)}</span>` : `<b>${esc(l)}</b>`).join('')}</p>
  ${st.clogo ? `<img class="plogo" src="${st.clogo}" alt="${esc(st.ctitle || st.title)}">` : `<h2 class="pt">${esc(st.ctitle || st.title)}</h2>`}
  <div class="info">${st.role ? `<div class="role"><h2>${esc(st.roleH || 'Team Project Role')}</h2><div class="pills">${st.role.map(r => `<span>${esc(r)}</span>`).join('')}</div></div>` : ''}${st.topic ? `<div class="topic"><h2>Topic</h2><p>${esc(st.topic)}</p></div>` : ''}</div>${conceptLayer(st)}</div></section>`;
export const endSection = () => `<section class="pEnd" data-proj="Thank you" aria-label="Thank you">
  <div class="lf"><p class="em rv"><b>Thank you</b><span>Interaction Designer</span><span>dus10167@naver.com</span></p><h2 class="en rv">Sooyoun Jo</h2></div>
  <div class="rt"></div>
</section>`;

const rows = list => `<ul>${list.map(([d, t, sub]) => `<li><time>${esc(d)}</time><b>${esc(t)}</b><small>${esc(sub)}</small></li>`).join('')}</ul>`;
export const cvHtml = () => `<div></div>
  <div class="col"><h3>Core AX & System Design<small>${CV.core.length}</small></h3>${rows(CV.core)}<h3>Physical Interaction<small>${CV.physical.length}</small></h3>${rows(CV.physical)}</div>
  <div class="col"><h3>AX & AI Flow<small>${CV.flow.length}</small></h3>${rows(CV.flow)}</div>
  <div class="col"><h3>Profile</h3><dl><dt>Role</dt><dd>Agent Designer</dd><dt>Years</dt><dd>2023–2026</dd><dt>Education</dt><dd>한국예술종합학교 학사</dd><dt>Lab</dt><dd>CCID AI랩 연구원</dd><dt>Email</dt><dd>dus10167@naver.com</dd></dl>
    <h3>Skills</h3><div class="sk">${CV.skills.map(([h, l]) => `<div><b>${esc(h)}</b><span>${l.map(esc).join('<br>')}</span></div>`).join('')}</div>
    <h3>Work Style<small>‘단기 프로토타이핑 검증’</small></h3><div class="ws">${CV.work.map(esc).map(w => `<span>${w}</span>`).join('<i>→</i>')}</div></div>
  <div class="cvb"><div class="tags">${CV.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div><p class="q">${esc(CV.quote)}</p></div>`;
