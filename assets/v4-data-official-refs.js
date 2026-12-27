/* ============================================================
   주모댕이 v4.6.3 — 대표 주종 공식 정보·브랜드 참고 링크
   ※ 실제 HTTP 200(협회·기관·브랜드 공식 페이지, thesool.com은 브라우저 로드 확인)만 수록
   ※ 온라인 위스키·양주 구매 링크 없음(주세법상 온라인 구매는 전통주만 합법 — 재료/시럽/글래스 제휴만 유지)
   ※ AI 이미지 생성 0건 · 생년월일·질문 원문 전송 0건(클릭 시 주종 코드만 전송)
   ============================================================ */
const OFFICIAL_REFS = {
  /* 1) 대표 주종·브랜드별 공식 정보 (검증 URL) */
  drinks: {
    /* 위스키 */
    'irish-whiskey':      { label:'아이리시 위스키 협회', url:'https://www.irishwhiskeyassociation.ie/' },
    'peat-singlemalt':    { label:'스카치 위스키 협회', url:'https://scotch-whisky.org.uk/' },
    'sherry-cask-malt':   { label:'스카치 위스키 협회', url:'https://scotch-whisky.org.uk/' },
    'bourbon-rocks':      { label:'켄터키 버번 협회', url:'https://kybourbon.com/' },
    'bourbon-highball':   { label:'켄터키 버번 협회', url:'https://kybourbon.com/' },
    'rye-whisky':         { label:'미국 증류주 협회(DISCUS)', url:'https://distilledspirits.org/' },
    'japanese-highball':  { label:'JSLMA 일본 위스키 기준', url:'https://www.yoshu.or.jp/en/pages/150/' },
    'mizuwari':           { label:'JSLMA 일본 위스키 기준', url:'https://www.yoshu.or.jp/en/pages/150/' },

    /* 진 */
    'gin-tonic':          { label:'진 길드(Gin Guild)', url:'https://www.theginguild.com/' },
    'gin-sour':           { label:'진 길드(Gin Guild)', url:'https://www.theginguild.com/' },

    /* 와인 */
    'sparkling':          { label:'샴페인 위원회', url:'https://www.champagne.fr/en' },
    'malbec':             { label:'아르헨티나 와인 협회', url:'https://winesofargentina.org/' },

    /* 사케 */
    'junmai-daiginjo':    { label:'일본주조조합중앙회', url:'https://www.japansake.or.jp/' },
    'ginjo':              { label:'일본주조조합중앙회', url:'https://www.japansake.or.jp/' },

    /* 클래식 칵테일 — IBA(International Bartenders Association) 공식 레시피 */
    'paloma':             { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/paloma/' },
    'mojito':             { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/mojito/' },
    'daiquiri':           { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/daiquiri/' },
    'dry-martini':        { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/dry-martini/' },
    'aperol-spritz':      { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/spritz/' },
    'sidecar':            { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/sidecar/' },
    'negroni':            { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/negroni/' },
    'mint-julep':         { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/mint-julep/' },
    'old-fashioned':      { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/old-fashioned/' },
    'espresso-martini':   { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/espresso-martini/' },
    'whisky-sour':        { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/whiskey-sour/' },
    'americano':          { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/americano/' },
    'manhattan':          { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/manhattan/' },
    'penicillin':         { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/penicillin/' },
    'cosmopolitan':       { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/cosmopolitan/' },
    'margarita':          { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/margarita/' },
    'moscow-mule':        { label:'IBA 공식 레시피', url:'https://iba-world.com/iba-cocktail/moscow-mule/' },

    /* 계절 */
    'vin-chaud':          { label:'국제포도·포도주기구(OIV)', url:'https://www.oiv.int/' },
    'hot-toddy':          { label:'켄터키 버번 협회', url:'https://kybourbon.com/' }
  },
  /* 2) 나머지는 카테고리 대표 공식 협회·기관 링크 폴백 (무알콜은 대표 협회 없음 → 미표시) */
  cats: {
    '칵테일': { label:'IBA 공식 칵테일', url:'https://iba-world.com/cocktails/all-cocktails/' },
    '위스키': { label:'스카치 위스키 협회', url:'https://scotch-whisky.org.uk/' },
    '와인':   { label:'국제포도·포도주기구(OIV)', url:'https://www.oiv.int/' },
    '사케':   { label:'일본주조조합중앙회', url:'https://www.japansake.or.jp/' },
    '전통주': { label:'더술닷컴(농식품부·aT)', url:'https://www.thesool.com/' },
    '계절':   { label:'IBA 공식 칵테일', url:'https://iba-world.com/cocktails/all-cocktails/' }
  }
};
function officialRefFor(drink){
  if(!drink) return null;
  return OFFICIAL_REFS.drinks[drink.id] || OFFICIAL_REFS.cats[drink.cat] || null;
}
