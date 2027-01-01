/* ============================================================
   주모댕이 v4.9.14 — 시크릿 바 (990원 체험권 · 입장 코드 해제)
   ------------------------------------------------------------
   · 첫 화면(생년월일 입력 전) : 시크릿 바 990원 진입 배너 상시 노출
        한 줄 가치 제안 + [리틀리에서 990원 체험권 받기 →] + [입장 코드 입력]
        (해제된 기기에서는 "✓ 시크릿 바 열림 · 2027 연간운세 포함" + [열어보기])
   · 무료 사용자 : 잠금 미리보기 카드(블러 티저)
        [리틀리에서 990원 체험권 받기] + [입장 코드 입력]
   · 2027 연간운세(신년운세 결과) : 상단 한 줄 핵심 티저·키워드만 무료,
        본론은 잠금 상태에서 블러 미리보기 + 잠금 카드 (해제 시 전체 공개)
   · 입장 코드 해제 후 (이 기기 localStorage 유지)
        ① 2027 연간운세 본론 (총운·5개 분야 처방·오행·월별·사분기·행운의 한 잔)
        ② 2027 열두 달 상세 운세 & 월별 행동 처방 (1~12월)
        ③ 내 사주 맞춤 1년 시크릿 칵테일 코스 (계절 4잔 + 무알콜 4잔)
        ④ 타로 × 사주 종합 결론 + 저장용 1080×1920 시크릿 카드
   · 데이터 출처 : nyAnalyze() · DRINKS(84종) · TAROT_ARCANA(메이저 22장)
   · 개인정보 : 수집·전송 0건. 입장 코드는 SHA-256 해시와만 비교한다.
   · 한계 : GitHub Pages 정적 웹이라 코드가 소스에 해시로 들어간다.
            초기 검증용이며, 결제가 커지면 서버 검증(1회용 코드)으로 전환 권장.
   · GA4 익명 이벤트 : saju_990_buy_click / saju_990_unlock / saju_990_card_save
     (코드·생년월일·질문은 전송하지 않는다)
   ============================================================ */
var SB = {
  VERSION: '4.9.14',
  VARIANT: 'a1',
  /* 리틀리 990원 상품 직통 URL (2027-01-01 등록·공개: litt.ly/issue_puppy/sale/onkJf0F) */
  BUY_URL: 'https://litt.ly/issue_puppy/sale/onkJf0F',
  LS_KEY: 'jumodangi_secret_bar_v1',
  /* 입장 코드는 정규화(대문자·영숫자만) 후 SHA-256 해시로 비교한다. 평문은 소스에 없다. */
  CODES: [
    { h: 'cae2b89086580efef29bf969a6258725923abaa71b3954fe0072a7aa0fd3cb00', tag: '출시 기념 체험권' }
  ],
  unlocked: false,
  unlockedTag: '',
  modalBound: false
};

/* ---------- SHA-256 (Web Crypto · https/file 모두 지원) ---------- */
function sbNormCode(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
async function sbDigestHex(str) {
  if (typeof crypto !== 'undefined' && crypto.subtle && crypto.subtle.digest) {
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  throw new Error('webcrypto unavailable');
}
async function sbCheckCode(input) {
  var norm = sbNormCode(input);
  if (!norm) return null;
  var h;
  try { h = await sbDigestHex(norm); } catch (e) { return { error: 'unsupported' }; }
  for (var i = 0; i < SB.CODES.length; i++) { if (SB.CODES[i].h === h) return SB.CODES[i]; }
  return null;
}

/* ---------- 상태 ---------- */
function sbLoad() {
  try {
    var o = JSON.parse(localStorage.getItem(SB.LS_KEY) || 'null');
    if (o && o.v === 1 && o.h) {
      for (var i = 0; i < SB.CODES.length; i++) {
        if (SB.CODES[i].h === o.h) { SB.unlocked = true; SB.unlockedTag = SB.CODES[i].tag; return; }
      }
    }
  } catch (e) {}
  SB.unlocked = false; SB.unlockedTag = '';
}
function sbSave(codeObj) {
  try { localStorage.setItem(SB.LS_KEY, JSON.stringify({ v: 1, h: codeObj.h, ts: Date.now() })); } catch (e) {}
  SB.unlocked = true; SB.unlockedTag = codeObj.tag || '';
}
function sbLock() {
  try { localStorage.removeItem(SB.LS_KEY); } catch (e) {}
  SB.unlocked = false; SB.unlockedTag = '';
}
function sbTrack(name, params) {
  try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) {}
}

/* ============================================================
   콘텐츠 생성 (결정론적 · 생년월일시 + 2027 데이터)
   ============================================================ */
var SB_SEASON_EL = {
  mok: { season: '봄', title: '씨앗을 심는 달', act: '새로 배우는 것 하나를 정해 주 1회 30분씩 이어 가세요.' },
  hwa: { season: '여름', title: '불을 밝히는 달', act: '발표·글쓰기처럼 내 이름을 걸고 드러내는 자리를 한 번 만들어 보세요.' },
  to: { season: '간절기', title: '중심을 다지는 달', act: '수면·식사 시간을 30분 단위로 고정하고, 돈과 물건의 자리를 한 번 정리하세요.' },
  geum: { season: '가을', title: '결실을 고르는 달', act: '안 쓰는 구독·지출을 하나 끊고, 마감이 있는 일 하나를 끝까지 지켜 보세요.' },
  su: { season: '겨울', title: '물을 채우는 달', act: '잠 7시간·물 1.5L·15분 산책을 먼저 챙기고, 생각은 밤 대신 아침에 적으세요.' }
};
var SB_MONTH_TG = {
  '비견': '내 페이스 회복', '겁재': '경쟁·지출 관리', '식신': '표현·생산', '상관': '재능 발산·말조심',
  '편재': '뜻밖의 기회·지출', '정재': '꾸준한 수입·현실 점검', '편관': '책임·압박 다루기', '정관': '공식·승진 준비',
  '편인': '탐구·휴식', '정인': '배움·문서·도움'
};
var SB_MONTH_WATCH = {
  yukhap: '일이 잘 풀리는 만큼 약속이 겹치기 쉬워요. 캘린더를 먼저 확인하고 승낙하세요.',
  chung: '일정·교통에 변수가 생기기 쉬워요. 중요한 약속은 10분 여유를 두고, 큰 지출은 하루 재워 결정하세요.',
  hyeong: '가까운 사이일수록 말이 앞서기 쉬워요. 서운함은 그날 안에 짧게 말로 꺼내세요.',
  samhap: '여럿이 모여 힘이 커지는 달이에요. 의견 차이는 한 사람씩 돌아가며 말해 좁히세요.',
  same: '같은 생각이 반복돼 제자리처럼 느껴질 수 있어요. 순서 하나를 바꿔 보세요.',
  none: '특별한 충돌은 적지만 계획만 늘리기 쉬워요. 이번 달에 끝낼 것 하나만 정하세요.'
};
var SB_REL_KR = { yukhap: '육합', chung: '충', hyeong: '형', samhap: '삼합', same: '겹침', none: '무난' };

function sbPickDrink(axis, wantNA, seed, rot) {
  var pool = DRINKS.filter(function (d) { return d.axis === axis && isNA(d) === wantNA; });
  if (!pool.length) pool = DRINKS.filter(function (d) { return isNA(d) === wantNA; });
  if (!pool.length) pool = DRINKS.slice();
  var sorted = pool.slice().sort(function (a, b) {
    return (hashStr(seed + '|' + a.id) % 997) - (hashStr(seed + '|' + b.id) % 997);
  });
  return sorted[(rot || 0) % sorted.length];
}

function sbMonths(res, inp) {
  var out = [];
  var bseed = 'sbmo|' + inp.y + '-' + inp.m + '-' + inp.d + '|' + (inp.h || '');
  for (var m = 1; m <= 12; m++) {
    var mp = nyMonthPillar(2027, m);
    var row = res.months[m - 1];
    var el = JI_EL[mp.mj];
    var tgM = nyTenGod(res.p.dg, mp.mg);
    var se = SB_SEASON_EL[el];
    var tone = row.tone;
    var tgPhrase = SB_MONTH_TG[tgM] || '';
    var title = tone === 'best' ? ('활짝 트는 ' + se.season + ' · ' + tgPhrase)
      : tone === 'caution' ? ('쉬어 가는 ' + se.season + ' · ' + tgPhrase)
      : (se.title + ' · ' + tgPhrase);
    var badge = tone === 'best' ? '활짝' : tone === 'caution' ? '주의' : '순항';
    var watch = SB_MONTH_WATCH[row.kw] || SB_MONTH_WATCH.none;
    if (tone === 'caution') watch += ' 이 달은 큰 계약·큰 지출을 서두르지 마세요.';
    if (tone === 'best') watch += ' 흐름이 좋을수록 과욕은 금물 — 벌인 일은 하나만 남기세요.';
    var todo = se.act + ' 보완 기운 ' + res.needInfo.kr + ': ' + res.needInfo.cardTip + '.';
    var alc = sbPickDrink(el, false, bseed + '|' + m + '|a', m);
    var na = sbPickDrink(el, true, bseed + '|' + m + '|n', m);
    out.push({
      m: m, score: row.score, tone: tone, badge: badge, title: title,
      ganji: GAN[mp.mg] + JI[mp.mj], ganjiKr: GAN_KR[mp.mg] + JI_KR[mp.mj],
      tg: tgM, tgPhrase: SB_MONTH_TG[tgM] || '',
      el: el, season: se.season, kw: row.kw, kwKr: SB_REL_KR[row.kw] || '무난',
      watch: watch, todo: todo, alc: alc, na: na
    });
  }
  return out;
}

var SB_COURSE = [
  { en: 'SPRING', ko: '봄', months: '3–5월', el: 'mok', title: '봄의 첫 잔', line: '새로 시작하는 기획의 계절' },
  { en: 'SUMMER', ko: '여름', months: '6–8월', el: 'hwa', title: '여름의 한 잔', line: '열기를 나누는 자리의 계절' },
  { en: 'AUTUMN', ko: '가을', months: '9–11월', el: 'geum', title: '가을의 한 잔', line: '수확을 고르는 정리의 계절' },
  { en: 'WINTER', ko: '겨울', months: '12–2월', el: 'su', title: '겨울의 한 잔', line: '쉬어 가며 채우는 휴식의 계절' }
];
function sbCourse(res, inp) {
  return SB_COURSE.map(function (c) {
    var seed = 'sbc|' + inp.y + '-' + inp.m + '-' + inp.d + '|' + (inp.h || '') + '|' + c.el;
    var alc = sbPickDrink(c.el, false, seed + '|a');
    var na = sbPickDrink(c.el, true, seed + '|n');
    var why = c.line + '. ' + ELEM[c.el].kr + '(' + ELEM[c.el].han + ') 기운을 빌려 2027년의 보완 기운 '
      + res.needInfo.kr + '(' + res.needInfo.han + ')을 채워요. ' + alc.tag;
    return { c: c, alc: alc, na: na, why: why };
  });
}

function sbArcana(res, inp) {
  var major = TAROT_ARCANA.filter(function (c) { return c.arcana === 'major'; });
  var seed = hashStr('secret221|' + inp.y + '-' + inp.m + '-' + inp.d + '|' + (inp.h || '') + '|' + res.need);
  var card = major[seed % major.length];
  var rev = (hashStr(seed + '|rev') % 100) < 35;
  var kw = rev ? ((card.rev && card.rev.kw) || card.kw) : card.kw;
  var line = rev ? card.rev.daily : card.daily;
  return { card: card, rev: rev, kw: kw, line: line };
}

function sbTodayTarot() {
  try {
    if (typeof TAROT !== 'undefined' && TAROT.result && TAROT.result.cards && TAROT.result.cards.length) {
      var rs = TAROT.result;
      var names = rs.cards.map(function (c, i) { return c.kr + ((rs.revs && rs.revs[i]) ? ' 역방향' : ''); });
      var topic = rs.topic ? (rs.topic.label || '') : '';
      return { names: names, topic: topic };
    }
  } catch (e) {}
  return null;
}

function sbConclusion(res, arc) {
  var word = arc.card.kr;
  var line = '2027년의 당신은 ' + res.tgName + '의 해 — ' + res.tg.headline + '. ' + res.tg.core
    + ' 올해 ' + res.needInfo.kr + '(' + res.needInfo.han + ')이 ' + res.projPct[res.need] + '%로 가장 얇으니, ' + res.needInfo.tip
    + ' 아르카나 \'' + word + '\'' + (arc.rev ? '(역방향)' : '') + josa(word, '은/는') + ' \'' + arc.kw.join('·') + '\'의 언어로 이렇게 말합니다 — ' + arc.line;
  var one = '2027 한 줄 처방: ' + res.needInfo.cardTip + josa(res.needInfo.cardTip, '을/를') + ' 루틴으로 만들고, '
    + res.tg.kw[0] + '·' + res.tg.kw[1] + '을 한 달에 한 번 점검하세요.';
  return { line: line, one: one };
}

function sbBuild(inp, focus) {
  var q = { y: +inp.y, m: +inp.m, d: +inp.d, h: (inp.h === '' || inp.h === null || inp.h === undefined) ? '' : inp.h, focus: focus || 'all' };
  var res = nyAnalyze(q);
  var months = sbMonths(res, q);
  var course = sbCourse(res, q);
  var arc = sbArcana(res, q);
  var concl = sbConclusion(res, arc);
  return { q: q, res: res, months: months, course: course, arc: arc, concl: concl };
}

/* ============================================================
   HTML — 잠금 카드 / 열린 리포트
   ============================================================ */
var SB_TEASER = [
  ['01', 'MONTHS', '2027 열두 달 상세 운세', '월별 키워드 · 주의할 일 · 실천 처방', '3월은 흐름을 타는 달, 새 계약은 하나만 …'],
  ['02', 'COURSE', '1년 시크릿 칵테일 코스', '계절 4잔 + 무알콜 4잔 페어링', '봄의 첫 잔은 유자 향으로 시작해 …'],
  ['03', 'ARCANA', '타로 × 사주 종합 결론', '2027 시크릿 아르카나 · 1080×1920 카드', '당신의 2027을 관통하는 카드는 …']
];
var SB_MON_EN = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
var SB_ICON_LOCK = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><rect x="5.2" y="10.4" width="13.6" height="9.8" rx="1.2" stroke="currentColor" stroke-width="1.5"/><path d="M8.4 10.4V7.6a3.6 3.6 0 017.2 0v2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="15.3" r="1.35" fill="currentColor"/><path d="M12 16.4v1.7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
var SB_ICON_KEY = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true"><circle cx="8" cy="14.5" r="3.4" stroke="currentColor" stroke-width="1.5"/><path d="M10.6 12.1l7.6-7.6M15.2 7.5l2.3 2.3M17.6 5.1l1.9 1.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function sbLockHTML(src) {
  var tz = SB_TEASER.map(function (t) {
    return '<div class="sb-tz"><span class="sb-tz-n"><b>' + t[0] + '</b><i>' + t[1] + '</i></span>'
      + '<div class="sb-tz-tx"><b>' + t[2] + '</b><i>' + t[3] + '</i>'
      + '<span class="sb-blur">' + t[4] + '</span></div></div>';
  }).join('');
  return '<aside class="sb-card sb-lock" data-sb-type="' + src + '" aria-label="주모댕이 사주바 시크릿 바 990원 체험권 안내">'
    + '<div class="sb-card-in">'
    + '<div class="sb-lat" aria-hidden="true"></div>'
    + '<div class="sb-k"><span class="sb-k-seal" aria-hidden="true">酒</span><span>SECRET BAR</span><span class="sb-k-line" aria-hidden="true"></span><span class="sb-pill">PREMIUM · 990</span></div>'
    + '<h3 class="sb-t">주모댕이 사주바 <em>시크릿 바</em></h3>'
    + '<p class="sb-t-en">SAJU BAR · 2027 丁未年 · SECRET EDITION</p>'
    + '<p class="sb-sub">990원 체험권 · 입장 코드를 넣으면 열리는 <b>2027 심화 리포트</b></p>'
    + '<div class="sb-teaser" aria-hidden="true">' + tz + '<div class="sb-lockmask"><span>' + SB_ICON_LOCK + '</span></div></div>'
    + '<a class="sb-buy" data-sb-buy href="' + SB.BUY_URL + '" target="_blank" rel="noopener"><span>리틀리에서 990원 체험권 받기</span><i aria-hidden="true">→</i></a>'
    + '<button class="sb-codebtn" type="button" data-sb-open>' + SB_ICON_KEY + '<span>입장 코드 입력</span></button>'
    + '<p class="sb-note">결제 완료 안내에 입장 코드가 담겨 있어요 · 한 번 입력하면 이 기기에 계속 열려요.</p>'
    + '</div></aside>';
}

/* ---------- 첫 화면(생년월일 입력 전) 진입 배너 ---------- */
function sbIntroHTML() {
  if (SB.unlocked) {
    return '<aside class="sb-intro sb-intro-open" data-sb-intro="open" aria-label="시크릿 바 열림 — 2027 연간운세 포함">'
      + '<div class="sb-intro-in">'
      + '<div class="sb-lat" aria-hidden="true"></div>'
      + '<div class="sb-intro-k"><span class="sb-k-seal" aria-hidden="true">酒</span><span>SECRET BAR</span><span class="sb-k-line" aria-hidden="true"></span><span class="sb-pill on">OPEN ✓</span></div>'
      + '<p class="sb-intro-t sb-intro-open-t"><b>✓ 시크릿 바 열림</b> · <em>2027 연간운세</em> 포함</p>'
      + '<button class="sb-intro-buy" type="button" data-sb-goto-ny><span>열어보기</span><i aria-hidden="true">→</i></button>'
      + '</div></aside>';
  }
  return '<aside class="sb-intro" data-sb-intro="lock" aria-label="시크릿 바 990원 체험권 안내">'
    + '<div class="sb-intro-in">'
    + '<div class="sb-lat" aria-hidden="true"></div>'
    + '<div class="sb-intro-k"><span class="sb-k-seal" aria-hidden="true">酒</span><span>SECRET BAR</span><span class="sb-k-line" aria-hidden="true"></span><span class="sb-pill">2027 · 990</span></div>'
    + '<p class="sb-intro-t">990원으로 <em>2027 연간운세</em> · 열두 달 상세 · 계절 코스 · 타로 종합 열기</p>'
    + '<a class="sb-intro-buy" data-sb-buy href="' + SB.BUY_URL + '" target="_blank" rel="noopener"><span>리틀리에서 990원 체험권 받기</span><i aria-hidden="true">→</i></a>'
    + '<button class="sb-intro-code" type="button" data-sb-open>' + SB_ICON_KEY + '<span>입장 코드 입력</span></button>'
    + '</div></aside>';
}

function sbMonthCardHTML(mo) {
  var cls = 'sb-mo' + (mo.tone === 'best' ? ' tone-best' : mo.tone === 'caution' ? ' tone-caution' : '');
  var mm = pad(mo.m);
  return '<article class="' + cls + '" data-sb-month="' + mo.m + '">'
    + '<div class="sb-mo-h"><span class="sb-mo-num"><b>' + mm + '</b><small>' + SB_MON_EN[mo.m - 1] + '</small></span>'
    + '<div class="sb-mo-tt"><b>' + mo.m + '월 · ' + mo.ganjiKr + '월 <small>' + mo.ganji + ' · ' + esc(mo.tg) + '</small></b><small>' + esc(mo.title) + '</small></div>'
    + '<div class="sb-mo-side"><span class="sb-mo-score">' + mo.score + '<small>점</small></span><span class="sb-mo-badge">' + mo.badge + '</span></div></div>'
    + '<div class="sb-mo-bar"><i style="width:' + mo.score + '%"></i></div>'
    + '<p class="sb-mo-kw">#' + esc(mo.tgPhrase.replace(/[·\s]/g, '_')) + ' #' + mo.season + '기운 #' + mo.kwKr + '</p>'
    + '<div class="sb-mo-row watch"><span class="tag">주의</span><p>' + esc(mo.watch) + '</p></div>'
    + '<div class="sb-mo-row todo"><span class="tag">실천</span><p>' + esc(mo.todo) + '</p></div>'
    + '<div class="sb-mo-pour"><span class="a"><em>한 잔</em><b>' + esc(mo.alc.name) + '</b><i>' + esc(mo.alc.abv) + '</i></span>'
    + '<span class="n"><em>무알콜</em><b>' + esc(mo.na.name) + '</b><i>' + esc(mo.na.abv) + '</i></span></div>'
    + '</article>';
}

function sbCourseHTML(co) {
  return co.map(function (x) {
    var d = x.alc, n = x.na;
    return '<article class="sb-course-it el-' + x.c.el + '">'
      + '<div class="sb-cu-h"><span class="s">' + x.c.en + '</span><b>' + x.c.title + '</b><small>' + x.c.ko + ' · ' + x.c.months + ' · ' + ELEM[x.c.el].han + '</small></div>'
      + '<div class="sb-cu-d"><span class="sb-cu-img"><img src="assets/' + d.img + '" alt="' + esc(d.name) + '" loading="lazy" onerror="this.style.visibility=\'hidden\'"></span>'
      + '<div class="nm"><b>' + esc(d.name) + '</b><small>' + esc(d.en) + ' · ' + esc(d.cat) + ' · ' + esc(d.abv) + ' · ' + esc(d.temp) + '</small></div></div>'
      + '<p class="sb-cu-why">' + esc(x.why) + '</p>'
      + '<div class="sb-cu-na"><span class="k">무알콜 대안</span> <b>' + esc(n.name) + '</b> <small>' + esc(n.abv) + ' · ' + esc(n.temp) + '</small></div>'
      + '</article>';
  }).join('');
}

function sbReportHTML(src, inp, focus) {
  var D;
  try { D = sbBuild(inp, focus); } catch (e) { try { console.error('[sb build]', e); } catch (_) {} return sbLockHTML(src); }
  var res = D.res, p = res.p;
  var ilju = GAN[p.dg] + JI[p.dj] + '일주';
  var best = res.bestMonths.slice().sort(function (a, b) { return a - b; });
  var caut = res.cautionMonths.slice().sort(function (a, b) { return a - b; });
  var tToday = (src === 'today') ? sbTodayTarot() : null;
  var tLine = '';
  if (tToday && tToday.names.length) {
    tLine = '<p class="sb-lead" style="margin-bottom:9px">오늘 뽑은 타로 <b>' + esc(tToday.names.join(' · ')) + '</b>'
      + (tToday.topic ? ' (' + esc(tToday.topic) + ')' : '') + ' — 이 결을 2027 아르카나와 겹쳐 읽었어요.</p>';
  }
  var arc = D.arc, card = arc.card;
  var monthsHTML = D.months.map(sbMonthCardHTML).join('');
  var bestTxt = best.map(function (m) { return m + '월'; }).join('·') || '—';
  var cautTxt = caut.map(function (m) { return m + '월'; }).join('·') || '—';
  var arcImg = 'assets/tarot/' + String(card.img || '').replace(/^assets\/tarot\//, '');
  return '<aside class="sb-card sb-open" data-sb-type="' + src + '" aria-label="주모댕이 사주바 시크릿 바 열림">'
    + '<div class="sb-card-in">'
    + '<div class="sb-lat" aria-hidden="true"></div>'
    + '<div class="sb-k"><span class="sb-k-seal" aria-hidden="true">酒</span><span>SECRET BAR · 990 PASS</span><span class="sb-k-line" aria-hidden="true"></span><span class="sb-pill on">OPEN ✓</span></div>'
    + '<h3 class="sb-t">주모댕이 사주바 <em>시크릿 바</em></h3>'
    + '<p class="sb-t-en">2027 丁未年 · SECRET REPORT</p>'
    + '<p class="sb-sub"><b>' + ilju + '</b> · ' + res.zodiac + '띠 · 2027 ' + esc(res.tgName) + '(' + res.tg.hanja + ')의 해 · 보완 기운 <b>' + res.needInfo.kr + '(' + res.needInfo.han + ') ' + res.projPct[res.need] + '%</b><br>입장 코드 해제됨 — 이 기기에 계속 열려 있어요.</p>'
    + '<div class="sb-openbody">'

    /* ① 12개월 */
    + '<section class="sb-sec" aria-label="2027 열두 달 상세 운세와 월별 행동 처방">'
    + '<div class="sb-sech"><span class="n">01</span><span class="rule" aria-hidden="true"></span><small>12 MONTHS</small></div>'
    + '<h4>2027 열두 달 운세 &amp; 월별 처방</h4>'
    + '<p class="sb-lead">가장 좋은 달 <b>' + bestTxt + '</b> · 조심할 달 <b>' + cautTxt + '</b> — 달마다 <b>주의</b>와 <b>실천</b>, 그리고 그 달에 어울리는 <b>한 잔</b>을 함께 담았어요.</p>'
    + '<div class="sb-mos" role="list">' + monthsHTML + '</div>'
    + '</section>'

    /* ② 4계절 코스 */
    + '<section class="sb-sec" aria-label="내 사주 맞춤 1년 시크릿 칵테일 코스">'
    + '<div class="sb-sech"><span class="n">02</span><span class="rule" aria-hidden="true"></span><small>SEASONAL COURSE</small></div>'
    + '<h4>1년 시크릿 칵테일 코스</h4>'
    + '<p class="sb-lead">사계절의 기운(木·火·金·水)을 따라 <b>' + ilju + '</b>의 2027년을 네 잔으로 엮었어요. 각 계절마다 <b>무알콜 대안</b>도 한 잔씩 준비했어요.</p>'
    + '<div class="sb-course">' + sbCourseHTML(D.course) + '</div>'
    + '</section>'

    /* ③ 타로 × 사주 */
    + '<section class="sb-sec" aria-label="타로와 사주 종합 결론">'
    + '<div class="sb-sech"><span class="n">03</span><span class="rule" aria-hidden="true"></span><small>SECRET ARCANA</small></div>'
    + '<h4>타로 × 사주 종합 결론</h4>'
    + tLine
    + '<div class="sb-arc"><span class="sb-arc-img"><img src="' + arcImg + '" alt="' + esc(card.kr) + '" onerror="this.style.visibility=\'hidden\'"></span>'
    + '<div class="sb-arc-tx"><span class="sb-arc-k">2027 SECRET ARCANA · ' + (arc.rev ? '역방향' : '정방향') + '</span>'
    + '<h5>' + esc(card.roman) + ' · ' + esc(card.kr) + '<small>' + esc(card.en) + '</small></h5>'
    + '<span class="sb-arc-kw">#' + arc.kw.map(esc).join(' #') + '</span>'
    + '<p>' + esc(arc.line) + '</p></div></div>'
    + '<p class="sb-concl">' + esc(D.concl.line) + '<span class="line">' + esc(D.concl.one) + '</span></p>'
    + '<button class="sb-savebtn" type="button" data-sb-save="' + src + '"><span>1080×1920 시크릿 카드 저장 · 공유</span></button>'
    + '<p class="sb-savesub">2027 월별 흐름 · 4계절 칵테일 · 시크릿 아르카나를 한 장에 담았어요</p>'
    + '</section>'

    + '<p class="sb-foot">오락용 콘텐츠입니다 · 의학적·재무적 조언이 아닙니다 · 만 19세 이상<br>입장 코드 1개로 이 기기에 열림 · <button type="button" data-sb-lock>잠그기</button></p>'
    + '</div></div></aside>';
}

/* ============================================================
   1080×1920 시크릿 카드
   ============================================================ */
async function sbMakeCard(inp, focus) {
  var D = sbBuild(inp, focus);
  var res = D.res, p = res.p, arc = D.arc, card = arc.card;
  try {
    var sample = ((document.querySelector('.sb-open') || {}).innerText || '')
      + ' 2027 시크릿 리포트 주모댕이 사주바 체험권 월별 에너지 흐름 칵테일 코스 타로 사주 종합 결론 한 줄 처방 '
      + '0123456789 /100 점 · — | () % @ # : , . 월 일주 띠 의 해 보완 기운 총운 봄 여름 가을 겨울 SPRING SUMMER AUTUMN WINTER '
      + 'MONTHLY FLOW SEASONAL COURSE SECRET ARCANA SIMYA HANOK BAR PASS 오락용 콘텐츠입니다 의학적 재무적 조언이 아닙니다 만 19세 이상 '
      + '입장 코드 1개로 이 기기에 열림 결제 개인정보 수집 없음 무알콜 가장 좋은 달 조심할 달';
    await Promise.all([
      document.fonts.load('700 24px "Noto Serif KR"', sample),
      document.fonts.load('600 24px "Noto Serif KR"', sample),
      document.fonts.load('400 24px "Noto Serif KR"', sample),
      document.fonts.load('700 24px "Bodoni Moda"', sample),
      document.fonts.load('600 16px "Inter"', sample),
      document.fonts.load('500 16px "Inter"', sample),
      document.fonts.load('800 30px "Pretendard"', sample),
      document.fonts.load('400 18px "Pretendard"', sample)
    ]);
    await document.fonts.ready;
  } catch (e) {}
  var W = 1080, H = 1920, L = 92, R = W - 92;
  var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  var c = cv.getContext('2d');
  var SERIF = '"Noto Serif KR", "Gowun Batang", serif';
  var SANS = 'Pretendard, "Noto Sans KR", sans-serif';
  var NUM = '"Bodoni Moda", "Inter", serif';
  var COND = 'Inter, "Pretendard", sans-serif';
  var F = function (w, s, fam) { return w + ' ' + s + 'px ' + fam; };
  var bg = await loadImg('assets/bg-hanok-bar.webp');
  var tarotImg = await loadImg(card.img);
  var dogImg = await loadImg('assets/jumodangi-welcome.webp');

  /* ---------- background : obsidian lacquer + warm lantern glow ---------- */
  if (bg) drawCover(c, bg, 0, 0, W, H); else { c.fillStyle = '#0D0B09'; c.fillRect(0, 0, W, H); }
  var g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(10,8,6,.74)'); g.addColorStop(.26, 'rgba(10,8,6,.86)');
  g.addColorStop(.6, 'rgba(9,7,5,.93)'); g.addColorStop(1, 'rgba(7,5,4,.98)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  var rg = c.createRadialGradient(W / 2, 250, 40, W / 2, 250, 780);
  rg.addColorStop(0, 'rgba(212,150,70,.28)'); rg.addColorStop(.42, 'rgba(190,120,50,.09)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = rg; c.fillRect(0, 0, W, H);
  var vg = c.createRadialGradient(W / 2, H * .46, H * .30, W / 2, H * .46, H * .64);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.58)');
  c.fillStyle = vg; c.fillRect(0, 0, W, H);

  /* film grain (deterministic LCG) */
  (function () {
    var n = document.createElement('canvas'); n.width = n.height = 140;
    var nx = n.getContext('2d'); var id = nx.createImageData(140, 140); var s = 20261231;
    function rnd() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    for (var i = 0; i < id.data.length; i += 4) {
      var light = rnd() < .55; id.data[i] = id.data[i + 1] = id.data[i + 2] = light ? 235 : 0;
      id.data[i + 3] = Math.floor(rnd() * 22);
    }
    nx.putImageData(id, 0, 0);
    c.save(); c.fillStyle = c.createPattern(n, 'repeat'); c.globalAlpha = .5; c.fillRect(0, 0, W, H); c.restore();
  })();

  /* ---------- brass double frame + gold corner ornaments ---------- */
  function diamond(cx, cy, r, fill, stroke) {
    c.beginPath(); c.moveTo(cx, cy - r); c.lineTo(cx + r, cy); c.lineTo(cx, cy + r); c.lineTo(cx - r, cy); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.4; c.stroke(); }
  }
  c.strokeStyle = 'rgba(212,175,106,.58)'; c.lineWidth = 2; c.strokeRect(36, 36, W - 72, H - 72);
  c.strokeStyle = 'rgba(212,175,106,.20)'; c.lineWidth = 1.2; c.strokeRect(50, 50, W - 100, H - 100);
  c.strokeStyle = 'rgba(236,206,144,.95)'; c.lineWidth = 3.5;
  [[36, 36, 1, 1], [W - 36, 36, -1, 1], [36, H - 36, 1, -1], [W - 36, H - 36, -1, -1]].forEach(function (a) {
    var x = a[0], y = a[1], sx = a[2], sy = a[3];
    c.beginPath(); c.moveTo(x, y + sy * 54); c.lineTo(x, y); c.lineTo(x + sx * 54, y); c.stroke();
  });
  diamond(W / 2, 36, 9, '#0D0B09', '#D4AF6A');
  diamond(W / 2, H - 36, 9, '#0D0B09', '#D4AF6A');

  var audit = [], issues = [];
  function tx(txt, x, y, font, fill, align, track, maxW) {
    c.font = font; c.fillStyle = fill; c.textBaseline = 'alphabetic';
    var mm = font.match(/(\d+(?:\.\d+)?)px/);
    var size = mm ? parseFloat(mm[1]) : 20;
    var w;
    if (track) { letterSpaced(c, txt, x, y, track, align || 'center'); w = c.measureText(txt).width + track * Math.max(0, [].concat(Array.from(txt)).length - 1); }
    else { c.textAlign = align || 'center'; c.fillText(txt, x, y); w = c.measureText(txt).width; }
    var al = align || 'center';
    var l = al === 'center' ? x - w / 2 : (al === 'right' ? x - w : x);
    var r = l + w;
    var item = { txt: String(txt).slice(0, 44), left: +l.toFixed(1), right: +r.toFixed(1), top: +(y - size * 0.86).toFixed(1), bottom: +(y + size * 0.22).toFixed(1), size: size };
    if (l < 42 - 0.5 || r > W - 42 + 0.5) issues.push('x-margin: ' + item.txt + ' [' + item.left + '~' + item.right + ']');
    if (maxW && w > maxW + 0.6) issues.push('maxW: ' + item.txt + ' w=' + w.toFixed(1) + ' > ' + maxW);
    audit.push(item);
    return item;
  }
  function wrapped(txt, x, y, font, fill, maxW, lineH, maxLines, align) {
    c.font = font; c.textAlign = align || 'center';
    var lines = wrapLines(c, txt, maxW);
    var use = lines.slice(0, maxLines);
    use.forEach(function (ln, i) { tx(ln, x, y + i * lineH, font, fill, align || 'center', 0, maxW); });
    if (lines.length > maxLines) issues.push('lines-truncated: ' + String(txt).slice(0, 30));
    return { n: use.length, endY: y + (use.length - 1) * lineH };
  }
  function hair(y, x1, x2) {
    c.strokeStyle = 'rgba(212,175,106,.26)'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(x1 || 120, y); c.lineTo(x2 || W - 120, y); c.stroke();
  }
  function seal(cx, cy, r, lines) {
    c.save();
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2);
    var sg = c.createRadialGradient(cx - r * .3, cy - r * .4, 2, cx, cy, r);
    sg.addColorStop(0, '#261D13'); sg.addColorStop(1, '#0B0907');
    c.fillStyle = sg; c.fill();
    c.strokeStyle = 'rgba(212,175,106,.72)'; c.lineWidth = 1.8; c.stroke();
    c.beginPath(); c.arc(cx, cy, r - 6, 0, Math.PI * 2); c.strokeStyle = 'rgba(212,175,106,.30)'; c.lineWidth = 1; c.stroke();
    c.fillStyle = '#E8C988'; c.font = F(700, 15, SERIF); c.textAlign = 'center'; c.textBaseline = 'middle';
    for (var i = 0; i < lines.length; i++) c.fillText(lines[i], cx, cy + (i - (lines.length - 1) / 2) * 17 + 1);
    c.restore();
  }
  function secHead(num, title, en, y) {
    tx(num, L, y, F(700, 15, NUM), '#D4AF6A', 'left');
    tx(title, L + 32, y, F(700, 26, SERIF), '#F7EFDF', 'left', 0, 720);
    tx(en, R, y - 2, F(600, 11, COND), 'rgba(242,234,219,.5)', 'right', 2.4);
  }

  /* ---------- header ---------- */
  tx('SIMYA HANOK BAR · SECRET BAR', W / 2, 92, F(600, 14, COND), 'rgba(232,201,136,.88)', 'center', 5);
  c.strokeStyle = 'rgba(212,175,106,.45)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(W / 2 - 112, 116); c.lineTo(W / 2 - 16, 116); c.moveTo(W / 2 + 16, 116); c.lineTo(W / 2 + 112, 116); c.stroke();
  diamond(W / 2, 116, 5, '#D4AF6A', null);

  /* dog medallion (left) · seal (right) */
  if (dogImg) {
    c.save(); c.beginPath(); c.arc(130, 140, 40, 0, Math.PI * 2); c.clip();
    drawCover(c, dogImg, 90, 100, 80, 80); c.restore();
    c.strokeStyle = 'rgba(212,175,106,.8)'; c.lineWidth = 1.8; c.beginPath(); c.arc(130, 140, 40, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(212,175,106,.32)'; c.lineWidth = 1; c.beginPath(); c.arc(130, 140, 45, 0, Math.PI * 2); c.stroke();
  }
  seal(950, 140, 40, ['시크릿', '바']);

  var tg = c.createLinearGradient(0, 144, 0, 212);
  tg.addColorStop(0, '#FBF3DE'); tg.addColorStop(.4, '#F1DDAE'); tg.addColorStop(.75, '#D9B774'); tg.addColorStop(1, '#BE9455');
  tx('2027 시크릿 리포트', W / 2, 202, F(700, 58, SERIF), tg, 'center', 0, 860);
  tx('주모댕이 사주바 · 990원 체험권', W / 2, 244, F(500, 19, SANS), 'rgba(242,234,219,.76)', 'center', 0, 700);
  hair(272, 150, W - 150);

  /* ---------- pass line ---------- */
  var ilju = GAN[p.dg] + JI[p.dj] + '일주';
  tx(ilju + ' · ' + res.zodiac + '띠 · 2027 ' + res.tgName + '(' + res.tg.hanja + ')의 해', W / 2, 314, F(600, 22, SANS), '#F3ECDD', 'center', 0, 900);
  tx(res.tg.headline, W / 2, 352, F(600, 22, SERIF), '#E8C988', 'center', 0, 900);
  hair(380);

  /* ---------- total + 5 areas ---------- */
  tx(String(res.scores.total), 92, 470, F(700, 92, NUM), '#E8C988', 'left');
  tx('/100', 92 + c.measureText(String(res.scores.total)).width + 10, 470, F(600, 20, NUM), 'rgba(242,234,219,.52)', 'left');
  tx('2027 총운', 94, 508, F(600, 15, SANS), 'rgba(242,234,219,.64)', 'left', 0, 200);
  tx(res.totalTitle, 360, 432, F(600, 24, SERIF), '#F7EFDF', 'left', 0, 620);
  var areaX = 360, areaW = 126;
  NY_AREA_ORDER.forEach(function (k, i) {
    var a = res.areas.filter(function (x) { return x.key === k; })[0];
    if (!a) return;
    var x = areaX + i * areaW;
    tx(a.label, x, 474, F(500, 15, SANS), 'rgba(242,234,219,.56)', 'left');
    tx(String(a.score), x, 512, F(700, 30, NUM), a.score >= 70 ? '#E8C988' : '#F3ECDD', 'left');
  });
  hair(548);

  /* ---------- 01 monthly flow ---------- */
  secHead('01', '2027 월별 에너지 흐름', 'MONTHLY FLOW', 590);
  hair(610);
  var baseY = 806, maxH = 140, x0 = 104, x1 = W - 104, slot = (x1 - x0) / 12, bw = 30;
  D.months.forEach(function (mo, i) {
    var bx = x0 + slot * i + (slot - bw) / 2;
    var hh = Math.max(8, Math.round(mo.score / 100 * maxH));
    var bg2 = c.createLinearGradient(0, baseY - hh, 0, baseY);
    if (mo.tone === 'best') { bg2.addColorStop(0, '#F3DFB2'); bg2.addColorStop(1, 'rgba(212,175,106,.55)'); }
    else if (mo.tone === 'caution') { bg2.addColorStop(0, '#D08A79'); bg2.addColorStop(1, 'rgba(194,126,109,.30)'); }
    else { bg2.addColorStop(0, 'rgba(212,175,106,.52)'); bg2.addColorStop(1, 'rgba(212,175,106,.14)'); }
    c.fillStyle = bg2; nyRoundRect(c, bx, baseY - hh, bw, hh, 2); c.fill();
    c.fillStyle = mo.tone === 'best' ? '#F1DCAA' : (mo.tone === 'caution' ? '#D08A79' : 'rgba(232,201,136,.62)');
    c.fillRect(bx, baseY - hh, bw, 2);
    var sc = mo.tone === 'best' ? '#F1DCAA' : (mo.tone === 'caution' ? '#D9A090' : 'rgba(242,234,219,.6)');
    tx(String(mo.score), bx + bw / 2, baseY - hh - 10, F(600, 15, NUM), sc);
    tx(mo.m + '월', bx + bw / 2, baseY + 28, F(600, 14, SANS), mo.tone === 'normal' ? 'rgba(242,234,219,.55)' : (mo.tone === 'best' ? '#E8C988' : '#D9A090'));
  });
  c.strokeStyle = 'rgba(212,175,106,.32)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x0 - 10, baseY + 2); c.lineTo(x1 + 10, baseY + 2); c.stroke();
  var best = res.bestMonths.slice().sort(function (a, b) { return a - b; });
  var caut = res.cautionMonths.slice().sort(function (a, b) { return a - b; });
  tx('가장 좋은 달 · ' + best.join(', ') + '월   |   조심할 달 · ' + caut.join(', ') + '월', W / 2, 874, F(600, 18, SANS), '#E8C988', 'center', 0, 900);
  hair(902);

  /* ---------- 02 seasonal cocktail course ---------- */
  secHead('02', '1년 시크릿 칵테일 코스', 'SEASONAL COURSE', 950);
  hair(970);
  var seasonCol = ['#A3B894', '#D8A868', '#C27E6D', '#92A2B8'];
  D.course.forEach(function (x, i) {
    var ry = 1004 + i * 98;
    tx('0' + (i + 1), L, ry + 2, F(700, 18, NUM), seasonCol[i], 'left');
    tx(x.c.en, L + 36, ry + 2, F(700, 11, COND), seasonCol[i], 'left');
    tx(x.c.ko + ' · ' + x.c.months, L, ry + 30, F(600, 18, SERIF), '#F3ECDD', 'left', 0, 200);
    tx(x.alc.name, 304, ry + 28, F(700, 29, SERIF), '#FBF3E2', 'left', 0, 470);
    tx(x.alc.en + ' · ' + x.alc.abv + ' · ' + x.alc.temp, 304, ry + 52, F(500, 13, COND), 'rgba(242,234,219,.58)', 'left', 0, 600);
    tx('무알콜 · ' + x.na.name + ' (' + x.na.abv + ')', 304, ry + 78, F(500, 16, SANS), '#C4D6B8', 'left', 0, 620);
    tx(ELEM[x.c.el].han, R, ry + 44, F(700, 30, SERIF), 'rgba(212,175,106,.34)', 'right');
    if (i < 3) hair(ry + 92, L, R);
  });
  hair(1404, L, R);

  /* ---------- 03 tarot × saju ---------- */
  secHead('03', '타로 × 사주 종합 결론', 'SECRET ARCANA', 1456);
  hair(1474);
  if (tarotImg && tarotImg.width) {
    var ix = 95, iy = 1490, iw = 86, ih = 128;
    c.save(); nyRoundRect(c, ix - 3, iy - 3, iw + 6, ih + 6, 4); c.clip();
    drawCover(c, tarotImg, ix, iy, iw, ih); c.restore();
    c.strokeStyle = 'rgba(212,175,106,.7)'; c.lineWidth = 1.6; nyRoundRect(c, ix - 3, iy - 3, iw + 6, ih + 6, 4); c.stroke();
  }
  tx(card.roman + ' · ' + card.kr + '  (' + (arc.rev ? '역방향' : '정방향') + ')', 208, 1520, F(700, 26, SERIF), '#E8C988', 'left', 0, 740);
  tx('#' + arc.kw.join(' #'), 208, 1549, F(500, 17, SANS), '#EAD8AF', 'left', 0, 740);
  wrapped(arc.line, 208, 1580, F(400, 16.5, SANS), 'rgba(242,234,219,.8)', 748, 25, 2, 'left');
  hair(1626, L, R);

  /* ---------- one-line prescription plaque ---------- */
  c.save();
  nyRoundRect(c, 92, 1638, W - 184, 100, 3);
  c.fillStyle = 'rgba(212,175,106,.08)'; c.fill();
  c.strokeStyle = 'rgba(212,175,106,.42)'; c.lineWidth = 1.2; c.stroke();
  c.restore();
  tx('2027 한 줄 처방', 112, 1666, F(600, 12, SANS), 'rgba(232,201,136,.9)', 'left');
  wrapped(res.needInfo.cardTip + josa(res.needInfo.cardTip, '을/를') + ' 루틴으로, ' + res.tg.kw[0] + '·' + res.tg.kw[1] + '을 한 달에 한 번 점검',
    112, 1694, F(600, 19, SERIF), '#F6E8C6', W - 224, 25, 2, 'left');

  /* ---------- footer ---------- */
  hair(1758, 140, W - 140);
  tx('오락용 콘텐츠입니다 · 의학적·재무적 조언이 아닙니다 · 만 19세 이상', W / 2, 1780, F(400, 13.5, SANS), 'rgba(242,234,219,.62)', 'center', 0, 940);
  tx('입장 코드 1개로 이 기기에 열림 · 결제·개인정보 수집 없음', W / 2, 1801, F(400, 12, SANS), 'rgba(242,234,219,.42)', 'center', 0, 900);
  tx('주모댕이 · @issue_puppy', W / 2, 1836, F(700, 22, SERIF), 'rgba(232,201,136,.92)', 'center', 0, 600);
  tx('SECRET BAR · 990 PASS', W / 2, 1857, F(600, 10.5, COND), 'rgba(242,234,219,.42)', 'center', 3.5);

  for (var i = 0; i < audit.length; i++) {
    for (var j = i + 1; j < audit.length; j++) {
      var a = audit[i], b = audit[j];
      var v = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      var h = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      if (v > 1.5 && h > 1.5) issues.push('overlap: "' + a.txt + '" × "' + b.txt + '"');
    }
  }
  window.__sbCardAudit = { W: W, H: H, count: audit.length, issues: issues, items: audit };
  return cv;
}

async function sbSaveCard(src) {
  var ctx = sbCtx(src);
  if (!ctx) return;
  try {
    var cv = await sbMakeCard(ctx.inp, ctx.focus);
    await showImageModal(cv, 'jumodaengi-2027-secret-bar.png', '2027 시크릿 리포트 카드가 준비되었어요.<br>시크릿 바에서만 받는 1080×1920 카드예요.');
    sbTrack('saju_990_card_save', { variant: SB.VARIANT, src: src });
  } catch (e) { try { console.error('[sb card]', e); } catch (_) {} }
}

/* ============================================================
   컨텍스트 (오늘의 처방 / 2027 신년운세)
   ============================================================ */
function sbCtx(src) {
  try {
    if (src === 'ny2027' && typeof NY !== 'undefined' && NY.result && NY.result.inp) {
      return { inp: NY.result.inp, focus: NY.result.focus || 'all' };
    }
    if (typeof last !== 'undefined' && last && last.inp) {
      return { inp: last.inp, focus: 'all' };
    }
  } catch (e) {}
  return null;
}

/* ============================================================
   마운트
   ============================================================ */
function sbApplyGate() {
  var unlocked = !!SB.unlocked;
  if (document.body) document.body.classList.toggle('sb-unlocked', unlocked);
  var gates = document.querySelectorAll('[data-ny-gate]');
  for (var i = 0; i < gates.length; i++) {
    if (unlocked) { gates[i].removeAttribute('inert'); gates[i].removeAttribute('aria-hidden'); }
    else { gates[i].setAttribute('inert', ''); gates[i].setAttribute('aria-hidden', 'true'); }
  }
}

function sbMount() {
  sbApplyGate();
  var slots = document.querySelectorAll('[data-sb-slot]');
  for (var i = 0; i < slots.length; i++) {
    var slot = slots[i];
    var src = slot.getAttribute('data-sb-slot') || 'today';
    if (src === 'intro') {
      var isig = SB.unlocked ? 'intro|u' : 'intro|l';
      if (slot.dataset.sbSig === isig) continue;
      slot.dataset.sbSig = isig;
      slot.innerHTML = sbIntroHTML();
      continue;
    }
    var ctx = sbCtx(src);
    if (!ctx) { if (slot.dataset.sbSig !== 'empty') { slot.innerHTML = ''; slot.dataset.sbSig = 'empty'; } continue; }
    var tp = (typeof TAROT !== 'undefined' && TAROT.result && TAROT.result.cards)
      ? TAROT.result.cards.map(function (c, k) { return c.id + (TAROT.result.revs && TAROT.result.revs[k] ? 'r' : ''); }).join(',') : '';
    var sig = [SB.unlocked ? 'u' : 'l', src, ctx.inp.y, ctx.inp.m, ctx.inp.d, ctx.inp.h || '', ctx.focus, tp].join('|');
    if (slot.dataset.sbSig === sig) continue;
    slot.dataset.sbSig = sig;
    slot.innerHTML = SB.unlocked ? sbReportHTML(src, ctx.inp, ctx.focus) : sbLockHTML(src);
  }
}

/* ---------- 입장 코드 모달 ---------- */
function sbEnsureModal() {
  if (document.getElementById('sb-modal')) return;
  var root = document.createElement('div');
  root.id = 'sb-modal';
  root.className = 'sb-modal';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-labelledby', 'sb-modal-title');
  root.hidden = true;
  root.innerHTML =
    '<div class="sb-modal-bg" data-sb-close></div>'
    + '<div class="sb-modal-card"><div class="sb-modal-in">'
    + '<div class="sb-lat" aria-hidden="true"></div>'
    + '<button class="sb-modal-x" type="button" data-sb-close aria-label="닫기">✕</button>'
    + '<div class="sb-modal-seal" aria-hidden="true">시크릿<br>바</div>'
    + '<div class="sb-mk">SECRET BAR · ENTRY CODE</div>'
    + '<h3 id="sb-modal-title">시크릿 바 입장 코드</h3>'
    + '<p class="sb-mdesc">리틀리 결제 완료 안내에 적힌 <b>입장 코드</b>를 넣어 주세요.<br>한 번 열면 이 기기에서는 시크릿 바가 계속 열려 있어요.</p>'
    + '<form id="sb-form" autocomplete="off" novalidate>'
    + '<input id="sb-code-input" type="text" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="24" placeholder="SBAR-XXXX-990" aria-label="입장 코드">'
    + '<p class="sb-err" id="sb-code-err" role="alert" aria-live="polite"></p>'
    + '<button id="sb-code-submit" type="submit">시크릿 바 열기</button>'
    + '</form>'
    + '<p class="sb-mfoot">코드는 대소문자·하이픈을 구분하지 않아요 · 개인정보를 수집하지 않습니다</p>'
    + '</div></div>';
  document.body.appendChild(root);
}
function sbOpenModal() {
  sbEnsureModal();
  var md = document.getElementById('sb-modal');
  var inp = document.getElementById('sb-code-input');
  var err = document.getElementById('sb-code-err');
  if (err) { err.textContent = ''; err.className = 'sb-err'; }
  if (inp) { inp.value = ''; }
  md.hidden = false;
  document.body.classList.add('sb-modal-open');
  setTimeout(function () { try { if (inp) inp.focus(); } catch (e) {} }, 60);
  sbTrack('saju_990_code_open', { variant: SB.VARIANT });
}
function sbCloseModal() {
  var md = document.getElementById('sb-modal');
  if (md) md.hidden = true;
  document.body.classList.remove('sb-modal-open');
}
async function sbSubmitCode() {
  var inp = document.getElementById('sb-code-input');
  var err = document.getElementById('sb-code-err');
  var btn = document.getElementById('sb-code-submit');
  var code = inp ? inp.value : '';
  if (!sbNormCode(code)) {
    if (err) { err.className = 'sb-err'; err.textContent = '입장 코드를 입력해 주세요.'; }
    return;
  }
  var obj;
  try { obj = await sbCheckCode(code); } catch (e) { obj = null; }
  if (obj && obj.error === 'unsupported') {
    if (err) { err.className = 'sb-err'; err.textContent = '이 브라우저에서는 코드 확인을 지원하지 않아요. 최신 브라우저로 다시 열어 주세요.'; }
    return;
  }
  if (!obj) {
    if (err) { err.className = 'sb-err'; err.textContent = '코드가 맞지 않아요. 결제 완료 안내의 입장 코드를 다시 확인해 주세요.'; }
    sbTrack('saju_990_unlock', { variant: SB.VARIANT, ok: 0 });
    return;
  }
  sbSave(obj);
  if (err) { err.className = 'sb-err ok'; err.textContent = '열렸어요! 시크릿 바를 불러옵니다…'; }
  if (btn) btn.disabled = true;
  sbTrack('saju_990_unlock', { variant: SB.VARIANT, ok: 1 });
  document.querySelectorAll('[data-sb-slot]').forEach(function (s) { s.dataset.sbSig = ''; });
  sbMount();
  setTimeout(function () { sbCloseModal(); if (btn) btn.disabled = false; }, 520);
}

/* ---------- 전역 클릭 위임 ---------- */
document.addEventListener('click', function (e) {
  try {
    var t = e.target;
    if (!t || !t.closest) return;
    var buy = t.closest('[data-sb-buy]');
    if (buy) { sbTrack('saju_990_buy_click', { variant: SB.VARIANT }); return; }
    if (t.closest('[data-sb-open]')) { sbOpenModal(); return; }
    if (t.closest('[data-sb-goto-ny]')) { if (typeof nyOpen === 'function') nyOpen('secret_banner'); return; }
    if (t.closest('[data-sb-close]')) { sbCloseModal(); return; }
    var sv = t.closest('[data-sb-save]');
    if (sv) { sv.disabled = true; var old = sv.textContent; sv.textContent = '카드를 그리는 중…'; sbSaveCard(sv.getAttribute('data-sb-save') || 'today').then(function () { sv.disabled = false; sv.textContent = old; }); return; }
    if (t.closest('[data-sb-lock]')) { sbLock(); document.querySelectorAll('[data-sb-slot]').forEach(function (s) { s.dataset.sbSig = ''; }); sbMount(); return; }
  } catch (err) {}
}, false);

document.addEventListener('submit', function (e) {
  if (e.target && e.target.id === 'sb-form') { e.preventDefault(); sbSubmitCode(); }
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { var md = document.getElementById('sb-modal'); if (md && !md.hidden) sbCloseModal(); }
});

/* ---------- 초기화 · 관찰 ---------- */
(function sbInit() {
  sbLoad();
  sbEnsureModal();
  function boot() { sbMount(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  if (typeof MutationObserver !== 'undefined') {
    var mo = new MutationObserver(function () { sbMount(); });
    ['#v-card', '#ny-result'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) mo.observe(el, { childList: true, subtree: true });
    });
  }
  /* 결과 화면 전환 · 탭 전환 때도 한 번 더 확인 */
  ['click', 'touchend'].forEach(function (ev) {
    document.addEventListener(ev, function () { setTimeout(sbMount, 60); }, true);
  });
})();
