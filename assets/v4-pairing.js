/* ============================================================
   주모댕이 v4.0.1 — 「사주 × 한 잔 페어링 카드」
   빛깔(色) · 도수(度) · 온도(溫) × 오늘의 만세력·기분 동적 결합
   DOM 카드 렌더 + 저장용 캔버스 이미지(1080px) 생성
   ============================================================ */

/* 오늘의 오행·기분·한마디를 결합한 동적 한 줄 (축별) */
function pairBridges(r){
  const dom=ELEM[r.dom], lack=ELEM[r.lack];
  const dp=r.tp[r.dom], lp=r.tp[r.lack], bpv=r.bp[r.dom];
  const mood=r.chip.label;
  const inten=(MOOD_INTENSITY.find(x=>Math.abs(x.v-r.coef)<0.01)||MOOD_INTENSITY[1]).label;
  const word=(r.lex&&r.lex.matched&&r.lex.hits&&r.lex.hits.length)?r.lex.hits[0].w:'';
  const moodStr=`‘${mood}’(${inten})${word?` · 한마디 ‘${word}’`:''}`;
  const axis=r.isBal?'balance':r.dom;
  const T={
    hwa:{
      color:`타고난 사주에선 火 ${bpv}%였는데 오늘은 ${dp}% — ${moodStr}까지 겹쳐 열이 오른 날입니다. 이 빛깔이 먼저 시야의 온도를 낮춥니다.`,
      body:`오늘은 火가 넘치고 ${lack.han}(${lack.kr}) ${lp}%로 가장 얇습니다. ${moodStr}의 마음이 만든 날 선 긴장을 이 가벼운 바디가 부딪히지 않고 풀어냅니다.`,
      temp:`뜨겁게 오른 火 ${dp}%의 열기를, 이 차가운 온도가 가장 얇은 ${lack.kr}(${lack.han}) ${lp}%의 자리를 채우며 내려줍니다.`
    },
    to:{
      color:`타고난 사주에선 土 ${bpv}%였는데 오늘은 ${dp}% — ${moodStr}까지 겹쳐 몸이 무거운 날입니다. 이 빛깔이 무거운 기운을 깨우는 첫 자극입니다.`,
      body:`오늘은 土가 넘치고 ${lack.han}(${lack.kr}) ${lp}%로 가장 얇습니다. ${moodStr}으로 가라앉은 몸에 이 가벼운 산미와 도수가 작은 시동을 걸어줍니다.`,
      temp:`무겁게 머문 土 ${dp}%에, 서늘한 온도가 가장 얇은 ${lack.kr}(${lack.han}) ${lp}%의 기운을 불어넣어 정체된 흐름을 뚫습니다.`
    },
    mok:{
      color:`타고난 사주에선 木 ${bpv}%였는데 오늘은 ${dp}% — ${moodStr}까지 겹쳐 생각이 사방으로 뻗는 날입니다. 이 빛깔이 벌어진 가지를 한곳으로 모읍니다.`,
      body:`오늘은 木이 넘치고 ${lack.han}(${lack.kr}) ${lp}%로 가장 얇습니다. ${moodStr}으로 흩어진 집중을 이 잔의 도수와 정확함이 하나로 묶어줍니다.`,
      temp:`뻗으려는 木 ${dp}%에, 이 차가운 온도가 가장 얇은 ${lack.kr}(${lack.han}) ${lp}%의 기운을 채워 넣어 과열된 생각을 가라앉힙니다.`
    },
    geum:{
      color:`타고난 사주에선 金 ${bpv}%였는데 오늘은 ${dp}% — ${moodStr}까지 겹쳐 마음에 날이 선 날입니다. 이 빛깔이 그 각을 둥글게 감쌉니다.`,
      body:`오늘은 金이 넘치고 ${lack.han}(${lack.kr}) ${lp}%로 가장 얇습니다. ${moodStr}의 서슬을 이 잔의 둥근 바디가 차분하게 눕혀줍니다.`,
      temp:`차갑게 벼린 金 ${dp}%에, 이 온도가 가장 얇은 ${lack.kr}(${lack.han}) ${lp}%의 기운을 더해 냉정함을 부드러운 중심으로 바꿉니다.`
    },
    su:{
      color:`타고난 사주에선 水 ${bpv}%였는데 오늘은 ${dp}% — ${moodStr}까지 겹쳐 생각이 깊어지는 날입니다. 이 빛깔이 차가운 생각을 따뜻하게 감쌉니다.`,
      body:`오늘은 水가 넘치고 ${lack.han}(${lack.kr}) ${lp}%로 가장 얇습니다. ${moodStr}으로 깊어진 생각에 이 잔의 온화한 바디가 둑을 세워줍니다.`,
      temp:`고인 水 ${dp}%의 냉기를, 이 따뜻한 온도가 가장 얇은 ${lack.kr}(${lack.han}) ${lp}%의 기운을 불어넣어 데우고 흐름을 잠시 멈춥니다.`
    },
    balance:{
      color:`다섯 기운이 고르게 놓인 날입니다(가장 두꺼운 ${dom.han} ${dp}% · 가장 얇은 ${lack.han} ${lp}%). ${moodStr}의 마음까지 고르게 안고, 이 빛깔이 오늘의 균형을 그대로 비춥니다.`,
      body:`어느 기운도 넘치지 않는 날입니다. ${moodStr}의 마음을 흔들지 않고, 이 잔의 바디가 오늘의 고른 리듬을 그대로 지켜줍니다.`,
      temp:`균형 잡힌 오행 위에 이 온도가 가장 얇은 ${lack.kr}(${lack.han}) ${lp}%의 결까지 골고루 어우러지게 합니다.`
    }
  };
  return T[axis]||T.balance;
}

/* v4.3 — 신규 술 43종은 각 항목의 pc(짧은 페어링 문안)로, 없으면 축별 기본값으로 채운다 */
const PC_AXIS_PAL={
  hwa:['#EAFBFF','#9FDCE8','#3D8FB0'], to:['#EAFBE0','#BEE6B4','#6FAF8A'],
  mok:['#FFF3D0','#E6C27A','#9A6A2F'], geum:['#F3E6D2','#C99A63','#7A4A22'],
  su:['#FFE3C8','#E39A6A','#9A4B2F'], balance:['#F8EED8','#D8B77E','#8C6322']
};
function pairEntryOf(drink){
  if(!drink) return null;
  if(typeof PAIRING!=='undefined' && PAIRING[drink.id]) return PAIRING[drink.id];
  if(drink.pc){
    const pc=drink.pc;
    return {
      palette: pc.pal || PC_AXIS_PAL[drink.axis] || PC_AXIS_PAL.balance,
      colorName: pc.cn || '한 잔의 빛깔', color: pc.c || '',
      bodyName: pc.bn || `${drink.abv}의 바디`, body: pc.b || '',
      tempName: pc.tn || drink.temp, temp: pc.t || '',
      release: pc.r || ''
    };
  }
  const pal=PC_AXIS_PAL[drink.axis]||PC_AXIS_PAL.balance;
  return {
    palette: pal,
    colorName: drink.name+'의 빛깔',
    color: `${drink.name}의 빛은 오늘 넘치는 ${ELEM[drink.axis]?ELEM[drink.axis].han:'기운'}의 결을 한 겹 눌러 주는 색입니다.`,
    bodyName: `${drink.abv}의 바디`,
    body: `${drink.name}은 ${drink.abv}, ${drink.temp}로 나가는 잔입니다. 오늘의 마음에 무리 없이 얹히는 무게입니다.`,
    tempName: drink.temp,
    temp: `${drink.temp}로 내보내는 온도가 오늘의 기운을 한쪽으로 기울이지 않게 잡아 줍니다.`,
    release: `${drink.tag}`
  };
}

function pairingModel(r){
  const drink=r.drink;
  const entry=pairEntryOf(drink) || pairEntryOf(DRINKS.find(d=>d.id==='old-fashioned')) || {palette:PC_AXIS_PAL.balance,colorName:'',color:'',bodyName:'',body:'',tempName:'',temp:'',release:''};
  const inp=r.inp||{};
  const inten=(MOOD_INTENSITY.find(x=>Math.abs(x.v-r.coef)<0.01)||MOOD_INTENSITY[1]).label;
  const word=(r.lex&&r.lex.matched&&r.lex.hits&&r.lex.hits[0])?r.lex.hits[0].w:'';
  return {
    entry, drink,
    dom:ELEM[r.dom], lack:ELEM[r.lack],
    domPct:r.tp[r.dom], lackPct:r.tp[r.lack], bpDom:r.bp[r.dom],
    isBal:!!r.isBal, mood:r.chip.label, inten, word,
    dateStr:`${inp.y}. ${pad(+inp.m)}. ${pad(+inp.d)}`,
    palette:entry.palette,
    colorName:entry.colorName, color:entry.color,
    bodyName:entry.bodyName, body:entry.body,
    tempName:entry.tempName, temp:entry.temp,
    release:entry.release,
    today:pairBridges(r)
  };
}

/* ---------- DOM 카드 ---------- */
function pairingBlock(han,label,title,text,today,palette,kind){
  return `
    <div class="pc-block pc-${kind}" style="--sw1:${palette[0]};--sw2:${palette[1]};--sw3:${palette[2]}">
      <div class="pc-bh">
        <span class="pc-han">${han}</span>
        <div class="pc-btx">
          <div class="pc-bk">${label}</div>
          <div class="pc-bt">${esc(title)}</div>
        </div>
        ${kind==='color'?'<span class="pc-swatch" aria-hidden="true"></span>':''}
      </div>
      <p class="pc-txt">${esc(text)}</p>
      <p class="pc-today"><b>오늘의 당신</b>${esc(today)}</p>
    </div>`;
}

function pairingHTML(r){
  let M;
  try{ M=pairingModel(r); }catch(e){ console.error('[pairing]',e); return ''; }
  const p=M.palette;
  return `
  <section class="pairing-card" id="pairing-card" aria-label="사주와 한 잔의 페어링 카드">
    <div class="pc-frame">
      <i class="pc-corner tl" aria-hidden="true"></i><i class="pc-corner tr" aria-hidden="true"></i>
      <i class="pc-corner bl" aria-hidden="true"></i><i class="pc-corner br" aria-hidden="true"></i>
      <header class="pc-head">
        <div class="pc-kicker">SAJU × GLASS · PAIRING</div>
        <div class="pc-seal" aria-hidden="true">合</div>
        <h3 class="pc-title">사주 × 한 잔</h3>
        <div class="pc-sub">${esc(todayStr())} · ${esc(M.dateStr)}생 · ${esc(M.mood)} ${esc(M.inten)}</div>
      </header>
      <div class="pc-hero">
        <div class="pc-glass"><img src="assets/${esc(M.drink.img)}" alt="${esc(M.drink.name)}" loading="lazy"></div>
        <div class="pc-hero-tx">
          <div class="pc-name">${esc(M.drink.name)}</div>
          <div class="pc-en">${esc(M.drink.en)}</div>
          <div class="pc-meta">${esc(M.drink.cat)} · ${esc(M.drink.abv)} · ${esc(M.drink.temp)}</div>
        </div>
      </div>
      <div class="pc-chips">
        <span class="pc-chip"><i style="background:${M.dom.hex}"></i>${M.isBal?'가장 두꺼운':'넘치는'} ${M.dom.han} ${M.domPct}%</span>
        <span class="pc-chip"><i style="background:${M.lack.hex}"></i>가장 얇은 ${M.lack.han} ${M.lackPct}%</span>
        <span class="pc-chip">${esc(M.mood)} · ${esc(M.inten)}</span>
        ${M.word?`<span class="pc-chip word">‘${esc(M.word)}’</span>`:''}
      </div>
      ${pairingBlock('色','빛깔 · COLOR',M.colorName,M.color,M.today.color,p,'color')}
      ${pairingBlock('度','도수 · BODY',M.bodyName,M.body,M.today.body,p,'body')}
      ${pairingBlock('溫','온도 · SERVING',M.tempName,M.temp,M.today.temp,p,'temp')}
      ${(()=>{ const k=(typeof knowledgeSummary==='function')?knowledgeSummary(r):null; return k?pairingBlock(k.han,k.label,k.title,k.text,k.today,p,'know'):''; })()}
      <div class="pc-release">
        <div class="pc-rk">오늘의 해방감 · RELEASE</div>
        <p class="pc-rt">${esc(M.release)}</p>
      </div>
      <footer class="pc-foot">
        <span class="pc-sign">주모댕이</span>
        <span class="pc-brand">SIMYA HANOK BAR · @issue_puppy</span>
      </footer>
      <div class="pc-legal">오락용 콘텐츠 · 만 19세 이상 · 지나친 음주는 건강에 해롭습니다</div>
    </div>
  </section>
  <!-- v4.6.3 — 타로 상향 배치 : '이 카드 이미지로 저장' 바로 위 컴팩트 1줄 훅 배너 -->
  <button type="button" class="tarot-mid-hook" id="btn-tarot-open-mid" aria-label="오늘 고민, 타로 3장으로 더 풀어보기">
    <span class="tmh-ico" aria-hidden="true">✦</span>
    <span class="tmh-tx">오늘 고민, 타로 3장으로 더 풀어보기</span>
    <span class="tmh-arr" aria-hidden="true">→</span>
  </button>
  <div class="pc-save-row">
    <button type="button" class="pc-save-btn" id="btn-pairing-save">이 카드 이미지로 저장</button>
    <div class="pc-save-hint">화면을 그대로 캡처해도 예쁘게 담기지만, 버튼을 누르면 깔끔한 카드 한 장으로 저장돼요.</div>
  </div>`;
}

/* ============================================================
   저장용 이미지 (1080 × 가변) — 한옥 심야 바 골드 프레임 카드
   ============================================================ */
function pcRoundRect(c,x,y,w,h,r){
  r=Math.min(r,w/2,h/2);
  c.beginPath();
  c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r);
  c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r);
  c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath();
}
function pcWrap(c,text,maxW){
  // 한글은 공백 단위로, 너무 긴 덩어리는 글자 단위로 줄바꿈
  const words=String(text).split(' ').filter(Boolean);
  const lines=[]; let line='';
  const pushLong=(w)=>{
    let chunk='';
    for(const ch of w){
      if(c.measureText(chunk+ch).width>maxW && chunk){ lines.push(chunk); chunk=ch; }
      else chunk+=ch;
    }
    return chunk;
  };
  for(const raw of words){
    const w=c.measureText(raw).width>maxW?pushLong(raw):raw;
    const t=line?line+' '+w:w;
    if(c.measureText(t).width>maxW && line){ lines.push(line); line=w; }
    else line=t;
  }
  if(line) lines.push(line);
  return lines;
}

async function makePairingImage(){
  const r=last; if(!r) return null;
  try{ if(document.fonts&&document.fonts.ready) await document.fonts.ready; }catch(e){}
  const M=pairingModel(r);
  const p=M.palette;
  const W=1080, MX=76, CW=W-MX*2;
  const [bg,drinkImg,dogImg]=await Promise.all([
    loadImg('assets/bg-hanok-bar.webp'),
    loadImg('assets/'+M.drink.img),
    loadImg('assets/jumodangi-welcome.webp')
  ]);

  /* --- 측정 패스 --- */
  const mc=document.createElement('canvas').getContext('2d');
  const F=(w,s,fam)=>`${w} ${s}px ${fam}`;
  const SANS='Pretendard,sans-serif', SERIF='"Gowun Batang",serif', DISP='"Black Han Sans",sans-serif', ROUND='Jua,"Do Hyeon",sans-serif', HAND='"Nanum Pen Script","Nanum Pen",cursive';
  const TEXTW=CW-72-28;      // 뱃지 오른쪽 본문 폭
  const BOXW=CW-72-24;       // '오늘의 당신' 박스 폭
  const BOXTW=BOXW-40;       // 박스 안쪽 글줄 폭
  const measureBlock=(label,title,text,today)=>{
    mc.font=F(700,30,SANS); const tl=pcWrap(mc,title,TEXTW);
    mc.font=F(400,25,SERIF); const bl=pcWrap(mc,text,TEXTW);
    mc.font=F(400,22,SANS); const tdl=pcWrap(mc,today,BOXTW);
    const tyAfter=66 + tl.length*39 + 2 + bl.length*37;
    const boxTop=tyAfter-24;
    const boxH=64+(tdl.length-1)*32;
    return {tl,bl,tdl,h: boxTop+boxH+18};
  };
  const kSum=(typeof knowledgeSummary==='function')?knowledgeSummary(r):null;
  const blocks=[
    {han:'色',label:'빛깔 · COLOR',title:M.colorName,text:M.color,today:M.today.color,kind:'color'},
    {han:'度',label:'도수 · BODY',title:M.bodyName,text:M.body,today:M.today.body,kind:'body'},
    {han:'溫',label:'온도 · SERVING',title:M.tempName,text:M.temp,today:M.today.temp,kind:'temp'},
    ...(kSum?[{han:kSum.han,label:kSum.label,title:kSum.title,text:kSum.text,today:kSum.today,kind:'know'}]:[])
  ].map(b=>({...b,...measureBlock(b.label,b.title,b.text,b.today)}));
  mc.font=F(400,20,SANS);
  const chipsLine=`${M.isBal?'가장 두꺼운':'넘치는'} ${M.dom.han} ${M.domPct}%   ·   가장 얇은 ${M.lack.han} ${M.lackPct}%   ·   ${M.mood} · ${M.inten}${M.word?`   ·   ‘${M.word}’`:''}`;
  const chipLines=pcWrap(mc,chipsLine,880);
  mc.font=F(400,36,HAND);
  const relLines=pcWrap(mc,M.release,CW-80);

  let y=0;
  const headH=270;
  const heroH=200;
  const chipH=chipLines.length*32+18;
  const blocksH=blocks.reduce((s,b)=>s+b.h+18,0);
  const relH=46+relLines.length*46+30;
  const footH=150;
  const H = 58 + headH + 20 + heroH + chipH + 14 + blocksH + 16 + relH + 20 + footH + 58;

  const cv=document.createElement('canvas'); cv.width=W; cv.height=H;
  const c=cv.getContext('2d');

  /* --- 배경 --- */
  if(bg) drawCover(c,bg,0,0,W,H); else { c.fillStyle='#07120F'; c.fillRect(0,0,W,H); }
  let g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'rgba(5,12,10,.82)'); g.addColorStop(.4,'rgba(4,10,8,.88)');
  g.addColorStop(.75,'rgba(4,10,8,.93)'); g.addColorStop(1,'rgba(3,7,6,.97)');
  c.fillStyle=g; c.fillRect(0,0,W,H);
  let rg=c.createRadialGradient(W*.2,180,40,W*.2,180,560);
  rg.addColorStop(0,'rgba(255,170,80,.2)'); rg.addColorStop(.6,'rgba(255,150,60,.05)'); rg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=rg; c.fillRect(0,0,W,H);
  rg=c.createRadialGradient(W*.92,H*.7,40,W*.92,H*.7,620);
  rg.addColorStop(0,'rgba(30,142,114,.22)'); rg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=rg; c.fillRect(0,0,W,H);

  /* --- 골드 이중 프레임 --- */
  c.strokeStyle='rgba(242,196,109,.5)'; c.lineWidth=2.6; c.strokeRect(36,36,W-72,H-72);
  c.strokeStyle='rgba(242,196,109,.16)'; c.lineWidth=1.4; c.strokeRect(52,52,W-104,H-104);
  c.strokeStyle='rgba(242,196,109,.82)'; c.lineWidth=4;
  [[36,36,1,1],[W-36,36,-1,1],[36,H-36,1,-1],[W-36,H-36,-1,-1]].forEach(([x,yy,sx,sy])=>{
    c.beginPath(); c.moveTo(x,yy+sy*46); c.lineTo(x,yy); c.lineTo(x+sx*46,yy); c.stroke();
  });

  /* --- 헤더 --- */
  c.textAlign='center';
  y=58+44;
  c.fillStyle='rgba(242,196,109,.82)'; c.font=F(400,21,'"Barlow Condensed"');
  letterSpaced(c,'SIMYA HANOK BAR',W/2,y,8);
  y+=58;
  c.fillStyle='#FBEACB'; c.font=F(400,50,'Hanna,"Do Hyeon"');
  c.fillText('주모댕이',W/2,y-4);
  y+=38;
  c.fillStyle='rgba(242,196,109,.86)'; c.font=F(400,20,'"Barlow Condensed"');
  letterSpaced(c,'SAJU × ONE GLASS · PAIRING READING',W/2,y,5);
  y+=34;
  c.fillStyle='rgba(218,225,217,.9)'; c.font=F(400,21,SANS);
  c.fillText(`${todayStr()} · ${M.dateStr}생 · ${M.mood} ${M.inten}`,W/2,y);
  y+=22;
  c.strokeStyle='rgba(242,196,109,.22)'; c.lineWidth=1.2;
  c.beginPath(); c.moveTo(140,y); c.lineTo(W-140,y); c.stroke();

  /* --- 히어로 (잔 이미지 + 이름) --- */
  const heroTop=y+22;
  const cx=148, cy=heroTop+86, cr=86;
  c.save();
  rg=c.createRadialGradient(cx,cy,cr*.4,cx,cy,cr+70);
  rg.addColorStop(0,'rgba(255,180,90,.3)'); rg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=rg; c.beginPath(); c.arc(cx,cy,cr+70,0,Math.PI*2); c.fill(); c.restore();
  c.save(); c.beginPath(); c.arc(cx,cy,cr,0,Math.PI*2); c.clip();
  if(drinkImg) drawCover(c,drinkImg,cx-cr,cy-cr,cr*2,cr*2); else { c.fillStyle='#0b1512'; c.fillRect(cx-cr,cy-cr,cr*2,cr*2); }
  c.restore();
  c.strokeStyle='rgba(242,196,109,.9)'; c.lineWidth=3.4; c.beginPath(); c.arc(cx,cy,cr,0,Math.PI*2); c.stroke();
  c.strokeStyle='rgba(242,196,109,.28)'; c.lineWidth=1.6; c.beginPath(); c.arc(cx,cy,cr+11,0,Math.PI*2); c.stroke();

  c.textAlign='left';
  const tx=264;
  c.fillStyle='#FCEECF'; c.font=F(400,fitFont(c,M.drink.name,700,58,ROUND,2),ROUND);
  c.fillText(M.drink.name,tx,heroTop+80);
  c.fillStyle='rgba(242,196,109,.85)'; c.font=F(400,19,'"Bodoni Moda"');
  c.fillText(M.drink.en,tx,heroTop+112);
  c.fillStyle='rgba(200,210,202,.9)'; c.font=F(400,20,SANS);
  c.fillText(`${M.drink.cat} · ${M.drink.abv} · ${M.drink.temp}`,tx,heroTop+144);
  c.textAlign='center';

  /* --- 오늘의 만세력 칩 라인 --- */
  y=heroTop+200;
  const chipBoxTop=y-26, chipBoxH=chipLines.length*32+14;
  c.fillStyle='rgba(242,196,109,.08)';
  pcRoundRect(c,W/2-460,chipBoxTop,920,chipBoxH,18); c.fill();
  c.strokeStyle='rgba(242,196,109,.26)'; c.lineWidth=1.2; c.stroke();
  for(const ln of chipLines){
    c.fillStyle='#F0DDB7'; c.font=F(400,20,SANS);
    c.fillText(ln,W/2,y+1);
    y+=32;
  }
  y+=20;

  /* --- 3블록 --- */
  for(const b of blocks){
    const bx=MX, by=y, bw=CW, bh=b.h;
    c.fillStyle='rgba(10,24,20,.72)';
    pcRoundRect(c,bx,by,bw,bh,20); c.fill();
    c.strokeStyle='rgba(242,196,109,.18)'; c.lineWidth=1.4; c.stroke();
    // 왼쪽 포인트 바 (잔 색 팔레트)
    const lg=c.createLinearGradient(0,by+18,0,by+bh-18);
    lg.addColorStop(0,p[0]); lg.addColorStop(.55,p[1]); lg.addColorStop(1,p[2]);
    c.fillStyle=lg; pcRoundRect(c,bx+10,by+18,5,bh-36,3); c.fill();

    const colX=bx+68;
    // 한자 원형 뱃지
    const hx=bx+40, hy=by+42;
    const hg=c.createLinearGradient(hx,hy-16,hx,hy+16);
    hg.addColorStop(0,'#F7D89B'); hg.addColorStop(1,'#D9A44E');
    c.fillStyle=hg; c.beginPath(); c.arc(hx,hy,18,0,Math.PI*2); c.fill();
    c.fillStyle='#1A1307'; c.font=F(400,20,'Hanna,"Do Hyeon"'); c.textAlign='center';
    c.fillText(b.han,hx,hy+7);

    // 라벨 (왼쪽 정렬 + 자간) + 타이틀
    c.textAlign='left';
    c.fillStyle='rgba(242,196,109,.82)'; c.font=F(400,17,'"Barlow Condensed"');
    let lx=colX;
    for(const ch of b.label){ c.fillText(ch,lx,by+30); lx+=c.measureText(ch).width+2.4; }
    let ty=by+66;
    c.fillStyle='#FBEDD2'; c.font=F(700,30,SANS);
    for(const ln of b.tl){ c.fillText(ln,colX,ty); ty+=39; }

    // 색 스와치
    if(b.kind==='color'){
      const sx=bx+bw-52, sy=by+42, sr=21;
      const sg=c.createLinearGradient(sx-sr,sy-sr,sx+sr,sy+sr);
      sg.addColorStop(0,p[0]); sg.addColorStop(.55,p[1]); sg.addColorStop(1,p[2]);
      c.fillStyle=sg; c.beginPath(); c.arc(sx,sy,sr,0,Math.PI*2); c.fill();
      c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=2; c.stroke();
    }

    // 본문
    ty+=2;
    c.fillStyle='#E1D9C9'; c.font=F(400,25,SERIF);
    for(const ln of b.bl){ c.fillText(ln,colX,ty); ty+=37; }

    // 오늘의 당신 박스
    const tdTop=ty-24;
    const tdH=64+(b.tdl.length-1)*32;
    const tdX=colX, tdW=BOXW;
    c.fillStyle='rgba(242,196,109,.08)';
    pcRoundRect(c,tdX,tdTop,tdW,tdH,12); c.fill();
    c.fillStyle='rgba(242,196,109,.75)';
    pcRoundRect(c,tdX,tdTop,4,tdH,2); c.fill();
    c.fillStyle='rgba(242,196,109,.95)'; c.font=F(700,15,SANS);
    c.fillText('오늘의 당신',tdX+20,tdTop+26);
    c.fillStyle='#EBD8B1'; c.font=F(400,22,SANS);
    let tdy=tdTop+54;
    for(const ln of b.tdl){ c.fillText(ln,tdX+20,tdy); tdy+=32; }
    y+=bh+18;
  }
  y+=6;

  /* --- 오늘의 해방감 --- */
  const rTop=y, rH=relH-6;
  c.fillStyle='rgba(242,196,109,.07)';
  pcRoundRect(c,MX,rTop,CW,rH,20); c.fill();
  c.strokeStyle='rgba(242,196,109,.4)'; c.lineWidth=1.8; c.stroke();
  c.textAlign='center';
  c.fillStyle='rgba(242,196,109,.84)'; c.font=F(400,18,'"Barlow Condensed"');
  letterSpaced(c,'오늘의 해방감 · RELEASE',W/2,rTop+42,4);
  c.fillStyle='#F9E4B8'; c.font=F(400,36,HAND);
  let ry=rTop+42+46;
  for(const ln of relLines){ c.fillText(ln,W/2,ry); ry+=46; }
  y=rTop+rH+22;

  /* --- 푸터 --- */
  c.strokeStyle='rgba(242,196,109,.22)'; c.lineWidth=1.2;
  c.beginPath(); c.moveTo(150,y); c.lineTo(W-150,y); c.stroke();
  y+=42;
  if(dogImg){
    c.save(); c.beginPath(); c.arc(W/2-146,y-10,26,0,Math.PI*2); c.clip();
    drawCover(c,dogImg,W/2-146-26,y-10-26,52,52); c.restore();
    c.strokeStyle='rgba(242,196,109,.85)'; c.lineWidth=2.4; c.beginPath(); c.arc(W/2-146,y-10,26,0,Math.PI*2); c.stroke();
  }
  c.fillStyle='rgba(242,196,109,.9)'; c.font=F(400,30,'Hanna,"Do Hyeon"'); c.textAlign='left';
  c.fillText('주모댕이',W/2-104,y+2);
  c.fillStyle='rgba(160,172,164,.82)'; c.font=F(400,17,'"Barlow Condensed"'); c.textAlign='right';
  c.fillText('SIMYA HANOK BAR · @issue_puppy',W-84,y+1);
  c.textAlign='center';
  y+=42;
  c.fillStyle='rgba(242,196,109,.75)'; c.font=F(400,19,SANS);
  c.fillText('오락용 콘텐츠입니다 · 만 19세 이상 · 지나친 음주는 건강에 해롭습니다',W/2,y);
  y+=28;
  c.fillStyle='rgba(160,172,164,.64)'; c.font=F(400,17,SANS);
  c.fillText('사주는 만세력 기준 · 결과는 오락용이며 의학적 조언이 아닙니다',W/2,y);

  return cv;
}

/* ---------- 저장 버튼 ---------- */
let pairingBusy=false;
async function savePairingImage(){
  if(pairingBusy) return;
  pairingBusy=true;
  const btns=['#btn-pairing-save','#btn-pairing-save-bottom'].map(s=>$(s)).filter(Boolean);
  const olds=btns.map(b=>b.innerHTML);
  btns.forEach(b=>{ b.disabled=true; b.innerHTML='카드를 그리는 중…'; });
  try{
    const cv=await makePairingImage();
    if(!cv) throw new Error('no canvas');
    await showImageModal(cv,'jumodaengi-pairing.png','사주 × 한 잔 페어링 카드가 준비되었어요.<br>저장해서 오늘의 한 잔을 자랑해 주세요.');
    MET.inc('pairing_save');
  }catch(e){
    console.error('[pairing image]',e);
    try{ alert('카드를 만들지 못했어요. 잠시 후 다시 시도해 주세요.'); }catch(_){}
  }finally{
    btns.forEach((b,i)=>{ b.disabled=false; b.innerHTML=olds[i]; });
    pairingBusy=false;
  }
}
document.addEventListener('click',e=>{
  const t=e.target&&e.target.closest?e.target.closest('#btn-pairing-save,#btn-pairing-save-bottom'):null;
  if(t) savePairingImage();
});
