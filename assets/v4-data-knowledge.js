/* ============================================================
   주모댕이 v4.1 — 술 지식 데이터
   ① 와인 품종(포도) · 위스키 속성(종류·캐스크·피트·풍미) + 사주 핏
   ② 「집에서 바로 즐기기」 홈바 추천(HOMEBAR) · 상품 태그(ITEM_META)
   브랜드명은 표기하지 않고 품종·스타일만 안내한다.
   ============================================================ */

/* ---------- 상품 태그: 가격대(참고) · 용도 ---------- */
const ITEM_META = {
  /* 기존 18종 (v2.2 검증 링크) */
  tonic:{p:'1만원대',u:'믹서'},
  ice:{p:'1만원대',u:'얼음'},
  lime:{p:'5천원대',u:'가니쉬'},
  cinnamon:{p:'5천원대',u:'향신료'},
  honey:{p:'1~2만원대',u:'단맛'},
  lemon:{p:'1만원 안팎',u:'가니쉬'},
  martini:{p:'1~2만원대',u:'글라스'},
  strainer:{p:'5천원대',u:'도구'},
  peeler:{p:'5천원대',u:'도구'},
  stones:{p:'1만원대',u:'얼음'},
  icetray:{p:'1~2만원대',u:'얼음'},
  chocolate:{p:'5천원대',u:'안주'},
  mint:{p:'5천원대',u:'가니쉬'},
  limejuice:{p:'5천원대',u:'믹서'},
  barspoon:{p:'5천원대',u:'도구'},
  cherry:{p:'1만원대',u:'가니쉬'},
  rocks:{p:'1만원대',u:'글라스'},
  orange:{p:'1만원 안팎',u:'가니쉬'},
  /* v4.1 신규 15종 (쿠팡파트너스 AF4622493 간편링크) */
  gingerbeer:{p:'1만원대',u:'믹서'},
  lemonjuice:{p:'5천원대',u:'믹서'},
  grenadine:{p:'5천원대',u:'시럽'},
  simplesyrup:{p:'5천원대',u:'시럽'},
  iceball:{p:'1만원대',u:'얼음'},
  jigger:{p:'5천원대',u:'도구'},
  glencairn:{p:'1~2만원대',u:'글라스'},
  highballglass:{p:'1만원대',u:'글라스'},
  wineopener:{p:'5천원대',u:'도구'},
  vacuump:{p:'5천원대',u:'도구'},
  driedorange:{p:'5천원대',u:'가니쉬'},
  nuts:{p:'5천~1만원대',u:'안주'},
  jerky:{p:'1만원대',u:'안주'},
  shaker:{p:'1만원대',u:'도구'},
  soda:{p:'1만원대',u:'믹서'}
};

/* ---------- 「집에서 바로 즐기기」 잔별 홈바 추천 ---------- */
const HOMEBAR = {
  'gin-tonic':['gingerbeer','highballglass','iceball','driedorange','nuts'],
  'paloma':['soda','highballglass','iceball','grenadine','nuts'],
  'mocktail-tonic':['gingerbeer','soda','iceball','driedorange','highballglass'],
  'bourbon-highball':['highballglass','soda','iceball','lemonjuice','jigger'],
  'mojito':['shaker','simplesyrup','iceball','soda','highballglass'],
  'mocktail-mojito':['soda','simplesyrup','iceball','highballglass','driedorange'],
  'white-wine':['wineopener','vacuump','driedorange','nuts','highballglass'],
  'daiquiri':['shaker','simplesyrup','jigger','grenadine','iceball'],
  'gin-sour':['shaker','jigger','lemonjuice','simplesyrup','iceball'],
  'dry-martini':['jigger','shaker','driedorange','glencairn','iceball'],
  'aperol-spritz':['soda','highballglass','iceball','driedorange','jigger'],
  'sidecar':['shaker','jigger','lemonjuice','grenadine','iceball'],
  'bourbon-rocks':['iceball','glencairn','nuts','jerky','driedorange'],
  'negroni':['iceball','jigger','driedorange','glencairn','nuts'],
  'whisky-shot':['glencairn','nuts','jerky','iceball','jigger'],
  'whisky-highball':['highballglass','soda','iceball','gingerbeer','jigger'],
  'mint-julep':['iceball','jigger','simplesyrup','shaker','highballglass'],
  'hot-toddy':['lemonjuice','driedorange','jigger','nuts','glencairn'],
  'vin-chaud':['wineopener','driedorange','lemonjuice','nuts','jigger'],
  'medium-red':['wineopener','vacuump','nuts','jerky','driedorange'],
  'light-red':['wineopener','vacuump','driedorange','jerky','nuts'],
  'old-fashioned':['iceball','jigger','driedorange','glencairn','jerky'],
  'mizuwari':['highballglass','glencairn','iceball','jigger','driedorange'],
  'sparkling':['vacuump','driedorange','nuts','jigger','glencairn'],
  /* v4.8 전통주 기반 칵테일 6종 */
  'moonbae-sour':['shaker','jigger','iceball','lemonjuice','honey'],
  'bokbunja-spritz':['soda','iceball','driedorange','highballglass','nuts'],
  'seoul-night-tonic':['highballglass','iceball','driedorange','jigger','nuts'],
  'igangju-highball':['highballglass','soda','iceball','lemonjuice','jigger'],
  'jeju-misang-tonic':['highballglass','iceball','driedorange','nuts','jigger'],
  'gosori-fizz':['shaker','jigger','soda','iceball','lemonjuice'],
  /* v4.8.1 추가 2종 */
  'solsongju-tonic':['highballglass','iceball','driedorange','jigger','nuts'],
  'mogwa-ginger-toddy':['honey','cinnamon','jigger','driedorange','nuts'],
  /* v4.9.6 추가 2종 */
  'yuja-toddy':['jigger','driedorange','cinnamon','nuts','lemon'],
  'omija-spritz':['wineopener','vacuump','driedorange','nuts','jigger'],
  /* v4.9.7 추가 2종 */
  'jujube-ginger-toddy':['jigger','honey','cinnamon','driedorange','nuts'],
  'cheongju-highball':['highballglass','soda','iceball','driedorange','jigger'],
  /* v4.9.10 추가 2종 */
  'maesil-tonic':['highballglass','iceball','jigger','driedorange','nuts'],
  'tangerine-cinnamon-toddy':['jigger','honey','driedorange','nuts','lemon'],
  /* v4.9.12 추가 2종 */
  'pear-honey-toddy':['jigger','honey','lemon','driedorange','nuts'],
  'bokbunja-tonic':['highballglass','iceball','lime','driedorange','nuts'],
  /* v4.9.15 추가 2종 */
  'ginger-honey-cheongju-toddy':['jigger','honey','cinnamon','driedorange','nuts'],
  'mogwa-cheongju-tonic':['highballglass','iceball','jigger','driedorange','nuts']
};

/* ============================================================
   술 지식 — 와인 4종 · 위스키 4종
   kind:'wine'  → varieties[{nm,en,body,acid,tannin,aroma,desc,fit,el}]
   kind:'whisky'→ base{type,region,grain,cask,peat,abv}, meters{}, aroma[], desc, fit
   bridges{축: (P)=>문장} — 오늘의 오행 %·기분·한마디를 결합한 「오늘의 사주 핏」
   ============================================================ */
const KNOWLEDGE = {

/* ───────────── 와인: 白 (화이트) ───────────── */
'white-wine': {
  kind:'wine', han:'種', kicker:'포도 품종 · GRAPE VARIETY',
  title:'소비뇽 블랑 · 리슬링 · 샤르도네',
  sub:'같은 화이트 와인도 품종에 따라 산미·바디·아로마의 木·水·土가 달라집니다.',
  el:'mok', lead:0,
  principle:'산미와 풀향은 木 · 시원한 미네랄은 水 · 오크와 버터의 둥근 바디는 土에 닿습니다.',
  varieties:[
    {nm:'소비뇽 블랑', en:'SAUVIGNON BLANC', el:'mok', body:2, acid:5, tannin:0,
     aroma:['풋사과','자몽','허브','패션프루트'],
     desc:'서늘한 지역일수록 향이 또렷해지는 품종. 풀 줄기와 자몽 껍질의 날카로운 산미, 젖은 돌 같은 미네랄이 뒤를 받칩니다.',
     fit:'오늘 土를 뚫는 木의 산미를 가장 정직하게 내는 품종 — 한 모금에 입 안이 맑아집니다.'},
    {nm:'리슬링', en:'RIESLING', el:'mok', body:2, acid:5, tannin:0,
     aroma:['라임','청사과','복숭아','석유(숙성)'],
     desc:'라임과 청사과의 칼 같은 산미가 품종의 표식. 당도에 따라 단맛으로 감싸지기도 하고, 숙성하면 석유 같은 미네랄 향이 돕니다.',
     fit:'산미가 가장 예리한 품종 — 무거운 날일수록 단맛 없는 드라이 스타일이 木의 힘을 그대로 전합니다.'},
    {nm:'샤르도네', en:'CHARDONNAY', el:'to', body:4, acid:3, tannin:0,
     aroma:['사과','시트러스','버터','바닐라(오크)'],
     desc:'산미·바디·알코올을 모두 가진 만능 품종. 오크 숙성 여부로 얼굴이 달라집니다 — 오크 없이 사과·레몬, 오크를 만나면 버터·바닐라.',
     fit:'土가 무거운 날엔 오크 없는 깔끔한 스타일을 골라야 木의 산미가 살아 있습니다.'}
  ],
  bridges:{
    to:P=>`오늘은 土가 ${P.dp}%로 가장 두껍고 木은 가장 얇은 ${P.lp}%입니다. ${P.moodStr}까지 겹쳐 몸이 무거운 날 — 소비뇽 블랑의 산도 5/5와 허브·자몽 향이 바로 그 木. 흙을 뚫는 뿌리의 기운이 한 잔 안에 있습니다.`
  }
},

/* ───────────── 와인: 미디엄 레드 ───────────── */
'medium-red': {
  kind:'wine', han:'種', kicker:'포도 품종 · GRAPE VARIETY',
  title:'카베르네 소비뇽 · 메를로 · 시라',
  sub:'묵직한 레드의 무게는 품종과 탄닌에서 옵니다. 오늘 밤 水를 붙잡아 줄 土의 결.',
  el:'to', lead:0,
  principle:'탄닌과 구조는 土 · 어두운 과실은 水 · 알코올의 온기는 火 · 산미는 木에 닿습니다.',
  varieties:[
    {nm:'카베르네 소비뇽', en:'CABERNET SAUVIGNON', el:'to', body:5, acid:4, tannin:5,
     aroma:['블랙커런트','피망','시더','가죽'],
     desc:'두꺼운 검은 껍질에서 나온 가장 단단한 탄닌. 블랙커런트와 풋피망, 오래 두면 시더와 가죽 향이 더해집니다.',
     fit:'오늘 水를 붙잡는 土의 탄닌을 가장 두껍게 가진 품종 — 16–18도에서 15분 열어두면 탄닌이 풀립니다.'},
    {nm:'메를로', en:'MERLOT', el:'to', body:4, acid:3, tannin:3,
     aroma:['자두','블랙베리','초콜릿','바닐라'],
     desc:'카베르네보다 일찍 익어 부드러워지는 품종. 자두와 블랙베리의 넓은 과실맛, 초콜릿 같은 둥근 마무리.',
     fit:'탄닌은 조금 가볍게, 단맛은 넉넉하게 — 무거운 밤엔 카베르네보다 메를로가 부담을 덜 줍니다.'},
    {nm:'시라', en:'SYRAH · SHIRAZ', el:'to', body:5, acid:3, tannin:4,
     aroma:['블랙베리','흑후추','훈연','바이올렛'],
     desc:'블랙베리와 흑후추, 약간의 훈연 향까지 — 어둡고 묵직한 스파이시함이 개성입니다.',
     fit:'水가 고인 밤엔 향도 무거워야 합니다. 후추와 훈연 향이 생각을 잠시 끊어줍니다.'}
  ],
  bridges:{
    su:P=>`오늘은 水가 ${P.dp}%로 넘치고 ${P.lack.han}(${P.lack.kr})${josa(P.lack.kr,'이/가')} ${P.lp}%로 가장 얇습니다. ${P.moodStr}으로 생각이 깊어지는 밤 — 카베르네 소비뇽의 탄닌 5/5가 土처럼 입을 붙잡아 水의 흐름을 잠시 멈춥니다.`
  }
},

/* ───────────── 와인: 라이트 레드 ───────────── */
'light-red': {
  kind:'wine', han:'種', kicker:'포도 품종 · GRAPE VARIETY',
  title:'피노 누아 · 가메 · 산지오베제',
  sub:'얇고 밝은 레드의 품종. 탄닌이 낮을수록 오늘 같은 밤에 부담이 없습니다.',
  el:'hwa', lead:0,
  principle:'낮은 탄닌은 水를 덮지 않고 · 밝은 산미는 木 · 붉은 과실의 온기는 火 · 가벼운 바디는 土에 닿습니다.',
  varieties:[
    {nm:'피노 누아', en:'PINOT NOIR', el:'hwa', body:2, acid:4, tannin:2,
     aroma:['체리','딸기','장미','흙·버섯'],
     desc:'얇은 껍질 탓에 색도 탄닌도 가벼운 품종. 체리와 딸기에 장미, 숙성하면 흙과 버섯 같은 흙내음이 깃듭니다.',
     fit:'낮은 탄닌과 밝은 산도가 水를 덮지 않고 가볍게 덥혀줍니다 — 오늘 같은 밤의 정확한 무게.'},
    {nm:'가메', en:'GAMAY', el:'hwa', body:1, acid:5, tannin:1,
     aroma:['크랜베리','바나나','장미'],
     desc:'보졸레 지방의 얇고 밝은 품종. 크랜베리의 새콤함과 바나나 같은 향이 가볍게 올라옵니다.',
     fit:'오늘은 부담 없이 한 잔 반 — 가장 얇은 水를 자극하지 않고도 밤을 채웁니다.'},
    {nm:'산지오베제', en:'SANGIOVESE', el:'mok', body:3, acid:5, tannin:3,
     aroma:['체리','토마토','허브','가죽'],
     desc:'토스카나의 품종. 체리와 토마토 같은 붉은 산미, 말린 허브의 쌉싸래함이 뒤를 받칩니다.',
     fit:'水가 넘치는 밤엔 상큼함으로 끝을 맺어야 합니다 — 피노보다 조금 더 묵직하게, 같은 방향.'}
  ],
  bridges:{
    su:P=>`오늘은 水 ${P.dp}%가 넘치는 밤입니다. ${P.moodStr}으로 가라앉은 마음엔 무거운 술이 독 — 피노 누아의 낮은 탄닌(2/5)과 밝은 산도, 체리·장미 향이 水를 덮지 않고 가볍게 덥혀줍니다.`
  }
},

/* ───────────── 와인: 스파클링 ───────────── */
'sparkling': {
  kind:'wine', han:'種', kicker:'포도 품종 · GRAPE VARIETY',
  title:'블랑 드 블랑 · 블랑 드 누아 · 모스카토',
  sub:'기포의 빛깔은 어떤 포도로 빚었는지에서 갈립니다. 오늘의 마침표를 고르세요.',
  el:'hwa', lead:0,
  principle:'기포와 서늘함은 水 · 산미는 木 · 구운 빵·견과의 바디는 土 · 알코올의 온기는 火에 닿습니다.',
  varieties:[
    {nm:'샤르도네 · 블랑 드 블랑', en:'CHARDONNAY · BLANC DE BLANCS', el:'mok', body:3, acid:5, tannin:0,
     aroma:['레몬','사과','브리오슈','미네랄'],
     desc:'흰 포도만으로 빚은 스파클링. 레몬과 사과의 산미에 구운 빵(브리오슈) 향이 기포와 함께 올라옵니다.',
     fit:'오늘의 균형을 마무리하는 마침표 — 깨어 있는 산미가 한 잔 뒤에 밤을 깔끔하게 닫아줍니다.'},
    {nm:'피노 누아 · 블랑 드 누아', en:'PINOT NOIR · BLANC DE NOIRS', el:'hwa', body:4, acid:4, tannin:1,
     aroma:['레드커런트','복숭아','구운 빵','견과'],
     desc:'붉은 포도만으로 빚은 스파클링. 레드커런트와 복숭아, 구운 빵과 견과의 둥근 바디.',
     fit:'오늘 같은 고른 날엔 가장 원만한 스타일 — 풍성한 바디가 하루의 마침표를 넉넉하게 감쌉니다.'},
    {nm:'모스카토 다스티', en:"MOSCATO D'ASTI", el:'to', body:2, acid:4, tannin:0,
     aroma:['복숭아','배','백합','꿀'],
     desc:'이탈리아 아스티의 스파클링. 복숭아와 배, 백합 같은 꽃향이 달콤하고 도수는 낮습니다(약 5.5도).',
     fit:'오늘은 균형이 잡힌 날 — 자극 없이 달콤한 기포만으로 충분합니다.'}
  ],
  bridges:{
    balance:P=>`다섯 기운이 고르게 놓인 날입니다(가장 두꺼운 ${P.dom.han} ${P.dp}% · 가장 얇은 ${P.lack.han} ${P.lp}%). ${P.moodStr}의 마음까지 고른 날엔 새것보다 오래된 것 — 기포가 입 안에서 사라지는 동안 오늘 하루가 깔끔하게 닫힙니다.`
  }
},

/* ───────────── 위스키: 버번 온더락 ───────────── */
'bourbon-rocks': {
  kind:'whisky', han:'桶', kicker:'위스키 속성 · WHISKY DNA',
  title:'버번 · 뉴 차링 아메리칸 오크',
  sub:'위스키의 맛은 종류 · 캐스크 · 피트 · 풍미 네 축으로 읽습니다.',
  el:'hwa',
  elementalNote:'피트가 강한 위스키는 오늘 金의 각을 더 세웁니다. 피트 0에 뉴 오크 단맛으로 각을 눕히는 게 오늘의 순서입니다.',
  principle:'종류(싱글몰트·블렌디드·버번·라이) × 캐스크(버번·셰리) × 피트(0–3) × 풍미 5축으로 읽습니다.',
  base:{type:'버번 (Bourbon)', region:'미국 켄터키', grain:'옥수수 51% 이상', cask:'뉴 차링 아메리칸 오크', peat:0, abv:'40~45%'},
  meters:{smoke:0, fruit:2, vanilla:5, spice:3, sweet:4},
  aroma:['바닐라','캐러멜','코코넛','오크 스파이스'],
  desc:'새 참나무 통에서만 나오는 바닐라·캐러멜·코코넛. 불에 그을린 통 안쪽(차링)이 단맛을 만들고, 피트 없이 둥근 바디만 남깁니다.',
  fit:'火가 金을 부드럽게 — 바닐라·캐러멜의 둥근 단맛이 오늘의 서슬을 눕혀줍니다. 피트 0이라 향이 날카롭지 않습니다.',
  kin:[
    {nm:'싱글몰트', en:'SINGLE MALT', el:'geum', line:'한 증류소·100% 맥아. 개성과 향이 가장 또렷.'},
    {nm:'블렌디드', en:'BLENDED', el:'hwa', line:'몰트+그레인. 부드럽고 가벼운 균형.'},
    {nm:'버번', en:'BOURBON', el:'hwa', line:'옥수수+뉴 오크. 바닐라·캐러멜의 둥근 단맛.'},
    {nm:'라이', en:'RYE', el:'geum', line:'호밀의 스파이시함. 칵테일과 날선 결.'}
  ],
  bridges:{
    geum:P=>`오늘은 金이 ${P.dp}%로 가장 두껍고 ${P.lack.han}(${P.lack.kr})${josa(P.lack.kr,'은/는')} ${P.lp}%. ${P.moodStr}까지 겹쳐 마음에 날이 선 날입니다. 버번의 바닐라·캐러멜(뉴 아메리칸 오크)은 火의 둥근 단맛 — 火가 金을 부드럽게 하듯 오늘의 잣대를 눕혀줍니다.`
  }
},

/* ───────────── 위스키: 위스키 샷 ───────────── */
'whisky-shot': {
  kind:'whisky', han:'桶', kicker:'위스키 속성 · WHISKY DNA',
  title:'싱글몰트 · 셰리 캐스크 · 피트 3',
  sub:'한 증류소의 개성을 가장 진하게 담은 스타일. 오늘은 짧고 선명하게.',
  el:'geum',
  elementalNote:'반대로 부드러운 블렌디드나 피트 0은 오늘의 각을 세워주지 못합니다. 피트 3·셰리 캐스크가 결단의 결을 만듭니다.',
  principle:'종류(싱글몰트·블렌디드·버번·라이) × 캐스크(버번·셰리) × 피트(0–3) × 풍미 5축으로 읽습니다.',
  base:{type:'싱글몰트 스카치', region:'스코틀랜드 하이랜드·아일라', grain:'100% 보리 맥아', cask:'셰리 캐스크 (유러피언 오크)', peat:3, abv:'43~48%'},
  meters:{smoke:4, fruit:4, vanilla:2, spice:3, sweet:2},
  aroma:['건과일','다크초콜릿','훈연','오렌지 껍질'],
  desc:'한 증류소의 맥아만 담아 개성이 가장 선명합니다. 셰리 캐스크가 건과일과 다크초콜릿을 입히고, 피트가 훈연 향으로 각을 세웁니다.',
  fit:'金이 가장 강한 날의 처방은 짧은 결단 — 피트의 훈연과 셰리의 묵직함이 한 잔 안에 선명한 각을 세워줍니다. 길게 마시지 말고 한 번에.',
  kin:[
    {nm:'싱글몰트', en:'SINGLE MALT', el:'geum', line:'한 증류소·100% 맥아. 개성과 향이 가장 또렷.'},
    {nm:'블렌디드', en:'BLENDED', el:'hwa', line:'몰트+그레인. 부드럽고 가벼운 균형.'},
    {nm:'버번', en:'BOURBON', el:'hwa', line:'옥수수+뉴 오크. 바닐라·캐러멜의 둥근 단맛.'},
    {nm:'라이', en:'RYE', el:'geum', line:'호밀의 스파이시함. 칵테일과 날선 결.'}
  ],
  bridges:{
    geum:P=>`오늘은 金이 ${P.dp}%로 가장 강한 날, ${P.moodStr}. 싱글몰트의 피트 훈연과 셰리 캐스크의 묵직함이 金의 각을 그대로 세워줍니다. 짧게, 한 번에 — 그리고 내려놓는 것이 오늘의 처방입니다.`
  }
},

/* ───────────── 위스키: 위스키 하이볼 ───────────── */
'whisky-highball': {
  kind:'whisky', han:'桶', kicker:'위스키 속성 · WHISKY DNA',
  title:'블렌디드 스카치 · 피트 1',
  sub:'여러 증류소를 섞어 부드럽게 만든 스타일. 탄산을 만나 향이 깔끔하게 열립니다.',
  el:'su',
  elementalNote:'피트 2~3은 탄산과 부딪혀 쓴 향으로 남습니다. 피트 1 블렌디드가 향과 각의 최대 균형점입니다.',
  principle:'종류(싱글몰트·블렌디드·버번·라이) × 캐스크(버번·셰리) × 피트(0–3) × 풍미 5축으로 읽습니다.',
  base:{type:'블렌디드 스카치', region:'스코틀랜드', grain:'몰트 + 그레인 블렌딩', cask:'버번·셰리 캐스크 블렌딩', peat:1, abv:'40%'},
  meters:{smoke:1, fruit:3, vanilla:3, spice:2, sweet:3},
  aroma:['꿀','시트러스','바닐라','은은한 스모크'],
  desc:'여러 증류소의 몰트와 그레인을 섞어 만든 가장 대중적인 스타일. 꿀·시트러스·바닐라가 부드럽게 이어지고, 탄산과 만나면 향이 깔끔하게 열립니다.',
  fit:'金이 선 날에도 매번 샷일 필요는 없습니다 — 水가 金을 낮추듯, 탄산과 얼음이 같은 향을 낮은 각도로 전합니다. 피트 1은 탄산과 부딪히지 않는 최대치.',
  kin:[
    {nm:'싱글몰트', en:'SINGLE MALT', el:'geum', line:'한 증류소·100% 맥아. 개성과 향이 가장 또렷.'},
    {nm:'블렌디드', en:'BLENDED', el:'hwa', line:'몰트+그레인. 부드럽고 가벼운 균형.'},
    {nm:'버번', en:'BOURBON', el:'hwa', line:'옥수수+뉴 오크. 바닐라·캐러멜의 둥근 단맛.'},
    {nm:'라이', en:'RYE', el:'geum', line:'호밀의 스파이시함. 칵테일과 날선 결.'}
  ],
  bridges:{
    geum:P=>`오늘은 金이 ${P.dp}%로 선 날, ${P.lack.han}(${P.lack.kr})${josa(P.lack.kr,'은/는')} ${P.lp}%. ${P.moodStr}의 서슬을 탄산과 얼음이 낮춥니다 — 水가 金을 흘려보내듯, 블렌디드 스카치의 꿀·시트러스 향은 그대로 두고 각도만 낮춥니다.`
  }
},

/* ───────────── 위스키: 미즈와라 ───────────── */
'mizuwari': {
  kind:'whisky', han:'桶', kicker:'위스키 속성 · WHISKY DNA',
  title:'스페이사이드 싱글몰트 · 버번 캐스크 · 피트 0',
  sub:'부드러운 싱글몰트를 물 1:2.5로. 향은 남기고 각은 지우는 가장 조용한 방식.',
  el:'su',
  elementalNote:'피트가 있는 위스키는 물을 만나 훈연이 도드라집니다. 피트 0 스페이사이드라야 물 2.5에서 향이 깨끗합니다.',
  principle:'종류(싱글몰트·블렌디드·버번·라이) × 캐스크(버번·셰리) × 피트(0–3) × 풍미 5축으로 읽습니다.',
  base:{type:'싱글몰트 (스페이사이드)', region:'스코틀랜드 스페이사이드', grain:'100% 보리 맥아', cask:'버번 캐스크', peat:0, abv:'40~43%'},
  meters:{smoke:0, fruit:4, vanilla:4, spice:2, sweet:3},
  aroma:['사과','배','꿀','바닐라','시트러스'],
  desc:'버번 캐스크에서 나온 사과·배·꿀·바닐라의 둥근 향. 피트 없이 부드러워 물을 만나도 향이 닫히지 않습니다.',
  fit:'균형이 잡힌 날엔 자극보다 비율 — 水가 金을 부드럽게 하듯 1:2.5의 물이 향은 남기고 각은 지웁니다. 오늘 같은 날 가장 조용한 처방.',
  kin:[
    {nm:'싱글몰트', en:'SINGLE MALT', el:'geum', line:'한 증류소·100% 맥아. 개성과 향이 가장 또렷.'},
    {nm:'블렌디드', en:'BLENDED', el:'hwa', line:'몰트+그레인. 부드럽고 가벼운 균형.'},
    {nm:'버번', en:'BOURBON', el:'hwa', line:'옥수수+뉴 오크. 바닐라·캐러멜의 둥근 단맛.'},
    {nm:'라이', en:'RYE', el:'geum', line:'호밀의 스파이시함. 칵테일과 날선 결.'}
  ],
  bridges:{
    balance:P=>`다섯 기운이 고르게 놓인 날입니다(가장 두꺼운 ${P.dom.han} ${P.dp}% · 가장 얇은 ${P.lack.han} ${P.lp}%). ${P.moodStr}의 마음까지 고른 날엔 자극보다 비율 — 스페이사이드 싱글몰트를 물 2.5에 풀면 향(사과·꿀)은 남고 각은 지워집니다.`
  }
}

};
