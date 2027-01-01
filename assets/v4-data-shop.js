/* ============================================================
   주모댕이 v4.8 — 「오늘의 한 잔 준비」 데이터
   ① GLASS_SHOP : 처방의 glass 필드(온더록·하이볼·쿠페·마티니·와인·플루트·샷·머그·사케·사발)별 잔 추천 1~2개
      - item:'키'  → 기존 ITEMS 의 검증된 제휴 단축링크(쿠팡·네이버)를 그대로 사용
      - kw:'검색어' → v2.0 링크 빌더 패턴 그대로(쿠팡·네이버 검색 URL + 기존 파트너 코드 data 속성)
        · 새 가공 단축링크를 임의로 만들지 않는다.
   ② TL_SHOP : 전통주 베이스 처방(cat:'전통주')일 때만 노출하는 전통주 온라인 판매처 링크
      - 술담화(sooldamhwa.com) 실제 상품 상세·카테고리 URL (HTTP 200 확인, 제휴링크 아님)
      - 전통주는 온라인 판매가 허용된 주류 · 만 19세 이상 구매 가능
   ※ AI 이미지 생성 0건 · 새 가공 제휴링크 생성 0건
   ============================================================ */
const SHOP_COUPANG_PARTNER='AF4622493';
const SHOP_NAVER_SPACE='1028269244543648';
/* v2.0 링크 빌더 그대로 — 쿠팡/네이버 검색 URL (encodeURIComponent) */
function shopCoupangSearchUrl(kw){ return 'https://www.coupang.com/np/search?q='+encodeURIComponent(kw); }
function shopNaverSearchUrl(kw){ return 'https://search.shopping.naver.com/search/all?query='+encodeURIComponent(kw); }

/* ---------- ① 잔 추천 : glass 필드 기준 ---------- */
const GLASS_SHOP = {
  highball: [
    { item:'highballglass' },
    { k:'set', nm:'하이볼잔 2P 세트 (선물용)', kw:'하이볼잔 세트',
      why:'얇고 긴 크리스털 잔이 탄산을 오래 지키고, 선물 상자에 담아 주기 좋은 한 쌍.', p:'2~3만원대', u:'하이볼' }
  ],
  rocks: [
    { item:'rocks' },
    { k:'set', nm:'위스키잔 세트 (선물용)', kw:'위스키잔 세트',
      why:'두툼한 바닥의 위스키잔 한 쌍. 온더락·올드 패션드를 선물할 때 가장 무난한 세트.', p:'2~3만원대', u:'온더록' }
  ],
  glencairn: [
    { item:'glencairn' },
    /* v4.9.15 보강 — 두 번째 추천이 rocks의 «위스키잔 세트 (선물용)»와 이름·검색어까지 겹쳐서 글렌캐런 전용 세트 추천으로 교체 */
    { k:'crystal', nm:'글렌캐런 잔 2P 세트 (선물용)', kw:'글렌캐런 잔 세트',
      why:'향을 가두는 튤립형 잔 한 쌍 — 싱글몰트를 두 가지 잔으로 비교해 마시고 싶을 때 좋습니다.', p:'2~3만원대', u:'글렌캐런' }
  ],
  martini: [
    { item:'martini' },
    /* v4.9.7 보강 — 마티니를 쓰는 잔(드라이 마티니·에스프레소 마티니)이 2종인데 추천이 1개뿐이어서 선물용 1개 추가 */
    { k:'crystal', nm:'크리스털 마티니잔 2P (선물용)', kw:'크리스털 마티니잔',
      why:'얇은 림과 긴 스템의 크리스털 마티니잔 한 쌍 — 칵테일을 선물할 때 격식이 살아납니다.', p:'2~3만원대', u:'마티니' }
  ],
  coupe: [
    { k:'set', nm:'쿠페 글라스 2개 세트', kw:'쿠페잔 2개 세트',
      why:'넓은 보울이 거품과 향을 받아 주는 샴페인 잔. 사워·다이키리·마가리타의 기본.', p:'1~2만원대', u:'쿠페' },
    { k:'crystal', nm:'크리스털 쿠페잔 2P', kw:'샴페인 쿠페잔 세트',
      why:'얇은 림과 긴 스템의 크리스털 한 쌍 — 선물 수요가 많은 라인.', p:'2~3만원대', u:'쿠페' }
  ],
  wine: [
    { k:'set', nm:'와인잔 2개 세트', kw:'와인잔 2개 세트',
      why:'넓은 보울이 향을 모으고, 긴 다리를 잡으면 손 온도가 술에 닿지 않습니다.', p:'1~2만원대', u:'와인' },
    { k:'crystal', nm:'크리스털 와인잔 세트 (선물용)', kw:'크리스털 와인잔 세트',
      why:'집들이·선물용으로 가장 많이 찾는 두 잔 세트.', p:'2~3만원대', u:'와인' }
  ],
  flute: [
    { k:'set', nm:'샴페인 플루트잔 2개 세트', kw:'샴페인 플루트잔 2개',
      why:'좁고 긴 잔이 기포를 오래 살립니다. 스파클링·크레망의 기본.', p:'1~2만원대', u:'플루트' },
    /* v4.9.6 보강 — 플루트를 쓰는 잔(스파클링·크레망)이 늘어 추천이 1개뿐이던 flute에 선물용 1개 추가 */
    { k:'crystal', nm:'크리스털 샴페인 플루트잔 2P (선물용)', kw:'크리스털 샴페인 플루트잔',
      why:'얇은 림과 긴 스템의 크리스털 한 쌍 — 기포가 오래 살고 선물 상자에 담기 좋습니다.', p:'2~3만원대', u:'플루트' }
  ],
  shot: [
    { k:'set', nm:'샷잔 2개 세트', kw:'샷잔 세트',
      why:'작고 두꺼운 잔에 따라 한 모금. 증류식 소주·위스키 샷의 기본.', p:'1만원대', u:'샷' },
    /* v4.9.10 보강 — 샷 잔을 쓰는 처방(위스키 샷·증류식 소주)이 2종인데 추천이 1개뿐이어서 선물용 1개 추가 */
    { k:'crystal', nm:'크리스털 샷잔 2P (선물용)', kw:'크리스털 샷잔',
      why:'두툼한 바닥과 얇은 림의 크리스털 샷잔 한 쌍 — 증류식 소주를 선물할 때 격식이 살아납니다.', p:'1~2만원대', u:'샷' }
  ],
  mug: [
    { k:'set', nm:'머그컵 2개 세트', kw:'머그컵 2개 세트',
      why:'핫토디·뱅쇼 같은 따뜻한 잔을 담기 좋은 머그 한 쌍.', p:'1~2만원대', u:'머그' },
    { k:'copper', nm:'구리 머그컵 (모스코 뮬)', kw:'구리 머그컵',
      why:'차갑게 식은 구리 잔이 모스코 뮬의 진저비어를 끝까지 차갑게 지켜 줍니다.', p:'1~2만원대', u:'머그' }
  ],
  sake: [
    { k:'set', nm:'사케잔 2개 세트', kw:'사케잔 세트',
      why:'향을 모으는 작은 잔 한 쌍. 청주·사케는 작게 따를 때 가장 맑습니다.', p:'1~2만원대', u:'사케' },
    /* v4.8.1 보강 — 청주·사케 3종이 쓰는 잔인데 추천이 1개뿐이어서 주전자(도쿠리) 동반 세트 1개 추가 */
    { k:'tokkuri', nm:'도쿠리·사케잔 세트 (주전자 포함)', kw:'도쿠리 사케잔 세트',
      why:'청주를 옮겨 담는 작은 주전자와 잔이 함께 있는 세트. 손님 상에 올리기 좋습니다.', p:'2~3만원대', u:'사케' }
  ],
  bowl: [
    { k:'set', nm:'막걸리 주전자·잔 세트', kw:'막걸리 주전자 세트',
      why:'막걸리를 옮겨 담는 주전자와 사발 한 쌍 — 여럿이 나눌 때 좋습니다.', p:'1~2만원대', u:'사발' },
    /* v4.9.12 보강 — 사발(bowl) 잔을 쓰는 처방이 1종인데 추천이 1개뿐이어서 사발잔 세트 1개 추가 */
    { k:'set', nm:'막걸리 사발잔 2P 세트', kw:'막걸리 사발잔 세트',
      why:'두툼한 사발잔 한 쌍 — 막걸리를 처음 집에서 즐길 때 가장 무난한 기본 세트입니다.', p:'1~2만원대', u:'사발' }
  ]
};

/* ---------- ② 전통주 온라인 판매 링크 (술담화 · 제휴링크 아님) ---------- */
const TL_SHOP = {
  /* v4.8 신주 6종 — 실제 상품 상세 URL(HTTP 200 확인) */
  'moonbae-sour': {
    nm:'문배술 25% (375ml × 3병)', meta:'증류식 소주 · 25도 · 국산 메조·찰수수', price:'33,000원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/1055',
    why:'돌배꽃 향이 사워의 레몬·꿀과 가장 잘 맞는 25도 증류식 소주.'
  },
  'bokbunja-spritz': {
    nm:'선운 복분자주 (375ml)', meta:'과실주 · 13도 · 전북 고창', price:'7,800원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/1556',
    why:'토굴에서 숙성한 복분자주 — 스프리츠의 붉은 산미를 그대로 받쳐 줍니다.'
  },
  'seoul-night-tonic': {
    nm:'서울의 밤 25% (375ml)', meta:'리큐르 · 25도 · 황매실 + 노간주', price:'7,900원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/70',
    why:'황매실 증류에 노간주를 더한 한국식 진 — 토닉과 만나면 진 토닉 자리 그대로.'
  },
  'igangju-highball': {
    nm:'이강주 25% (375ml)', meta:'리큐르 · 25도 · 배·생강·계피·꿀', price:'13,000원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/1250',
    why:'배와 꿀의 단맛, 생강·계피의 향 — 탄산을 만나면 향이 먼저 올라옵니다.'
  },
  'jeju-misang-tonic': {
    nm:'미상 25% (350ml)', meta:'증류주 · 25도 · 제주 감귤', price:'13,000원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/327',
    why:'제주 감귤을 두 번 증류한 25도 — 토닉의 기포와 감귤 향이 겹칩니다.'
  },
  'gosori-fizz': {
    nm:'고소리술 29% (375ml)', meta:'증류식 소주 · 29도 · 제주 좁쌀', price:'27,000원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/125',
    why:'좁쌀을 고소리에 내린 제주 3대 소주 — 레몬·꿀과 만나 피즈가 됩니다.'
  },
  /* v4.8.1 신주 — 솔송주 (술담화 상품 상세 HTTP 200 확인 · 13도 살균약주 375ml · 경남 함양 송순) */
  'solsongju-tonic': {
    nm:'솔송주 13% (375ml)', meta:'살균약주 · 13도 · 경남 함양 송순', price:'11,000원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/93',
    why:'솔잎과 송순을 살짝 쪄 빚은 13도 약주 — 은은한 솔향과 드라이한 끝맛이 토닉과 잘 맞습니다.'
  },
  /* v4.9.6 신주 — 고흥 유자주 (술담화 상품 상세 web_fetch 내용 확인 · 12도 살균약주 500ml · 전남 고흥 · 기존 'yuja-wine' 검증 URL 재사용) */
  'yuja-toddy': {
    nm:'고흥 유자주 12% (500ml)', meta:'살균약주 · 12도 · 전남 고흥', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/1468',
    why:'고흥 유자 생과가 듬뿍 들어간 약주 — 뜨거운 물과 꿀을 만나면 유자차처럼 향이 열립니다.'
  },
  /* v4.9.6 신주 — 장수 오미자주 (술담화 상품 상세 web_fetch 내용 확인 · 16.5도 과실주 360ml) */
  'omija-spritz': {
    nm:'장수 오미자주 (360ml)', meta:'과실주 · 16.5도 · 3년 숙성 오미자 와인', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/1196',
    why:'3년 숙성한 오미자 와인에 주정을 더한 16.5도 과실주 — 새콤달콤한 다섯 맛이 기포와 잘 어울립니다.'
  },
  /* v4.9.7 신주 — 청주 하이볼 (술담화 청주 카테고리 링크 HTTP 200 확인 · 기존 'cheongju' 검증 URL 재사용) */
  'cheongju-highball': {
    nm:'청주 (약주)', meta:'약주 · 12~14도', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/listing/chungju',
    why:'술담화 청주 카테고리에서 오늘 하이볼에 부을 맑은 약주 한 병을 골라 보세요.'
  },
  /* v4.9.10 신주 — 매실주 토닉 (술담화 상품 상세 detail/77 HTTP 200 확인 · 기존 'maesil-wine' 검증 URL 재사용) */
  'maesil-tonic': {
    nm:'매실원주 (375ml)', meta:'리큐르 · 13도 · 황매실 100%', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/77',
    why:'황매실을 급속 동결해 1~5년 숙성한 13도 매실주 — 토닉의 기포와 만나면 새콤한 산미가 맑게 올라옵니다.'
  },
  /* v4.9.12 신주 — 복분자주 토닉 (술담화 상품 상세 detail/1556 web_fetch 내용 확인 + curl HTTP 200 · 기존 'bokbunja-spritz' 검증 URL 재사용 · 선운 복분자주 13도 375ml · 가격 표기는 신규 항목 규칙대로 생략) */
  'bokbunja-tonic': {
    nm:'선운 복분자주 (375ml)', meta:'과실주 · 13도 · 전북 고창', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/1556',
    why:'토굴에서 발효·숙성한 13도 복분자주 — 진한 복분자 향과 은은한 산미가 토닉의 기포와 만나 가볍게 열립니다.'
  },
  /* v4.9.15 신주 2종 — 생강 꿀 청주 핫토디 · 모과 청주 토닉 (술담화 청주 카테고리 listing/chungju HTTP 200 확인 · 기존 'cheongju' 검증 URL 재사용 · 가격 표기는 신규 항목 규칙대로 생략) */
  'ginger-honey-cheongju-toddy': {
    nm:'청주 (약주)', meta:'약주 · 12~14도', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/listing/chungju',
    why:'술담화 청주 카테고리에서 오늘 뜨거운 물에 풀 맑은 약주 한 병을 골라 보세요.'
  },
  'mogwa-cheongju-tonic': {
    nm:'청주 (약주)', meta:'약주 · 12~14도', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/listing/chungju',
    why:'술담화 청주 카테고리에서 모과청과 기포를 받쳐 줄 맑은 약주 한 병을 골라 보세요.'
  },
  /* 기존 전통주 5종 */
  'cheongju': {
    nm:'청주 (약주)', meta:'약주 · 12~14도', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/listing/chungju',
    why:'술담화 청주 카테고리에서 오늘 마시기 좋은 한 병을 골라 보세요.'
  },
  'makgeolli': {
    nm:'막걸리 (탁주)', meta:'탁주 · 6도 안팎', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/listing/takju',
    why:'술담화 탁주 카테고리에서 생막걸리·살균막걸리를 골라 보세요.'
  },
  'distilled-soju': {
    nm:'증류식 소주', meta:'증류식 소주 · 25~40도', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/listing/soju',
    why:'술담화 소주 카테고리에서 증류식 소주를 골라 보세요.'
  },
  'maesil-wine': {
    nm:'매실원주 (375ml)', meta:'리큐르 · 13도 · 황매실 100%', price:'6,200원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/77',
    why:'황매실을 급속 동결해 1~5년 숙성한 매실주 — 매실주 한 잔의 가장 무난한 선택.'
  },
  'yuja-wine': {
    nm:'고흥 유자주 12% (500ml)', meta:'약주 · 12도 · 전남 고흥', price:'15,000원', mall:'술담화',
    url:'https://www.sooldamhwa.com/damhwaMarket/detail/1468',
    why:'고흥 유자 생과가 듬뿍 들어간 약주 — 유자주 특유의 상큼한 산미가 그대로.'
  }
};
