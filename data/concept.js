import { esc, svgT, svgLn, svgNode } from '@/lib/portfolio/html';

// ---------- concept page: second page of every project (edit the words here) ----------
export const CONCEPT = {
  nudge: {
    bg: 'img/mute-key.jpg',
    paraH: 'Topic',
    para: '핸드폰을 부착하는 순간, 핸드폰의 모든 알림을 모바일과 비슷한 폼의 디스플레이를 통해 블러리하게 필터링을 해주는 디바이스. 정보를 확인하고 싶을때 다가가면 화면이 뚜렷해짐',
    key: 'Key Ideas',
    pillars: [['소리 대신 빛'], ['가까이 가면 선명하게'], ['정보의 선택']]
  },
  resonance: {
    bg: 'img/res-party.jpg',
    pins: [[0.196, 0.375, '추론형', 'Reasoning AI'], [0.293, 0.25, '창의형', 'Creative AI']],
    stmt: 'AI that reads the table,<br>then steps back',
    para: '친구들의 와인 파티 상황에 대입해, 두 AI가 대화에 먼저 참여하고 제안한 뒤 물러나는 모습을 전시에서 경험하도록 함',
    key: 'Key Ideas',
    pillars: [['먼저 다가감', '부르지 않아도 테이블 위 대화와 무드를 읽고 먼저 말을 건넴'], ['두 개의 관점', '추론형과 생성형 두 AI가 서로 상의해 하나 이상의 답을 제시'], ['조용한 퇴장', '제안한 뒤 물러나 대화의 주인공을 사람에게 돌려줌']],
    svg: () => [
      svgLn('M200 430 C200 380 250 350 280 330', .7), svgLn('M330 430 C330 390 330 370 330 360', .8), svgLn('M470 430 C470 390 470 370 470 360', .9), svgLn('M600 430 C600 380 550 350 520 330', 1),
      svgNode(`<circle class="fill" cx="300" cy="215" r="150"/>${svgT(230, 200, 'Reasoning AI')}${svgT(230, 230, '추론형', 's')}`, .2),
      svgNode(`<circle class="fill" cx="500" cy="215" r="150"/>${svgT(570, 200, 'Creative AI')}${svgT(570, 230, '생성형', 's')}`, .35),
      svgNode(`<rect class="solid" x="335" y="196" width="130" height="38" rx="19"/><text class="t dk" x="400" y="216" style="font-size:17px">Resonance</text>`, .6),
      `<line class="ln" pathLength="1" x1="120" y1="450" x2="680" y2="450" style="transition-delay:.4s"/>`,
      ...[200, 330, 470, 600].map((x, k) => svgNode(`<circle class="solid" cx="${x}" cy="430" r="13"/>`, .5 + k*.08)),
      svgNode(svgT(400, 490, '테이블 위의 대화와 무드', 'cap'), .9)
    ].join('')
  },
  lg: {
    map: {
      root: '사용자의 추상 단어를 적정 온도, 조도, 음악 파라미터로 판단',
      leaves: [['TV', '온도, 습도, 조도 파라미터를 반영하여 컬러와 텍스트로 표출', 'img/lg-mm-tv.jpg'], ['에어컨', '온도, 습도 파라미터를 반영하여 컬러와 텍스트로 표출', 'img/lg-mm-ac.jpg'], ['스피커', '음악, 조도 파라미터를 반영하여 컬러와 텍스트로 표출', 'img/lg-mm-sp.jpg']]
    },
    stmt: 'One agent,<br>many moods',
    para: '퇴근 후 가족이 함께 거실에 들어오는 상황에서, 각자의 한마디에 맞춰 거실 환경이 바뀌는 모습을 보여줌',
    key: 'Key Ideas',
    pillars: [['여러 사람, 한 공간', 'QR로 여러 명이 동시에 접속해 각자 느끼는 감각을 이야기함'], ['공감 조율', '에이전트가 서로 다른 요구 사이의 균형점을 찾아 가전을 움직임'], ['보이는 판단', 'AI의 판단과 행동을 화면과 공간의 변화로 시각화']],
    svg: () => {
      const ppl = [110, 250, 390], dev = [['조명', 95], ['TV', 195], ['공기청정기', 295], ['스피커', 395]];
      return [
        ...ppl.map((y, k) => svgLn(`M150 ${y} C250 ${y} 260 250 300 250`, .6 + k*.08)),
        ...dev.map(([, y], k) => svgLn(`M500 250 C540 250 560 ${y} 615 ${y}`, 1 + k*.08)),
        svgNode(svgT(110, 40, 'PEOPLE', 'cap'), .2), svgNode(svgT(690, 40, 'APPLIANCES', 'cap'), .2),
        ...ppl.map((y, k) => svgNode(`<circle class="fill" cx="110" cy="${y}" r="40"/>${svgT(110, y - 6, 'ABC'[k])}${svgT(110, y + 18, '감정 · 맥락', 's')}`, .25 + k*.1)),
        svgNode(`<circle class="solid" cx="400" cy="250" r="100"/><text class="t dk" x="400" y="236">FURON</text><text class="s dk" x="400" y="266" style="opacity:1">공감지능 에이전트</text>`, .55),
        ...dev.map(([t, y], k) => svgNode(`<rect class="fill" x="615" y="${y - 24}" width="150" height="48" rx="24"/>${svgT(690, y, t, 's')}`, .9 + k*.1)),
        `<circle class="pulse" cx="400" cy="250" r="108" style="fill:none;stroke:#fff;stroke-width:1.5"/>`
      ].join('');
    }
  },
  closie: {
    bg: 'img/cl-concept2.jpg',
    noquote: '사람은 이름과 가죽을 남기고, 옷은 태그와 기억을 남기죠.\n클로지에서 오랜 기간 동안 순환하고, 더 이상 재활용이 될 수 없는 옷들은\n이 인터넷 옷의 무덤에 들어오게 됩니다.\n\n생명을 다한 클로지는 자주 자신을 입었던 친구에게 연락을 남기고\n그 기억은 계속 이곳에 남겨진답니다.',
    stmt: 'Clothes with<br>a life of their own',
    para: '클로지 스테이션에 걸린 옷을 고르고 태깅해, 옷과 친구가 되는 과정을 전시에서 체험하도록 함',
    key: 'Key Ideas',
    pillars: [['이름이 있는 옷', '옷마다 이름과 성격을 담은 네임 태그를 부여'], ['스스로 쓰는 일기', '함께한 순간의 사진, 날씨, 장소로 옷이 직접 일기를 씀'], ['이어지는 기억', '다음 사람에게 옷의 여정과 추억이 함께 전해짐']],
    svg: () => {
      const R = 175, cx = 400, cy = 255, st = [['만남', '옷을 고름'], ['태깅', '네임 태그 접속'], ['기록', '순간을 저장'], ['일기', '옷이 쓰는 기억']];
      const pt = a => [cx + Math.cos(a)*R, cy + Math.sin(a)*R];
      return [
        `<circle class="ln" pathLength="1" cx="${cx}" cy="${cy}" r="${R}" style="transition-delay:.4s;transform:rotate(-90deg);transform-origin:${cx}px ${cy}px"/>`,
        svgNode(`<circle class="solid" cx="${cx}" cy="${cy}" r="82"/><text class="t dk" x="${cx}" y="${cy - 12}">Closie</text><text class="s dk" x="${cx}" y="${cy + 18}" style="opacity:1">이름이 있는 옷</text>`, .2),
        ...st.map(([t, sb], k) => { const [x, y] = pt(-Math.PI/2 + k*Math.PI/2); return svgNode(`<circle class="fill" cx="${x}" cy="${y}" r="50"/>${svgT(x, y - 8, t)}${svgT(x, y + 16, sb, 's')}`, .7 + k*.15); }),
        ...[0, 1, 2, 3].map(k => { const a = -Math.PI/4 + k*Math.PI/2, x = cx + Math.cos(a)*(R + 62), y = cy + Math.sin(a)*(R + 62); return svgNode(`<circle class="solid" cx="${x}" cy="${y}" r="9"/>`, 1.3 + k*.08); }),
        svgNode(svgT(cx, cy + R + 62 + 28 > 500 ? 500 : cy + R + 85, '사람에서 사람으로 이어지는 옷의 여정', 'cap'), 1.5)
      ].join('');
    }
  },
  doongsil: {
    vid: 'img/ds-heat.mp4', vid2: 'img/ds-station.jpg',
    stmt: 'Airside, your own<br>quiet room',
    para: '새벽에 출국하는 유학생이 에어사이드에서 라이드를 불러 쉬다가 게이트에 닿는 상황으로 보여줌',
    key: 'Key Ideas',
    pillars: [['부르기', '모바일 웹에서 라이드 또는 충전소를 골라 바로 호출'], ['타고 쉬기', '이동하며 AI 보이스와 대화하고, 소리와 빛을 단계적으로 차단해 휴식'], ['이어보기', '연착 같은 변화가 생기면 화면이 다시 또렷해지며 상황을 전달']],
    svg: () => {
      const tl = [['05:30', '도착장'], ['06:00', '체크인'], ['06:40', '보안검색'], ['07:30', '에어사이드']], xs = [100, 300, 500, 700];
      const sat = [['대기', 175, 300], ['휴식', 175, 420], ['충전', 625, 300], ['정보', 625, 420]];
      return [
        `<line class="ln" pathLength="1" x1="100" y1="95" x2="700" y2="95" style="transition-delay:.3s"/>`,
        ...tl.map(([t, sb], k) => svgNode(`<circle class="${k === 3 ? 'solid' : 'fill'}" cx="${xs[k]}" cy="95" r="${k === 3 ? 14 : 9}"/>${svgT(xs[k], 48, t, 's')}${svgT(xs[k], 132, sb, k === 3 ? 't' : 's')}`, .3 + k*.12)),
        svgLn('M700 150 C700 250 560 250 480 300', .9),
        ...sat.map(([, x, y], k) => svgLn(`M${x < 400 ? x + 50 : x - 50} ${y} L${x < 400 ? 318 : 482} ${y < 360 ? 335 : 385}`, 1.3 + k*.06)),
        svgNode(`<circle class="solid" cx="400" cy="360" r="90"/><text class="t dk" x="400" y="346">DoongSil</text><text class="s dk" x="400" y="376" style="opacity:1">1인 라이드</text>`, 1.05),
        ...sat.map(([t, x, y], k) => svgNode(`<rect class="fill" x="${x - 50}" y="${y - 22}" width="100" height="44" rx="22"/>${svgT(x, y, t, 's')}`, 1.4 + k*.08)),
        `<circle class="pulse" cx="400" cy="360" r="98" style="fill:none;stroke:#fff;stroke-width:1.5"/>`
      ].join('');
    }
  }
};
