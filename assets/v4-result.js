/* ============================================================
   주모댕이 v4.0 — 결과 렌더 · 3층 레시피 탭 · 대안 교체 · 9:16 공유 카드 · 초기화
   ============================================================ */

/* ---------- 오행 레이더 (SVG · 종이 카드용) ---------- */
function radarSVG(r){
  const keys=EK, cx=160, cy=150, R=88;
  const maxV=Math.max(20,Math.ceil(Math.max(...keys.map(k=>Math.max(r.tp[k],r.bp[k])))/10)*10);
  const ang=i=>-Math.PI/2+i*Math.PI*2/5;
  const pt=(i,v)=>{ const rr=R*Math.min(1,Math.max(0,v)/maxV); return [cx+Math.cos(ang(i))*rr, cy+Math.sin(ang(i))*rr]; };
  const grid=[0.25,0.5,0.75,1].map(f=>{
    const pts=keys.map((k,i)=>{ const rr=R*f; return `${(cx+Math.cos(ang(i))*rr).toFixed(1)},${(cy+Math.sin(ang(i))*rr).toFixed(1)}`; }).join(' ');
    return `<polygon points="${pts}" fill="${f===1?'rgba(255,255,255,.36)':'none'}" stroke="rgba(36,31,24,${f===1?'.26':'.12'})" stroke-width="${f===1?1.3:1}"/>`;
  }).join('');
  const axes=keys.map((k,i)=>{
    const x=cx+Math.cos(ang(i))*R, y=cy+Math.sin(ang(i))*R;
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(36,31,24,.14)" stroke-width="1"/>`;
  }).join('');
  const basePts=keys.map((k,i)=>pt(i,r.bp[k]).map(v=>v.toFixed(1)).join(',')).join(' ');
  const todayPts=keys.map((k,i)=>pt(i,r.tp[k]).map(v=>v.toFixed(1)).join(',')).join(' ');
  const dots=keys.map((k,i)=>{
    const [x,y]=pt(i,r.tp[k]); const e=ELEM[k];
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="${e.hex}" stroke="#FBF3E2" stroke-width="1.6"/>`;
  }).join('');
  const labels=keys.map((k,i)=>{
    const e=ELEM[k]; const lr=R+30;
    const lx=cx+Math.cos(ang(i))*lr, ly=cy+Math.sin(ang(i))*lr;
    const c=Math.cos(ang(i));
    const anchor=Math.abs(c)<0.25?'middle':(c>0?'start':'end');
    const dy=anchor==='middle'?(Math.sin(ang(i))<0?0:12):4;
    return `<text x="${lx.toFixed(1)}" y="${(ly+dy).toFixed(1)}" text-anchor="${anchor}" style="font-family:Pretendard,sans-serif;font-size:12px;font-weight:700;fill:${e.ink}">${e.han} ${r.tp[k]}%</text>`;
  }).join('');
  return `<svg class="radar-svg" viewBox="0 0 320 272" role="img" aria-label="오행 균형 레이더 — 목 ${r.tp.mok}%, 화 ${r.tp.hwa}%, 토 ${r.tp.to}%, 금 ${r.tp.geum}%, 수 ${r.tp.su}%">
    ${grid}${axes}
    <polygon points="${basePts}" fill="rgba(36,31,24,.06)" stroke="rgba(36,31,24,.4)" stroke-width="1.8" stroke-dasharray="5 4"/>
    <polygon class="radar-today" points="${todayPts}" fill="rgba(231,166,70,.3)" stroke="#B8812C" stroke-width="2.4" stroke-linejoin="round"/>
    ${dots}${labels}
  </svg>`;
}

const GLASS_KR={highball:'하이볼',martini:'마티니 글래스',rocks:'록스 글래스',mug:'머그',coupe:'쿠페 글래스',wine:'와인 글래스',flute:'플루트',shot:'샷 글래스',glencairn:'글렌캐런 잔',sake:'사케 잔',bowl:'사발'};

/* v4.6.3 — GA4 익명 이벤트 (점프·공식 정보 링크 클릭 · 주종 코드만, 개인정보·질문 원문 금지) */
function resultTrack(name, params){
  try{ if(typeof gtag==='function') gtag('event', String(name), params||{}); }catch(e){}
}

/* ---------- v4.7 — 결과 3탭 (오늘의 처방 / 레시피·재료 / 타로 심화) ---------- */
const RESULT_TABS=['rx','recipe','tarot'];
let currentResultTab='rx';
function resultTab(name, opts){
  opts=opts||{};
  if(RESULT_TABS.indexOf(name)<0) name='rx';
  const changed=currentResultTab!==name;
  currentResultTab=name;
  $$('#rtabs .rtab').forEach(b=>{
    const on=b.dataset.tab===name;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on?'true':'false');
    b.setAttribute('tabindex', on?'0':'-1');
  });
  $$('#v-card .rtab-panel').forEach(p=>p.classList.toggle('on', p.dataset.tab===name));
  if(name==='tarot' && typeof tarotEnsureReady==='function'){ try{ tarotEnsureReady(); }catch(e){ console.error('[tarot ensure]', e); } }
  if(changed && !opts.silent){
    resultTrack('result_tab_switch', { tab_name: name });
    try{ blip(520+RESULT_TABS.indexOf(name)*70, .03, .14); }catch(e){}
  }
  if(opts.scroll!==false){
    requestAnimationFrame(()=>{
      const nav=$('#rtabs'), panel=$('#v-card .rtab-panel.on');
      if(!nav||!panel) return;
      const navH=nav.getBoundingClientRect().height||56;
      const tb=$('.topbar');
      const topH=(tb?tb.getBoundingClientRect().height:52)+8;
      let docTop;
      const par=panel.offsetParent;
      if(par){ docTop=par.getBoundingClientRect().top+(window.scrollY||window.pageYOffset||0)+panel.offsetTop; }
      else{ docTop=panel.getBoundingClientRect().top+(window.scrollY||window.pageYOffset||0); }
      const y=Math.max(0, docTop-topH-navH-8);
      try{ window.scrollTo({top:y, behavior:opts.instant?'instant':'smooth'}); }catch(e){ window.scrollTo(0,y); }
    });
  }
}

/* ---------- 만세력 4주 카드 (결과 상단 · v4.2) ---------- */
function manseHTML(r){
  const p=r.p;
  const col=(label,han,g,j,isMe)=>{
    const e1=ELEM[GAN_EL[g]], e2=ELEM[JI_EL[j]];
    const read=(ch,el,isStem)=>`<span class="mread"><i style="background:${el.hex};box-shadow:0 0 6px ${el.hex}aa"></i>${isMe&&isStem?'<em>일간</em>':''}${ch} · <b style="color:${el.hex}">${el.kr}</b></span>`;
    return `<div class="mcol${isMe?' is-me':''}">
      ${isMe?'<span class="mcol-badge">나</span>':''}
      <div class="mcol-lb">${label}<small>${han}</small></div>
      <div class="mchar"><b class="mhan" style="color:${e1.hex}">${GAN[g]}</b>${read(GAN_KR[g],e1,true)}</div>
      <div class="mchar"><b class="mhan" style="color:${e2.hex}">${JI[j]}</b>${read(JI_KR[j],e2,false)}</div>
    </div>`;
  };
  const me=ELEM[GAN_EL[p.dg]];
  const hourCol=(p.hg===null||p.hg===undefined)
    ? `<div class="mcol is-unknown"><div class="mcol-lb">시주<small>時柱</small></div><div class="munknown"><b>미상</b><small>시간 모름</small></div></div>`
    : col('시주','時柱',p.hg,p.hj,false);
  const map=[['mok','갑·을 = 목(木)'],['hwa','병·정 = 화(火)'],['to','무·기 = 토(土)'],['geum','경·신 = 금(金)'],['su','임·계 = 수(水)']]
    .map(([k,t])=>`<span style="color:${ELEM[k].hex}">${t}</span>`).join('');
  return `<div class="manse-card" role="group" aria-label="사주팔자 만세력 — 년주 월주 일주 시주">
    <div class="manse-head">
      <div class="manse-k">사주팔자 만세력 <span>萬歲曆</span></div>
      <div class="manse-me">내 일간<b>${GAN[p.dg]}(${GAN_KR[p.dg]}) · ${me.kr}(${me.han})</b></div>
    </div>
    <div class="manse-grid">
      ${col('년주','年柱',p.yg,p.yj,false)}
      ${col('월주','月柱',p.mg,p.mj,false)}
      ${col('일주','日柱',p.dg,p.dj,true)}
      ${hourCol}
    </div>
    <p class="manse-guide">테두리 친 <b>일주(日柱)</b>의 위 글자, <b>일간</b>이 내 오행이에요.</p>
    <div class="manse-map">${map}</div>
    <p class="manse-foot" title="절입일을 매월 4~8일의 근사값으로 계산합니다. 정밀 만세력과 하루 정도 차이가 날 수 있어요.">참고용 간이 만세력 · 절입일은 매월 4~8일 근사값 기준</p>
  </div>`;
}

/* ---------- 오늘의 일진 × 내 일주 미니 블록 (v4.3) ---------- */
function dayHTML(r){
  const d=r.day; if(!d) return '';
  return `<div class="day-card" role="group" aria-label="오늘의 일진과 내 일주 복합 성향">
    <div class="day-head">
      <div class="day-k">오늘의 일진 × 내 일주<small>ILJIN × MY PILLAR</small></div>
      <div class="day-pill"><b>${d.labelKr}일</b><span>${d.label}日</span></div>
    </div>
    <div class="day-grid">
      <div class="day-cell me">
        <span class="lb">내 일간</span>
        <b style="color:${ELEM[d.myEl].hex}">${d.myGan}</b>
        <em>${d.myGanKr} · ${d.myElKr}(${d.myElHan})</em>
      </div>
      <div class="day-cell today">
        <span class="lb">오늘 일진</span>
        <b><span style="color:${ELEM[d.dayEl].hex}">${GAN[d.g]}</span><span style="color:${ELEM[d.dayJiEl].hex}">${JI[d.j]}</span></b>
        <em>${d.labelKr} · ${ELEM[d.dayEl].kr}/${ELEM[d.dayJiEl].kr}</em>
      </div>
      <div class="day-cell rel rel-${d.rel}">
        <span class="lb">천간 관계</span>
        <b>${d.relShort}</b>
        <em>${d.relName}</em>
      </div>
      <div class="day-cell ji ji-${d.jiRel}">
        <span class="lb">일지 관계</span>
        <b>${d.jiShort}</b>
        <em>${d.jiName}</em>
      </div>
    </div>
    <p class="day-line">${esc(d.line)}</p>
    <p class="day-ji">${esc(d.jiSentence)}</p>
    <div class="day-chips">
      <span class="day-chip"><i>性</i>${esc(d.trait)}</span>
      <span class="day-chip"><i>緣</i>${esc(d.jiTrait)}</span>
      ${r.season?`<span class="day-chip"><i>節</i>${esc(r.season.name)} · ${ELEM[r.season.el].han} 기운</span>`:''}
    </div>
    ${d.tilt?`<p class="day-tilt">${esc(d.tilt)}</p>`:''}
  </div>`;
}

/* ---------- v4.8 — 「오늘의 한 잔 준비」 : 잔 추천 + 전통주 베이스 처방일 때만 전통주 구매 카드 ---------- */
function prepShopHTML(drink){
  if(!drink) return '';
  const glassKey=drink.glass||'';
  const glist=(typeof GLASS_SHOP!=='undefined' && GLASS_SHOP[glassKey]) ? GLASS_SHOP[glassKey] : [];
  const glassKr=(typeof GLASS_KR!=='undefined' && GLASS_KR[glassKey]) || glassKey || '잔';
  /* 전통주 베이스 처방(cat:'전통주')일 때만 전통주 구매 카드를 얹는다 — 일반 위스키·칵테일이면 잔 추천만 */
  const isTL=drink.cat==='전통주';
  const tl=(isTL && typeof TL_SHOP!=='undefined') ? TL_SHOP[drink.id] : null;

  const glassRows=glist.map((e,idx)=>{
    let nm='', why='', cp='', nv='', p='', u='', kk='', verified=false;
    if(e.item && typeof ITEMS!=='undefined' && ITEMS[e.item]){
      const it=ITEMS[e.item];
      const meta=(typeof ITEM_META!=='undefined' && ITEM_META[e.item])||{};
      nm=it.nm; why=it.why; cp=it.cp||''; nv=it.nv||''; p=meta.p||''; u=meta.u||'';
      kk=e.item; verified=true;
    }else if(e.kw && typeof shopCoupangSearchUrl==='function'){
      nm=e.nm; why=e.why; p=e.p||''; u=e.u||'';
      cp=shopCoupangSearchUrl(e.kw);
      nv=(typeof shopNaverSearchUrl==='function') ? shopNaverSearchUrl(e.kw) : '';
      kk=e.k||('kw'+idx);
    }
    if(!cp) return '';
    const subid=`jumodangi_${drink.id}_glass_${kk}`;
    const partner=(typeof SHOP_COUPANG_PARTNER!=='undefined')?SHOP_COUPANG_PARTNER:'AF4622493';
    const space=(typeof SHOP_NAVER_SPACE!=='undefined')?SHOP_NAVER_SPACE:'1028269244543648';
    return `<div class="hb-item prep-item">
      <div class="hb-ix">
        <div class="hb-nm">${esc(nm)}</div>
        <div class="hb-why">${esc(why)}</div>
        <div class="hb-tags">${p?`<span class="hb-tag p">${esc(p)}</span>`:''}${u?`<span class="hb-tag u">${esc(u)}</span>`:''}</div>
      </div>
      <div class="hb-cta">
        <a class="buy-xl prep-link" href="${cp}" target="_blank" rel="noopener noreferrer sponsored" data-partner="${partner}" data-subid="${subid}" data-prep="glass" data-glass="${esc(glassKey)}" data-verified="${verified?'1':'0'}">${verified?'쿠팡에서 보기':'쿠팡에서 찾기'}<span aria-hidden="true">→</span></a>
        ${nv?`<a class="buy-s nv prep-link" href="${nv}" target="_blank" rel="noopener noreferrer sponsored" data-space="${space}" data-subid="${subid}" data-prep="glass" data-glass="${esc(glassKey)}" data-verified="${verified?'1':'0'}">${verified?'네이버':'네이버에서 찾기'}</a>`:''}
      </div>
    </div>`;
  }).join('');

  const tlHTML=tl?`
    <div class="prep-sec prep-tl" id="prep-tl-card">
      <div class="hb-sh"><span class="hb-sh-n">전통주</span><span class="hb-sh-t">오늘의 전통주 한 병</span><span class="hb-sh-e">KOREAN SPIRITS · 19+</span></div>
      <div class="hb-item prep-tl-item">
        <div class="hb-ix">
          <div class="hb-nm">${esc(tl.nm)}</div>
          <div class="hb-why">${esc(tl.why)}</div>
          <div class="hb-tags">${tl.meta?`<span class="hb-tag u">${esc(tl.meta)}</span>`:''}${tl.price?`<span class="hb-tag p">${esc(tl.price)}</span>`:''}${tl.mall?`<span class="hb-tag u">${esc(tl.mall)}</span>`:''}</div>
        </div>
        <div class="hb-cta">
          <a class="buy-xl prep-link prep-tl-link" href="${tl.url}" target="_blank" rel="noopener noreferrer" data-subid="jumodangi_${drink.id}_tl" data-prep="tl" data-drink="${esc(drink.id)}">${esc(tl.mall||'판매처')}에서 보기<span aria-hidden="true">→</span></a>
        </div>
      </div>
      <p class="prep-tl-note">전통주는 온라인 판매가 허용된 주류입니다. 만 19세 이상만 구매할 수 있고, 가격·재고·품절 여부는 판매처 기준입니다.<br>※ 이 레시피는 시음 후기가 아닌 원재료·제조 방식 정보로 구성했습니다. 병 라벨의 원재료·도수·유통기한을 꼭 확인하세요.</p>
    </div>`:'';

  return `<section class="prep-hub" id="prep-hub" aria-label="오늘의 한 잔 준비 — 잔 추천${tl?'·전통주 구매':''}">
    <div class="hb-ribbon">TODAY'S GLASS · 오늘의 한 잔 준비</div>
    <h3 class="hb-title">오늘 처방 <em>${esc(drink.name)}</em>, 이 잔에 담아 보세요</h3>
    <p class="hb-lead">처방에 나온 <b>${esc(glassKr)}</b> 기준으로 실제로 살 수 있는 잔만 골랐습니다. 1~3만원대·선물용까지.</p>
    ${tlHTML}
    <div class="prep-sec prep-glass" id="prep-glass-card">
      <div class="hb-sh"><span class="hb-sh-n">잔</span><span class="hb-sh-t">${esc(glassKr)} 추천</span><span class="hb-sh-e">GLASS · ${esc(String(glassKey).toUpperCase())}</span></div>
      <div class="hb-list">${glassRows||'<p class="prep-empty">이 잔에 맞는 추천 상품을 준비 중입니다.</p>'}</div>
    </div>
    <div class="partner-note hb-note">
      <b>이 영역은 제휴 활동입니다.</b> 링크를 통해 구매하시면 주모댕이가 일정액의 수수료를 받을 수 있으며, 구매 가격은 동일합니다.
      가격대는 검색 시점·판매처에 따라 달라질 수 있어요. 오락용 콘텐츠 · 만 19세 미만은 구매·음주할 수 없습니다.
    </div>
  </section>`;
}

/* ---------- 결과 렌더 ---------- */
function renderResult(r){
  const {p,bp,tp,drink,chip,detail,inp}=r;
  last=r;
  MET.inc('result_view');
  try{ store.set('guest.lastResult',JSON.stringify({y:inp.y,m:inp.m,d:inp.d,h:inp.h,chip:r.chip.id,inten:r.coef,text:inp.text||'',drink:drink.id,mode:r.mode||'alc'})); }catch(e){}
  try{ store.set('guest.lastMood',JSON.stringify({chip:r.chip.id,inten:r.coef,date:kstDateKey(),mode:r.mode||'alc'})); }catch(e){}

  const domE=ELEM[r.dom], lackE=ELEM[r.lack];
  const dateStr=`${inp.y}. ${pad(+inp.m)}. ${pad(+inp.d)}`;
  const pillarsData=[{k:'년주',g:p.yg,j:p.yj},{k:'월주',g:p.mg,j:p.mj},{k:'일주',g:p.dg,j:p.dj},{k:'시주',g:p.hg,j:p.hj}];
  const pillHTML=pillarsData.map(x=>{
    if(x.g===null||x.g===undefined) return `<div class="pill"><div class="pill-k">${x.k}</div><div class="pill-c" style="opacity:.26">—</div><div class="pill-r">모름</div></div>`;
    const e1=ELEM[GAN_EL[x.g]], e2=ELEM[JI_EL[x.j]];
    return `<div class="pill">
      <div class="pill-k">${x.k}</div>
      <div class="pill-c"><span style="color:${e1.ink}">${GAN[x.g]}</span><span style="color:${e2.ink}">${JI[x.j]}</span></div>
      <div class="pill-r">${GAN_KR[x.g]}${JI_KR[x.j]}</div>
    </div>`;
  }).join('');

  const denom=Math.max(10,...EK.map(k=>Math.max(tp[k],bp[k])));
  const wOf=v=>Math.round(v/denom*92);
  const manseEl=$('#c-manse');
  if(manseEl) manseEl.innerHTML=manseHTML(r);
  const dayEl=$('#c-day');
  if(dayEl) dayEl.innerHTML=dayHTML(r);
  /* v4.6 — 오늘의 행동 처방 미니 카드 (일간 × 오늘 일진 관계 × 기분 칩) */
  const actEl=$('#c-action-rx');
  if(actEl){
    if(typeof sajuActionRxHTML==='function'){
      try{ actEl.innerHTML=sajuActionRxHTML(r); }catch(e){ actEl.innerHTML=''; try{ console.error('[saju rx]', e); }catch(_){} }
    }
    actEl.hidden=!actEl.innerHTML;
  }
  const bars=EK.map(k=>{
    const e=ELEM[k];
    return `<div class="ebar">
      <div class="han" style="color:${e.ink}">${e.han}</div>
      <div class="track"><div class="ghost" style="width:${wOf(bp[k])}%"></div><div class="fill" data-w="${wOf(tp[k])}" style="background:linear-gradient(90deg,${e.hex}cc,${e.hex})"></div></div>
      <div class="pct">${tp[k]}<em>%</em></div>
    </div>`;
  }).join('');

  const intenLabel=(MOOD_INTENSITY.find(x=>Math.abs(x.v-r.coef)<0.01)||MOOD_INTENSITY[1]).label;
  const lexLine=r.lex.matched
    ? r.lex.hits.map(h=>`<span class="v4-chip g">‘${esc(h.w)}’ ${h.note?`· ${esc(h.note)}`:''}</span>`).join('')
    : `<span class="v4-chip">주관식 없음</span>`;

  /* --- 히어로 --- */
  $('#c-date').textContent=`${todayStr(r.dateKey)} · ${dateStr}생 · ${chip.label} ${intenLabel}`;
  const dimg=$('#c-drink-img');
  dimg.src='assets/'+drink.img; dimg.alt=`${drink.name} 일러스트`;
  dimg.onerror=()=>{ dimg.src='assets/cocktail-gin-tonic.webp'; };
  $('#c-name').textContent=drink.name;
  $('#c-en').textContent=drink.en;
  $('#c-tag').textContent=drink.tag;
  $('#c-rel').innerHTML=drink.rel.map(x=>`<span class="rel-chip">${esc(x)}</span>`).join('')
    +`<span class="rel-chip">${esc(drink.cat)} · ${esc(drink.abv)}</span>`;
  $('#c-meta').innerHTML=`
    <div><dt>GLASS</dt><dd>${GLASS_KR[drink.glass]||drink.glass}</dd></div>
    <div><dt>ABV</dt><dd>${esc(drink.abv)}</dd></div>
    <div><dt>SERVE</dt><dd>${esc(drink.temp)}</dd></div>`;

  /* v4.7 — 탭 1 미니 카드 · 탭 2 헤더 · 공식 협회·브랜드 정보 링크 (52/68) */
  const rminiImg=$('#rx-mini-img'); if(rminiImg){ rminiImg.src='assets/'+drink.img; rminiImg.alt=drink.name+' 일러스트'; }
  const rminiName=$('#rx-mini-name'); if(rminiName) rminiName.textContent=drink.name;
  const rminiMt=$('#rx-mini-mt'); if(rminiMt) rminiMt.textContent=`${drink.cat} · ${drink.abv} · ${drink.temp}`;
  const rhImg=$('#r-recipe-img'); if(rhImg){ rhImg.src='assets/'+drink.img; rhImg.alt=drink.name+' 일러스트'; }
  const rhEn=$('#r-recipe-en'); if(rhEn) rhEn.textContent=drink.en;
  const rhNm=$('#r-recipe-nm'); if(rhNm) rhNm.textContent=drink.name;
  const rhMt=$('#r-recipe-mt'); if(rhMt) rhMt.textContent=`${drink.cat} · ${drink.abv} · ${drink.temp}`;
  const oref=(typeof officialRefFor==='function')?officialRefFor(drink):null;
  const refLink=$('#recipe-official-ref');
  if(refLink){
    const rs=$('#r-recipe-ref-s');
    if(oref){
      refLink.hidden=false;
      refLink.href=oref.url;
      refLink.dataset.ref=drink.id;
      refLink.dataset.refLabel=oref.label;
      refLink.title=oref.label;
      refLink.setAttribute('aria-label','대표 주종 공식 정보 — '+oref.label+' (새 창)');
      if(rs) rs.textContent=oref.label;
    }else{
      refLink.hidden=true; refLink.removeAttribute('href');
      refLink.dataset.ref=''; refLink.dataset.refLabel=''; refLink.removeAttribute('title');
      refLink.setAttribute('aria-label','대표 주종 공식 정보');
      if(rs) rs.textContent='';
    }
  }

  /* --- 진단 3층 --- */
  const layerHTML=r.layers.map(L=>`
    <div class="layer">
      <span class="no">${L.no}</span>
      <div class="k">${esc(L.k)}</div>
      <h4>${L.h}</h4>
      ${L.p.map(t=>`<p>${t}</p>`).join('')}
      <div class="ev">${L.ev.map(e=>`<span>${esc(e)}</span>`).join('')}</div>
    </div>`).join('');

  const narr=r.narrative;
  const narrHTML=`
    <div class="v4-narr">
      <div class="q">${esc(narr.q)}</div>
      ${narr.ps.map(t=>`<p>${t}</p>`).join('')}
      <div class="src">세 겹의 풀이 · 타고난 결 ${GAN[p.dg]}${ELEM[GAN_EL[p.dg]].han} / ${r.isBal?'五行 균형':ELEM[r.dom].han+' 과다'} / ${esc(chip.label)}${r.lex.matched?' + 한마디':''}</div>
    </div>
    ${narr.tail?`<p class="rx-verdict" style="margin-top:10px">${esc(narr.tail)}</p>`:''}`;

  /* --- 대안 + 페어링 --- */
  const altHTML=r.alts.length?`
    <div class="alt-sec">
      <div class="alt-head"><span class="t">오늘의 대안 두 잔</span><span class="s">SAME AXIS · DIFFERENT WEIGHT</span></div>
      <div class="alt-row">
        ${r.alts.map(a=>`
          <button class="alt-card" type="button" data-alt="${a.id}">
            <span class="th"><img src="assets/${a.img}" alt="" loading="lazy"></span>
            <span class="bx">
              <span class="nm">${esc(a.name)}</span>
              <span class="mt">${esc(a.cat)} · ${esc(a.abv)} · ${esc(a.temp)}</span>
            </span>
            <span class="go">이 잔으로 →</span>
          </button>`).join('')}
      </div>
      <div class="pair-card">
        <span class="ic">🍽️</span>
        <div>
          <div class="nm">페어링 · ${esc(drink.pair.nm)}</div>
          <div class="wh">${esc(drink.pair.why)}</div>
        </div>
      </div>
    </div>`:'';

  /* --- 재료표 (간단 체크리스트 · 구매 버튼) --- */
  const ingRows=drink.ing.map((it,i)=>{
    const item=it.item?ITEMS[it.item]:null;
    const meta=it.item?(typeof ITEM_META!=='undefined'?ITEM_META[it.item]:null):null;
    let buy='';
    if(item){
      const subid=`jumodangi_${drink.id}_${it.item}`;
      buy=`<a class="buy" href="${item.cp}" target="_blank" rel="noopener noreferrer sponsored"
              data-partner="AF4622493" data-subid="${subid}">쿠팡보기</a>`
        +(item.nv?`<a class="buy nv" href="${item.nv}" target="_blank" rel="noopener noreferrer sponsored"
              data-space="1028269244543648" data-subid="${subid}">네이버</a>`:'');
    }
    return `<div class="ing-row">
      <div class="nm">${esc(it.n)}${item?`<em>구매: ${esc(item.nm)}${meta?` · ${esc(meta.p)} · ${esc(meta.u)}`:''}</em>`:''}</div>
      <span class="q">${esc(it.q)}</span>
      ${buy}
    </div>`;
  }).join('');

  const ingHTML=`
    <div class="ing-head" id="recipe-jump">
      <div class="ih-t">오늘의 재료 <span>${drink.ing.length}가지</span></div>
      <div class="ih-e">INGREDIENTS · CHECK LIST</div>
    </div>
    <div class="ing-table">${ingRows}</div>
    <div class="partner-note">
      <b>이 영역은 제휴 활동입니다.</b> 링크를 통해 구매하시면 주모댕이가 일정액의 수수료를 받을 수 있으며, 구매 가격은 동일합니다.
      오락용 콘텐츠 · 만 19세 미만은 구매·음주할 수 없습니다.
    </div>`;

  /* --- 3층 레시피 --- */
  const stepList=(arr)=>arr.map((s,i)=>`<div class="stepx"><span class="n">${i+1}</span><div class="tx">${esc(s.s)}<span class="w">${esc(s.w||'')}</span></div></div>`).join('');
  /* v4.7 — 대표 주종 공식 정보 링크는 탭 2 상단 헤더(#recipe-official-ref)로 이동 */
  const buildHTML=`
    <div class="build-card">
      <div class="build-head"><span class="l">HOW TO BUILD · 3 WAYS</span><span class="r">${esc(drink.en)}</span></div>
      <div class="tabs" role="tablist">
        <span class="tab-ink" data-i="0" aria-hidden="true"></span>
        <button class="tab sel" data-tab="0" role="tab" aria-selected="true">바 버전<small>BAR</small></button>
        <button class="tab" data-tab="1" role="tab" aria-selected="false">집에서<small>HOME</small></button>
        <button class="tab" data-tab="2" role="tab" aria-selected="false">1분<small>NO TOOL</small></button>
      </div>
      <div class="tabp on" data-panel="0">${stepList(drink.bar)}</div>
      <div class="tabp" data-panel="1">${stepList(drink.home)}</div>
      <div class="tabp" data-panel="2">${stepList(drink.quick)}</div>
      <div class="build-foot"><b>한마디</b> ${esc(drink.sip)}</div>
    </div>`;

  /* --- 「집에서 바로 즐기기」 홈바 추천 (v4.1) --- */
  const foodList=drink.pair.food.split(',').map(s=>s.trim()).filter(Boolean);
  const ingKeys=drink.ing.filter(x=>x.item).map(x=>x.item);
  const qtyOf={};
  drink.ing.forEach(x=>{ if(x.item&&!qtyOf[x.item]) qtyOf[x.item]=x.q; });
  const hbKeys=(typeof HOMEBAR!=='undefined'&&HOMEBAR[drink.id]?HOMEBAR[drink.id]:[])
    .filter(k=>ITEMS[k]&&ITEMS[k].cp&&ingKeys.indexOf(k)<0).slice(0,5);
  const hbCard=(key,opts)=>{
    const item=ITEMS[key]; if(!item||!item.cp) return '';
    const meta=(typeof ITEM_META!=='undefined'&&ITEM_META[key])||{p:'',u:''};
    const subid=`jumodangi_${drink.id}_${key}${(opts&&opts.suffix)||'_hub'}`;
    return `<div class="hb-item">
      <div class="hb-ix">
        <div class="hb-nm">${esc(item.nm)}${opts&&opts.qty?`<span class="hb-q">${esc(opts.qty)}</span>`:''}</div>
        <div class="hb-why">${esc(item.why)}</div>
        <div class="hb-tags">${meta.p?`<span class="hb-tag p">${esc(meta.p)}</span>`:''}${meta.u?`<span class="hb-tag u">${esc(meta.u)}</span>`:''}</div>
      </div>
      <div class="hb-cta">
        <a class="buy-xl" href="${item.cp}" target="_blank" rel="noopener noreferrer sponsored" data-partner="AF4622493" data-subid="${subid}">쿠팡에서 보기<span aria-hidden="true">→</span></a>
        ${item.nv?`<a class="buy-s nv" href="${item.nv}" target="_blank" rel="noopener noreferrer sponsored" data-space="1028269244543648" data-subid="${subid}">네이버</a>`:''}
      </div>
    </div>`;
  };
  const hbRecipe=ingKeys.map(k=>hbCard(k,{qty:qtyOf[k],suffix:'_hub'})).join('');
  const hbKit=hbKeys.map(k=>hbCard(k,{suffix:'_kit'})).join('');
  const shopHubHTML=`
    <section class="homebar-hub" aria-label="집에서 바로 즐기기 — 홈바 추천 상품">
      <div class="hb-ribbon">HOME BAR · 집에서 바로 즐기기</div>
      <h3 class="hb-title">오늘의 한 잔, <em>이걸로 완성</em></h3>
      <p class="hb-lead">부담 없는 가격대의 홈바 준비물만 골랐습니다. 있는 건 그대로 쓰고, 없는 것만 담으세요.</p>
      <div class="partner-note hb-note">
        <b>이 영역은 제휴 활동입니다.</b> 링크를 통해 구매하시면 주모댕이가 일정액의 수수료를 받을 수 있으며, 구매 가격은 동일합니다.
        가격대 태그는 검색 시점·판매처에 따라 달라질 수 있어요.
        오락용 콘텐츠 · 만 19세 미만은 구매·음주할 수 없습니다. 와인·위스키의 브랜드명은 표기하지 않습니다(품종·스타일만 안내).
      </div>
      ${hbRecipe?`<div class="hb-sec">
        <div class="hb-sh"><span class="hb-sh-n">01</span><span class="hb-sh-t">이 잔에 필요한 것</span><span class="hb-sh-e">RECIPE ITEMS</span></div>
        <div class="hb-list">${hbRecipe}</div>
      </div>`:''}
      ${hbKit?`<div class="hb-sec">
        <div class="hb-sh"><span class="hb-sh-n">02</span><span class="hb-sh-t">하나 더 있으면 좋은 홈바 기본템</span><span class="hb-sh-e">HOME BAR KIT</span></div>
        <div class="hb-list">${hbKit}</div>
      </div>`:''}
      <div class="hb-pair">
        <span class="hb-pair-ic" aria-hidden="true">🍽️</span>
        <div class="hb-pair-tx">
          <b>오늘의 안주 · ${esc(drink.pair.nm)}</b>
          <span>${esc(drink.pair.why)}</span>
          <div class="hb-chips">${foodList.slice(0,3).map(f=>`<span>${esc(f)}</span>`).join('')}</div>
        </div>
      </div>
    </section>`;

  const todoHTML=`
    <div class="todo-card">
      <div class="sec-title"><span class="n">4</span><span class="t">오늘의 숙제</span><span class="en">TODAY'S TASK</span></div>
      <div class="todo-list" id="todos">${drink.todo.map((t,i)=>`<div class="todo" data-i="${i}"><span class="box"></span><span class="tx">${esc(t)}</span></div>`).join('')}</div>
      <div class="forbid"><b>한 잔 전에</b>${esc(drink.forbid)}</div>
      <div class="rx-sip" style="margin-top:10px;color:#C9BFAE">${drink.day}</div>
    </div>`;

  /* --- 조립 (v4.7 — 탭별 분배) --- */
  $('#c-rx-deep').innerHTML=`
  <div class="paper">
    <div class="k2">사주 명식 · 四柱命式</div>
    <div class="verdict">
      <div class="em-ico" style="color:${domE.ink}">${r.isBal?'中':domE.han}</div>
      <div>
        <div class="verdict-k">TODAY'S READING</div>
        <h3>${r.isBal?'오늘은 오행이 고릅니다':`오늘은 ${domE.kr}(${domE.han})${josa(domE.kr,'이/가')} ${r.gap>=8?'넘칩니다':'가장 셉니다'}`}</h3>
      </div>
    </div>
    <p class="rx-verdict">${r.isBal?'넘치는 기운 없이 고르게 놓인 날입니다. 오늘의 풀이는 타고난 사주·오늘의 마음·한마디 세 겹으로 봅니다.':drink.why}</p>
    <div class="guest-line"><b>${dateStr}생</b> · ${hourLabel(inp.h)} · 오늘 기분 <b>${esc(chip.label)} · ${intenLabel}</b><br>
      <span style="color:#8A7357">${r.isBal?`가장 두꺼운 ${domE.han} ${tp[r.dom]}% · 가장 얇은 ${lackE.han} ${tp[r.lack]}%`:`${domE.han} ${tp[r.dom]}% · 2위 ${ELEM[EK.filter(k=>k!==r.dom).reduce((a,k)=>tp[k]>tp[a]?k:a,EK[0])].han} ${Math.max(...EK.filter(k=>k!==r.dom).map(k=>tp[k]))}% · 가장 얇은 ${lackE.han} ${tp[r.lack]}%`}</span>
    </div>
    <div class="pillars">${pillHTML}</div>

    <div class="story-sec">
      <div class="sec-title"><span class="n">1</span><span class="t">세 겹으로 보는 오늘 — 왜 이 잔인가</span><span class="en">THREE LAYERS</span></div>
      <div class="diag-top" style="display:none"></div>
      <div class="diag-wrap">${layerHTML}</div>
      ${narrHTML}
    </div>

    <div class="story-sec">
      <div class="sec-title"><span class="n">2</span><span class="t">오늘의 오행 지도</span><span class="en">FIVE ELEMENTS</span></div>
      <div class="radar-wrap">${radarSVG(r)}</div>
      <div class="radar-legend"><i style="background:rgba(36,31,24,.45)"></i>점선 = 타고난 사주<i style="background:#B8812C"></i>면 = 오늘의 마음·한마디까지 더한 오늘</div>
      <div class="elem-head">
        <div class="elem-title">오행의 그릇</div>
        <div class="elem-legend"><i style="background:rgba(36,31,24,.22)"></i>타고난<i style="background:${domE.hex}"></i>오늘</div>
      </div>
      <div class="ebars">${bars}</div>
      <div class="elem-note">${r.isBal?'다섯 기운이 서로 비슷하게 고르게 놓였습니다. 이런 날은 새것보다 오래된 것이 맞습니다.':'가장 얇은 기운은 '+EK.filter(k=>tp[k]===tp[r.lack]).map(k=>ELEM[k].name+'('+ELEM[k].han+') '+tp[k]+'%').join(' · ')+'입니다. 다만 오늘은 넘치는 쪽을 먼저 다루는 게 순서 — '+esc(drink.rel[0])+'.'}</div>
      <div class="v4-chips" style="justify-content:flex-start;margin-top:10px">${lexLine}</div>
    </div>

    <div class="sign-row"><span class="sign-cap">위와 같이 처방합니다</span><div class="seal">주모<br>댕이</div></div>
  </div>`;

  /* v4.8 — 오늘의 한 잔 준비 (기존 재료표·홈바 허브는 그대로 두고 애드) */
  const prepHTML=(typeof prepShopHTML==='function') ? prepShopHTML(drink) : '';

  $('#c-recipe-body').innerHTML=`
  ${buildHTML}

  ${ingHTML}

  ${prepHTML}

  ${shopHubHTML}

  ${altHTML}

  ${typeof knowledgeHTML==='function'?knowledgeHTML(r):''}

  ${todoHTML}

  ${typeof pairingHTML==='function'?pairingHTML(r):''}
  `;

  /* 숙제 체크 */
  const todayKey=r.dateKey||kstDateKey();
  $$('.todo',$('#c-recipe-body')).forEach(el=>{
    const key=`todo.${todayKey}.${drink.id}.${el.dataset.i}`;
    if(store.get(key)==='1') el.classList.add('done');
    el.addEventListener('click',()=>{
      el.classList.toggle('done');
      store.set(key,el.classList.contains('done')?'1':'0');
      blip(el.classList.contains('done')?880:520,.03,.14);
    });
  });

  /* 대안 카드 · 탭 · 구매 클릭 */
  $$('.alt-card',$('#c-recipe-body')).forEach(b=>b.addEventListener('click',()=>switchDrink(b.dataset.alt)));
  $$('.tab',$('#c-recipe-body')).forEach(t=>t.addEventListener('click',()=>selectTab(parseInt(t.dataset.tab,10))));
  $$('.buy,.buy-xl,.buy-s',$('#c-recipe-body')).forEach(a=>a.addEventListener('click',()=>{
    const sub=a.dataset.subid||'unknown';
    MET.inc('ingredient_click',sub);
    blip(660,.025,.12);
    /* v4.8 — 잔 추천·전통주 링크 클릭은 주종·글래스 코드만 익명 전송 (생년·질문 없음) */
    if(a.dataset.prep==='glass') resultTrack('glass_rec_click',{ glass:String(a.dataset.glass||'').slice(0,20), verified:a.dataset.verified==='1' ? 'item' : 'search' });
    if(a.dataset.prep==='tl') resultTrack('tl_shop_click',{ drink_code:String(a.dataset.drink||'').slice(0,40) });
  }));

  /* v4.7 — 대표 주종 공식 정보 링크 (탭 2 상단 헤더) */
  if(refLink && !refLink.dataset.bound){
    refLink.dataset.bound='1';
    refLink.addEventListener('click',()=>{
      resultTrack('recipe_official_ref_click', { drink_code:String(refLink.dataset.ref||'').slice(0,40) });
      try{ blip(660,.025,.12); }catch(e){}
    });
  }

  /* v4.7 — 새 처방이 렌더되면 탭 1부터 · 타로는 새로 뽑도록 초기화 */
  if(typeof tarotResetForNewResult==='function'){ try{ tarotResetForNewResult(); }catch(e){} }
  resultTab('rx', { silent:true, scroll:false });

  /* v4.7.1 — '더 깊이' 세부 사주분석은 기본 펼침(새 처방마다 열어 둠) · 접기/펼치기 토글 유지 */
  const deepEl=$('#rx-deep');
  if(deepEl){
    deepEl.open=true;
    if(!deepEl.dataset.bound){
      deepEl.dataset.bound='1';
      deepEl.addEventListener('toggle',()=>{
        if(!deepEl.open) return;
        $$('.fill',$('#c-rx-deep')).forEach(f=>{ f.style.width='0%'; });
        requestAnimationFrame(()=>requestAnimationFrame(()=>{ $$('.fill',$('#c-rx-deep')).forEach(f=>{ f.style.width=f.dataset.w+'%'; }); }));
      });
    }
  }
  requestAnimationFrame(()=>setTimeout(()=>{ $$('.fill',$('#c-rx-deep')).forEach(f=>f.style.width=f.dataset.w+'%'); },160));

  /* 공유 카드용 이미지 미리 로드 — 저장 버튼이 늦게 뜨지 않게 */
  ['assets/bg-hanok-bar.webp','assets/'+drink.img,'assets/jumodangi-welcome.webp'].forEach(src=>{
    try{ const im=new Image(); im.src=src; }catch(e){}
  });
}

function selectTab(i){
  const card=$('.build-card'); if(!card) return;
  $$('.tab',card).forEach((t,k)=>{ t.classList.toggle('sel',k===i); t.setAttribute('aria-selected',k===i?'true':'false'); });
  $$('.tabp',card).forEach((p,k)=>p.classList.toggle('on',k===i));
  const ink=$('.tab-ink',card); if(ink) ink.dataset.i=String(i);
  blip(520+i*70,.03,.14);
}

function switchDrink(id){
  const r=last; if(!r) return;
  const target=DRINKS.find(d=>d.id===id); if(!target||target.id===r.drink.id) return;
  const wantNA=isNA(r.drink);
  const pool=DRINKS.filter(d=>d.axis===r.axis&&isNA(d)===wantNA&&d.id!==id);
  const targetTier=target.tier;
  const alts=pool.slice().sort((a,b)=>Math.abs(a.tier-targetTier)-Math.abs(b.tier-targetTier)).slice(0,2);
  r.drink=target;
  r.alts=alts;
  buildNarrative(r);
  renderResult(r);
  MET.inc('alt_switch');
  resultTab('recipe', { silent:true });
}

/* ============================================================
   9:16 공유 카드 (1080×1920)
   ============================================================ */
function letterSpaced(ctx,text,cx,y,sp,align){
  const chars=[...text];
  let total=0;
  const widths=chars.map(ch=>{const w=ctx.measureText(ch).width;total+=w;return w;});
  total+=sp*Math.max(0,chars.length-1);
  let x=align==='right'?cx-total:(cx-total/2);
  ctx.textAlign='left';
  chars.forEach((ch,i)=>{ctx.fillText(ch,x,y);x+=widths[i]+sp;});
  ctx.textAlign='center';
}
function wrapLines(c,text,maxW){
  const words=String(text).split(' ');
  const lines=[]; let line='';
  for(const w of words){
    const t=line?line+' '+w:w;
    if(c.measureText(t).width>maxW && line){ lines.push(line); line=w; }
    else line=t;
  }
  if(line) lines.push(line);
  return lines;
}
function fitFont(c,text,maxW,size,fam,step){
  let s=size;
  do{ c.font=`400 ${s}px ${fam}`; if(c.measureText(text).width<=maxW) break; s-=(step||2); }while(s>26);
  return s;
}
function loadImg(src){
  return new Promise(res=>{
    const im=new Image();
    im.onload=()=>res(im);
    im.onerror=()=>res(null);
    im.src=src;
  });
}
function drawCover(c,img,x,y,w,h){
  if(!img||!img.width) return;
  const ir=img.width/img.height, br=w/h;
  let sw,sh,sx,sy;
  if(ir>br){ sh=img.height; sw=sh*br; sx=(img.width-sw)/2; sy=0; }
  else{ sw=img.width; sh=sw/br; sx=0; sy=(img.height-sh)/2; }
  c.drawImage(img,sx,sy,sw,sh,x,y,w,h);
}
function drawRadarCanvas(c,r,cx,cy,R){
  const keys=EK;
  const F=(w,s,fam)=>`${w} ${s}px ${fam}`;
  const maxV=Math.max(20,Math.ceil(Math.max(...keys.map(k=>Math.max(r.tp[k],r.bp[k])))/10)*10);
  const ang=i=>-Math.PI/2+i*Math.PI*2/5;
  const pt=(i,v)=>{ const rr=R*Math.min(1,Math.max(0,v)/maxV); return [cx+Math.cos(ang(i))*rr, cy+Math.sin(ang(i))*rr]; };
  const poly=(vals)=>{ c.beginPath(); keys.forEach((k,i)=>{ const [x,y]=pt(i,vals[i]); if(i===0) c.moveTo(x,y); else c.lineTo(x,y); }); c.closePath(); };
  [.25,.5,.75,1].forEach(f=>{
    c.beginPath();
    keys.forEach((k,i)=>{ const rr=R*f; const x=cx+Math.cos(ang(i))*rr, y=cy+Math.sin(ang(i))*rr; if(i===0) c.moveTo(x,y); else c.lineTo(x,y); });
    c.closePath();
    c.fillStyle=f===1?'rgba(255,255,255,.04)':'transparent'; c.fill();
    c.strokeStyle=f===1?'rgba(242,196,109,.28)':'rgba(242,196,109,.12)';
    c.lineWidth=f===1?1.6:1; c.stroke();
  });
  keys.forEach((k,i)=>{
    c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(ang(i))*R, cy+Math.sin(ang(i))*R);
    c.strokeStyle='rgba(242,196,109,.14)'; c.lineWidth=1; c.stroke();
  });
  poly(keys.map(k=>r.bp[k]));
  c.setLineDash([6,5]); c.strokeStyle='rgba(242,196,109,.45)'; c.lineWidth=2; c.stroke(); c.setLineDash([]);
  poly(keys.map(k=>r.tp[k]));
  c.fillStyle='rgba(242,196,109,.2)'; c.fill();
  c.strokeStyle='#F2C46D'; c.lineWidth=3.2; c.lineJoin='round'; c.stroke();
  keys.forEach((k,i)=>{
    const e=ELEM[k]; const [x,y]=pt(i,r.tp[k]);
    c.beginPath(); c.arc(x,y,6,0,Math.PI*2); c.fillStyle=e.hex; c.fill();
    c.strokeStyle='#FBF3E2'; c.lineWidth=2.2; c.stroke();
    const lr=R+34; const lx=cx+Math.cos(ang(i))*lr, ly=cy+Math.sin(ang(i))*lr;
    const co=Math.cos(ang(i));
    c.textAlign=Math.abs(co)<.25?'center':(co>0?'left':'right');
    c.fillStyle=e.hex; c.font=F(700,21,'Pretendard,sans-serif');
    c.fillText(`${e.han} ${r.tp[k]}%`,lx,ly+7);
  });
  c.textAlign='center';
}
async function makeShareImage(){
  const r=last; if(!r) return null;
  try{ if(document.fonts&&document.fonts.ready) await document.fonts.ready; }catch(e){}
  const W=1080,H=1920;
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H;
  const c=cv.getContext('2d');
  const F=(w,s,fam)=>`${w} ${s}px ${fam}`;
  const dom=ELEM[r.dom], lackE=ELEM[r.lack], drink=r.drink;
  const chip=r.chip;
  const [bg,drinkImg,dogImg]=await Promise.all([
    loadImg('assets/bg-hanok-bar.webp'),
    loadImg('assets/'+drink.img),
    loadImg('assets/jumodangi-welcome.webp')
  ]);
  if(bg) drawCover(c,bg,0,0,W,H); else { c.fillStyle='#081210'; c.fillRect(0,0,W,H); }
  let g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'rgba(4,9,8,.72)'); g.addColorStop(.35,'rgba(4,9,8,.82)');
  g.addColorStop(.7,'rgba(4,9,8,.9)'); g.addColorStop(1,'rgba(3,7,6,.96)');
  c.fillStyle=g; c.fillRect(0,0,W,H);
  let rg=c.createRadialGradient(W/2,690,60,W/2,690,640);
  rg.addColorStop(0,'rgba(255,170,80,.24)'); rg.addColorStop(.6,'rgba(255,150,60,.05)'); rg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=rg; c.fillRect(0,0,W,H);

  c.strokeStyle='rgba(242,196,109,.5)'; c.lineWidth=2.6; c.strokeRect(38,38,W-76,H-76);
  c.strokeStyle='rgba(242,196,109,.16)'; c.lineWidth=1.4; c.strokeRect(56,56,W-112,H-112);
  c.strokeStyle='rgba(242,196,109,.8)'; c.lineWidth=4;
  [[38,38,1,1],[W-38,38,-1,1],[38,H-38,1,-1],[W-38,H-38,-1,-1]].forEach(([x,y,sx,sy])=>{
    c.beginPath(); c.moveTo(x,y+sy*44); c.lineTo(x,y); c.lineTo(x+sx*44,y); c.stroke();
  });

  c.textAlign='center';
  c.fillStyle='rgba(242,196,109,.8)'; c.font=F(400,22,'"Barlow Condensed"');
  letterSpaced(c,'SIMYA HANOK BAR',W/2,102,8);
  c.fillStyle='#FBEACB'; c.font=F(400,44,'Hanna, "Do Hyeon"');
  c.fillText('주모댕이',W/2,158);
  c.fillStyle='rgba(160,172,164,.82)'; c.font=F(400,19,'"Barlow Condensed"');
  letterSpaced(c,'TODAY’S PRESCRIPTION',W/2,190,4);
  c.fillStyle='rgba(218,225,217,.88)'; c.font=F(400,20,'Pretendard'); c.fillText(todayStr(),W/2,220);
  c.strokeStyle='rgba(242,196,109,.22)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(150,242); c.lineTo(W-150,242); c.stroke();

  const vtxt=r.isBal?'오늘은 오행이 고릅니다':`오늘은 ${dom.kr}(${dom.han})${josa(dom.kr,'이/가')} ${r.gap>=8?'넘칩니다':'가장 셉니다'}`;
  c.fillStyle='rgba(175,186,178,.92)'; c.font=F(400,22,'Pretendard');
  c.fillText(`${chip.label} · ${(MOOD_INTENSITY.find(x=>Math.abs(x.v-r.coef)<0.01)||MOOD_INTENSITY[1]).label}`,W/2,278);
  c.fillStyle='#FBF1DD'; c.font=F(400,fitFont(c,vtxt,940,62,'"Black Han Sans"'),'"Black Han Sans"');
  c.fillText(vtxt,W/2,348);
  c.fillStyle='rgba(242,196,109,.78)'; c.font=F(400,21,'Pretendard');
  c.fillText(`가장 얇은 ${lackE.han}(${lackE.kr}) ${r.tp[r.lack]}%  ·  ${dom.han} ${r.tp[r.dom]}%`,W/2,384);

  const dcx=540, dcy=660, dr=196;
  c.save();
  rg=c.createRadialGradient(dcx,dcy,dr*.4,dcx,dcy,dr+80);
  rg.addColorStop(0,'rgba(255,180,90,.28)'); rg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=rg; c.beginPath(); c.arc(dcx,dcy,dr+80,0,Math.PI*2); c.fill(); c.restore();
  c.save();
  c.beginPath(); c.arc(dcx,dcy,dr,0,Math.PI*2); c.clip();
  if(drinkImg) drawCover(c,drinkImg,dcx-dr,dcy-dr,dr*2,dr*2);
  else { c.fillStyle='#0b1512'; c.fillRect(dcx-dr,dcy-dr,dr*2,dr*2); }
  c.restore();
  rg=c.createRadialGradient(dcx,dcy,dr*.74,dcx,dcy,dr);
  rg.addColorStop(0,'rgba(4,9,8,0)'); rg.addColorStop(1,'rgba(4,9,8,.55)');
  c.fillStyle=rg; c.beginPath(); c.arc(dcx,dcy,dr,0,Math.PI*2); c.fill();
  c.strokeStyle='rgba(242,196,109,.9)'; c.lineWidth=4; c.beginPath(); c.arc(dcx,dcy,dr,0,Math.PI*2); c.stroke();
  c.strokeStyle='rgba(242,196,109,.28)'; c.lineWidth=1.6; c.beginPath(); c.arc(dcx,dcy,dr+13,0,Math.PI*2); c.stroke();

  c.fillStyle='#FCEECF'; c.font=F(400,fitFont(c,drink.name,820,66,'Jua, "Do Hyeon"'),'Jua, "Do Hyeon"');
  c.fillText(drink.name,W/2,918);
  c.fillStyle='rgba(242,196,109,.84)'; c.font=F(400,20,'"Bodoni Moda"');
  letterSpaced(c,drink.en,W/2,948,4);
  c.fillStyle='rgba(232,222,204,.95)'; c.font=F(400,23,'Pretendard');
  wrapLines(c,drink.tag,860).slice(0,2).forEach((l,i)=>c.fillText(l,W/2,984+i*31));

  drawRadarCanvas(c,r,540,1188,78);

  /* 왜 이 잔 — 한 줄 */
  const one=r.isBal
    ? '다섯 기운이 고르게 돕니다. 이런 날은 새것보다 오래된 것이 맞습니다.'
    : `${dom.name}(${dom.han}) ${r.tp[r.dom]}%가 가장 두껍고 ${lackE.name}(${lackE.han})${josa(lackE.kr,'은/는')} ${r.tp[r.lack]}%. ${drink.rel[0]}.`;
  const sumLines=wrapLines(c,one,860).slice(0,2);
  c.fillStyle='rgba(240,233,219,.95)'; c.font=F(400,23,'Pretendard');
  sumLines.forEach((l,i)=>c.fillText(l,W/2,1356+i*31));

  const qTop=1420, qH=118;
  c.fillStyle='rgba(242,196,109,.08)'; c.fillRect(62,qTop,W-124,qH);
  c.strokeStyle='rgba(242,196,109,.5)'; c.lineWidth=2; c.strokeRect(62,qTop,W-124,qH);
  if(dogImg){
    c.save(); c.beginPath(); c.arc(126,qTop+qH/2,42,0,Math.PI*2); c.clip();
    drawCover(c,dogImg,126-42,qTop+qH/2-42,84,84); c.restore();
    c.strokeStyle='rgba(242,196,109,.85)'; c.lineWidth=2.6; c.beginPath(); c.arc(126,qTop+qH/2,42,0,Math.PI*2); c.stroke();
  }
  c.fillStyle='rgba(242,196,109,.86)'; c.font=F(400,17,'"Barlow Condensed"');
  letterSpaced(c,'JUMO DAENGI SAYS',566,qTop+27,5);
  c.fillStyle='#FDEDCE'; c.font=F(400,32,'"Nanum Pen Script", "Nanum Pen"');
  const qt=drink.quote.replace(/[“”]/g,'');
  wrapLines(c,qt,690).slice(0,2).forEach((l,i)=>c.fillText(l,566,qTop+66+i*36));

  c.fillStyle='rgba(242,196,109,.8)'; c.font=F(400,17,'"Barlow Condensed"');
  letterSpaced(c,'RECIPE',W/2,1582,6);
  c.fillStyle='rgba(244,239,229,.98)'; c.font=F(400,22,'Pretendard');
  wrapLines(c,drink.ing.map(it=>`${it.n} ${it.q}`).join('  ·  '),860).slice(0,2).forEach((l,i)=>c.fillText(l,W/2,1612+i*29));

  c.strokeStyle='rgba(242,196,109,.24)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(150,1688); c.lineTo(W-150,1688); c.stroke();
  c.fillStyle='rgba(242,196,109,.82)'; c.font=F(400,20,'Pretendard');
  c.fillText('오락용 콘텐츠입니다 · 지나친 음주는 건강에 해롭습니다',W/2,1718);
  c.fillStyle='rgba(160,172,164,.74)'; c.font=F(400,18,'Pretendard');
  c.fillText('만 19세 미만 구매·음주 금지 · 사주는 만세력 기준',W/2,1744);
  c.fillStyle='rgba(242,196,109,.78)'; c.font=F(400,26,'Hanna, "Do Hyeon"');
  c.fillText('주모댕이  ·  @issue_puppy',W/2,1790);
  c.fillStyle='rgba(160,172,164,.58)'; c.font=F(400,15,'"Barlow Condensed"');
  letterSpaced(c,'YOUR TODAY’S GLASS',W/2,1820,4);
  return cv;
}

/* ============================================================
   이벤트 & 초기화
   ============================================================ */
function resumeFlow(){
  let data=null;
  try{ data=JSON.parse(store.get('guest.lastResult')||'null'); }catch(e){}
  if(!data) return;
  const y=data.y,m=data.m,d=data.d,h=data.h;
  state.y=y; state.m=m; state.d=d; state.h=h;
  state.chip=data.chip; state.inten=data.inten||2.2; state.text=data.text||''; state.birthDone=true;
  state.mode=(data.mode==='na')?'na':'alc';
  if(typeof paintMode==='function') paintMode();
  $('#in-y').value=y; $('#in-m').value=pad(m); $('#in-d').value=pad(d); $('#in-h').value=h;
  $$('.axis-chip').forEach(x=>x.classList.toggle('sel',x.dataset.chip===data.chip));
  $$('.inten-btn').forEach(x=>x.classList.toggle('sel',parseFloat(x.dataset.v)===state.inten));
  const ni=$('#in-note'); if(ni) ni.value=state.text;
  updateNoteCount(); updateLex();
  const p=pillars(y,m,d,h===''?null:+h);
  setupBirthUI(p,{});
  const r=analyze({y,m,d,h,chip:data.chip,inten:state.inten,text:state.text,mode:state.mode});
  if(data.drink&&DRINKS.find(d=>d.id===data.drink&&d.axis===r.axis&&(r.mode==='na')===isNA(d))) r.drink=DRINKS.find(d=>d.id===data.drink);
  pending=r; renderResult(r); show('v-card');
  blip(660,.04,.25);
}

/* SCENE 1 */
$('#s1-dialogue').addEventListener('click',e=>{ if(e.target.closest('#s1-skip')) return; s1Advance(); });
$('#s1-dialogue').addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); s1Advance(); } });
$('#s1-skip').addEventListener('click',e=>{ e.stopPropagation(); s1SkipAll(); });
$('#btn-start').addEventListener('click',()=>{ MET.inc('enter'); show('v-input'); });
$('#btn-resume').addEventListener('click',resumeFlow);
$('#btn-sound').addEventListener('click',()=>{ const on=!soundOn; setSound(on,true); if(on) blip(880,.04,.2); });

$('#acc-h').addEventListener('click',()=>{
  const a=$('#acc'); a.classList.toggle('open');
  $('#acc-h').setAttribute('aria-expanded',a.classList.contains('open')?'true':'false');
});
$('#btn-sample').addEventListener('click',()=>{
  const s=$('#sample'), b=$('#btn-sample');
  const open=s.classList.toggle('open');
  b.classList.toggle('open',open);
  b.firstChild.textContent=open?'예시 처방 접기 ':'예시 처방 미리 보기 ';
  if(open) setTimeout(()=>s.scrollIntoView({behavior:'smooth',block:'center'}),60);
});

/* SCENE 2 */
$('#btn-to-intro').addEventListener('click',()=>show('v-intro'));
$('#btn-birth').addEventListener('click',submitBirth);
$('#btn-go').addEventListener('click',()=>{
  if(!state.birthDone) return;
  if(!state.chip){ $('#s2-bubble2').textContent='오늘 기분을 하나만 골라주세요. 그 기운으로 한 잔을 지어드릴게요.'; return; }
  store.set('guest.lastMood',JSON.stringify({chip:state.chip,inten:state.inten,date:kstDateKey(),mode:state.mode||'alc'}));
  MET.inc('input_done');
  pending=analyze({y:state.y,m:state.m,d:state.d,h:state.h,chip:state.chip,inten:state.inten,text:state.text,mode:state.mode});
  startMixing();
});
$('#btn-again').addEventListener('click',resumeFlow);
/* v4.7.2 — 생년월일 3칸 : 숫자만 입력 · 자동 포커스 이동 · 빈 칸 Backspace 역이동 */
[
  { id:'in-y', next:'in-m', prev:null, len:4 },
  { id:'in-m', next:'in-d', prev:'in-y', len:2 },
  { id:'in-d', next:null, prev:'in-m', len:2 }
].forEach(cfg=>{
  const el=$('#'+cfg.id);
  let prevLen=el.value.length;
  el.addEventListener('focus',()=>{ prevLen=el.value.length; });
  el.addEventListener('input',()=>{
    const clean=el.value.replace(/\D/g,'').slice(0,cfg.len);
    if(clean!==el.value) el.value=clean;
    const newLen=clean.length;
    const grew=newLen>prevLen;
    prevLen=newLen;
    if(!cfg.next||!grew||newLen<cfg.len) return;
    const nx=$('#'+cfg.next);
    if(!nx) return;
    nx.focus();
    try{ nx.select(); }catch(e){}
  });
  el.addEventListener('keydown',e=>{
    if(e.key==='Enter'){ e.preventDefault(); submitBirth(); return; }
    if((e.key==='Backspace'||e.keyCode===8)&&cfg.prev&&el.value===''){
      e.preventDefault();
      const pv=$('#'+cfg.prev);
      if(pv){ pv.focus(); try{ const n=pv.value.length; pv.setSelectionRange(n,n); }catch(e){} }
    }
  });
});
$('#in-h').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); submitBirth(); } });

/* SCENE 3 */
const shakeBtn=$('#shake-btn');
shakeBtn.addEventListener('pointerdown',shakeDown);
shakeBtn.addEventListener('pointerup',shakeUp);
shakeBtn.addEventListener('pointercancel',shakeUp);
shakeBtn.addEventListener('pointerleave',shakeUp);
shakeBtn.addEventListener('lostpointercapture',shakeUp);
shakeBtn.addEventListener('contextmenu',e=>e.preventDefault());
shakeBtn.addEventListener('keydown',e=>{ if((e.key===' '||e.key==='Enter')&&!e.repeat){ e.preventDefault(); shakeDown(); } });
shakeBtn.addEventListener('keyup',e=>{ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); shakeUp(); } });
window.addEventListener('blur',()=>{ if(mix.holding&&!mix.auto) shakeUp(); });
$('#btn-auto').addEventListener('click',()=>{
  if(mix.done||mix.holding) return;
  mix.holding=true; mix.auto=true; mix.last=0;
  $('#mix-sub').textContent='손가락 하나 까딱하기 싫은 날이죠. 제가 정성껏 흔들어 올릴게요.';
  $('#shake-hint').innerHTML='좋아요, 그 리듬입니다. 오늘 묵은 기운이 풀리고 있어요.';
  $('#shake-btn').classList.add('pressing');
  $('#mix-visual').classList.add('shaking');
  startShakeSfx(); startParticles();
  if(!mix.raf) mix.raf=requestAnimationFrame(mixLoop);
});
$('#btn-mix-back').addEventListener('click',goReMood);

/* SCENE 4 */
const backBtn=$('#btn-back'); if(backBtn) backBtn.addEventListener('click',goReMood);
$('#btn-redo').addEventListener('click',goReMood);

/* v4.7 — 3탭 전환 (기존 v4.6.3 점프 바·중단 타로 훅 배너는 탭 버튼으로 통합) */
$$('#rtabs .rtab').forEach(b=>b.addEventListener('click',()=>resultTab(b.dataset.tab)));
const rtabsEl=$('#rtabs');
if(rtabsEl){
  rtabsEl.addEventListener('keydown', e=>{
    if(e.key!=='ArrowLeft' && e.key!=='ArrowRight' && e.key!=='Home' && e.key!=='End') return;
    e.preventDefault();
    const cur=RESULT_TABS.indexOf(currentResultTab);
    let nx=cur;
    if(e.key==='ArrowLeft') nx=(cur+RESULT_TABS.length-1)%RESULT_TABS.length;
    if(e.key==='ArrowRight') nx=(cur+1)%RESULT_TABS.length;
    if(e.key==='Home') nx=0;
    if(e.key==='End') nx=RESULT_TABS.length-1;
    resultTab(RESULT_TABS[nx]);
    const btn=$('#rtab-btn-'+RESULT_TABS[nx]); if(btn) btn.focus();
  });
}
const rxMini=$('#rx-mini-card');
if(rxMini) rxMini.addEventListener('click',()=>resultTab('recipe'));
/* v4.7.1 — 세부 사주분석 바로 위 2열 CTA (레시피 탭 · 타로 탭) */
$$('#rx-cta-bar .rx-cta-btn').forEach(b=>b.addEventListener('click',()=>resultTab(b.dataset.goto)));
let shareFile=null;
const DEFAULT_MODAL_HINT='이미지를 길게 눌러 저장할 수도 있어요.<br>스토리에 올리고 친구의 오늘 한 잔도 물어봐 주세요.';
async function showImageModal(cv,filename,hintHTML){
  const fn=filename||'jumodaengi-prescription.png';
  let url=null, blob=null;
  try{ blob=await new Promise(res=>cv.toBlob(res,'image/png')); if(blob) url=URL.createObjectURL(blob); }catch(e){}
  if(!url) url=cv.toDataURL('image/png');
  $('#share-img').src=url; $('#dl').href=url;
  $('#dl').setAttribute('download',fn);
  shareFile=null;
  if(blob){ try{ shareFile=new File([blob],fn,{type:'image/png'}); }catch(e){ shareFile=null; } }
  const nb=$('#sh-native');
  if(shareFile&&navigator.canShare&&navigator.canShare({files:[shareFile]})) nb.style.display='block';
  else nb.style.display='none';
  const hint=$('#modal-hint'); if(hint) hint.innerHTML=hintHTML||DEFAULT_MODAL_HINT;
  $('#modal').classList.add('on');
}
$('#btn-share').addEventListener('click',async()=>{
  const btn=$('#btn-share'); const old=btn.innerHTML;
  btn.innerHTML='카드를 그리는 중…'; btn.disabled=true;
  try{
    const cv=await makeShareImage();
    if(!cv) throw new Error('no canvas');
    await showImageModal(cv,'jumodaengi-prescription.png',DEFAULT_MODAL_HINT);
    MET.inc('share_open');
  }catch(e){
    $('#share-img').src=''; $('#modal').classList.add('on');
  }
  btn.innerHTML=old; btn.disabled=false;
});
$('#sh-native').addEventListener('click',async()=>{
  if(!shareFile) return;
  try{ await navigator.share({files:[shareFile],title:'주모댕이 오늘의 처방전',text:'오늘의 사주 칵테일 한 잔'}); }catch(e){}
  MET.inc('share_native');
});
$('#modal-close').addEventListener('click',()=>$('#modal').classList.remove('on'));
$('#modal').addEventListener('click',e=>{ if(e.target===$('#modal')) $('#modal').classList.remove('on'); });

/* 초기화 */
(function init(){
  const k=kstDate();
  $('#i-today').textContent=`${pad(k.m)}.${pad(k.d)} ${['일','월','화','수','목','금','토'][new Date(Date.UTC(k.y,k.m-1,k.d)).getUTCDay()]}`;
  setSound(soundOn,false);
  renderChips();
  renderIntensity();
  renderMode();
  renderSugs();
  bindNoteInput();
  renderSample();
  ['#in-y','#in-m','#in-d'].forEach(s=>{ $(s).value=''; });
  $('#in-h').value='';
  updateNoteCount();
  try{
    const draft=JSON.parse(store.get('guest.draft')||'null');
    if(draft&&draft.chip&&CHIPS.find(c=>c.id===draft.chip)){
      state.chip=draft.chip; state.inten=draft.inten||2.2; state.text=draft.text||'';
      state.mode=(draft.mode==='na')?'na':'alc'; paintMode();
      $$('.axis-chip').forEach(x=>x.classList.toggle('sel',x.dataset.chip===draft.chip));
      $$('.inten-btn').forEach(x=>x.classList.toggle('sel',parseFloat(x.dataset.v)===state.inten));
      const ni=$('#in-note'); if(ni) ni.value=state.text;
      updateNoteCount(); updateLex();
    }
  }catch(e){}
  const b=store.get('guest.birth');
  const lr=store.get('guest.lastResult');
  if(b||lr){ $('#again').classList.add('on'); $('#btn-resume').style.display='block'; }
  buildEmbers();
  openDoor();
  prepareS1();
  s1PlayLine(0);
  MET.inc('visit');
  try{
    if(new URLSearchParams(location.search).get('m')==='1'){
      console.log('[주모댕이 v4 metrics]',MET.read());
    }
  }catch(e){}
})();
