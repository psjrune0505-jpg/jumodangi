/* ============================================================
   주모댕이 v4.0 — core
   사주 엔진(v2 계승) · 주관식 사전 매칭 · 3층 판정 · 처방 선택 · 서사 생성 · 최소 계측
   ============================================================ */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));

/* ---------- 사주 ---------- */
const GAN=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const GAN_KR=['갑','을','병','정','무','기','경','신','임','계'];
const JI=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const JI_KR=['자','축','인','묘','진','사','오','미','신','유','술','해'];
const GAN_EL=['mok','mok','hwa','hwa','to','to','geum','geum','su','su'];
const JI_EL=['su','to','mok','mok','to','hwa','hwa','to','geum','geum','to','su'];
const JEOL={1:6,2:4,3:6,4:5,5:6,6:6,7:7,8:8,9:8,10:8,11:7,12:7};
const EK=['mok','hwa','to','geum','su'];

const ELEM={
  mok:{han:'木',kr:'목',name:'나무',hex:'#6FAF86',ink:'#4E8A66',tone:'뻗어 나가는',line:'계획이 많아지는 쪽'},
  hwa:{han:'火',kr:'화',name:'불',hex:'#E4694A',ink:'#C0502F',tone:'타오르는',line:'말과 감정이 먼저 나가는 쪽'},
  to: {han:'土',kr:'토',name:'흙',hex:'#E0B57E',ink:'#9C7334',tone:'머무는',line:'몸이 무거워지는 쪽'},
  geum:{han:'金',kr:'금',name:'쇠',hex:'#9AA3AF',ink:'#6F7883',tone:'벼리는',line:'잣대가 서는 쪽'},
  su: {han:'水',kr:'수',name:'물',hex:'#5E9BC0',ink:'#3F7396',tone:'흐르는',line:'생각이 깊어지는 쪽'}
};
const EL_KR_NAME={mok:'나무(木)',hwa:'불(火)',to:'흙(土)',geum:'쇠(金)',su:'물(水)'};
const ILJU={
  0:'곧게 뻗는 소나무. 원칙과 방향이 또렷한 사람',
  1:'휘어서 결국 올라가는 덩굴. 어디에 놓여도 자리를 찾는 사람',
  2:'한낮의 태양. 숨기지 못하고 다 비추는 사람',
  3:'가까운 하나를 오래 밝히는 촛불',
  4:'말없이 자리를 지키는 큰 산',
  5:'남의 것을 키워주는 기름진 밭',
  6:'한 번 정하면 베는 벼린 칼',
  7:'까다롭지만 한번 마음 준 건 아끼는 보석',
  8:'다 받아내고도 깊이가 남는 큰 바다',
  9:'조용히 스며드는 이슬과 시냇물'
};

function jdn(y,m,d){
  const a=Math.floor((14-m)/12), yy=y+4800-a, mm=m+12*a-3;
  return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045;
}
function pillars(y,m,d,h){
  let yy=y; if(m<2||(m===2&&d<4)) yy=y-1;
  const yg=((yy-4)%10+10)%10, yj=((yy-4)%12+12)%12;
  let mm=m; if(d<JEOL[m]){ mm=m-1; if(mm===0) mm=12; }
  const mj=mm%12;
  const order=(((mm+10)%12)+1);
  const mg=((yg*2+2+(order-1))%10+10)%10;
  const n=(jdn(y,m,d)+49)%60;
  const dg=n%10, dj=n%12;
  let hg=null,hj=null;
  if(h!==null&&h!==undefined&&h!==''){
    hj=(+h)%12;
    hg=(dg*2+hj)%10;
  }
  return {yg,yj,mg,mj,dg,dj,hg,hj};
}
function elCount(p){
  const c={mok:0,hwa:0,to:0,geum:0,su:0};
  c[GAN_EL[p.yg]]++; c[JI_EL[p.yj]]++;
  c[GAN_EL[p.mg]]++; c[JI_EL[p.mj]]++;
  c[GAN_EL[p.dg]]++; c[JI_EL[p.dj]]++;
  if(p.hg!==null&&p.hg!==undefined){ c[GAN_EL[p.hg]]++; c[JI_EL[p.hj]]++; }
  return c;
}
function josa(word,pair){
  const [withB,withoutB]=pair.split('/');
  const last=String(word).trim().slice(-1);
  const code=last.charCodeAt(0);
  if(code<0xAC00||code>0xD7A3) return withoutB;
  return ((code-0xAC00)%28===0)?withoutB:withB;
}
function pct(obj){
  const total=EK.reduce((s,k)=>s+(obj[k]||0),0)||1;
  const raw=EK.map(k=>(obj[k]||0)/total*100);
  const out=raw.map(v=>Math.floor(v));
  let rest=100-out.reduce((a,b)=>a+b,0);
  const order=raw.map((v,i)=>({i,f:v-Math.floor(v)})).sort((a,b)=>b.f-a.f);
  for(let i=0;i<rest;i++) out[order[i%5].i]++;
  return {mok:out[0],hwa:out[1],to:out[2],geum:out[3],su:out[4]};
}
function esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function pad(n){ return String(n).padStart(2,'0'); }
/* 한국 시간(KST) 기준 오늘 날짜 — 해외에서 열어도 같은 날짜·같은 일진 */
function kstDate(ts){
  const d=new Date((ts==null?Date.now():ts)+9*3600*1000);
  return {y:d.getUTCFullYear(), m:d.getUTCMonth()+1, d:d.getUTCDate(), h:d.getUTCHours(), mi:d.getUTCMinutes()};
}
function dateKeyOf(o){ return `${o.y}-${pad(o.m)}-${pad(o.d)}`; }
function kstDateKey(){ return dateKeyOf(kstDate()); }
function parseDateKey(k){
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(k||''));
  if(!m) return null;
  return {y:+m[1], m:+m[2], d:+m[3]};
}
function todayStr(dk){
  const o=parseDateKey(dk)||parseDateKey(kstDateKey());
  const wd=['일','월','화','수','목','금','토'][new Date(Date.UTC(o.y,o.m-1,o.d)).getUTCDay()];
  return `${o.y}. ${pad(o.m)}. ${pad(o.d)} (${wd})`;
}
function hourLabel(h){
  if(h===''||h===null||h===undefined) return '생시 모름';
  const i=+h;
  return `${JI_KR[i]}시 (${pad((i*2+23)%24)}–${pad((i*2+1)%24)})`;
}
function hashStr(s){
  let h=2166136261;
  for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); }
  return Math.abs(h);
}

/* ---------- 저장 ---------- */
const store={
  get(k){try{return localStorage.getItem(k)}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,v)}catch(e){}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}
};

/* ============================================================
   주관식 사전 — 135개 파싱 + 매칭(부분문자열 → 동의어 → 초성)
   보정 상한: 오행별 ±1.0 · 총 ±1.5 (사주 원값 우선)
   ============================================================ */
const LEX=[];
LEX_RAW.forEach(row=>{
  const parts=String(row).split('|');
  const w=parts[0], fam=parts[1], dtRaw=parts[2]||'', note=parts[3]||'', syn=(parts[4]||'');
  const dt={};
  dtRaw.split(',').forEach(chunk=>{
    const [k,v]=chunk.split(':');
    if(k&&v!==undefined) dt[k]=parseFloat(v);
  });
  LEX.push({w, fam, dt, note, syn:syn?syn.split('/').filter(Boolean):[]});
});
const LEX_FAM_LABEL={감:'감정',상:'상황',신:'몸',취:'취향'};

function onlyHangul(s){ return String(s||'').replace(/[^\uAC00-\uD7A3\u3131-\u318Ea-zA-Z0-9]/g,''); }
function normalizeText(s){ return onlyHangul(String(s||'').toLowerCase()); }
const CHO_SOFT={'\u1100':'\u1100','\u1101':'\u1100','\u1102':'\u1102','\u1103':'\u1103','\u1104':'\u1103','\u1105':'\u1105','\u1106':'\u1106','\u1107':'\u1107','\u1108':'\u1107','\u1109':'\u1109','\u110a':'\u1109','\u110b':'\u110b','\u110c':'\u110c','\u110d':'\u110c','\u110e':'\u110e','\u110f':'\u110f','\u1110':'\u1110','\u1111':'\u1111','\u1112':'\u1112',
  '\u3131':'\u1100','\u3132':'\u1100','\u3134':'\u1102','\u3137':'\u1103','\u3138':'\u1103','\u3139':'\u1105','\u3141':'\u1106','\u3142':'\u1107','\u3143':'\u1107','\u3145':'\u1109','\u3146':'\u1109','\u3147':'\u110b','\u3148':'\u110c','\u3149':'\u110c','\u314a':'\u110e','\u314b':'\u110f','\u314c':'\u1110','\u314d':'\u1111','\u314e':'\u1112'};
function chosungOf(s){
  let out='';
  for(const ch of String(s)){
    const c=ch.charCodeAt(0);
    if(c>=0xAC00&&c<=0xD7A3){
      const jamo=String.fromCharCode(Math.floor((c-0xAC00)/588)+0x1100);
      out+=CHO_SOFT[jamo]||jamo;
    }else{
      out+=CHO_SOFT[ch]||ch;
    }
  }
  return out;
}
const CHO_MAP=(()=>{
  const map={};
  LEX.forEach(e=>{
    const key=chosungOf(e.w);
    if(key.length>=2&&!map[key]) map[key]=e;
  });
  return map;
})();

function matchLex(text){
  const input=normalizeText(text);
  const hits=[];
  if(input.length<1) return {hits:[],delta:{},raw:{},capped:false,matched:false};
  const used=new Set();
  LEX.forEach(e=>{
    if(used.has(e.w)) return;
    const tokens=[e.w,...e.syn].filter(t=>t&&t.length>=2);
    let best=null;
    tokens.forEach(t=>{
      const nt=normalizeText(t);
      if(nt&&input.includes(nt)&&(!best||nt.length>best.length)) best=nt;
    });
    if(best){ used.add(e.w); hits.push({...e, token:best, how:'word'}); }
  });
  if(!hits.length){
    // 초성 fallback — 입력이 '초성만'일 때만 (예: ㅈㅈ → 짜증). 한글 문장에는 쓰지 않는다.
    const compact=onlyHangul(String(text||''));
    const jamoOnly=compact.length>0&&/^[\u3131-\u318E]+$/.test(compact);
    if(jamoOnly){
      const inCho=chosungOf(compact);
      Object.keys(CHO_MAP).forEach(k=>{
        if(inCho===k||(k.length>=2&&inCho.indexOf(k)===0)){
          const e=CHO_MAP[k];
          if(!hits.find(h=>h.w===e.w)) hits.push({...e, token:k, how:'cho'});
        }
      });
    }
  }
  const byToken={};
  hits.forEach(h=>{
    const key=h.token||h.w;
    const prev=byToken[key];
    if(!prev||(h.w===key&&prev.w!==key)) byToken[key]=h;
  });
  const uniq=Object.keys(byToken).map(k=>byToken[k]);
  // 한 단어 안에 들어 있는 짧은 동의어(연말 ⊂ 연말정산)는 버린다
  const distinct=uniq.filter(h=>!uniq.some(o=>o!==h&&(o.token||'').length>(h.token||'').length&&(o.token||'').indexOf(h.token||'')>=0));
  distinct.sort((a,b)=>(b.token||'').length-(a.token||'').length);
  const top=distinct.slice(0,3);
  const raw={};
  top.forEach(h=>Object.entries(h.dt).forEach(([k,v])=>{ raw[k]=(raw[k]||0)+v; }));
  const delta={};
  EK.forEach(k=>{
    let v=raw[k]||0;
    if(Math.abs(v)>1.0) v=Math.sign(v)*1.0;
    delta[k]=+v.toFixed(2);
  });
  const total=EK.reduce((s,k)=>s+Math.abs(delta[k]),0);
  let capped=total>1.5;
  if(capped){
    const f=1.5/total;
    EK.forEach(k=>{ delta[k]=+(delta[k]*f).toFixed(2); });
  }
  return {hits:top, delta, raw, capped, matched:top.length>0, input};
}

/* ============================================================
   v4.3 — 오늘의 일진(日辰) × 내 일주 복합 매칭
   오늘(KST) 일진의 천간·지지를 내 일간·일지와 대조해
   상생(생조/설기)·상극(극/피극)·비화·육합·육충을 판정하고
   오행 가중치 · 강도 보정 · 한 줄 분석으로 바꾼다.
   ============================================================ */
const SHENG={mok:'hwa',hwa:'to',to:'geum',geum:'su',su:'mok'};      // A생B
const KE_EL={mok:'to',to:'su',su:'hwa',hwa:'geum',geum:'mok'};      // A극B
const YUKHAP_PAIRS=[[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]];          // 子丑 寅亥 卯戌 辰酉 巳申 午未
const YUKCHUNG_PAIRS=[[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];       // 子午 丑未 寅申 卯酉 辰戌 巳亥
const DAY_REL_NAME={saeng:'생조(生助)',seol:'설기(泄氣)',geuk:'극(剋)',pi:'피극(被剋)',same:'비화(比和)'};
const DAY_REL_SHORT={saeng:'생조',seol:'설기',geuk:'극',pi:'피극',same:'비화'};
const DAY_JI_NAME={hap:'육합(六合)',chung:'육충(六沖)',same:'지지 비화',none:'합충 없음'};
const DAY_JI_SHORT={hap:'육합',chung:'육충',same:'지지 겹침',none:'무관'};
const DAY_TRAIT={saeng:'주변의 도움을 흡수하기 좋은 날',seol:'에너지를 밖으로 쏟아내는 날',geuk:'압박을 견디며 버티는 날',pi:'내가 주도권을 쥐고 써내려가는 날',same:'같은 기운끼리 힘을 합치는 날'};
const DAY_JI_TRAIT={hap:'관계의 마찰이 적어요',chung:'일정·교통 변수에 주의하세요',same:'생각이 한곳에 머무르기 쉬워요',none:'무난하게 흐르는 날이에요'};
const DAY_AXIS_PHRASE={
  hwa:'열을 내리는 차갑고 맑은 한 잔',
  to:'무거운 기운을 뚫는 산뜻한 초록빛 한 잔',
  mok:'벌어진 결을 다잡는 드라이하고 정확한 한 잔',
  geum:'서슬을 눌러 줄 묵직하고 둥근 한 잔',
  su:'고인 생각을 데워 줄 온기 도는 한 잔',
  balance:'오늘의 균형을 그대로 비추는 한 잔'
};
function isHapPair(a,b){ return YUKHAP_PAIRS.some(p=>(p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a)); }
function isChungPair(a,b){ return YUKCHUNG_PAIRS.some(p=>(p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a)); }
function dayPillarOf(y,m,d){
  const n=(jdn(y,m,d)+49)%60;
  return {g:n%10, j:n%12};
}
function isNA(d){ return !!(d && (d.cat==='무알콜' || d.na===true)); }

function dayFortune(p, dateKey){
  const o=parseDateKey(dateKey)||parseDateKey(kstDateKey());
  const dk=dateKeyOf(o);
  const dp=dayPillarOf(o.y,o.m,o.d);
  const g=dp.g, j=dp.j;
  const myEl=GAN_EL[p.dg], myJi=JI_EL[p.dj];
  const te=GAN_EL[g], je=JI_EL[j];
  let rel;
  if(te===myEl) rel='same';
  else if(SHENG[te]===myEl) rel='saeng';
  else if(SHENG[myEl]===te) rel='seol';
  else if(KE_EL[te]===myEl) rel='geuk';
  else rel='pi';
  let jiRel='none';
  if(isHapPair(p.dj,j)) jiRel='hap';
  else if(isChungPair(p.dj,j)) jiRel='chung';
  else if(p.dj===j) jiRel='same';

  /* 오늘 일진의 기운 + 내 일간·일지와의 관계를 오행 가중치로 환산 */
  const delta={mok:0,hwa:0,to:0,geum:0,su:0};
  delta[te]+=1.0; delta[je]+=0.7;
  let adj=0;
  if(rel==='same'){ delta[myEl]+=0.8; adj+=0.15; }
  else if(rel==='saeng'){ delta[myEl]+=0.7; adj-=0.20; }
  else if(rel==='seol'){ delta[myEl]-=0.4; delta[te]+=0.4; adj+=0.25; }
  else if(rel==='geuk'){ delta[myEl]-=0.3; delta[te]+=0.5; adj+=0.30; }
  else { delta[myEl]+=0.2; delta[te]-=0.3; adj-=0.10; }
  if(jiRel==='hap'){ delta[myJi]+=0.4; delta[je]+=0.3; adj-=0.15; }
  else if(jiRel==='chung'){ delta[myJi]+=0.5; delta[je]+=0.5; adj+=0.30; }
  else if(jiRel==='same'){ delta[je]+=0.5; adj+=0.10; }
  EK.forEach(k=>{ delta[k]=+((delta[k]||0)*0.9).toFixed(2); });
  adj=+adj.toFixed(2);

  const myGan=GAN[p.dg], myGanKr=GAN_KR[p.dg], myHan=ELEM[myEl].han, myKr=ELEM[myEl].kr;
  const teHan=ELEM[te].han, teKr=ELEM[te].kr;
  const label=GAN[g]+JI[j], labelKr=GAN_KR[g]+JI_KR[j];
  const me=()=>`내 일간 ${myGan}(${myHan})`;
  let relSentence='';
  if(rel==='saeng') relSentence=`오늘(${labelKr}일)은 ${teHan}(${teKr}) 기운이 ${me()}${josa(myKr,'을/를')} 살려 주는 생조의 날 — 기운이 받쳐 주어 버티기 쉽지만, 그만큼 내 쪽 기운이 넘쳐 벌려놓기 쉬워요.`;
  else if(rel==='seol') relSentence=`오늘(${labelKr}일)은 ${me()}${josa(myKr,'이/가')} ${teHan}(${teKr}) 쪽으로 기운을 내보내는 날 — 예민함이 커지고 해야 할 말이 먼저 나오기 쉬워요.`;
  else if(rel==='geuk') relSentence=`오늘(${labelKr}일)은 ${teHan}(${teKr}) 기운이 ${me()}${josa(myKr,'을/를')} 누르는 날 — 위축되고 판단이 한 박자 늦어지기 쉬워요.`;
  else if(rel==='pi') relSentence=`오늘(${labelKr}일)은 ${me()}${josa(myKr,'이/가')} ${teHan}(${teKr}) 기운을 다스리는 날 — 챙길 것과 써야 할 일이 많아 지치기 쉬워요.`;
  else relSentence=`오늘(${labelKr}일)은 ${me()}${josa(myKr,'과/와')} 같은 ${teHan} 기운이 겹치는 비화의 날 — 기세는 오르지만 고집과 고정관념도 함께 세져요.`;

  const myJiHan=JI[p.dj], myJiKr=JI_KR[p.dj], dayJiHan=JI[j], dayJiKr=JI_KR[j];
  let jiSentence='';
  const myJiP='내 일지 '+myJiHan+'('+myJiKr+')'+josa(myJiKr,'과/와');
  const dayJiP='오늘 '+dayJiHan+'('+dayJiKr+')'+josa(dayJiKr,'이/가');
  const dayJiN=dayJiKr+josa(dayJiKr,'은/는');
  if(jiRel==='hap') jiSentence=`${myJiP} ${dayJiP} 육합으로 묶여, 사람과의 호흡이 부드럽고 일이 풀리기 쉬운 날이에요.`;
  else if(jiRel==='chung') jiSentence=`${myJiP} ${dayJiP} 육충으로 부딪혀, 일정이 흔들리거나 말이 어긋나기 쉬운 날이에요.`;
  else if(jiRel==='same') jiSentence=`내 일지와 오늘 일지가 같은 ${dayJiHan}(${dayJiKr})로 겹쳐, 생각이 한곳에 머무르기 쉬운 날이에요.`;
  else jiSentence=`${myJiP} ${dayJiP} 합도 충도 없어, ${dayJiN} 담담하게 흐르는 날이에요.`;

  return {
    dateKey:dk, y:o.y, m:o.m, d:o.d, g, j, label, labelKr, labelFull:`${labelKr}일(${label}日)`,
    dayEl:te, dayJiEl:je, myEl, myJiEl:myJi,
    myGan, myGanKr, myElHan:myHan, myElKr:myKr,
    myJiHan, myJiKr, dayJiHan, dayJiKr,
    rel, relName:DAY_REL_NAME[rel], relShort:DAY_REL_SHORT[rel], relSentence,
    jiRel, jiName:DAY_JI_NAME[jiRel], jiShort:DAY_JI_SHORT[jiRel], jiSentence,
    trait:DAY_TRAIT[rel], jiTrait:DAY_JI_TRAIT[jiRel],
    delta, coefAdj:adj, axis:null, axisPhrase:'', line:'', tilt:''
  };
}

/* ---------- 월지(계절 에너지) 보정 — 봄·여름·환절기·가을·겨울 ---------- */
const SEASON_BY_MJ={
  2:{key:'spring',name:'봄',el:'mok'}, 3:{key:'spring',name:'봄',el:'mok'},
  4:{key:'cusp',name:'환절기',el:'to'},
  5:{key:'summer',name:'여름',el:'hwa'}, 6:{key:'summer',name:'여름',el:'hwa'},
  7:{key:'cusp',name:'환절기',el:'to'},
  8:{key:'autumn',name:'가을',el:'geum'}, 9:{key:'autumn',name:'가을',el:'geum'},
  10:{key:'cusp',name:'환절기',el:'to'},
  11:{key:'winter',name:'겨울',el:'su'}, 0:{key:'winter',name:'겨울',el:'su'},
  1:{key:'cusp',name:'환절기',el:'to'}
};
function seasonEnergy(p){
  const s=SEASON_BY_MJ[p.mj]||SEASON_BY_MJ[1];
  const delta={mok:0,hwa:0,to:0,geum:0,su:0};
  delta[s.el]+=0.6;
  const han=ELEM[s.el].han, kr=ELEM[s.el].kr;
  const bHan=JI[p.mj], bKr=JI_KR[p.mj];
  return {
    key:s.key, name:s.name, el:s.el, mj:p.mj, branchHan:bHan, branchKr:bKr, delta,
    line:`월지 ${bHan}(${bKr})${josa(bKr,'은/는')} ${s.name}의 자리 — 계절에서 ${han}(${kr}) 기운이 한 줌 더해집니다.`
  };
}

/* ============================================================
   분석 — 3층 판정
   ============================================================ */
const BAL_NARR={
  k:'五行이 고른 날', q:'왜 오늘은 특별히 흔들리지 않았나',
  lines:[
    '다섯 기운이 서로 비슷하게 고르게 놓였습니다. 넘치는 기운이 없으면 하루가 당신을 크게 흔들지 않습니다.',
    '대신 기운 날보다 남는 것이 적습니다. 오늘 하루가 무난했던 건 게을러서가 아니라, 기울지 않아서입니다.',
    '이런 날이 기준이 됩니다. 흔들리는 날 돌아올 자리를 오늘 만들어 두세요.'
  ],
  help:'새로 시작하기보다 잘한 일 하나를 남기세요.'
};

function pickDrinks(axis, coef, seed, mode, tierOverride, dayOrdinal){
  const wantNA = mode==='na';
  let pool=DRINKS.filter(d=>d.axis===axis && (wantNA ? isNA(d) : !isNA(d)));
  if(!pool.length) pool=DRINKS.filter(d=>d.axis===axis);
  const target = tierOverride || (coef<=1.3 ? 1 : (coef>=2.9 ? 3 : 2));
  /* 날짜·기분마다 순서가 실제로 달라지게 — id와 seed를 함께 섞은 해시 */
  const order=d=>hashStr(`${seed}|${target}|${mode||'alc'}|${d.id}`)%997;
  const dist=d=>Math.abs(d.tier-target);
  const byDist=pool.slice().sort((a,b)=>{
    const d=dist(a)-dist(b);
    if(d!==0) return d;
    return order(a)-order(b);
  });
  // 가장 가까운 강도군이 1잔뿐이면, 한 단계 옆 잔까지 후보로 열어 매일 같은 잔이 나오지 않게 한다
  const closest=dist(byDist[0]);
  const band=byDist.filter(d=>dist(d)<=closest+(byDist.filter(x=>dist(x)===closest).length<2?1:0));
  const ranked=band.slice().sort((a,b)=>order(a)-order(b));
  // 날짜가 하루 넘어가면 후보군을 한 칸씩 돌려 — 같은 생일·기분이라도 매일 다른 잔이 나오게
  const rot = dayOrdinal==null ? 0 : (((dayOrdinal % ranked.length)+ranked.length)%ranked.length);
  const main=ranked[rot];
  const alts=pool.filter(d=>d.id!==main.id)
    .sort((a,b)=>{
      const d=Math.abs(a.tier-main.tier)-Math.abs(b.tier-main.tier);
      if(d!==0) return d;
      return order(a)-order(b);
    }).slice(0,2);
  return {main, alts};
}

function analyze(inp){
  const p=pillars(inp.y,inp.m,inp.d,inp.h===''||inp.h===null||inp.h===undefined?null:+inp.h);
  const base=elCount(p);
  const chip=CHIPS.find(c=>c.id===inp.chip)||CHIPS[0];
  const coef=+inp.inten||2.2;
  const mode=inp.mode==='na'?'na':'alc';
  const dateKey=parseDateKey(inp.dateKey)?inp.dateKey:kstDateKey();
  const day=dayFortune(p,dateKey);
  const season=seasonEnergy(p);
  const moodDelta={};
  Object.entries(chip.dt).forEach(([k,v])=>{ moodDelta[k]=+((v*coef/2.2).toFixed(2)); });
  const lex=matchLex(inp.text||'');
  const today={...base};
  Object.entries(moodDelta).forEach(([k,v])=>{ today[k]=Math.max(0,(today[k]||0)+v); });
  EK.forEach(k=>{ today[k]=Math.max(0,(today[k]||0)+(lex.delta[k]||0)); });
  EK.forEach(k=>{ today[k]=Math.max(0,(today[k]||0)+(day.delta[k]||0)); });
  EK.forEach(k=>{ today[k]=Math.max(0,(today[k]||0)+(season.delta[k]||0)); });

  const bp=pct(base), tp=pct(today);
  const dom=EK.reduce((a,k)=>tp[k]>tp[a]?k:a,EK[0]);
  const lack=EK.reduce((a,k)=>tp[k]<tp[a]?k:a,EK[0]);
  const max=tp[dom], min=Math.min(...EK.map(k=>tp[k]));
  const gap=max-min;
  const isBal=(gap<=14);
  const axis=isBal?'balance':dom;
  /* 오늘 일진 관계가 강도 목표를 한 칸 올리거나 내린다 (충·극 → 묵직하게, 생조·합 → 가볍게) */
  const baseTarget=coef<=1.3 ? 1 : (coef>=2.9 ? 3 : 2);
  let tierTarget=baseTarget;
  if(day.coefAdj>=0.35) tierTarget=Math.min(3,baseTarget+1);
  else if(day.coefAdj<=-0.35) tierTarget=Math.max(1,baseTarget-1);
  const effCoef=+(Math.max(1.0,Math.min(3.2,coef+day.coefAdj))).toFixed(2);
  const seed=`${inp.y}${inp.m}${inp.d}|${dateKey}|${chip.id}|${mode}`;
  const dayOrdinal=Math.floor(Date.UTC(day.y,day.m-1,day.d)/86400000);
  const {main,alts}=pickDrinks(axis,effCoef,seed,mode,tierTarget,dayOrdinal);
  const detail=MOODS4.find(m=>m.id===chip.detail)||MOODS4.find(m=>m.ax===chip.ax)||MOODS4[0];

  /* 오늘의 일진 한 줄 분석 — 판정한 관계 + 고른 처방 축을 합쳐 완성 */
  day.axis=axis;
  day.axisPhrase=DAY_AXIS_PHRASE[axis]||DAY_AXIS_PHRASE.balance;
  day.line=`${day.relSentence} 그래서 오늘은 ${day.axisPhrase}이 맞아요.`;
  day.tierTarget=tierTarget; day.tierBase=baseTarget; day.tierShift=tierTarget-baseTarget;
  day.tilt = day.tierShift>0 ? '오늘은 같은 기분에도 평소보다 묵직한 한 잔 쪽으로 기울었어요.'
           : (day.tierShift<0 ? '오늘은 같은 기분에도 평소보다 가볍고 맑은 한 잔 쪽으로 기울었어요.' : '');

  const r={
    p, base, today, bp, tp, dom, lack, gap, isBal, axis,
    chip, detail, coef, effCoef, moodDelta, lex, day, season, dateKey, mode,
    drink:main, alts,
    inp:{...inp, text:inp.text||''},
    layers:null, narrative:null
  };
  buildNarrative(r);
  return r;
}

function buildNarrative(r){
  const {p,base,today,tp,bp,dom,lack,isBal,chip,detail,coef,lex,drink}=r;
  const ilEl=GAN_EL[p.dg];
  const stem=NARR.stem[p.dg];
  const domN=isBal?BAL_NARR:(NARR.dom[dom]||NARR.dom.hwa);
  const lackN=NARR.lack[lack]||NARR.lack.su;
  const crossT=NARR.cross[`${ilEl}-${dom}`]||'';
  const intenKey=coef<=1.3?'1.0':(coef>=2.9?'3.2':'2.2');
  const intenWord=INTENSITY_WORD[intenKey];
  const deltaTxt=Object.entries(r.moodDelta).filter(([,v])=>v!==0)
    .map(([k,v])=>`${ELEM[k].han} ${v>0?'+':''}${v}`).join(' · ');

  /* 1층 */
  const l1={
    no:1, k:'1층 · 타고난 결 — 일간(日干)',
    h:`${GAN[p.dg]}(${GAN_KR[p.dg]}${ELEM[ilEl].kr}) · ${stem.t}`,
    p:[stem.line, `이 결은 오늘 바뀌지 않습니다. 오늘의 기운이 이 결 위에 얹히는 것뿐입니다.`],
    ev:[`일간 ${GAN[p.dg]}${ELEM[ilEl].han}`, ILJU[p.dg].split('.')[0]]
  };
  /* 2층 */
  const l2={
    no:2, k:'2층 · 오늘의 기운 — 넘치고 비는 것',
    h: isBal
      ? `다섯 기운이 ${Math.min(...EK.map(k=>tp[k]))}–${Math.max(...EK.map(k=>tp[k]))}%로 고르게 놓임`
      : `${domN.k} · ${ELEM[dom].han}(${ELEM[dom].kr}) ${tp[dom]}% · 가장 얇은 ${ELEM[lack].han} ${tp[lack]}%`,
    p:[
      isBal?domN.lines[0]:domN.lines[0],
      isBal?domN.lines[1]:`${lackN.k} — ${lackN.line}`,
      isBal?'':(tp[dom]>bp[dom]
        ? `타고난 사주에서는 ${ELEM[dom].han} ${bp[dom]}%였는데, 오늘 ${tp[dom]}%로 더 두꺼워졌습니다. 넘치는 쪽이 오늘 하루의 성질을 정합니다.`
        : tp[dom]<bp[dom]
          ? `타고난 사주에서는 ${ELEM[dom].han} ${bp[dom]}%였고 오늘은 ${tp[dom]}%로 조금 옅어졌습니다. 그래도 가장 두꺼운 쪽은 그대로입니다.`
          : `타고난 사주에서도 ${ELEM[dom].han} ${bp[dom]}%, 오늘도 ${tp[dom]}%로 같습니다.`),
      ...(r.day ? [`오늘의 일진은 ${r.day.labelFull} · ${r.day.relName} — ${r.day.line}${r.day.tilt?' '+r.day.tilt:''}`] : []),
      ...(r.season ? [r.season.line] : [])
    ].filter(Boolean),
    ev: EK.map(k=>`${ELEM[k].han} ${tp[k]}%`).concat(r.day?[`일진 ${r.day.labelKr}일 · ${r.day.relShort}`]:[]).concat(r.season?[`계절 ${r.season.name} · ${ELEM[r.season.el].han}`]:[])
  };
  /* 3층 */
  const lastHitW=lex.hits.length?lex.hits[lex.hits.length-1].w:'';
  const lexLine=lex.matched
    ? `‘${lex.hits.map(h=>h.w).join('·')}’ — ${lex.hits.map(h=>h.note).filter(Boolean).slice(0,2).join(', ')}`
    : '한마디 없음 — 사주와 기분만으로 풀이';
  const l3={
    no:3, k:'3층 · 오늘의 마음 — 기분과 한마디',
    h:`${chip.label} · ${intenWord?intenWord.adv:''}`,
    p:[
      chip.hint+'.',
      detail.tale,
      lex.matched
        ? `여기에 ‘${lex.hits.map(h=>h.w).join('·')}’${josa(lastHitW,'이라는/라는')} 한마디가 오늘의 기운에 무게를 살짝 더했습니다. 사주를 바꾸지 않고, 오늘의 무게만 조금 옮긴 것입니다.`
        : '한마디는 비워두셨습니다. 억지로 읽지 않고, 타고난 사주와 오늘의 마음만으로 풀었습니다.'
    ],
    ev:[chip.label, lexLine]
  };
  r.layers=[l1,l2,l3];

  /* 왜 오늘 이랬나 — 4문단 */
  const p1=crossT||`타고난 ${ELEM[ilEl].han} 위에 오늘 ${ELEM[dom].han}가 얹혔습니다.`;
  const p2=`오늘 고른 마음은 ‘${chip.label}’(${intenWord?intenWord.adv:''})입니다. ${chip.dt&&Object.keys(chip.dt).length?`이 마음이 오늘의 기운을 한쪽으로 살짝 기울였습니다. `:''}${detail.tale}`;
  const deltaSum=Object.keys(lex.delta).reduce((a,k)=>a+Math.abs(lex.delta[k]),0);
  const p3=lex.matched
    ? (deltaSum>0
      ? `‘${lex.hits.map(h=>h.w).join('·')}’${josa(lastHitW,'이라는/라는')} 한마디가 오늘의 마음을 더 또렷하게 읽게 해줍니다. ${lex.hits[0].note?lex.hits[0].note+'. ':''}${lex.capped?'한마디는 사주를 뒤엎지 않을 만큼만 조용히 얹었습니다.':''}`
      : `‘${lex.hits.map(h=>h.w).join('·')}’${josa(lastHitW,'이라는/라는')} 한마디는 오늘의 기운을 흔들지 않았습니다. 균형 쪽으로 읽었고, 타고난 사주를 그대로 둡니다.`)
    :`한마디를 비워두셨으니 오늘의 풀이는 타고난 사주와 오늘의 마음만으로 섭니다. 이것만으로도 충분합니다.`;
  const p4=`그래서 오늘 필요한 건 ${domN.help} 처방은 <span class="em">${esc(drink.name)}</span>입니다. ${esc(drink.rel[0])}.`;
  const suppress = (chip.ax!=='balance' && r.axis!==chip.ax)
    ? `기분으로 ${ELEM[chip.ax]?ELEM[chip.ax].han:''}를 더했지만, 사주에 이미 ${ELEM[dom].han}가 ${bp[dom]}% 쌓여 있어 넘치는 쪽은 ${ELEM[dom].han}입니다. 오늘의 잔은 기분이 아니라 넘치는 쪽을 먼저 다룹니다.` : '';
  const POS_CHIPS=['chip-mok','chip-proud','chip-calm'];
  const POS_Q={hwa:'왜 오늘은 기분이 좋은데 열이 남아 있었나',to:'왜 오늘은 무거운데 마음은 편안했나',geum:'왜 오늘은 차분한데 조금 시렸나',su:'왜 오늘은 생각이 많은데 기분은 괜찮았나',mok:'왜 오늘은 들떠 있는데 끝을 못 냈나'};
  r.narrative={
    q: isBal ? BAL_NARR.q : (POS_CHIPS.indexOf(chip.id)>=0 ? (POS_Q[dom]||domN.q) : domN.q),
    ps:[p1,p2,suppress,p3,p4].filter(Boolean),
    tail:intenWord?intenWord.tail:''
  };
}

/* ============================================================
   최소 계측(로컬) — 방문/입력완료/결과도달/재료클릭/공유
   서버 수집은 엔드포인트 확인 후 연결(임의 전송 없음)
   ============================================================ */
const MET={
  key:'jumodangi_metrics_v4',
  read(){
    try{ const raw=store.get(this.key); return raw?JSON.parse(raw):{}; }catch(e){ return {}; }
  },
  inc(name,extra){
    try{
      const d=this.read();
      const day=kstDateKey();
      d[day]=d[day]||{};
      d[day][name]=(d[day][name]||0)+1;
      if(extra&&name==='ingredient_click'){
        d[day].subids=d[day].subids||{};
        d[day].subids[extra]=(d[day].subids[extra]||0)+1;
      }
      store.set(this.key,JSON.stringify(d));
      window.__jmdMetrics=d;
    }catch(e){}
  }
};
