/* ============================================================
   주모댕이 v4.1 — 술 지식 가이드 & 사주 핏 렌더
   와인 품종 · 위스키 속성을 오늘의 오행/일간/기분과 결합해
   「오늘의 술 공부」 섹션 + 페어링 카드 블록으로 출력한다.
   ============================================================ */

const KN_SHENG = {mok:'hwa', hwa:'to', to:'geum', geum:'su', su:'mok'};
const KN_KE = {mok:'to', to:'su', su:'hwa', hwa:'geum', geum:'mok'};
const KN_METERS = [
  ['smoke','스모키'], ['fruit','프루티'], ['vanilla','바닐라·오크'], ['spice','스파이시'], ['sweet','스위트']
];
const KN_PEAT_LABEL = ['없음', '약함', '중간', '강함'];

/* 일간(日干) × 오늘의 잔 기운 */
function knStemFit(r, el){
  if(!r||!r.p) return '';
  const se = GAN_EL[r.p.dg], g = GAN[r.p.dg];
  const seHan = ELEM[se].han, elHan = ELEM[el].han, elKr = ELEM[el].kr, seKr = ELEM[se].kr;
  if(se===el) return `일간 ${g}(${seHan})${josa(seKr,'과/와')} 같은 ${elHan}의 결 — 타고난 기질을 그대로 닮은 잔입니다.`;
  if(KN_SHENG[el]===se) return `일간 ${g}(${seHan})에게 ${elHan}(${elKr})${josa(elKr,'은/는')} 당신을 살리는 기운 — 타고난 결을 북돋는 잔입니다.`;
  if(KN_SHENG[se]===el) return `일간 ${g}(${seHan})${josa(seKr,'이/가')} ${elHan}(${elKr})${josa(elKr,'으로/로')} 흘려보내는 기운 — 쌓인 것을 내보내는 잔입니다.`;
  if(KN_KE[el]===se) return `일간 ${g}(${seHan})${josa(seKr,'을/를')} ${elHan}(${elKr})${josa(elKr,'이/가')} 다잡는 기운 — 오늘의 각을 세워주는 잔입니다.`;
  return `일간 ${g}(${seHan})${josa(seKr,'이/가')} ${elHan}(${elKr})${josa(elKr,'을/를')} 눌러 다스리는 기운 — 흐트러짐을 바로잡는 잔입니다.`;
}

function knBridge(r, K){
  if(!K||!K.bridges) return '';
  const axis = r.isBal ? 'balance' : r.axis;
  const fn = K.bridges[axis] || K.bridges[Object.keys(K.bridges)[0]];
  if(typeof fn !== 'function') return '';
  const inten = (MOOD_INTENSITY.find(x=>Math.abs(x.v-r.coef)<0.01)||MOOD_INTENSITY[1]).label;
  const mood = r.chip ? r.chip.label : '';
  const word = (r.lex&&r.lex.matched&&r.lex.hits&&r.lex.hits.length) ? r.lex.hits[0].w : '';
  const moodStr = `‘${mood}’(${inten})${word?` · 한마디 ‘${word}’`:''}`;
  try{
    return fn({
      dom:ELEM[r.dom], lack:ELEM[r.lack],
      dp:r.tp[r.dom], lp:r.tp[r.lack], bpv:r.bp[r.dom],
      moodStr, word, axis
    });
  }catch(e){ return ''; }
}

/* ---------- 페어링 카드용 요약 블록 ---------- */
function knowledgeSummary(r){
  const K = r && KNOWLEDGE[r.drink.id];
  if(!K) return null;
  const bridge = knBridge(r, K);
  let title='', text='';
  if(K.kind==='wine'){
    const v = K.varieties[K.lead] || K.varieties[0];
    title = `${v.nm} · ${v.en}`;
    text  = `바디 ${v.body}/5 · 산도 ${v.acid}/5 · 탄닌 ${v.tannin}/5 — ${v.aroma.join(' · ')}. ${v.desc}`;
  }else{
    const b = K.base;
    title = `${b.type} · ${b.cask}`;
    text  = `피트 ${KN_PEAT_LABEL[b.peat]}(${b.peat}/3) · ${K.aroma.join(' · ')}. ${K.desc}`;
  }
  return { han: K.han, label: K.kind==='wine' ? '품종 · VARIETY' : '속성 · WHISKY DNA', title, text, today: bridge };
}

/* ---------- 미터 · 피트 점 ---------- */
function knMeter(label, val, max){
  max = max||5;
  const p = Math.max(0, Math.min(100, Math.round(val/max*100)));
  return `<div class="kn-m"><span class="kn-ml">${label}</span><span class="kn-mt"><i style="width:${p}%"></i></span><span class="kn-mv">${val}/${max}</span></div>`;
}
function knPeatDots(n){
  let h='';
  for(let i=0;i<3;i++) h+=`<i class="${i<n?'on':''}"></i>`;
  return `<span class="kn-peat" aria-label="피트 ${n}/3">${h}</span>`;
}

/* ---------- 「오늘의 술 공부」 DOM 섹션 ---------- */
function knowledgeHTML(r){
  let K;
  try{ K = r && KNOWLEDGE[r.drink.id]; }catch(e){ K=null; }
  if(!K) return '';
  const bridge = knBridge(r, K);
  const stem = knStemFit(r, K.el);

  let bodyHTML='';
  if(K.kind==='wine'){
    bodyHTML = `<div class="kn-var-list">` + K.varieties.map((v,i)=>`
      <div class="kn-var${i===K.lead?' lead':''}">
        <div class="kn-var-top">
          <div class="kn-var-nm">${esc(v.nm)}<span>${esc(v.en)}</span></div>
          <div class="kn-var-el" style="color:${ELEM[v.el].hex};border-color:${ELEM[v.el].hex}66;background:${ELEM[v.el].hex}14">${ELEM[v.el].han} ${ELEM[v.el].kr}</div>
        </div>
        ${i===K.lead?`<div class="kn-lead-badge">오늘의 품종</div>`:''}
        <div class="kn-meters">
          ${knMeter('바디', v.body)}${knMeter('산도', v.acid)}${knMeter('탄닌', v.tannin)}
        </div>
        <div class="kn-aroma">${v.aroma.map(a=>`<span>${esc(a)}</span>`).join('')}</div>
        <p class="kn-desc">${esc(v.desc)}</p>
        <p class="kn-fit"><b>사주 핏</b>${esc(v.fit)}</p>
      </div>`).join('') + `</div>`;
  }else{
    const b = K.base;
    bodyHTML = `
      <div class="kw-grid">
        <div class="kw-cell"><span>종류</span><b>${esc(b.type)}</b></div>
        <div class="kw-cell"><span>캐스크</span><b>${esc(b.cask)}</b></div>
        <div class="kw-cell"><span>피트</span><b>${knPeatDots(b.peat)}<em>${KN_PEAT_LABEL[b.peat]} ${b.peat}/3</em></b></div>
        <div class="kw-cell"><span>곡물</span><b>${esc(b.grain)}</b></div>
        <div class="kw-cell"><span>산지</span><b>${esc(b.region)}</b></div>
        <div class="kw-cell"><span>도수</span><b>${esc(b.abv)}</b></div>
      </div>
      <div class="kn-meters kw-meters">
        ${KN_METERS.map(([k,l])=>knMeter(l, K.meters[k])).join('')}
      </div>
      <div class="kn-aroma">${K.aroma.map(a=>`<span>${esc(a)}</span>`).join('')}</div>
      <p class="kn-desc">${esc(K.desc)}</p>
      <p class="kn-fit"><b>사주 핏</b>${esc(K.fit)}</p>
      <div class="kw-kin">
        <div class="kw-kin-t">위스키 속성 한눈에 <em>4 TYPES</em></div>
        ${K.kin.map(x=>`<div class="kw-kin-row"><b>${esc(x.nm)}<span>${esc(x.en)}</span></b><p>${esc(x.line)}</p><i style="color:${ELEM[x.el].hex};border-color:${ELEM[x.el].hex}55">${ELEM[x.el].han}</i></div>`).join('')}
      </div>`;
  }

  return `
  <section class="kn-card" id="know-card" aria-label="오늘의 술 공부 — 품종과 속성, 사주 핏">
    <div class="kn-frame">
      <header class="kn-head">
        <div class="kn-kicker">오늘의 술 공부 · ${esc(K.kicker)}</div>
        <div class="kn-seal" aria-hidden="true">${K.han}</div>
        <h3 class="kn-title">${esc(K.title)}</h3>
        <p class="kn-sub">${esc(K.sub)}</p>
      </header>
      <div class="kn-principle">${esc(K.principle)}</div>
      ${bodyHTML}
      <div class="kn-today">
        <div class="kn-today-k">오늘의 사주 핏 · SAJU FIT</div>
        <p class="kn-today-p">${esc(bridge)}</p>
        ${K.elementalNote?`<p class="kn-today-e">${esc(K.elementalNote)}</p>`:''}
        <p class="kn-stem">${esc(stem)}</p>
      </div>
      <div class="kn-foot">브랜드명은 표기하지 않습니다 · 품종·스타일 안내는 오락용 콘텐츠입니다</div>
    </div>
  </section>`;
}
