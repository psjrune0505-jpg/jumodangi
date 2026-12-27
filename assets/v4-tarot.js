/* ============================================================
   주모댕이 v4.5 — 타로 심화 페이지 (5단계 UX 퍼널 · 78장 RWS 원화 · 정/역방향)
   Step 1 결과 하단 훅(#c-tarot-hook) → Step 2 주제 선택 → Step 3 78장 중 9장 드로우
   → Step 4 사주 × 타로 교차 해석 → Step 5 이미지 저장 · 2027 심화 리포트 브릿지
   ※ 카드 앞면·처방 카드는 1909 Rider-Waite-Smith (Public Domain) 원화 assets/tarot/*.webp 를 그린다.
   ※ 뽑을 때마다 35% 확률로 역방향을 판정한다(이미지 180° 회전 + 역방향 키워드·해석).
   ※ 질문 원문은 브라우저 메모리 안에만 둔다. GA4·서버·localStorage 어디로도 보내지 않는다.
   ============================================================ */

const TAROT = {
  step: 2,
  topic: null,
  question: '',
  deck: [],
  picked: [],
  result: null,
  returnY: 0,
  lastTopicEvent: null
};

/* ---------- GA4 익명 이벤트 (코드·단계만, 개인정보 금지) ---------- */
function tarotTrack(name, params){
  try{ if(typeof gtag==='function') gtag('event', String(name), params||{}); }catch(e){}
}

/* ---------- SVG 조각 ---------- */
function tarotIconSVG(key){
  const paths = (typeof TAROT_ICONS!=='undefined' && TAROT_ICONS[key]) || [];
  return `<svg class="tcf-svg" viewBox="0 0 64 64" aria-hidden="true">${paths.map(d=>`<path d="${d}"/>`).join('')}</svg>`;
}
const TAROT_BACK_SVG = `<svg class="tback-svg" viewBox="0 0 100 150" aria-hidden="true">
  <rect x="3" y="3" width="94" height="144" rx="6" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".8"/>
  <rect x="8" y="8" width="84" height="134" rx="4" fill="none" stroke="currentColor" stroke-width=".6" opacity=".55"/>
  <path d="M50 22 L78 75 L50 128 L22 75 Z" fill="none" stroke="currentColor" stroke-width=".9" opacity=".8"/>
  <path d="M50 36 L68 75 L50 114 L32 75 Z" fill="none" stroke="currentColor" stroke-width=".7" opacity=".6"/>
  <circle cx="50" cy="75" r="15" fill="none" stroke="currentColor" stroke-width=".9" opacity=".85"/>
  <circle cx="50" cy="75" r="6" fill="none" stroke="currentColor" stroke-width=".8" opacity=".8"/>
  <path d="M50 60 V90 M35 75 H65 M39 64 L61 86 M61 64 L39 86" stroke="currentColor" stroke-width=".6" opacity=".55"/>
  <path d="M14 20 h6 M14 20 v6 M86 20 h-6 M86 20 v6 M14 130 h6 M14 130 v-6 M86 130 h-6 M86 130 v-6" stroke="currentColor" stroke-width="1" opacity=".8"/>
  <path d="M50 12 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2 z" fill="none" stroke="currentColor" stroke-width=".6" opacity=".7"/>
  <path d="M50 138 l2 -4 4 -2 -4 -2 -2 -4 -2 4 -4 2 4 2 z" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".7"/>
  <circle cx="20" cy="75" r="2.4" fill="currentColor" opacity=".65"/>
  <circle cx="80" cy="75" r="2.4" fill="currentColor" opacity=".65"/>
</svg>`;

/* 카드 앞면 — 1909 RWS 원화(assets/tarot/*.webp) + 역할 배지 + 역방향 배지 */
function tarotFrontInner(card, opts){
  const e = ELEM[card.el];
  opts = opts || {};
  const rev = !!opts.rev;
  return `<span class="tcf-inner${rev?' is-rev':''}" style="--el:${e.hex}">
    <span class="tcf-art"><img class="tcf-img" src="${card.img}" alt="${esc(card.kr)} 카드 원화${rev?' (역방향)':''}" loading="lazy" decoding="async" draggable="false"></span>
    <span class="tcf-role"${opts.roleHidden?' hidden':''}></span>
    <span class="tcf-rev"${rev?'':' hidden'}>역방향</span>
  </span>`;
}

/* ---------- 랜덤 셔플 · 78장 전체 + 정/역방향 ---------- */
const TAROT_REV_RATE = 35;   /* 역방향 자동 판정 확률(%) */
function tarotRand(n){
  try{
    if(window.crypto && crypto.getRandomValues){
      const a = new Uint32Array(1);
      crypto.getRandomValues(a);
      return a[0] % n;
    }
  }catch(e){}
  return Math.floor(Math.random()*n);
}
function tarotFullDeck(){
  return (typeof TAROT_MINOR !== 'undefined') ? TAROT_ARCANA.concat(TAROT_MINOR) : TAROT_ARCANA.slice();
}
function tarotShuffledDeck(){
  const arr = tarotFullDeck().map(card=>({ card, rev: tarotRand(100) < TAROT_REV_RATE }));
  for(let i=arr.length-1;i>0;i--){
    const j = tarotRand(i+1);
    const t = arr[i]; arr[i]=arr[j]; arr[j]=t;
  }
  return arr.slice(0,9);
}
function tarotPreload(srcs){
  (srcs||[]).forEach(src=>{ try{ const im=new Image(); im.src=src; }catch(e){} });
}

/* ---------- Step 2 · 주제 선택 ---------- */
function tarotRenderTopics(){
  const box = $('#tarot-topics'); if(!box) return;
  box.innerHTML = TAROT_TOPICS.map(t=>`
    <button class="ttopic${TAROT.topic===t.code?' sel':''}" type="button" data-topic="${t.code}" aria-pressed="${TAROT.topic===t.code?'true':'false'}">
      <span class="tick" aria-hidden="true">✓</span>
      <span class="em" aria-hidden="true">${t.em}</span>
      <span class="lb">${esc(t.label)}</span>
      <span class="sb">${esc(t.sub)}</span>
    </button>`).join('');
  $$('.ttopic', box).forEach(b=>b.addEventListener('click', ()=>tarotPickTopic(b.dataset.topic)));
  tarotPaintTopicNext();
}
function tarotPickTopic(code){
  if(!TAROT_TOPICS.some(t=>t.code===code)) return;
  const changed = TAROT.topic !== code;
  TAROT.topic = code;
  $$('.ttopic').forEach(b=>{
    const on = b.dataset.topic===code;
    b.classList.toggle('sel', on);
    b.setAttribute('aria-pressed', on?'true':'false');
  });
  try{ blip(540, .035, .16); }catch(e){}
  if(changed){
    tarotTrack('tarot_topic_select', { topic: code });
    TAROT.lastTopicEvent = code;
  }
  tarotPaintTopicNext();
  tarotPaintDrawSub();
}
function tarotPaintTopicNext(){
  const btn = $('#tarot-topic-next');
  if(btn) btn.disabled = !TAROT.topic;
}
function tarotBindQuestion(){
  const inp = $('#tarot-q'); if(!inp) return;
  const cnt = $('#tarot-q-count');
  inp.addEventListener('input', ()=>{
    if(inp.value.length>60) inp.value = inp.value.slice(0,60);
    TAROT.question = inp.value;            /* 메모리 전용 — 저장·전송 없음 */
    if(cnt) cnt.textContent = `${inp.value.length}/60`;
  });
  inp.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); inp.blur(); } });
}

/* ---------- Step 3 · 카드 드로우 ---------- */
function tarotBuildGrid(){
  const grid = $('#tarot-grid'); if(!grid) return;
  TAROT.deck = tarotShuffledDeck();
  TAROT.picked = [];
  grid.innerHTML = TAROT.deck.map((entry, i)=>`
    <button class="tcard" type="button" data-idx="${i}" aria-label="뒤집힌 타로 카드 ${i+1} — 탭해서 뒤집기">
      <span class="tcard-in">
        <span class="tcard-face tcard-back">${TAROT_BACK_SVG}</span>
        <span class="tcard-face tcard-front">${tarotFrontInner(entry.card, {rev:entry.rev})}</span>
      </span>
    </button>`).join('');
  $$('.tcard', grid).forEach(b=>b.addEventListener('click', ()=>tarotTapCard(b)));
  tarotPaintSlots();
}
function tarotTapCard(btn){
  if(TAROT.picked.length>=3 || btn.classList.contains('flipped')) return;
  const idx = +btn.dataset.idx;
  const entry = TAROT.deck[idx];
  const card = entry && entry.card;
  if(!card) return;
  const rev = !!entry.rev;
  const slot = TAROT.picked.length;
  const role = TAROT_ROLES[slot];
  const roleEl = btn.querySelector('.tcf-role');
  if(roleEl){ roleEl.textContent = role.label; roleEl.hidden = false; }
  btn.classList.add('flipped');
  if(rev) btn.classList.add('is-rev');
  btn.setAttribute('aria-label', `${card.kr} ${rev?'역방향':'정방향'} — ${role.label}`);
  try{ blip(620 + slot*110, .04, .2); safeVibrate([14]); }catch(e){}
  TAROT.picked.push({ card, rev, idx, slot });
  tarotPaintSlots();
  if(TAROT.picked.length===3){
    tarotPreload(TAROT.picked.map(p=>p.card.img));
    tarotTrack('tarot_cards_drawn', { topic: TAROT.topic || 'none' });
    setTimeout(()=>{
      $$('.tcard').forEach(b=>{
        if(!b.classList.contains('flipped')) b.classList.add('dim');
      });
      const toBtn = $('#tarot-to-result');
      if(toBtn && !toBtn.disabled){ try{ toBtn.scrollIntoView({behavior:'smooth', block:'center'}); }catch(e){} }
      else{ const tp = $('#tarot-topics'); if(tp){ try{ tp.scrollIntoView({behavior:'smooth', block:'center'}); }catch(e){} } }
    }, 380);
    try{ chimeComplete(); }catch(e){}
  }
}
/* v4.7 — 3장 뒤집기 + 주제 선택이 모두 끝나야 교차 처방 버튼 활성화 */
function tarotSyncDrawCta(){
  const btn = $('#tarot-to-result'); if(!btn) return;
  const ready = TAROT.picked.length>=3 && !!TAROT.topic;
  btn.disabled = !ready;
  btn.hidden = false;
  btn.classList.toggle('ready', ready);
  btn.setAttribute('aria-disabled', ready ? 'false' : 'true');
  const box = $('#tarot-topics');
  if(box) box.classList.toggle('nudge', TAROT.picked.length>=3 && !TAROT.topic);
}
function tarotPaintDrawSub(){
  const sub = $('#tarot-draw-sub'); if(!sub) return;
  const n = TAROT.picked.length;
  if(!TAROT.deck.length) sub.textContent = '주제를 고르고 9장 중 3장을 뒤집으면 — 사주와 교차해 처방해요.';
  else if(n>=3) sub.textContent = TAROT.topic ? '세 장이 모두 열렸어요. 이제 오늘의 교차 해석을 확인해 보세요.' : '세 장이 열렸어요. 위에서 고민 주제를 하나 골라 주세요.';
  else if(n===0) sub.textContent = TAROT.topic ? '9장 중 마음이 끌리는 카드부터 3장을 뒤집어 보세요.' : '주제를 고르고 9장 중 3장을 뒤집으면 — 사주와 교차해 처방해요.';
  else sub.textContent = `마음이 끌리는 카드부터 하나씩. ${n}장 뒤집었어요 — ${3-n}장 남았어요.`;
  tarotSyncDrawCta();
}
function tarotPaintSlots(){
  $$('#tarot-slots .ts-slot').forEach((el, i)=>{
    const pk = TAROT.picked[i];
    el.classList.toggle('on', !!pk);
    const em = el.querySelector('em');
    if(em) em.textContent = pk ? (pk.card.kr + (pk.rev ? ' · 역방향' : '')) : '아직 뒤집지 않음';
  });
  tarotPaintDrawSub();
}

/* ============================================================
   Step 4 · 사주 × 타로 교차 해석 (무료 요약)
   ============================================================ */
const TAROT_EL_TONE = {
  mok:{ line:'새 판보다 뿌리를 내릴 시간', do:'하나만 골라 오래 붙들어 보세요. 작게 시작한 일이 결국 자라요.' },
  hwa:{ line:'말보다 열을 식힐 시간',     do:'한 박자 늦춰 말하면 관계가 풀려요. 열은 흘려보내는 거예요.' },
  to: { line:'말보다 정리할 시간',       do:'차분하게 혼자 마시는 한 잔이 답을 앞당겨요.' },
  geum:{ line:'칼보다 잣대를 고를 시간',   do:'기준을 세우면 미련이 가벼워져요. 오늘의 결단은 한 번만.' },
  su: { line:'생각보다 몸을 데울 시간',   do:'고인 생각에는 온기가 필요해요. 따뜻한 한 잔과 짧은 산책이 답이에요.' }
};
function tarotRelLead(d){
  const me = `내 일간 ${d.myGan}(${d.myElHan})`;
  const dayEl = ELEM[d.dayEl];
  if(d.rel==='saeng') return `오늘 일진이 ${me}${josa(d.myElKr,'을/를')} 살려 주는 생조의 날이에요`;
  if(d.rel==='seol')  return `오늘은 ${me}${josa(d.myElKr,'이/가')} ${dayEl.kr}(${dayEl.han}) 쪽으로 기운을 내보내는 설기의 날이에요`;
  if(d.rel==='geuk')  return `오늘은 일진의 ${dayEl.kr}(${dayEl.han}) 기운이 ${me}${josa(d.myElKr,'을/를')} 누르는 극의 날이에요`;
  if(d.rel==='pi')    return `오늘은 ${me}${josa(d.myElKr,'이/가')} 일진의 ${dayEl.kr}(${dayEl.han}) 기운을 다스리는 피극의 날이에요`;
  return `오늘은 ${me}${josa(d.myElKr,'과/와')} 같은 ${dayEl.kr}(${dayEl.han}) 기운이 겹치는 비화의 날이에요`;
}
function tarotCross(cards, r){
  const d = r.day;
  const counts = { mok:0, hwa:0, to:0, geum:0, su:0 };
  cards.forEach(c=>{ counts[c.el]++; });
  const maxN = Math.max(...EK.map(k=>counts[k]));
  const domEl = EK.reduce((a,k)=> counts[k]>counts[a] ? k : a, EK[0]);
  const lastCard = cards[cards.length-1];
  const cardsStr = cards.slice(0,-1).map(c=>`'${c.kr}(${ELEM[c.el].han})'`).join(' · ')
    + (cards.length>1?' · ':'')
    + `'${lastCard.kr}(${ELEM[lastCard.el].han})'${josa(lastCard.kr,'이/가')}`;
  const drawnEls = EK.filter(k=>counts[k]>0);

  let line, why, focusEl;
  if(maxN>=2){
    focusEl = domEl;
    const tone = TAROT_EL_TONE[domEl];
    line = `오늘 ${d.labelKr}일(${d.label})에 ${cardsStr} 겹쳤어요 — ${tone.line}, ${tone.do}`;
    why = `${tarotRelLead(d)}. 세 장 중 ${ELEM[domEl].name}(${ELEM[domEl].han}) 기운이 ${maxN}장으로 가장 두꺼워, 오늘의 답은 이 기운을 어떻게 다루느냐에 달려 있어요.`;
    /* 내 얇은 기운 / 넘치는 기운과 카드가 만나는 지점 */
    const lacks = cards.filter(c=>c.el===r.lack);
    const doms = cards.filter(c=>c.el===r.dom);
    if(lacks.length){
      why += ` 특히 '${lacks[0].kr}' 카드가 오늘 얇은 ${ELEM[r.lack].name}(${ELEM[r.lack].han}) 기운(${r.tp[r.lack]}%)을 한 점 더해 줘요.`;
    }else if(doms.length && r.dom!==r.lack){
      why += ` '${doms[0].kr}' 카드는 오늘 넘치는 ${ELEM[r.dom].name}(${ELEM[r.dom].han}) 기운(${r.tp[r.dom]}%)과 같은 결이라, 그 흐름을 다스리는 쪽으로 읽혀요.`;
    }else{
      why += ` 내 사주에서 얇거나 넘치는 자리와는 다른 결이 타로로 모였으니, 평소 안 하던 선택 하나가 새로운 문을 열어요.`;
    }
  }else{
    /* 세 기운이 고르게 — 뽑힌 세 기운 중 내 사주에서 가장 얇은 쪽을 타로가 채워 주는 조합 */
    focusEl = drawnEls.reduce((a,k)=> r.tp[k] < r.tp[a] ? k : a, drawnEls[0]);
    const tone = TAROT_EL_TONE[focusEl];
    const elNames = drawnEls.map(k=>`${ELEM[k].name}(${ELEM[k].han})`).join('·');
    const focusCard = cards.find(c=>c.el===focusEl);
    line = `오늘 ${d.labelKr}일(${d.label})에 ${cardsStr} 고르게 펼쳐졌어요 — ${tone.line}, ${tone.do}`;
    why = `${tarotRelLead(d)}. 타로의 세 기운(${elNames})이 한쪽으로 치우치지 않아, 그중 내 사주에서 가장 얇은 ${ELEM[focusEl].name}(${ELEM[focusEl].han}) ${r.tp[focusEl]}%를 '${focusCard.kr}' 카드가 조용히 채워 주는 조합이에요.`;
  }

  const elChips = EK.filter(k=>counts[k]>0).sort((a,b)=>counts[b]-counts[a]||EK.indexOf(a)-EK.indexOf(b));
  return { counts, maxN, domEl, focusEl, line, why, elChips };
}

/* 기존 68종 술 DB에서 오늘 카드에 어울리는 리추얼 한 잔 연결 */
function tarotRitualDrink(cards, r){
  const score = { mok:0, hwa:0, to:0, geum:0, su:0 };
  cards.forEach(c=>{ score[c.el] += 1; });
  EK.forEach(k=>{
    if(r.day && r.day.delta && r.day.delta[k]) score[k] += r.day.delta[k]*0.4;
    if(k===r.lack) score[k] += 0.5;
  });
  const axis = EK.reduce((a,k)=> score[k]>score[a] ? k : a, EK[0]);
  const wantNA = (r.mode==='na');
  let pool = DRINKS.filter(d=> d.axis===axis && isNA(d)===wantNA);
  if(!pool.length) pool = DRINKS.filter(d=> d.axis===axis);
  if(!pool.length) pool = DRINKS.filter(d=> isNA(d)===wantNA);
  if(!pool.length) pool = DRINKS.slice();
  const seed = hashStr(`${kstDateKey()}|${cards.map(c=>c.n).join('-')}|${TAROT.topic||'daily'}|${wantNA?'na':'alc'}`);
  const pick = pool.slice().sort((a,b)=> (hashStr(`${seed}|${a.id}`)%997) - (hashStr(`${seed}|${b.id}`)%997))[0];
  return { drink:pick, axis };
}

/* v4.6 — 3장 요약 스트립 (행동 처방 위에 이름·정/역·키워드만 한눈에) */
function trSumHTML(cards, revs){
  revs = revs || [];
  return `<div class="tr-sum" aria-label="오늘 뽑은 세 장 요약">${cards.map((c,i)=>{
    const rev = !!revs[i];
    const kw = (rev ? (c.rev && c.rev.kw) : c.kw) || [];
    return `<div class="trs-it${i===2?' is-act':''}${rev?' is-rev':''}">
      <i class="trs-no">${i+1}</i>
      <span class="trs-role">${esc(TAROT_ROLES[i].label)}</span>
      <b class="trs-name">${esc(c.kr)}</b>
      <span class="trs-sub"><em class="trs-orient ${rev?'rev':'up'}">${rev?'역방향':'정방향'}</em>${kw[0]?`<span class="trs-kw">${esc(kw[0])}</span>`:''}</span>
    </div>`;
  }).join('')}</div>`;
}

function tarotResultHTML(cards, r, topic, cross, rit, revs, rx){
  const d = r.day;
  revs = revs || [];
  const revCount = cards.filter((c,i)=>revs[i]).length;
  const cardsHTML = cards.map((c,i)=>{
    const role = TAROT_ROLES[i];
    const rev = !!revs[i];
    const kw = rev ? c.rev.kw : c.kw;
    const read = rev ? c.rev[topic.code] : c[topic.code];
    return `<article class="tr-card${i===2?' is-act':''}${rev?' is-rev':''}" data-i="${i}" data-orient="${rev?'rev':'up'}">
      <div class="trc-role"><i>${i+1}</i><span>${role.label}</span><small>${role.en}</small></div>
      <div class="trc-body">
        <div class="trc-art">
          <div class="tcard-face tcard-front tcard-front--res">${tarotFrontInner(c,{rev:rev, roleHidden:true})}</div>
        </div>
        <div class="trc-main">
          <div class="trc-name"><b>${esc(c.kr)}</b><span class="trc-en">${esc(c.en)}</span><span class="trc-orient ${rev?'rev':'up'}">${rev?'역방향':'정방향'}</span></div>
          <div class="trc-kw">${kw.map(k=>`<span>${esc(k)}</span>`).join('')}</div>
          <p class="trc-read">${esc(read)}</p>
          <div class="trc-ritual"><b>함께하는 리추얼</b><span>${esc(c.ritual)}</span></div>
        </div>
      </div>
    </article>`;
  }).join('');

  const chipEls = cross.elChips.map(k=>`<span class="trc-chip el" style="--c:${ELEM[k].hex}">${ELEM[k].han} ${ELEM[k].kr} ×${cross.counts[k]}</span>`).join('');
  const drink = rit.drink;
  const qBlock = TAROT.question
    ? `<div class="tr-q"><span>내 질문</span><b>“${esc(TAROT.question)}”</b><small>이 화면에서만 보여드려요 · 저장·전송 안 함</small></div>`
    : '';
  const qOpt = TAROT.question
    ? `<label class="tr-qopt" id="tarot-qopt"><input type="checkbox" id="tarot-include-q"><span>내 질문도 카드에 담기 <small>기본은 넣지 않아요</small></span></label>`
    : '';

  return `
  <div class="tarot-res">
    <div class="tr-head">
      <div class="tr-kicker">SAJU × TAROT · TODAY'S CROSS READING</div>
      <h2 class="tr-title">사주 × 타로<br><em>오늘의 세 장</em></h2>
      <div class="tr-meta">${todayStr(r.dateKey)} · ${topic.em} ${esc(topic.label)} · ${r.mode==='na'?'논알콜·차':'한 잔'}${revCount?` · 역방향 ${revCount}장`:''}</div>
      ${qBlock}
    </div>

    ${trSumHTML(cards, revs)}
    ${rx ? actionRxHTML(rx, topic) : ''}

    <section class="tr-cards" aria-label="뽑은 타로 카드 세 장 해석">
      ${cardsHTML}
    </section>

    <section class="tr-cross" aria-label="사주와 타로 교차 분석">
      <div class="trc-k">사주 × 타로 교차 분석 <small>SAJU × TAROT</small></div>
      <p class="trc-line">${esc(cross.line)}</p>
      <p class="trc-why">${esc(cross.why)}</p>
      <div class="trc-chips">
        <span class="trc-chip me">내 일간 <b>${d.myGan}(${d.myGanKr}) · ${d.myElKr}(${d.myElHan})</b></span>
        <span class="trc-chip day">오늘 일진 <b>${d.labelKr}일 · ${d.relShort}</b></span>
        ${chipEls}
      </div>
    </section>

    <section class="tr-drink" aria-label="오늘 카드에 곁들이는 리추얼 한 잔">
      <div class="trd-head"><span>오늘 카드에 곁들이는 리추얼 한 잔</span><small>RITUAL PAIRING · ${DRINKS.length} DRINKS</small></div>
      <p class="trd-note">술이 아니어도 좋아요 — 따뜻한 차나 탄산수 한 잔으로도 같은 리추얼이 돼요.</p>
      <div class="trd-body">
        <span class="trd-img"><img src="assets/${drink.img}" alt="${esc(drink.name)} 일러스트" loading="lazy"></span>
        <div class="trd-tx">
          <div class="trd-name">${esc(drink.name)}</div>
          <div class="trd-en">${esc(drink.en)}</div>
          <div class="trd-tag">${esc(drink.tag)}</div>
        </div>
      </div>
    </section>

    <section class="tr-deep" aria-label="다음 단계">
      <div class="tr-deep-k">더 깊이 마시고 싶다면 <small>NEXT STEP</small></div>
      <div class="tr-actions">
        <button class="tr-save" id="tarot-save" type="button">처방 카드 이미지로 저장</button>
        ${qOpt}
        <button class="tr-deepbtn" id="tarot-deep" type="button">2027 더 깊은 리포트 보기</button>
      </div>
      <p class="tr-foot">오락용 콘텐츠입니다 · 의학적·재무적 조언이 아닙니다 · 만 19세 이상</p>
      <p class="tr-credit">카드 원화: 1909 Rider-Waite-Smith (Public Domain)</p>
      <div class="tr-again-row">
        <button type="button" class="tr-again" id="tarot-again">카드 다시 뽑기</button>
        <button type="button" class="tr-again" id="tarot-change-topic">다른 주제로 보기</button>
      </div>
    </section>
  </div>`;
}

function tarotShowResult(){
  const r = last;
  if(!r || TAROT.picked.length<3) return;
  const cards = TAROT.picked.map(p=>p.card);
  const revs = TAROT.picked.map(p=>!!p.rev);
  const topic = TAROT_TOPICS.find(t=>t.code===TAROT.topic) || TAROT_TOPICS[3];
  const cross = tarotCross(cards, r);
  const rit = tarotRitualDrink(cards, r);
  /* v4.6 — 사주×타로 구체 행동 처방 (질문 키워드는 메모리에서만 읽는다) */
  const rx = (typeof computeActionRx==='function')
    ? computeActionRx({ cards, revs, topic, r, question: TAROT.question })
    : null;
  TAROT.result = { cards, revs, topic, cross, drink:rit.drink, rx };
  const box = $('#tarot-result');
  if(box) box.innerHTML = tarotResultHTML(cards, r, topic, cross, rit, revs, rx);
  tarotBindResultEvents();
  tarotGo(4);
  tarotTrack('tarot_result_view', { topic: topic.code });
}

function tarotBindResultEvents(){
  /* v4.6 — Do 체크박스 · 한마디 복사하기 */
  if(typeof actionRxBind==='function') actionRxBind($('#tarot-result'));
  const save = $('#tarot-save');
  if(save) save.addEventListener('click', ()=>tarotSaveClick(save));
  const deep = $('#tarot-deep');
  if(deep) deep.addEventListener('click', ()=>{
    tarotTrack('deep_cta_click', { topic: TAROT.topic || 'none' });
    try{ blip(720, .035, .18); }catch(e){}
    const m = $('#deep-modal'); if(m) m.classList.add('on');
  });
  const again = $('#tarot-again');
  if(again) again.addEventListener('click', ()=>{
    tarotBuildGrid();
    tarotGo(2);
  });
  const chg = $('#tarot-change-topic');
  if(chg) chg.addEventListener('click', ()=>{
    TAROT.topic = null;
    tarotRenderTopics();
    tarotGo(2);
  });
}

/* ============================================================
   Step 5 · 처방 카드 이미지 (1080×1920)
   ============================================================ */
function tarotRoundRect(c, x, y, w, h, r){
  c.beginPath();
  c.moveTo(x+r, y);
  c.lineTo(x+w-r, y); c.arcTo(x+w, y, x+w, y+r, r);
  c.lineTo(x+w, y+h-r); c.arcTo(x+w, y+h, x+w-r, y+h, r);
  c.lineTo(x+r, y+h); c.arcTo(x, y+h, x, y+h-r, r);
  c.lineTo(x, y+r); c.arcTo(x, y, x+r, y, r);
  c.closePath();
}
function tarotDrawIcon(c, key, cx, cy, size, color){
  const paths = TAROT_ICONS[key] || [];
  c.save();
  c.translate(cx - size/2, cy - size/2);
  c.scale(size/64, size/64);
  c.strokeStyle = color; c.lineWidth = 2.1; c.lineCap = 'round'; c.lineJoin = 'round';
  paths.forEach(d=>{ try{ c.stroke(new Path2D(d)); }catch(e){} });
  c.restore();
}
async function makeTarotImage(withQ){
  const r = last; if(!r || !TAROT.result) return null;
  const { cards, revs, topic, cross, drink, rx } = TAROT.result;
  const ritDrink = drink;
  try{ if(document.fonts && document.fonts.ready) await document.fonts.ready; }catch(e){}
  const W = 1080, H = 1920;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  const F = (w,s,fam)=>`${w} ${s}px ${fam}`;
  const [bg, dImg, dogImg, ...cardImgs] = await Promise.all([
    loadImg('assets/bg-hanok-bar.webp'),
    loadImg('assets/' + ritDrink.img),
    loadImg('assets/jumodangi-welcome.webp'),
    ...cards.map(c=>loadImg(c.img))
  ]);

  if(bg) drawCover(c, bg, 0, 0, W, H);
  else { c.fillStyle = '#07110f'; c.fillRect(0, 0, W, H); }
  let g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(4,9,8,.74)'); g.addColorStop(.35, 'rgba(4,9,8,.84)');
  g.addColorStop(.7, 'rgba(4,9,8,.92)'); g.addColorStop(1, 'rgba(3,7,6,.97)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  let rg = c.createRadialGradient(W/2, 520, 60, W/2, 520, 620);
  rg.addColorStop(0, 'rgba(242,196,109,.16)'); rg.addColorStop(.6, 'rgba(242,196,109,.04)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = rg; c.fillRect(0, 0, W, H);

  /* 금선 프레임 */
  c.strokeStyle = 'rgba(242,196,109,.5)'; c.lineWidth = 2.6; c.strokeRect(38, 38, W-76, H-76);
  c.strokeStyle = 'rgba(242,196,109,.16)'; c.lineWidth = 1.4; c.strokeRect(56, 56, W-112, H-112);
  c.strokeStyle = 'rgba(242,196,109,.8)'; c.lineWidth = 4;
  [[38,38,1,1],[W-38,38,-1,1],[38,H-38,1,-1],[W-38,H-38,-1,-1]].forEach(([x,y,sx,sy])=>{
    c.beginPath(); c.moveTo(x, y+sy*44); c.lineTo(x, y); c.lineTo(x+sx*44, y); c.stroke();
  });

  c.textAlign = 'center';
  c.fillStyle = 'rgba(242,196,109,.8)'; c.font = F(400, 22, '"Barlow Condensed"');
  letterSpaced(c, 'SIMYA HANOK BAR', W/2, 102, 8);
  c.fillStyle = '#FBEACB'; c.font = F(400, 44, 'Hanna, "Do Hyeon"');
  c.fillText('주모댕이 타로 처방', W/2, 156);
  c.fillStyle = 'rgba(160,172,164,.82)'; c.font = F(400, 19, '"Barlow Condensed"');
  letterSpaced(c, 'SAJU × TAROT · TODAY’S CROSS READING', W/2, 188, 5);
  c.fillStyle = 'rgba(218,225,217,.9)'; c.font = F(400, 20, 'Pretendard');
  c.fillText(`${todayStr(r.dateKey)}`, W/2, 218);
  c.strokeStyle = 'rgba(242,196,109,.22)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(150, 240); c.lineTo(W-150, 240); c.stroke();

  /* 주제 pill */
  const topicTxt = `오늘의 고민 · ${topic.label}`;
  c.font = F(600, 24, 'Pretendard');
  const tw = c.measureText(topicTxt).width + 56;
  tarotRoundRect(c, W/2 - tw/2, 258, tw, 46, 23);
  c.fillStyle = 'rgba(242,196,109,.1)'; c.fill();
  c.strokeStyle = 'rgba(242,196,109,.55)'; c.lineWidth = 1.6; c.stroke();
  c.fillStyle = '#F4D79C'; c.fillText(topicTxt, W/2, 289);

  /* 질문 포함(선택) — 기본 미포함 */
  const withQuestion = !!(withQ && TAROT.question);
  if(withQuestion){
    tarotRoundRect(c, 90, 320, 900, 104, 16);
    c.fillStyle = 'rgba(242,196,109,.07)'; c.fill();
    c.strokeStyle = 'rgba(242,196,109,.35)'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = 'rgba(242,196,109,.8)'; c.font = F(600, 17, 'Pretendard');
    c.fillText('MY QUESTION', W/2, 346);
    c.fillStyle = '#FBEFD6'; c.font = F(400, 24, 'Pretendard');
    wrapLines(c, `“${TAROT.question}”`, 820).slice(0, 2).forEach((l, i)=>c.fillText(l, W/2, 378 + i*30));
  }

  /* 세 장 카드 — 1909 RWS 원화 (역방향은 180° 회전) */
  const cardW = 266, cardH = 460, gap = 30;
  const x0 = Math.round((W - (cardW*3 + gap*2)) / 2);
  const cardsY = withQuestion ? 466 : 352;
  cards.forEach((card, i)=>{
    const x = x0 + i*(cardW + gap);
    const e = ELEM[card.el];
    const rev = !!(revs && revs[i]);
    const img = cardImgs && cardImgs[i];
    c.textAlign = 'center';
    c.fillStyle = 'rgba(242,196,109,.88)'; c.font = F(600, 20, 'Pretendard');
    c.fillText(`${i+1} · ${TAROT_ROLES[i].label}`, x + cardW/2, cardsY - 16);

    /* 카드 뒤판 + 원화 */
    tarotRoundRect(c, x-4, cardsY-4, cardW+8, cardH+8, 14);
    c.fillStyle = '#0A1714'; c.fill();
    c.save();
    tarotRoundRect(c, x, cardsY, cardW, cardH, 10); c.clip();
    if(img && img.width){
      if(rev){
        c.translate(x + cardW/2, cardsY + cardH/2);
        c.rotate(Math.PI);
        drawCover(c, img, -cardW/2, -cardH/2, cardW, cardH);
      }else{
        drawCover(c, img, x, cardsY, cardW, cardH);
      }
    }else{
      const cg = c.createLinearGradient(x, cardsY, x + cardW, cardsY + cardH);
      cg.addColorStop(0, '#10251F'); cg.addColorStop(.55, '#0A1714'); cg.addColorStop(1, '#06100D');
      c.fillStyle = cg; c.fillRect(x, cardsY, cardW, cardH);
      tarotDrawIcon(c, card.icon, x + cardW/2, cardsY + cardH/2, 150, e.hex);
    }
    c.restore();

    tarotRoundRect(c, x, cardsY, cardW, cardH, 10);
    c.strokeStyle = 'rgba(242,196,109,.85)'; c.lineWidth = 2.6; c.stroke();
    tarotRoundRect(c, x+5, cardsY+5, cardW-10, cardH-10, 7);
    c.strokeStyle = 'rgba(242,196,109,.22)'; c.lineWidth = 1.1; c.stroke();

    /* 역방향 배지 */
    if(rev){
      const bw = 74, bh = 30;
      tarotRoundRect(c, x + 12, cardsY + 12, bw, bh, 15);
      c.fillStyle = 'rgba(8,16,13,.88)'; c.fill();
      c.strokeStyle = 'rgba(242,196,109,.95)'; c.lineWidth = 1.8; c.stroke();
      c.fillStyle = '#F4D79C'; c.font = F(700, 17, 'Pretendard'); c.textAlign = 'center';
      c.fillText('역방향', x + 12 + bw/2, cardsY + 12 + 21);
    }

    /* 카드 한글 이름 */
    c.textAlign = 'center';
    c.fillStyle = '#FCEECF';
    c.font = F(400, fitFont(c, card.kr, cardW - 6, 30, 'Hanna, "Do Hyeon"'), 'Hanna, "Do Hyeon"');
    c.fillText(card.kr, x + cardW/2, cardsY + cardH + 31);
  });

  /* 교차 해석 + 오늘의 결론 패널 (v4.6) */
  const cardsEnd = cardsY + cardH;
  const py = cardsEnd + 44;
  const pH = 1548 - py;
  tarotRoundRect(c, 64, py, 952, pH, 22);
  c.fillStyle = 'rgba(8,18,15,.74)'; c.fill();
  c.strokeStyle = 'rgba(242,196,109,.4)'; c.lineWidth = 2; c.stroke();
  const rbTop = py + pH - 166;
  let cy0 = py + 36;

  if(rx){
    /* 오늘의 결론 — 액션 태그 + 1문장 (최대 2줄) */
    c.textAlign = 'left';
    c.fillStyle = 'rgba(242,196,109,.95)'; c.font = F(700, 20, 'Pretendard');
    c.fillText(`오늘의 결론 · ${rx.tag}`, 106, cy0);
    c.textAlign = 'right';
    c.fillStyle = 'rgba(160,172,164,.7)'; c.font = F(400, 15, '"Barlow Condensed"');
    letterSpaced(c, 'TODAY’S ACTION RX', 974, cy0, 3, 'right');
    cy0 += 32;

    c.textAlign = 'center'; c.fillStyle = '#FBF1DD';
    let cSize = 24; c.font = F(600, cSize, 'Pretendard');
    let cLines = wrapLines(c, rx.conclusion, 850);
    if(cLines.length > 2){ cSize = 21; c.font = F(600, cSize, 'Pretendard'); cLines = wrapLines(c, rx.conclusion, 880); }
    cLines = cLines.slice(0, 2);
    const cStep = cSize + 9;
    cLines.forEach((l, i)=>c.fillText(l, W/2, cy0 + i*cStep));
    cy0 += (cLines.length - 1) * cStep + 30;

    /* Do #1 — 핵심 행동 1줄 (최대 2줄) */
    const pillX = 104, pillW = 72, pillH = 30;
    tarotRoundRect(c, pillX, cy0 - 23, pillW, pillH, 15);
    c.fillStyle = 'rgba(242,196,109,.92)'; c.fill();
    c.textAlign = 'center'; c.fillStyle = '#1B1408'; c.font = F(800, 15, 'Pretendard');
    c.fillText('DO 1', pillX + pillW/2, cy0 - 2);
    c.textAlign = 'left'; c.fillStyle = '#FBF1DD';
    let dSize = 20; c.font = F(500, dSize, 'Pretendard');
    let dLines = wrapLines(c, rx.do[0], 750);
    if(dLines.length > 2){ dSize = 18; c.font = F(500, dSize, 'Pretendard'); dLines = wrapLines(c, rx.do[0], 765); }
    dLines = dLines.slice(0, 2);
    const dStep = dSize + 7;
    dLines.forEach((l, i)=>c.fillText(l, pillX + pillW + 16, cy0 + i*dStep));
    cy0 += (dLines.length - 1) * dStep + 28;

    /* 구분선 */
    c.strokeStyle = 'rgba(242,196,109,.2)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(104, cy0); c.lineTo(976, cy0); c.stroke();
    cy0 += 30;
  } else {
    cy0 = py + 46;
  }

  /* 사주 × 타로 교차 총평 */
  c.textAlign = 'left';
  c.fillStyle = 'rgba(242,196,109,.92)'; c.font = F(600, 21, 'Pretendard');
  c.fillText('사주 × 타로 교차 총평', 106, cy0);
  c.textAlign = 'right';
  c.fillStyle = 'rgba(160,172,164,.7)'; c.font = F(400, 15, '"Barlow Condensed"');
  letterSpaced(c, 'CROSS READING', 974, cy0, 3, 'right');
  cy0 += 34;

  c.textAlign = 'center'; c.fillStyle = '#FBF1DD';
  let sumSize = 23;
  c.font = F(500, sumSize, 'Pretendard');
  let sumLines = wrapLines(c, cross.line, 870);
  if(sumLines.length > 3){ sumSize = 21; c.font = F(500, sumSize, 'Pretendard'); sumLines = wrapLines(c, cross.line, 890); }
  sumLines = sumLines.slice(0, 3);
  const sumStep = sumSize + 8;
  sumLines.forEach((l, i)=>c.fillText(l, W/2, cy0 + i*sumStep));
  cy0 += (sumLines.length - 1) * sumStep + 28;

  c.fillStyle = 'rgba(185,196,187,.92)';
  let detSize = 17;
  c.font = F(400, detSize, 'Pretendard');
  let detLines = wrapLines(c, cross.why, 870);
  if(detLines.length > 2){ detSize = 15.5; c.font = F(400, detSize, 'Pretendard'); detLines = wrapLines(c, cross.why, 890); }
  detLines = detLines.slice(0, 2);
  const detStep = detSize + 6;
  detLines.forEach((l, i)=>c.fillText(l, W/2, cy0 + i*detStep));
  cy0 += (detLines.length - 1) * detStep + 28;

  /* 카드별 키워드 요약 줄 (자리가 남을 때만) */
  cards.forEach((card, i)=>{
    if(cy0 > rbTop - 30) return;
    const rev = !!(revs && revs[i]);
    const kw = rev ? card.rev.kw : card.kw;
    c.textAlign = 'left';
    c.fillStyle = 'rgba(242,196,109,.85)'; c.font = F(600, 18, 'Pretendard');
    c.fillText(`${TAROT_ROLES[i].label}`, 108, cy0);
    c.fillStyle = '#FBEFD6'; c.font = F(600, 20, 'Pretendard');
    c.fillText(card.kr + (rev ? ' (역)' : ''), 268, cy0);
    c.fillStyle = 'rgba(185,196,187,.86)'; c.font = F(400, 18, 'Pretendard');
    c.fillText(kw.join(' · '), 440, cy0);
    cy0 += 27;
  });

  /* 리추얼 한 잔 (패널 하단 고정) */
  c.textAlign = 'center';
  c.strokeStyle = 'rgba(242,196,109,.18)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(104, rbTop - 12); c.lineTo(976, rbTop - 12); c.stroke();

  const icx = 164, icy = rbTop + 84, ir = 54;
  c.save();
  c.beginPath(); c.arc(icx, icy, ir, 0, Math.PI*2); c.clip();
  if(dImg) drawCover(c, dImg, icx-ir, icy-ir, ir*2, ir*2);
  else { c.fillStyle = '#0b1512'; c.fillRect(icx-ir, icy-ir, ir*2, ir*2); }
  c.restore();
  c.strokeStyle = 'rgba(242,196,109,.85)'; c.lineWidth = 3; c.beginPath(); c.arc(icx, icy, ir, 0, Math.PI*2); c.stroke();

  c.textAlign = 'left';
  c.fillStyle = 'rgba(242,196,109,.85)'; c.font = F(600, 18, 'Pretendard');
  c.fillText('오늘 카드에 곁들이는 리추얼 한 잔 — 술이 아니어도 좋아요', 246, rbTop + 38);
  c.fillStyle = '#FCEECF'; c.font = F(400, fitFont(c, ritDrink.name, 660, 36, 'Jua, "Do Hyeon"'), 'Jua, "Do Hyeon"');
  c.fillText(ritDrink.name, 246, rbTop + 82);
  c.fillStyle = 'rgba(242,196,109,.82)'; c.font = F(400, 17, '"Barlow Condensed"');
  c.fillText(ritDrink.en, 246, rbTop + 108);
  c.fillStyle = 'rgba(218,225,217,.9)'; c.font = F(400, fitFont(c, ritDrink.tag, 680, 19, 'Pretendard'), 'Pretendard');
  c.fillText(ritDrink.tag, 246, rbTop + 138);

  /* 푸터 */
  c.textAlign = 'center';
  c.strokeStyle = 'rgba(242,196,109,.24)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(150, 1590); c.lineTo(W-150, 1590); c.stroke();
  c.fillStyle = 'rgba(242,196,109,.82)'; c.font = F(400, 20, 'Pretendard');
  c.fillText('오락용 콘텐츠입니다 · 지나친 음주는 건강에 해롭습니다', W/2, 1620);
  c.fillStyle = 'rgba(160,172,164,.74)'; c.font = F(400, 18, 'Pretendard');
  c.fillText('만 19세 미만 구매·음주 금지 · 사주는 만세력 기준', W/2, 1648);
  c.fillStyle = 'rgba(160,172,164,.56)'; c.font = F(400, 14, 'Pretendard');
  c.fillText('카드 원화: 1909 Rider-Waite-Smith (Public Domain)', W/2, 1673);

  if(dogImg){
    c.save(); c.beginPath(); c.arc(W/2, 1728, 46, 0, Math.PI*2); c.clip();
    drawCover(c, dogImg, W/2-46, 1728-46, 92, 92); c.restore();
    c.strokeStyle = 'rgba(242,196,109,.85)'; c.lineWidth = 2.6; c.beginPath(); c.arc(W/2, 1728, 46, 0, Math.PI*2); c.stroke();
  }
  c.fillStyle = 'rgba(242,196,109,.85)'; c.font = F(400, 28, 'Hanna, "Do Hyeon"');
  c.fillText('주모댕이 · @issue_puppy', W/2, 1818);
  c.fillStyle = 'rgba(160,172,164,.58)'; c.font = F(400, 14, '"Barlow Condensed"');
  letterSpaced(c, 'YOUR TAROT PRESCRIPTION', W/2, 1846, 4);
  return cv;
}

async function tarotSaveClick(btn){
  const old = btn.textContent;
  btn.disabled = true; btn.textContent = '카드를 그리는 중…';
  try{
    const cb = $('#tarot-include-q');
    const withQ = !!(cb && cb.checked && TAROT.question);
    const cv = await makeTarotImage(withQ);
    if(!cv) throw new Error('no canvas');
    await showImageModal(cv, 'jumodaengi-tarot-prescription.png',
      '사주 × 타로 3장 요약 카드가 준비되었어요.<br>스토리나 피드에 올려 오늘의 운을 나눠 보세요.');
  }catch(e){
    console.error('[tarot image]', e);
  }
  btn.disabled = false; btn.textContent = old;
}

/* ============================================================
   단계 전환 · 초기화 · 이벤트
   ============================================================ */
/* v4.7 — 타로는 결과 화면의 3번째 탭(#rtab-tarot) 안에서 2단계로 동작한다 */
function tarotApplyStep(step){
  if(step===3) step = 2;
  if(step===4 && !TAROT.result) step = 2;
  TAROT.step = step;
  $$('#rtab-tarot .tarot-panel').forEach(p=>p.classList.toggle('on', +p.dataset.step===step));
  const prog = $('#rtab-tarot .tarot-progress');
  if(prog){
    $$('i', prog).forEach((el, i)=>el.classList.toggle('on', step===4 ? true : i===0));
    const lbl = $('#tarot-progress-label');
    if(lbl) lbl.textContent = step===4 ? '02 / 02' : '01 / 02';
  }
  const back = $('#tarot-back');
  if(back){ back.hidden = step!==4; back.textContent = '← 카드 다시 보기'; }
  tarotPaintDrawSub();
}
function tarotGo(step){
  tarotApplyStep(step);
  if(typeof resultTab==='function') resultTab('tarot', { silent:true });
  else window.scrollTo({ top:0, behavior:'auto' });
}
/* 탭 3을 처음 열 때 9장 그리드를 준비한다 (이미 뽑은 카드는 유지) */
function tarotEnsureReady(){
  if(!last) return;
  if(!TAROT.deck.length){ tarotBuildGrid(); }
  tarotApplyStep(TAROT.result ? (TAROT.step===4 ? 4 : 2) : 2);
}
function tarotReturn(){
  if(typeof resultTab==='function'){ resultTab('rx', { silent:true }); return; }
  show('v-card');
}
function tarotReset(){
  TAROT.topic = null;
  TAROT.question = '';
  TAROT.deck = [];
  TAROT.picked = [];
  TAROT.result = null;
  TAROT.lastTopicEvent = null;
  const inp = $('#tarot-q'); if(inp) inp.value = '';
  const cnt = $('#tarot-q-count'); if(cnt) cnt.textContent = '0/60';
  tarotRenderTopics();
  const grid = $('#tarot-grid'); if(grid) grid.innerHTML = '';
  const res = $('#tarot-result'); if(res) res.innerHTML = '';
  tarotPaintDrawSub();
}
/* 새 처방이 렌더될 때마다 타로 상태를 초기화 (탭 3은 탭 1 탭바와 같은 화면 안에 있다) */
function tarotResetForNewResult(){
  tarotReset();
  TAROT.step = 2;
  tarotApplyStep(2);
}
function tarotOpen(){
  if(!last) return;
  tarotTrack('tarot_cta_click');
  TAROT.returnY = window.scrollY || 0;
  if(typeof resultTab==='function') resultTab('tarot');
  else { tarotReset(); tarotGo(2); }
}
function tarotBack(){
  if(TAROT.step===4){ tarotGo(2); return; }
  tarotReturn();
}

function tarotInit(){
  const hook = $('#btn-tarot-open');
  if(hook) hook.addEventListener('click', tarotOpen);
  const toResCheck = $('#tarot-to-result');
  if(toResCheck) toResCheck.addEventListener('click', ()=>{
    if(!TAROT.topic || TAROT.picked.length<3) return;
  });
  const back = $('#tarot-back');
  if(back) back.addEventListener('click', tarotBack);
  tarotRenderTopics();
  tarotBindQuestion();
  const next = $('#tarot-topic-next');
  if(next) next.addEventListener('click', ()=>{
    if(!TAROT.topic) return;
    tarotBuildGrid();
    tarotGo(3);
  });
  const sh = $('#tarot-shuffle');
  if(sh) sh.addEventListener('click', ()=>{
    tarotBuildGrid();
    try{ blip(480, .03, .16); }catch(e){}
  });
  const toRes = $('#tarot-to-result');
  if(toRes) toRes.addEventListener('click', tarotShowResult);
  const dm = $('#deep-modal');
  if(dm){
    dm.addEventListener('click', e=>{ if(e.target===dm) dm.classList.remove('on'); });
  }
  const dclose = $('#deep-close');
  if(dclose) dclose.addEventListener('click', ()=>{ const m=$('#deep-modal'); if(m) m.classList.remove('on'); });
  /* ESC 로 딥 리포트 모달 닫기 */
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape'){
      const m=$('#deep-modal'); if(m && m.classList.contains('on')) m.classList.remove('on');
    }
  });
}
tarotInit();
