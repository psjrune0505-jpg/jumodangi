/* ============================================================
   주모댕이 v4.0 — UI: 무대 · 사운드 · 사주 입력 · 기분 8칩 + 주관식 · 셰이킹
   ============================================================ */
const SCENES=['v-intro','v-input','v-mix','v-card'];   /* v4.7 — 타로 심화는 결과 화면의 3번째 탭 */
function show(id){
  $$('.scene-view').forEach(v=>v.classList.toggle('on', v.id===id));
  const idx=SCENES.indexOf(id)+1;
  document.body.dataset.scene=String(idx);
  $$('.scene-dots').forEach(d=>{ $$('i',d).forEach((el,i)=>el.classList.toggle('on', i<idx)); });
  window.scrollTo({top:0,behavior:'auto'});
}

/* ---------- 사운드 ---------- */
let soundOn = store.get('sound')!=='0';
const AUD={ctx:null,noise:null,src:null,gain:null,timer:null};
function getAudio(){
  if(!soundOn) return null;
  try{
    if(!AUD.ctx) AUD.ctx=new (window.AudioContext||window.webkitAudioContext)();
    if(AUD.ctx.state==='suspended') AUD.ctx.resume();
    return AUD.ctx;
  }catch(e){ return null; }
}
function noiseBuffer(ctx){
  if(AUD.noise) return AUD.noise;
  const len=ctx.sampleRate*1.2;
  const b=ctx.createBuffer(1,len,ctx.sampleRate);
  const d=b.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=Math.random()*2-1;
  AUD.noise=b; return b;
}
function blip(freq,vol,dur){
  const ctx=getAudio(); if(!ctx) return;
  try{
    const t=ctx.currentTime, o=ctx.createOscillator(), g=ctx.createGain();
    o.type='sine'; o.frequency.value=freq||880;
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(vol||0.035,t+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,t+(dur||0.22));
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+(dur||0.22)+0.03);
  }catch(e){}
}
function clink(ctx){
  try{
    const t=ctx.currentTime;
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type=Math.random()<.5?'triangle':'sine';
    o.frequency.value=1600+Math.random()*2300;
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(0.038,t+0.004);
    g.gain.exponentialRampToValueAtTime(0.0001,t+0.09);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+0.1);
    const o2=ctx.createOscillator(), g2=ctx.createGain();
    o2.type='square'; o2.frequency.value=380+Math.random()*200;
    g2.gain.setValueAtTime(0.0001,t);
    g2.gain.exponentialRampToValueAtTime(0.011,t+0.003);
    g2.gain.exponentialRampToValueAtTime(0.0001,t+0.05);
    o2.connect(g2).connect(ctx.destination); o2.start(t); o2.stop(t+0.06);
  }catch(e){}
}
function startShakeSfx(){
  const ctx=getAudio(); if(!ctx||AUD.src) return;
  try{
    const src=ctx.createBufferSource(); src.buffer=noiseBuffer(ctx); src.loop=true;
    const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=2500; bp.Q.value=.85;
    const g=ctx.createGain(); g.gain.value=0.0001;
    g.gain.linearRampToValueAtTime(0.045,ctx.currentTime+0.12);
    src.connect(bp).connect(g).connect(ctx.destination); src.start();
    AUD.src=src; AUD.gain=g;
    AUD.timer=setInterval(()=>{ if(mix.holding) clink(ctx); },95);
    clink(ctx);
  }catch(e){}
}
function stopShakeSfx(){
  if(AUD.timer){ clearInterval(AUD.timer); AUD.timer=null; }
  if(AUD.gain&&AUD.ctx){
    try{
      const t=AUD.ctx.currentTime;
      AUD.gain.gain.cancelScheduledValues(t);
      AUD.gain.gain.setValueAtTime(AUD.gain.gain.value,t);
      AUD.gain.gain.linearRampToValueAtTime(0.0001,t+0.12);
      const s=AUD.src; setTimeout(()=>{ try{s.stop()}catch(e){} },200);
    }catch(e){}
  }
  AUD.src=null; AUD.gain=null;
}
function clinkPeak(){
  const ctx=getAudio(); if(!ctx) return;
  try{
    const t=ctx.currentTime;
    [2093,2637,3136].forEach((f,i)=>{
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.type=i===0?'triangle':'sine'; o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t+i*0.008);
      g.gain.exponentialRampToValueAtTime(0.05/(i+1),t+i*0.008+0.006);
      g.gain.exponentialRampToValueAtTime(0.0001,t+0.34+i*0.05);
      o.connect(g).connect(ctx.destination); o.start(t+i*0.008); o.stop(t+0.45+i*0.05);
    });
    const src=ctx.createBufferSource();
    src.buffer=noiseBuffer(ctx);
    const hp=ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=3200;
    const ng=ctx.createGain();
    ng.gain.setValueAtTime(0.0001,t); ng.gain.exponentialRampToValueAtTime(0.05,t+0.012);
    ng.gain.exponentialRampToValueAtTime(0.0001,t+0.18);
    src.connect(hp).connect(ng).connect(ctx.destination); src.start(t); src.stop(t+0.2);
  }catch(e){}
}
function safeVibrate(pat){ try{ if(navigator&&typeof navigator.vibrate==='function') navigator.vibrate(pat); }catch(e){} }
function chimeComplete(){
  const ctx=getAudio(); if(!ctx) return;
  [523.25,659.25,783.99,1046.5].forEach((f,i)=>{
    try{
      const t=ctx.currentTime+i*0.09;
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.type='sine'; o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t);
      g.gain.exponentialRampToValueAtTime(0.065,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t+0.75);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+0.78);
    }catch(e){}
  });
}
function setSound(on,announce){
  soundOn=!!on;
  store.set('sound',soundOn?'1':'0');
  const b=$('#btn-sound'); if(!b) return;
  b.textContent=soundOn?'🔊':'🔇';
  b.classList.toggle('off',!soundOn);
  b.setAttribute('aria-label',soundOn?'소리 끄기':'소리 켜기');
  if(!soundOn) stopShakeSfx();
  if(announce&&soundOn) blip(880,.04,.2);
}

/* ---------- 무대 ---------- */
function openDoor(){
  const door=$('#door'); if(!door) return;
  setTimeout(()=>door.classList.add('open'),260);
  setTimeout(()=>door.classList.add('done'),2100);
}
function buildEmbers(){
  const box=$('#embers'); if(!box) return;
  for(let i=0;i<16;i++){
    const s=document.createElement('span'); s.className='ember';
    s.style.left=(Math.random()*100).toFixed(1)+'%';
    s.style.setProperty('--sz',(2+Math.random()*3).toFixed(1)+'px');
    s.style.setProperty('--dur',(8+Math.random()*9).toFixed(1)+'s');
    s.style.setProperty('--delay',(-Math.random()*14).toFixed(1)+'s');
    s.style.setProperty('--drift',(Math.random()*90-45).toFixed(0)+'px');
    box.appendChild(s);
  }
}
function isNightNow(){
  let q=null;
  try{ q=new URLSearchParams(location.search).get('t'); }catch(e){}
  if(q==='day') return false;
  if(q==='night') return true;
  const h=new Date().getHours();
  return (h>=21||h<6);
}
const S1_NIGHT=[
  '밤이 깊었네요. 문 닫기 전 잘 오셨습니다.',
  '사주는 여섯 글자로 반올림해 드립니다.',
  '오늘 하루가 버거웠다면, 잔은 제가 고르죠.',
  '자, 편한 자리에 앉으시죠. 첫 잔 지어드릴게요.'
];
const S1_DAY=[
  '해가 아직 높아도 괜찮습니다. 오늘 기운, 미리 짚어드릴게요.',
  '한옥 바 주모댕이입니다. 오늘 하루는 어떠셨어요?',
  '사주는 여섯 글자로 반올림해 드립니다.',
  '자, 편한 자리에 앉으시죠. 첫 잔 지어드릴게요.'
];
let S1_LINES=S1_NIGHT;
function prepareS1(){
  const night=isNightNow();
  S1_LINES=night?S1_NIGHT:S1_DAY;
  document.body.dataset.timeofday=night?'night':'day';
}
const s1={idx:0,typing:false,timer:null,next:null,full:''};
function s1PlayLine(i){
  clearInterval(s1.timer); clearTimeout(s1.next);
  s1.idx=i; s1.full=S1_LINES[i]; s1.typing=true;
  const el=$('#s1-type'); if(!el) return;
  el.textContent='';
  $('#s1-cursor').style.display='inline-block';
  $('#s1-skip').style.opacity='1';
  let k=0;
  s1.timer=setInterval(()=>{
    k++; el.textContent=s1.full.slice(0,k);
    if(k>=s1.full.length) s1FinishTyping();
  },34);
}
function s1FinishTyping(){
  clearInterval(s1.timer);
  s1.typing=false;
  $('#s1-type').textContent=s1.full;
  $('#s1-cursor').style.display='none';
  if(s1.idx<S1_LINES.length-1){
    s1.next=setTimeout(()=>{ if(document.body.dataset.scene==='1') s1PlayLine(s1.idx+1); },2300);
  }else{
    $('#s1-skip').style.opacity='.35';
  }
}
function s1Advance(){
  clearTimeout(s1.next);
  if(s1.typing){ s1FinishTyping(); return; }
  if(s1.idx<S1_LINES.length-1){ s1PlayLine(s1.idx+1); }
}
function s1SkipAll(){
  clearInterval(s1.timer); clearTimeout(s1.next);
  s1.idx=S1_LINES.length-1; s1.full=S1_LINES[s1.idx]; s1.typing=false;
  $('#s1-type').textContent=s1.full;
  $('#s1-cursor').style.display='none';
  $('#s1-skip').style.opacity='.35';
}

/* ---------- 예시 처방 ---------- */
function renderSample(){
  const r=analyze({y:1992,m:8,d:8,h:'',chip:'chip-su',inten:2.2,text:'불면'});
  const dom=ELEM[r.dom];
  const second=Math.max(...EK.filter(k=>k!==r.dom).map(k=>r.tp[k]));
  const gap=r.tp[r.dom]-second;
  const denom=Math.max(10,...EK.map(k=>Math.max(r.tp[k],r.bp[k])));
  const bars=EK.map(k=>{
    const e=ELEM[k];
    return `<div class="sm-bar"><span class="h" style="color:${e.hex}">${e.han}</span>
      <span class="t"><i style="width:${Math.round(r.tp[k]/denom*92)}%;background:${e.hex}"></i></span>
      <span class="p">${r.tp[k]}%</span></div>`;
  }).join('');
  $('#sample').innerHTML=`
    <div class="frame">
      <div class="sm-head">
        <span class="sm-lbl">SAMPLE · 예시</span>
        <span class="sm-ge">1992.08.08 · 불안 · ‘불면’</span>
      </div>
      <div class="sm-body">
        <div class="sm-verdict">오늘은 <em>${dom.han}</em>${josa(dom.kr,'이/가')} ${gap>=8?'넘칩니다':'가장 셉니다'}</div>
        <div class="sm-drink">
          <img src="assets/${r.drink.img}" alt="${esc(r.drink.name)} 예시" loading="lazy">
          <div>
            <div class="sm-name">${esc(r.drink.name)}</div>
            <div class="sm-en">${esc(r.drink.en)}</div>
            <div class="sm-tag">${esc(r.drink.tag)}</div>
          </div>
        </div>
        <div class="sm-bars">${bars}</div>
        <div class="sm-quote">${r.narrative.q}</div>
        <div class="sm-foot">실제로는 사주 풀이·오행 지도·어울리는 다른 잔·만드는 법·재료표까지<br>처방전 한 장으로 나옵니다</div>
      </div>
    </div>`;
}

/* ============================================================
   SCENE 2 — 입력
   ============================================================ */
let state={y:null,m:null,d:null,h:'',chip:null,inten:2.2,text:'',birthDone:false,mode:'alc'};
let last=null, pending=null;

function renderChips(){
  const box=$('#axis-grid'); if(!box) return;
  box.innerHTML=CHIPS.map(c=>`
    <button class="axis-chip${c.wide?' wide':''}" type="button" data-chip="${c.id}" aria-pressed="false">
      <span class="tick" aria-hidden="true">✓</span>
      <span class="em" aria-hidden="true">${c.em}</span>
      <span class="lb">${c.label}</span>
      <span class="sb">${c.sub}</span>
    </button>`).join('');
  $$('.axis-chip',box).forEach(b=>b.addEventListener('click',()=>selectChip(b.dataset.chip)));
}
function renderIntensity(){
  const box=$('#inten-row'); if(!box) return;
  box.innerHTML=MOOD_INTENSITY.map(x=>`
    <button class="inten-btn${x.v===state.inten?' sel':''}" type="button" data-v="${x.v}">
      ${x.label}<small>${x.sub}</small>
    </button>`).join('');
  $$('.inten-btn',box).forEach(b=>b.addEventListener('click',()=>{
    state.inten=parseFloat(b.dataset.v);
    $$('.inten-btn',box).forEach(x=>x.classList.toggle('sel',parseFloat(x.dataset.v)===state.inten));
    blip(430+state.inten*60,.03,.16);
    paintReaction();
    saveDraft();
  }));
}
const SUGS=['야근','상사','불면','연말정산','이별','회식','속쓰림','이사'];
/* v4.3 — 알콜 / 무알콜 토글 */
function paintMode(){
  const box=$('#mode-row'); if(!box) return;
  $$('.mode-btn',box).forEach(b=>{
    const on=(b.dataset.mode==='na')===(state.mode==='na');
    b.classList.toggle('sel',on);
    b.setAttribute('aria-pressed',on?'true':'false');
  });
  const g=$('#btn-go');
  if(g) g.textContent=(state.mode==='na')?'논알콜·차 한 잔 짓기 시작 →':'한 잔 제조 시작 →';
}
function renderMode(){
  const box=$('#mode-row'); if(!box) return;
  $$('.mode-btn',box).forEach(b=>b.addEventListener('click',()=>{
    state.mode=b.dataset.mode==='na'?'na':'alc';
    paintMode(); saveDraft();
    blip(state.mode==='na'?640:500,.03,.16);
  }));
  paintMode();
}
function renderSugs(){
  const box=$('#sug-row'); if(!box) return;
  box.innerHTML=SUGS.map(w=>`<button class="sug" type="button" data-w="${w}">+ ${w}</button>`).join('');
  $$('.sug',box).forEach(b=>b.addEventListener('click',()=>{
    const inp=$('#in-note');
    let v=(inp.value||'').trim();
    if(v.includes(b.dataset.w)) return;
    v=v?(v+' '+b.dataset.w):b.dataset.w;
    if(v.length>30) v=v.slice(0,30);
    inp.value=v;
    state.text=v;
    updateNoteCount();
    updateLex();
    blip(760,.03,.14);
  }));
}
function updateNoteCount(){
  const inp=$('#in-note'), c=$('#note-count');
  if(!inp||!c) return;
  c.textContent=`${inp.value.length}/30`;
  c.classList.toggle('full',inp.value.length>=28);
}
function updateLex(){
  const v=state.text||'';
  const box=$('#lex-hits'), miss=$('#lex-miss');
  if(!box) return;
  if(!v.trim()){ box.innerHTML=''; miss.classList.remove('on'); paintReaction(); return; }
  const m=matchLex(v);
  if(!m.matched){
    box.innerHTML='';
    miss.innerHTML=`‘<b>${esc(v.slice(0,14))}</b>’는 아직 제가 다 읽지 못했어요. 억지로 짐작하지 않겠습니다 — 아래 단어 중 하나를 골라주시면 더 잘 읽어드릴게요.`;
    miss.classList.add('on');
    paintReaction();
    return;
  }
  miss.classList.remove('on');
  const applied=Object.entries(m.delta).filter(([,v])=>v!==0)
    .map(([k,v])=>`<span class="lex-hit${k==='geum'||k==='su'?' taste':''}">${ELEM[k].name} 기운 한 줌 ${v>0?'더':'덜'}</span>`).join('');
  box.innerHTML=m.hits.map(h=>{
    return `<span class="lex-hit">${esc(h.w)} <i>${LEX_FAM_LABEL[h.fam]||''}</i></span>`;
  }).join('')+(applied||`<span class="lex-hit">오늘 기운은 그대로 <i>균형 유지</i></span>`)+(m.capped?`<span class="lex-hit taste">한 번에 얹는 건 여기까지 <i>살짝만</i></span>`:'');
  paintReaction();
}
let noteTimer=null;
function bindNoteInput(){
  const inp=$('#in-note'); if(!inp) return;
  inp.addEventListener('input',()=>{
    if(inp.value.length>30) inp.value=inp.value.slice(0,30);
    state.text=inp.value;
    updateNoteCount();
    clearTimeout(noteTimer);
    noteTimer=setTimeout(updateLex,200);
    saveDraft();
  });
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); inp.blur(); } });
}
function deltaChipsHTML(){
  const out=[];
  if(state.chip){
    const chip=CHIPS.find(c=>c.id===state.chip);
    if(chip) Object.entries(chip.dt).forEach(([k,v])=>{
      const val=+(v*state.inten/2.2).toFixed(1);
      if(val!==0) out.push(`<span class="dchip" style="--dc:${ELEM[k].hex}">${ELEM[k].name} 기운 살짝 ${val>0?'더':'덜'}</span>`);
    });
  }
  const m=matchLex(state.text||'');
  if(m.matched){
    Object.entries(m.delta).filter(([,v])=>v!==0).forEach(([k,v])=>{
      out.push(`<span class="dchip lx" style="--dc:${ELEM[k].hex}">${ELEM[k].name} 기운 살짝 ${v>0?'더':'덜'} <b style="font-weight:500;opacity:.7">한마디</b></span>`);
    });
  }
  return out.join('');
}
function paintReaction(){
  const rb=$('#mood-reaction');
  if(!rb) return;
  if(!state.chip){ rb.hidden=true; const g=$('#btn-go'); if(g) g.disabled=true; return; }
  const chip=CHIPS.find(c=>c.id===state.chip);
  const detail=MOODS4.find(x=>x.id===chip.detail);
  rb.hidden=false;
  $('#s2-reaction').innerHTML=`${detail?detail.react:''}<div class="delta-row">${deltaChipsHTML()}</div>`;
  $('#btn-go').disabled=false;
}
function selectChip(id){
  state.chip=id;
  $$('.axis-chip').forEach(x=>{
    const on=x.dataset.chip===id;
    x.classList.toggle('sel',on);
    x.setAttribute('aria-pressed',on?'true':'false');
  });
  paintReaction();
  saveDraft();
  const rb=$('#mood-reaction');
  if(rb){
    rb.classList.remove('pop'); void rb.offsetWidth; rb.classList.add('pop');
    const mi=CHIPS.findIndex(x=>x.id===id);
    blip(520+mi*55,.035,.18);
    setTimeout(()=>{
      const rect=rb.getBoundingClientRect();
      if(rect.bottom>window.innerHeight-70) rb.scrollIntoView({behavior:'smooth',block:'center'});
    },100);
  }
}
function saveDraft(){
  try{
    store.set('guest.draft',JSON.stringify({chip:state.chip,inten:state.inten,text:state.text||'',mode:state.mode||'alc'}));
  }catch(e){}
}
function readBirth(){
  const y=+$('#in-y').value, m=+$('#in-m').value, d=+$('#in-d').value;
  const h=$('#in-h').value;
  if(!y||!m||!d||y<1900||y>2030||m<1||m>12||d<1||d>31) return {err:'생년월일을 정확히 적어주세요'};
  const dt=new Date(y,m-1,d);
  if(dt.getFullYear()!==y||dt.getMonth()!==m-1||dt.getDate()!==d) return {err:'달력에 없는 날짜예요'};
  return {y,m,d,h};
}
function flashErr(msg){
  const f=$('#slip-foot'); if(!f) return;
  f.textContent=msg; f.classList.add('err');
  setTimeout(()=>{ f.classList.remove('err'); f.textContent='타고난 사주에 오늘의 기운을 얹어, 지금 가장 어울리는 한 잔을 짓습니다.'; },2400);
}
let summonTimers=[];
function clearSummonTimers(){ summonTimers.forEach(t=>clearTimeout(t)); summonTimers=[]; }
function burstSparks(orb){
  const ring=$('#summon-ring'); if(!ring) return;
  const rr=ring.getBoundingClientRect(), br=orb.getBoundingClientRect();
  const sx=(br.left-rr.left+br.width/2-rr.width/2);
  const sy=(br.top-rr.top+br.height/2-rr.height/2);
  for(let i=0;i<7;i++){
    const s=document.createElement('span'); s.className='spark';
    s.style.setProperty('--sx',sx.toFixed(0)+'px');
    s.style.setProperty('--sy',sy.toFixed(0)+'px');
    s.style.animationDelay=(i*45)+'ms';
    ring.appendChild(s);
    setTimeout(()=>s.remove(),1100);
  }
}
function playSummon(p,base){
  const sum=$('#summon'); if(!sum) return;
  clearSummonTimers();
  sum.hidden=false;
  const orbs=$$('.orb',sum);
  orbs.forEach(o=>{
    o.classList.remove('on');
    const k=o.dataset.el;
    $('i',o).textContent='×'+(base[k]||0);
  });
  $('#summon-line').textContent='타고난 사주에서 다섯 기운을 하나씩 모으는 중…';
  $('#summon-pills').innerHTML=EK.map(k=>`<span class="sp" style="--c:${ELEM[k].hex}">${ELEM[k].han} <b>${base[k]||0}</b></span>`).join('');
  orbs.forEach((o,i)=>{
    summonTimers.push(setTimeout(()=>{
      o.classList.add('on'); burstSparks(o); blip(392*Math.pow(2,i/6),.03,.28);
    }, 140+i*190));
  });
  summonTimers.push(setTimeout(()=>{ $('#summon-line').textContent='음, 이쪽 기운이 제법 쏠려 있네요.'; },760));
  summonTimers.push(setTimeout(()=>{ $('#summon-line').textContent='타고난 기운을 모두 모았습니다.'; },1320));
  summonTimers.push(setTimeout(()=>{ sum.hidden=true; revealMoodStep(p); },1900));
}
function pillarText(p){
  const arr=[GAN[p.yg]+JI[p.yj],GAN[p.mg]+JI[p.mj],GAN[p.dg]+JI[p.dj]];
  if(p.hg!==null&&p.hg!==undefined) arr.push(GAN[p.hg]+JI[p.hj]);
  return arr.join(' ');
}
function setupBirthUI(p,opts){
  opts=opts||{};
  $('#birth-card').style.display='none';
  $('#summon').hidden=true;
  const hello=$('#s2-hello'); if(hello) hello.style.display='none';
  $('#step-mood').hidden=false;
  $('#birth-summary').innerHTML=`<span class="bs-when"><b>${state.y}.${pad(state.m)}.${pad(state.d)}</b> · ${hourLabel(state.h)}</span><span class="bs-pillar">${pillarText(p)}</span><button type="button" class="edit" id="btn-edit-birth">수정</button>`;
  $('#btn-edit-birth').addEventListener('click',()=>{
    $('#step-mood').hidden=true;
    $('#summon').hidden=true;
    const hello=$('#s2-hello'); if(hello) hello.style.display='';
    $('#birth-card').style.display='block';
    window.scrollTo({top:0,behavior:'smooth'});
  });
  paintReaction();
  if(opts.bubbleText) typeBubble($('#s2-bubble2'),opts.bubbleText);
  if(opts.scroll){
    setTimeout(()=>{ const el=$('#step-mood'); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); },140);
  }
  renderLastMoodShortcut();
}
function renderLastMoodShortcut(){
  const box=$('#last-mood'); if(!box) return;
  let lastMood=null;
  try{ lastMood=JSON.parse(store.get('guest.lastMood')||'null'); }catch(e){}
  if(!lastMood||!CHIPS.find(c=>c.id===lastMood.chip)){ box.innerHTML=''; return; }
  const chip=CHIPS.find(c=>c.id===lastMood.chip);
  const inten=MOOD_INTENSITY.find(x=>x.v===lastMood.inten)||MOOD_INTENSITY[1];
  box.innerHTML=`<button type="button" class="sug" id="btn-last-mood">어제와 같은 기분? ${chip.em} ${chip.label} · ${inten.label}</button>`;
  $('#btn-last-mood').addEventListener('click',()=>{
    selectChip(chip.id);
    state.inten=inten.v;
    if(lastMood.mode) state.mode=lastMood.mode==='na'?'na':'alc';
    renderIntensity();
    paintMode();
    paintReaction();
    blip(640,.03,.18);
  });
}
let bubbleTimer=null;
function typeBubble(el,text,speed){
  if(!el) return;
  clearInterval(bubbleTimer);
  el.textContent=''; let i=0; const sp=speed||20;
  bubbleTimer=setInterval(()=>{
    i++; el.textContent=text.slice(0,i);
    if(i>=text.length) clearInterval(bubbleTimer);
  },sp);
}
function submitBirth(){
  const v=readBirth();
  if(v.err){ flashErr(v.err); return; }
  state.y=v.y; state.m=v.m; state.d=v.d; state.h=v.h; state.birthDone=true;
  store.set('guest.birth',`${v.y}-${v.m}-${v.d}`);
  store.set('guest.hour',v.h);
  MET.inc('birth_done');
  const p=pillars(v.y,v.m,v.d,v.h===''?null:+v.h);
  const base=elCount(p);
  $('#birth-card').style.display='none';
  $('#step-mood').hidden=true;
  playSummon(p,base);
}
function revealMoodStep(p){
  setupBirthUI(p,{
    bubbleText:'좋아요. 이제 오늘 마음에 가까운 기분을 골라주세요. 지금 떠오르는 일이 있다면 한마디 더 얹어주시면 더 잘 맞춰드립니다.',
    scroll:true
  });
}

/* ============================================================
   SCENE 3 — 셰이킹
   ============================================================ */
const RING_LEN=452.4;
const mix={p:0,holding:false,done:false,auto:false,raf:null,last:0,partT:null,token:0};
function setRing(p){
  const c=$('#shake-ring'); if(!c) return;
  c.style.strokeDashoffset=String(RING_LEN*(1-Math.max(0,Math.min(1,p))));
}
function startMixing(){
  const r=pending||analyze({y:state.y,m:state.m,d:state.d,h:state.h,chip:state.chip||CHIPS[0].id,inten:state.inten,text:state.text,mode:state.mode});
  pending=r;
  mix.token++; cancelAnimationFrame(mix.raf); mix.raf=null;
  mix.p=0; mix.holding=false; mix.done=false; mix.auto=false;
  stopParticles(); stopShakeSfx();
  $('#mix-visual').classList.remove('shaking','done');
  $('#shake-btn').classList.remove('pressing');
  $('#shake-label').innerHTML='길게 눌러<br>흔들기';
  $('#btn-auto').disabled=false;
  $('#mix-sub').textContent='얼음 넣고 닫았습니다. 자, 꾹 눌러서 오늘의 기운을 섞어주세요.';
  const chip=CHIPS.find(c=>c.id===r.chip.id)||r.chip;
  $('#mix-mood').textContent=`오늘의 기분 · ${chip.label}${r.mode==='na'?' · 논알콜·차':''} · ${r.drink.name}`;
  $('#shake-hint').innerHTML='버튼을 꾹 누르거나 빠르게 탭해서<br>셰이커를 흔들어 주세요 · 소리는 위 🔊 버튼';
  $('#mix-particles').innerHTML='';
  setRing(0);
  const pre=new Image(); pre.src='assets/'+r.drink.img;
  show('v-mix');
}
function startParticles(){
  stopParticles();
  mix.partT=setInterval(()=>{
    if(!mix.holding) return;
    spawnParticle();
    if(Math.random()<.35) spawnParticle('bub');
    if(Math.random()<.25) spawnParticle('spark');
  },72);
}
function stopParticles(){ if(mix.partT){ clearInterval(mix.partT); mix.partT=null; } }
function spawnParticle(type){
  const box=$('#mix-particles'); if(!box||box.childElementCount>46) return;
  const t=type||(['ice','spark','bub','ice'][Math.floor(Math.random()*4)]);
  const el=document.createElement('span'); el.className='mp '+t;
  const x=36+Math.random()*28, y=26+Math.random()*26;
  const dx=(Math.random()*200-100).toFixed(0)+'px';
  const dy=(-50-Math.random()*150).toFixed(0)+'px';
  const rot=(Math.random()*720-360).toFixed(0)+'deg';
  const sz=t==='ice'?(6+Math.random()*8):t==='bub'?(5+Math.random()*7):t==='gold'?(5+Math.random()*5):(3+Math.random()*4);
  el.style.cssText=`left:${x}%;top:${y}%;--dx:${dx};--dy:${dy};--rot:${rot};--sz:${sz.toFixed(1)}px;--dur:${(0.6+Math.random()*0.5).toFixed(2)}s`;
  box.appendChild(el);
  setTimeout(()=>el.remove(),1250);
}
function burstParticles(){
  for(let i=0;i<26;i++) setTimeout(()=>{ spawnParticle(i%4===0?'gold':undefined); },i*16);
}
function mixLoop(ts){
  if(!mix.last) mix.last=ts;
  const dt=Math.min(0.05,(ts-mix.last)/1000); mix.last=ts;
  if(mix.holding){
    addProgress(dt*(mix.auto?0.82:0.42));
    if(mix.auto) spawnParticle(Math.random()<.55?'ice':'spark');
  }else if(mix.p>0&&!mix.done){
    mix.p=Math.max(0,mix.p-dt*0.03);
    setRing(mix.p);
  }
  if(mix.holding&&!mix.done){ mix.raf=requestAnimationFrame(mixLoop); }
  else{ mix.raf=null; }
}
function addProgress(d){
  if(mix.done) return;
  mix.p=Math.min(1,mix.p+d);
  setRing(mix.p);
  if(mix.p>=1) finishMixing();
}
function shakeDown(e){
  if(mix.done) return;
  if(e&&e.cancelable) e.preventDefault();
  if(e&&e.pointerId!==undefined&&e.currentTarget&&e.currentTarget.setPointerCapture){
    try{ e.currentTarget.setPointerCapture(e.pointerId); }catch(_){}
  }
  if(mix.holding) return;
  mix.holding=true; mix.auto=false; mix.last=0;
  addProgress(0.07);
  if(mix.done) return;
  $('#shake-btn').classList.add('pressing');
  $('#mix-visual').classList.add('shaking');
  $('#shake-hint').innerHTML='좋아요, 그 리듬입니다. 오늘 묵은 기운이 풀리고 있어요.';
  startShakeSfx(); startParticles();
  if(!mix.raf) mix.raf=requestAnimationFrame(mixLoop);
}
function shakeUp(){
  if(!mix.holding||mix.auto) return;
  mix.holding=false;
  $('#shake-btn').classList.remove('pressing');
  if(!mix.done){
    $('#mix-visual').classList.remove('shaking');
    $('#shake-hint').innerHTML='버튼을 꾹 누르거나 빠르게 탭해서<br>셰이커를 흔들어 주세요 · 소리는 위 🔊 버튼';
  }
  stopParticles(); stopShakeSfx();
}
function abortMixing(){
  mix.token++;
  mix.holding=false; mix.auto=false; mix.done=false;
  cancelAnimationFrame(mix.raf); mix.raf=null;
  stopParticles(); stopShakeSfx();
  const mv=$('#mix-visual'); if(mv) mv.classList.remove('shaking','done');
  const sb=$('#shake-btn'); if(sb) sb.classList.remove('pressing');
  const pa=$('#btn-auto'); if(pa) pa.disabled=false;
}
function finishMixing(){
  if(mix.done) return;
  mix.done=true; mix.holding=false; mix.auto=false;
  cancelAnimationFrame(mix.raf); mix.raf=null;
  stopParticles(); stopShakeSfx(); setRing(1);
  $('#shake-btn').classList.remove('pressing');
  $('#mix-visual').classList.remove('shaking');
  $('#mix-visual').classList.add('done');
  $('#btn-auto').disabled=true;
  $('#shake-label').innerHTML='완성!';
  $('#mix-sub').textContent='찰랑— 향이 딱 열렸습니다. 오늘 손님의 한 잔입니다.';
  burstParticles(); chimeComplete(); clinkPeak(); safeVibrate([30,40,60]);
  const tok=++mix.token;
  setTimeout(()=>{
    if(tok!==mix.token) return;
    const r=pending||analyze({y:state.y,m:state.m,d:state.d,h:state.h,chip:state.chip||CHIPS[0].id,inten:state.inten,text:state.text,mode:state.mode});
    renderResult(r);
    show('v-card');
  },1050);
}
function goReMood(){
  abortMixing();
  renderLastMoodShortcut();
  if(state.chip){
    const b=$('#s2-bubble2');
    if(b) b.textContent='다른 기분으로 한 잔 더 지어드릴까요? 하나만 골라주세요.';
  }
  show('v-input');
}
