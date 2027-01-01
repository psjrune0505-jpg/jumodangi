/* ============================================================
   주모댕이 v4.9 — 2027 정미년(丁未年) 신년운세 특별 이벤트
   · 오늘의 기분 섹션과 완전히 분리된 독립 섹션 (#v-ny2027 · scene 5)
   · 결정론적 풀이 : 간이 만세력 × 2027 丁(화)·未(토) — 십성·지지 관계·오행 보완
   · 1080×1920 신년운세 카드 (Canvas · AI 이미지 0건)
   · 신년운세 → 타로 심화 / 레시피·재료 연결 퍼널
   · v4.9.14 — 2027 연간운세 본론(.ny-gate)은 시크릿 바 990원 입장 코드로 해제된다.
      무료로는 상단 한 줄 핵심 티저·키워드(.ny-top-teaser)만 보이고, 잠금 상태에서는
      본론이 블러 미리보기(.ny-gate) + 잠금 카드(sb-slot ny2027)로 보인다.
   ※ 입력한 생년월일시는 이 기기 메모리에서만 계산한다.
      GA4에는 익명 이벤트 이름과 focus 영역(또는 주종 코드)만 보낸다 — 생년월일시·개인정보 절대 미전송.
   ============================================================ */

/* ---------- 2027 丁未年 상수 ---------- */
const NY_YEAR = { gan: 3, ji: 7, ganKr: '정', jiKr: '미', label: '2027 丁未年', stemEl: 'hwa', branchEl: 'to' };
const NY_ZODIAC = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];

const NY_FOCUS = [
  { id: 'all',    label: '전체 흐름',     em: '🧭', sub: '한 해 균형' },
  { id: 'money',  label: '재물·커리어',   em: '💰', sub: '돈과 일' },
  { id: 'love',   label: '연애·인간관계', em: '💞', sub: '마음과 사람' },
  { id: 'health', label: '건강·루틴',     em: '🌿', sub: '몸과 습관' }
];

/* 타로 심화 주제 자동 연동 (집중 분야 → 기존 TAROT_TOPICS 코드) */
const NY_FOCUS_TAROT = { all: 'daily', money: 'money', love: 'love', health: 'daily' };

/* ---------- 十神 (丁 火 × 내 일간) ---------- */
function nyTenGod(myGan, otherGan) {
  const meEl = GAN_EL[myGan], otEl = GAN_EL[otherGan];
  const samePol = (myGan % 2) === (otherGan % 2);
  if (meEl === otEl) return samePol ? '비견' : '겁재';
  if (SHENG[meEl] === otEl) return samePol ? '식신' : '상관';
  if (SHENG[otEl] === meEl) return samePol ? '편인' : '정인';
  if (KE_EL[meEl] === otEl) return samePol ? '편재' : '정재';
  return samePol ? '편관' : '정관';
}

/* ---------- 未(미) 지지 관계 ---------- */
function nyBranchRel(b) {
  switch (b) {
    case 6:  return { code: 'yukhap', label: '육합(午未)',      tone: 'good',    kw: '제휴',   line: '말(午)은 미(未)와 육합 — 사람과 일이 짝을 이루어 풀리기 좋은 자리예요.' };
    case 3:  return { code: 'samhap', label: '삼합 반합(亥卯未)', tone: 'good',    kw: '성장',   line: '토끼(卯)는 미(未)와 목 삼합의 반합 — 새로 시작한 일이 뿌리내리기 좋은 자리예요.' };
    case 11: return { code: 'samhap', label: '삼합 반합(亥卯未)', tone: 'good',    kw: '성장',   line: '돼지(亥)는 미(未)와 목 삼합의 반합 — 새로 시작한 일이 뿌리내리기 좋은 자리예요.' };
    case 1:  return { code: 'chung',  label: '육충·형(丑未)',   tone: 'caution', kw: '변동',   line: '소(丑)는 미(未)와 육충 — 일정·소속·관계에 변화수가 큰 자리예요.' };
    case 0:  return { code: 'hae',    label: '육해(子未)',      tone: 'caution', kw: '잔마찰', line: '쥐(子)는 미(未)와 해(害) — 가까운 사이일수록 서운함이 쌓이기 쉬운 자리예요.' };
    case 10: return { code: 'hyeong', label: '형·파(未戌)',     tone: 'caution', kw: '정리',   line: '개(戌)는 미(未)와 형·파 — 오래된 일을 정리해야 새 일이 들어올 자리가 생기는 자리예요.' };
    case 7:  return { code: 'same',   label: '지지 겹침(未未)', tone: 'amplify', kw: '집중',   line: '미(未)가 겹치는 자리 — 한 방향에 힘이 몰려 집중력이 오르지만 고집도 함께 세져요.' };
    default: return { code: 'none',   label: '합·충 없음',      tone: 'neutral', kw: '무난',   line: '미(未)와 합도 충도 없이 담담하게 흐르는 자리예요.' };
  }
}

/* ---------- 2027 보완 기운 (실행 중심 조언) ---------- */
const NY_NEED = {
  mok: { kr: '나무', han: '木', tip: '새로 배우는 일과 기록 습관을 하나 정해 꾸준히 이어 가세요.', cardTip: '주 1회 30분 배우기 · 아침 기록' },
  hwa: { kr: '불',   han: '火', tip: '발표·글쓰기처럼 내 이름을 걸고 드러내는 자리를 한 달에 한 번 만들어 보세요.', cardTip: '한 달 한 번 발표·글 · 낮 산책 20분' },
  to:  { kr: '흙',   han: '土', tip: '수면·식사 시간을 고정하고, 돈과 물건의 자리를 월 1회 정리하세요.', cardTip: '수면·식사 시간 고정 · 월 1회 정리' },
  geum:{ kr: '쇠',   han: '金', tip: '안 쓰는 구독을 끊고, 지출과 일정에 기준 한 줄을 정해 마감을 지키세요.', cardTip: '구독 하나 끊기 · 지출 기준 한 줄' },
  su:  { kr: '물',   han: '水', tip: '잠 7시간, 물 1.5L, 하루 15분 산책을 먼저 챙기고 생각은 밤 대신 아침에 적으세요.', cardTip: '잠 7시간 · 물 1.5L · 산책 15분' }
};

/* ---------- 집중 분야별 분기 실행 한 줄 ---------- */
const NY_FOCUS_Q = {
  all: [
    '올해 끝낼 것 하나와 접을 것 하나를 종이에 적어 눈에 보이는 곳에 붙이기',
    '새로 시작한 일의 진행률을 월말에 숫자로 적어 보기',
    '여름 전에 지출·일정·인간관계 중 한 가지를 정리해 가볍게 만들기',
    '올해 잘한 일 3가지를 적고, 내년 첫 행동 하나를 캘린더에 넣기'
  ],
  money: [
    '1월에 고정비(구독·보험·통신)를 점검하고 하나 끊기',
    '상반기 성과를 숫자로 정리해 상사·고객과 점검 미팅 한 번 잡기',
    '수입원별 수익률을 비교해 적자거나 시간만 잡는 일 하나 접기',
    '연봉·성과급·연말정산 서류를 미리 준비해 협상·환급 챙기기'
  ],
  love: [
    '새해 인사할 사람 3명에게 먼저 연락해 관계의 물꼬 트기',
    '좋아하는 사람·연인과 함께 할 일 하나를 구체 날짜로 정하기',
    '서운했던 일이 있으면 감정 대신 요청으로 한 번에 말하기',
    '고마운 사람 3명에게 올해 마지막 인사·작은 선물 전하기'
  ],
  health: [
    '수면·기상 시간을 정하고 2주간 기록해 보기',
    '주 3회 30분 운동 루틴을 캘린더에 고정하기',
    '여름철 식사·수분·카페인 섭취를 점검하고 하나 줄이기',
    '올해 건강 검진 하나 예약하고, 내년 루틴을 3줄로 정하기'
  ]
};

/* ---------- 지지 관계별 분기 한 줄 ---------- */
const NY_BR_Q = {
  hae: [
    '가까운 사이의 서운함이 쌓이지 않게, 연초에 한 번은 먼저 이야기를 꺼내 보세요.',
    '말이 오해로 번지기 쉬워요. 중요한 이야기는 문자보다 만나서 하는 게 좋아요.',
    '감정 소비가 늘 수 있어요. 나를 지키는 휴식 시간을 일부러 비워 두세요.',
    '연말에 쌓인 오해 하나만 풀어 둬도 내년이 편해집니다.'
  ],
  chung: [
    '변동수가 있는 해예요. 큰 계약·이사·전직은 조건을 두 번 확인한 뒤 결정하세요.',
    '소속·관계의 변화가 생기면 바로 답하지 말고 하루 재고 정하세요.',
    '일정 변경이 잦아요. 중요한 약속은 하루 전에 문자로 한 번 더 확인하세요.',
    '연말 정리의 기회예요. 오래 끌어온 일 하나는 깔끔하게 매듭지으세요.'
  ],
  hyeong: [
    '오래된 습관·물건·관계를 하나 정리해 새 일이 들어올 자리를 비워 보세요.',
    '미뤄 둔 일이 발목을 잡지 않게 여름 전에 하나씩 끝내 두세요.',
    '마찰이 생기면 감정보다 역할·규칙을 글로 나눠 두면 풀립니다.',
    '연말엔 서류·정산·집 안 정리를 하나씩 마무리하기 좋아요.'
  ],
  yukhap: [
    '사람이 답이 되는 해예요. 모임·소개 자리에는 한 번 더 얼굴을 비춰 보세요.',
    '소개·제안이 짝을 이루기 쉬워요. 함께 할 사람에게 먼저 연락해 보세요.',
    '관계가 원활한 만큼 부탁도 늘어요. 내 일정을 먼저 확인하고 답하세요.',
    '올해 함께한 사람에게 고마움을 전하면 내년의 인연이 됩니다.'
  ],
  samhap: [
    '새로 시작한 일이 뿌리내리기 좋아요. 씨앗 하나를 골라 일정으로 박아 두세요.',
    '배운 것·준비한 것을 실제로 꺼내 쓰기 좋은 때예요.',
    '자라던 일이 정체돼 보여도 조급해 말고 물·거름을 주세요.',
    '연말엔 뿌리내린 것을 수확해 이름과 기록으로 남기세요.'
  ],
  same: [
    '한 방향에 힘이 몰려요. 집중하되 고집이 되지 않게 한 번씩 물어보세요.',
    '추진력이 좋은 대신 주변 속도를 맞추는 한마디가 필요해요.',
    '생각이 한곳에 머물기 쉬워요. 잠깐 다른 일로 시야를 바꿔 보세요.',
    '연말엔 몰두한 결과를 정리하고 다음 해 방향을 하나만 남기세요.'
  ],
  none: [
    '새해 계획을 차분히 세우기 좋은 때예요.',
    '실행에 속도를 붙이기 좋은 때예요.',
    '점검하고 조정하기 좋은 때예요.',
    '수확하고 마무리하기 좋은 때예요.'
  ]
};

/* ---------- 十神 프로필 (2027 丁未年 총운 · 영역별 DO/WATCH · 분기) ---------- */
const NY_TG = {
  '비견': {
    hanja: '比肩',
    headline: '내 페이스로 하나를 끝내는 해',
    core: '내가 서고 싶은 자리가 또렷해지는 해예요. 남과 비교하기보다 내 속도로 하나를 끝내는 쪽이 이깁니다.',
    kw: ['마이페이스', '독립', '경쟁'],
    money: { do: '수입·지출을 한눈에 보이게 가계부 한 장으로 통일하고, 부업은 하나만 골라 6개월 이상 이어 가세요.',
             watch: '친구·동료와의 공동 결제나 같이 해보자는 제안은 역할과 돈 분담을 글로 남기기 전에는 시작하지 마세요.' },
    love:  { do: '관계에서 참기만 하기보다 내가 원하는 걸 차분히 말로 정리해 한 번에 전하세요. 대신 상대의 페이스도 존중해요.',
             watch: '내가 맞다는 확신이 세지는 해예요. 다툼이 길어지면 이기는 쪽보다 관계의 다음 주를 정하는 쪽을 고르세요.' },
    health:{ do: '혼자 하는 운동(달리기·근력)을 주 3회, 30분으로 고정하세요. 기록을 남기면 성취감이 그대로 체력이 됩니다.',
             watch: '혼자 다 해내려다 어깨·목이 굳어요. 무거운 짐·장시간 운전 전에는 5분 스트레칭을 습관으로.' },
    q: [
      { t: '내 자리부터 정리', p: '새해 목표를 여러 개 벌이지 말고, 올해 꼭 끝낼 것 하나와 접을 것 하나를 종이에 적어 보세요.' },
      { t: '혼자보다 여럿이 밀 때', p: '경쟁이 붙는 일은 2분기에 승부를 걸되, 과정 기록을 남겨 결과를 내 것으로 만들어요.' },
      { t: '속도 조절', p: '주변과 비교가 가장 심해지는 때예요. 남의 속도는 접어 두고, 내 루틴이 지켜지는지만 점검하세요.' },
      { t: '마무리가 내년을 만든다', p: '연말엔 미뤄 둔 작은 결심 하나를 끝내고, 내년에 함께할 사람 한 명은 미리 정해 두세요.' }
    ]
  },
  '겁재': {
    hanja: '劫財',
    headline: '사람과 돈의 속도를 다스리는 해',
    core: '사람과 기회가 몰리지만 그만큼 돈과 시간이 새기 쉬운 해예요. 넓게 벌리기보다 내 몫을 지키는 게 관건입니다.',
    kw: ['경쟁', '지출관리', '동료'],
    money: { do: '수입이 들어오면 24시간 안에 고정 저축·투자 계좌로 먼저 옮기고, 남는 돈으로만 쓰세요.',
             watch: '지인 부탁으로 인한 대출·보증·공동구매, 이번만이라는 투자 제안은 금액이 작아도 거절 기준을 정해 두세요.' },
    love:  { do: '마음이 식은 자리는 억지로 붙잡기보다 솔직하게 한 번 정리하고, 새 인연은 반복해서 만나는 취미 모임에서 찾으세요.',
             watch: '질투·소유욕이 커지기 쉬운 해예요. 상대의 휴대폰·일정을 캐묻는 대신 오늘 어땠어? 한마디를 하루에 한 번.' },
    health:{ do: '술자리·회식 횟수를 한 달에 몇 번으로 정해 두고, 마시는 날의 다음 날 아침 20분 걷기를 세트로 붙이세요.',
             watch: '과음·수면 부족이 체력 저하로 바로 이어져요. 두 잔째 전에 물 한 잔, 자정 전 귀가를 원칙으로.' },
    q: [
      { t: '새는 돈부터 막기', p: '첫 달은 새는 지출(구독·배달·모임)을 셋만 골라 끊고, 그 돈을 자동이체로 옮겨 두세요.' },
      { t: '기회는 몰릴 때', p: '2분기는 소개와 제안이 많아지는 때예요. 바로 OK 하지 말고 하루 재고, 조건이 맞는 것 하나만 골라요.' },
      { t: '동료·친구와의 선 긋기', p: '여름께 돈 이야기가 나오면 호의와 거래를 분리하세요. 부탁은 확인하고 내일 답할게로 한 박자 늦춰요.' },
      { t: '수습과 회수', p: '연말 전에 빌려준 돈·서운함·미뤄 둔 말을 하나씩 정리하면 내년이 훨씬 가벼워져요.' }
    ]
  },
  '식신': {
    hanja: '食神',
    headline: '배운 것을 결과물로 바꾸는 해',
    core: '입에 올리던 생각을 눈에 보이는 결과물로 내려놓기 좋은 해예요. 꾸준히 만드는 사람이 이깁니다.',
    kw: ['생산', '표현', '꾸준함'],
    money: { do: '잘하는 일을 콘텐츠·포트폴리오·판매 상품처럼 보이는 형태로 하나 만들어 매주 조금씩 업데이트하세요.',
             watch: '즐거운 일에 돈을 자꾸 더 쓰게 돼요. 부업 투자·새 취미는 월 예산 한도를 정하고 그 안에서만.' },
    love:  { do: '좋아하는 마음을 선물·요리·메시지 같은 구체적인 표현으로 자주 보여 주세요. 상대는 그 표현에서 확신을 느껴요.',
             watch: '편해지면 사소한 성의를 당연하게 여기기 쉬워요. 기념일·고마운 일은 휴대폰 알림으로 챙기세요.' },
    health:{ do: '먹는 걸 즐기기 좋은 해예요. 외식·야식을 주 1회로 정하고, 하루 한 끼는 채소·단백질 위주로 챙기세요.',
             watch: '앉아서 만드는 시간이 길어지면 허리·소화가 먼저 신호를 보내요. 한 시간마다 일어나 3분 움직이기.' },
    q: [
      { t: '작게 시작해 보이기', p: '올해 만들 것 한 가지를 정해 1월 안에 첫 결과물(글 1편·영상 1개·요리 1접시)을 완성해 보세요.' },
      { t: '꾸준함이 드러나는 때', p: '2분기는 사람들이 결과를 알아봐 주는 때예요. 주 1회 올리기를 지키면 입소문이 붙어요.' },
      { t: '양보다 질로', p: '만들 수 있는 게 많아져 산만해지지 않게, 여름에는 하나만 골라 다듬고 나머지는 잠시 접어 두세요.' },
      { t: '결과물을 돈·기회로', p: '연말엔 만든 것을 판매·제안·지원서로 연결하세요. 잘 만든 것 하나가 내년 수입의 씨앗이 돼요.' }
    ]
  },
  '상관': {
    hanja: '傷官',
    headline: '말과 재능이 튀는 해, 다듬으면 기회',
    core: '아이디어와 말이 앞서는 해예요. 잘 표현하면 기회가 열리고, 세게 나가면 관계가 긁힙니다.',
    kw: ['표현력', '돌파', '말조심'],
    money: { do: '회의·제안·발표에서 내 이름을 걸 수 있는 한 가지를 맡아 결과를 문서로 남기세요.',
             watch: '상사·고객과의 말다툼, 감정적인 사표·계약 해지는 금물이에요. 보내기 전 하루 묵히는 초안함을 만드세요.' },
    love:  { do: '솔직한 표현은 장점이지만, 지적하기 전에 나는 ~해서 아쉬웠어처럼 내 마음 기준으로 말하세요.',
             watch: '말이 날카로워지기 쉬워요. 화가 난 날에는 그날 대화를 끝내고 다음 날 한 번 더 다듬어 이야기해요.' },
    health:{ do: '머리가 잘 돌아가는 만큼 잠이 부족해지기 쉬워요. 취침 시간을 평일·주말 같은 시각으로 고정하세요.',
             watch: '두통·목·어깨로 스트레스가 먼저 쌓여요. 하루 두 번, 목을 뒤로 젖히고 숨을 길게 내쉬기.' },
    q: [
      { t: '말 꾸러미 점검', p: '새해엔 단톡방·메일·SNS에서 말을 줄이고, 대신 기획서와 글로 생각을 정리하는 연습부터 해 보세요.' },
      { t: '재능을 보여 줄 무대', p: '2분기는 발표·공모·인터뷰가 열리는 때예요. 드러내는 게 이득인 자리엔 한 번 더 손을 들어 보세요.' },
      { t: '마찰이 커지는 때', p: '여름께 윗사람·규칙과 부딪히기 쉬워요. 이기려 하기보다 대안을 두 개 준비해 제안하면 흐름이 바뀝니다.' },
      { t: '표현을 성과로', p: '연말엔 올해 보여 준 것을 포트폴리오·실적표로 정리해 협상·이직·연봉 이야기에 연결하세요.' }
    ]
  },
  '편재': {
    hanja: '偏財',
    headline: '기회가 넓어지고 회수 계획이 관건',
    core: '새로운 사람과 수입처가 넓어지는 해예요. 들어오는 만큼 나가는 돈도 커지니, 벌기 전에 회수 계획부터 세웁니다.',
    kw: ['기회', '네트워크', '회수'],
    money: { do: '수입원을 하나 더 만들되, 시작 전에 몇 달 안에 본전을 뽑을지 숫자를 적고 월 단위로 점검하세요.',
             watch: '지금만 들어가면 된다는 투자·동업 제안에 흔들리기 쉬워요. 한 번에 넣는 돈은 여윳돈의 20%를 넘기지 마세요.' },
    love:  { do: '새 사람을 만나는 자리가 많아지는 해예요. 연애 중이라면 커플 일정을 먼저 캘린더에 박아 두고 나머지를 채우세요.',
             watch: '재미있는 사람에게 마음이 흔들리기 쉬워요. 술자리 다음 날의 연락은 하루 지켜보고 답하세요.' },
    health:{ do: '외부 일정이 많아 식사·수면이 들쭉날쭉해져요. 하루 한 끼는 꼭 앉아서, 주 2회 이상은 운동 시간으로 고정하세요.',
             watch: '잦은 이동·과음으로 피로가 쌓여요. 주말 하루는 아무 약속 없는 날로 비워 두세요.' },
    q: [
      { t: '판부터 깔기', p: '1분기에는 새 수입원·새 인맥의 씨앗을 뿌리되, 돈이 나가는 건 월 단위로 끊어서 확인해요.' },
      { t: '사람이 곧 기회', p: '2분기는 소개·미팅이 많아지는 때예요. 가벼운 약속도 캘린더에 적고, 약속 다음 날 감사 메시지를 남기세요.' },
      { t: '벌린 만큼 점검', p: '여름에는 수입처별 수익률을 종이 한 장에 비교해 보고, 적자 나는 것은 하나 접어요.' },
      { t: '회수하고 정산', p: '연말 전에 못 받은 돈·미뤄 둔 정산을 정리하고, 내년에 유지할 인맥 5명만 표시해 두세요.' }
    ]
  },
  '정재': {
    hanja: '正財',
    headline: '성실함이 그대로 돈으로 쌓이는 해',
    core: '화려한 한 방보다 꾸준히 쌓은 것이 인정받는 해예요. 계약서와 급여명세서처럼 증거를 챙길수록 유리합니다.',
    kw: ['안정', '축적', '계약'],
    money: { do: '고정 수입의 20% 이상을 자동이체 저축으로 떼어 두고, 지출은 고정·변동·여가 세 갈래로만 관리하세요.',
             watch: '성실함 때문에 일을 더 떠안고 보수를 못 받는 경우가 생겨요. 업무 범위·수당은 글로 확인하세요.' },
    love:  { do: '진지하고 안정된 관계로 가기 좋은 해예요. 함께 쓰는 돈·시간의 기준을 한 번 정해 두면 오래가요.',
             watch: '표현이 부족해 성의가 없다는 오해를 사기 쉬워요. 고마운 일은 말과 행동으로 주 1회 이상 분명히.' },
    health:{ do: '규칙적인 식사·수면이 가장 좋은 관리가 되는 해예요. 취침·기상 시간을 주말에도 1시간 안으로 맞추세요.',
             watch: '책임감으로 일을 끝까지 붙들다 거북목·소화불량이 와요. 식후 10분 걷기를 하루 두 번.' },
    q: [
      { t: '장부부터 정리', p: '1월엔 작년 지출을 카테고리별로 30분만 합산해 보고, 올해 자동이체·적금 액수를 조정하세요.' },
      { t: '실적을 눈에 보이게', p: '2분기는 맡은 일의 성과를 숫자·문서로 남겨 상사·고객에게 한 번 정리해 보고하기 좋은 때예요.' },
      { t: '수입·지출 재조정', p: '여름엔 고정비를 점검해요. 달라진 요금제·보험·구독을 비교해 한 달에 한 번은 다이어트.' },
      { t: '보너스·정산 챙기기', p: '4분기엔 연말정산·성과급·연봉협상 자료를 미리 준비하세요. 숫자로 말하면 성실함이 값이 돼요.' }
    ]
  },
  '편관': {
    hanja: '偏官',
    headline: '책임과 도전, 체력 관리가 이기는 해',
    core: '어려운 문제가 내게로 오는 해예요. 버티는 힘은 강해지지만 몸이 먼저 지치니 일과 회복의 경계를 분명히 그어야 합니다.',
    kw: ['도전', '책임', '체력'],
    money: { do: '위험한 일·새 프로젝트를 맡았다면 성과급·수당·책임 범위를 시작 전에 문서로 합의하세요.',
             watch: '스트레스성 지출·무리한 투자로 돈이 새기 쉬워요. 큰 지출은 48시간 숙고 규칙을 걸어 두세요.' },
    love:  { do: '바쁜 해일수록 짧고 자주 연락하세요. 하루 한 번 지금 뭐 해?보다 오늘 고생했어가 관계를 지켜요.',
             watch: '일에 치여 연인·가족을 뒤로 미루기 쉬워요. 주 1회는 아무 일도 안 잡은 약속 시간을 정하세요.' },
    health:{ do: '체력이 곧 경쟁력이에요. 주 3회 20분 유산소와 잠 7시간을 지키고, 아침 컨디션을 간단히 기록하세요.',
             watch: '두통·위·어깨로 스트레스가 먼저 와요. 한 달에 한 번은 완전히 쉬는 주말을 캘린더에 선약으로.' },
    q: [
      { t: '무리한 출발 금지', p: '1분기엔 맡은 일을 다 해내려 하지 말고, 내가 꼭 할 일과 넘길 일을 구분해 목록을 만들어요.' },
      { t: '승부는 여기서', p: '2분기는 어려운 과제가 성과로 드러나는 때예요. 도전을 피하지 말되 진행 상황을 주 1회 보고로 남기세요.' },
      { t: '체력이 먼저', p: '여름철엔 컨디션이 떨어지기 쉬워요. 이 기간엔 야근·추가 일정을 최대한 줄이고 수면을 지켜요.' },
      { t: '수확과 재충전', p: '연말엔 올해 버틴 성과를 평가받을 자료를 만들고, 보상 협상과 휴가 계획을 함께 세우세요.' }
    ]
  },
  '정관': {
    hanja: '正官',
    headline: '자리와 신뢰가 올라가는 해',
    core: '조직·자격·공식 자리에서 인정받기 좋은 해예요. 규칙을 지키는 태도가 곧 경력이 됩니다.',
    kw: ['승진', '자격', '신뢰'],
    money: { do: '고정 수입을 늘릴 공식 루트(승진·자격수당·자격증)를 하나 정해 연초부터 준비 일정을 잡으세요.',
             watch: '체면·공식 일정에 쓰는 돈이 늘기 쉬워요. 접대·선물 예산은 월 상한을 정하고 카드값으로 확인하세요.' },
    love:  { do: '진지한 관계·상견례·동거 같은 다음 단계를 이야기하기 좋은 해예요. 상대와 기대하는 시점을 솔직히 맞춰 보세요.',
             watch: '바른 것만 강조하면 상대가 지친해요. 규칙을 말하기 전에 상대가 바라는 게 뭔지 먼저 들어요.' },
    health:{ do: '정시 출근·정시 퇴근을 지키는 것만으로 체력이 달라져요. 퇴근 후 15분 걷기와 저녁 8시 이후 금식을 시도하세요.',
             watch: '책임감 때문에 몸이 아파도 참기 쉬워요. 병원 검진 하나는 연초에 예약해 두세요.' },
    q: [
      { t: '공식 계획 세우기', p: '1월엔 올해 받고 싶은 직책·자격을 하나 정하고, 필요한 요건과 시험 일정을 달력에 먼저 표시하세요.' },
      { t: '신뢰를 쌓는 실행', p: '2분기는 맡은 업무를 꼼꼼히 마무리해 윗사람의 신뢰를 쌓기 좋은 때예요. 마감 이틀 전에 한 번 검토.' },
      { t: '규정 점검·인허가', p: '여름엔 서류·계약·규정을 다시 확인하세요. 작은 누락이 나중에 경력의 발목을 잡습니다.' },
      { t: '평가·승진 시즌', p: '4분기는 인사평가·연봉협상 시즌이에요. 올해 성과를 숫자 3개로 정리해 평가 면담 전에 메모해 두세요.' }
    ]
  },
  '편인': {
    hanja: '偏印',
    headline: '새 공부와 전환이 끌리는 해, 하나만',
    core: '남들이 안 하는 공부·기술이 눈에 들어오는 해예요. 관심이 여러 갈래로 퍼지니 하나를 골라 깊게 파는 게 관건입니다.',
    kw: ['탐구', '전환', '집중'],
    money: { do: '배움에 쓰는 돈은 연간 예산을 정해 한 과목·한 자격만 골라 투자하세요. 수료 후 수입으로 이어질 경로를 미리 적어요.',
             watch: '수강료·장비·책을 계속 사면서 시작만 하는 소비가 되기 쉬워요. 한 달 안에 결과물 1개 조건을 붙이세요.' },
    love:  { do: '혼자만의 시간이 필요하지만 연인에게 그 이유를 한 번 설명해 주세요. 조용히 충전하는 시간이라고 말하면 오해가 줄어요.',
             watch: '생각이 많아져 상대의 말을 혼자 해석하기 쉬워요. 확신이 안 서면 추측하지 말고 물어보세요.' },
    health:{ do: '머리를 많이 쓰는 해예요. 잠들기 40분 전 화면 끄기, 주 2회 목욕·스트레칭으로 몸부터 풀어 주세요.',
             watch: '불면·소화 불량이 오기 쉬워요. 카페인은 오후 2시 이후 금지, 낮 햇빛 20분 산책.' },
    q: [
      { t: '관심사 좁히기', p: '1분기엔 끌리는 것 3개 중 하나만 골라 첫 달 안에 첫 과제를 끝내 보세요. 나머지 둘은 잠시 접어 둡니다.' },
      { t: '깊게 파기', p: '2분기는 배움을 자격·포트폴리오로 남기기 좋은 때예요. 시험·수료·발표 일정 같은 마감을 하나 걸어 두세요.' },
      { t: '머리를 식히는 때', p: '여름엔 생각이 꼬리물기 쉬워요. 이 시기엔 정답을 내려 하지 말고 하루 20분 산책처럼 몸을 움직이세요.' },
      { t: '배운 것을 다음 해로', p: '연말엔 올해 배운 것 한 가지를 다음 해 수입·직무에 어떻게 쓸지 3줄로 적어 보세요.' }
    ]
  },
  '정인': {
    hanja: '正印',
    headline: '배움과 후원이 나를 키우는 해',
    core: '좋은 스승·자격·사람의 도움을 받기 좋은 해예요. 배우고 생각만 하다 끝나지 않게 해 본 사람이 되는 게 중요합니다.',
    kw: ['배움', '후원', '실행'],
    money: { do: '자격·학위·교육에 투자하면 결국 수입으로 돌아와요. 연초에 한 가지 자격을 정해 시험·수료 날짜를 박으세요.',
             watch: '준비만 오래 하고 시작을 미루기 쉬워요. 공부 3주 → 적용 1주처럼 실전에 쓸 기한을 정하세요.' },
    love:  { do: '상대를 통해 배우는 점이 많은 해예요. 고마운 마음을 고마워 한 마디로 자주 표현하면 관계가 더 깊어져요.',
             watch: '경험 많은 사람의 기준을 절대적으로 받아들이지 않도록 하세요. 결정은 내가 합니다.' },
    health:{ do: '많이 배우고 많이 앉아 있는 해예요. 하루 30분 이상 몸을 움직이는 날을 주 3회로 정하고, 정기 검진 하나는 예약하세요.',
             watch: '생각이 많아져 잠이 얕아지기 쉬워요. 저녁엔 카페인과 뉴스 소비를 줄이고 같은 시간에 눕기.' },
    q: [
      { t: '배울 것 하나 정하기', p: '1분기엔 자격증·강의·멘토 하나를 고르고, 시작일과 수료일을 달력에 먼저 적으세요.' },
      { t: '배운 것을 바로 써보기', p: '2분기는 배운 것을 업무·프로젝트에 한 번이라도 적용해 보는 것이 중요해요. 시험 삼아 한 주만 해 보세요.' },
      { t: '도움을 요청하는 때', p: '여름엔 혼자 해결하려 하지 말고 선배·동료에게 한 번 물어보세요. 질문 한 줄이 몇 시간을 줄여요.' },
      { t: '정리하고 자격·제안', p: '4분기엔 배운 것을 자격·포트폴리오·제안으로 마무리하세요. 수료증 한 장이 내년의 문을 열어요.' }
    ]
  }
};

/* ---------- 十神 확장 : 직업·성취 / 이동·변화 (v4.9.1 #41405) ---------- */
const NY_TG_EXTRA = {
  '비견': {
    career: { do: '맡고 싶은 일이 있으면 말로만 하지 말고, 이번 주 안에 담당 범위와 첫 마감을 글로 정리해 제안하세요.',
              watch: '동료와 같은 일을 두고 경쟁이 붙을 수 있어요. 내 성과는 작업 이력·숫자로 남겨 두세요.' },
    move:   { do: '혼자 움직이기보다 같은 방향의 사람과 함께하는 이동·행사가 도움이 돼요. 이번 분기 한 번은 밖으로 나가 보세요.',
              watch: '고집대로 밀어붙인 일정 변경은 변수가 돼요. 이동 전날 일정·교통을 한 번 더 확인하세요.' }
  },
  '겁재': {
    career: { do: '새 프로젝트가 들어오면 바로 달려들지 말고, 인력·예산·역할을 나눠 문서로 남기고 시작하세요.',
              watch: '동료·친구와의 공동 작업에서 공이 몰리거나 돈이 섞이기 쉬워요. 지분·수당은 시작 전에 정리하세요.' },
    move:   { do: '갑작스러운 이동·변경이 생기기 쉬운 해예요. 일정표에 20% 여유 시간을 남겨 두면 수월합니다.',
              watch: '충동적인 이직·이사·큰 이동은 조건을 하루 재고 결정하세요.' }
  },
  '식신': {
    career: { do: '잘하는 일을 포트폴리오·결과물로 남기면 좋은 평가가 따라와요. 이번 달에 대표 결과물 하나를 정리하세요.',
              watch: '즐거운 일에만 시간을 쓰다 마감이 밀리지 않게, 주간 일정에 마감일 먼저 박아 두세요.' },
    move:   { do: '배움이나 작품을 위한 짧은 여행·전시·답사가 좋은 자극이 돼요. 분기에 한 번은 계획해 보세요.',
              watch: '가볍게 떠나는 이동이 잦아지면 체력이 먼저 빠져요. 주말 하루는 집에서 쉬세요.' }
  },
  '상관': {
    career: { do: '발표·기획·제안에서 내 재능을 드러내 보세요. 결과물 한 개를 완성해 사람들 앞에 보여 주는 게 좋습니다.',
              watch: '윗사람·규칙과의 말다툼이 커지기 쉬워요. 제안은 감정 없이 대안 두 개로 정리해 전하세요.' },
    move:   { do: '직무·부서·자리 이동이 생기면 새 환경을 적극적으로 써 보세요. 변화 자체가 경력의 재료가 됩니다.',
              watch: '말로 인한 오해가 이동·협업의 발목을 잡지 않게, 중요한 내용은 글로 남기세요.' }
  },
  '편재': {
    career: { do: '새 수입원·새 프로젝트는 발을 넓히되, 하나가 자리 잡기 전에 다음에 손대지 않도록 기준을 정하세요.',
              watch: '여러 일을 동시에 벌이다 마감을 놓치지 않게, 진행 중인 일을 세 개 이하로 유지하세요.' },
    move:   { do: '출장·외부 미팅·새 지역 사람을 만나는 자리가 좋은 기회를 만들어요. 소개받은 약속은 적극적으로 나가 보세요.',
              watch: '이동이 잦은 달엔 피로·과소비가 붙어요. 이동 전날은 일찍 잠자리에 들고 지출 한도를 정하세요.' }
  },
  '정재': {
    career: { do: '맡은 일을 꼼꼼히 해 두면 성과가 쌓여 연말 평가·연봉협상으로 이어져요. 업무 일지 한 줄을 매일 남기세요.',
              watch: '성실함 때문에 일을 떠안고 보상을 못 받지 않도록, 업무 범위·수당을 서면으로 확인하세요.' },
    move:   { do: '큰 이동보다 한 곳에서 깊이 쌓는 게 이득인 해예요. 장기 프로젝트에 이름을 걸고 끝까지 가 보세요.',
              watch: '이직·이사 같은 결정은 재정이 안정된 뒤에 움직이세요. 충동적인 이동은 금물입니다.' }
  },
  '편관': {
    career: { do: '어려운 과제를 맡았을 때는 혼자 해결하려 하지 말고, 마감과 보고 주기를 먼저 정해 윗사람과 맞추세요.',
              watch: '책임이 몰려 과로로 이어지기 쉬워요. 핵심 업무 3개에 집중하고 나머지는 위임·조정하세요.' },
    move:   { do: '새 부서·새 환경 같은 도전이 오면 체력을 먼저 챙기며 받아들이세요. 변화를 피하지 않는 게 좋습니다.',
              watch: '무리한 일정·과도한 이동은 번아웃으로 돌아와요. 탄력 있는 출퇴근과 휴가를 미리 잡아 두세요.' }
  },
  '정관': {
    career: { do: '자격증·승진·인사평가 같은 공식 절차에서 유리한 해예요. 올해 목표 직책·자격을 하나 정해 일정을 잡으세요.',
              watch: '규정과 절차를 가볍게 넘기면 서류·계약에서 막힐 수 있어요. 제출 전 이틀 여유를 두고 확인하세요.' },
    move:   { do: '조직 안에서의 역할 변화·이직은 공식 절차를 밟을수록 잘 풀려요. 준비된 이력서·포트폴리오를 만들어 두세요.',
              watch: '체면에 신경 쓰다 무리한 이직·계약을 서두르지 않도록, 조건을 글로 비교한 뒤 움직이세요.' }
  },
  '편인': {
    career: { do: '새로운 기술·지식이 눈에 들어오는 해예요. 하나를 골라 자격·결과물로 남기면 직무 전환의 발판이 돼요.',
              watch: '관심이 여러 갈래로 퍼져 시작만 반복하지 않도록, 한 과목을 끝낸 뒤 다음에 손대세요.' },
    move:   { do: '혼자 생각이 많아지는 해엔 짧게라도 밖으로 나가 보세요. 카페·도서관 같은 새 공간이 아이디어를 돕습니다.',
              watch: '갑작스러운 이동·전환은 수면과 식사를 깨뜨리기 쉬워요. 결정 전 하루는 충분히 자고 다시 보세요.' }
  },
  '정인': {
    career: { do: '선배·멘토·교육의 도움을 받기 좋은 해예요. 배움 한 가지를 골라 자격·수료로 남기면 경력에 바로 붙습니다.',
              watch: '배우고 준비만 하다 적용을 미루지 않도록, 공부한 것을 업무에 써 볼 날짜를 먼저 정하세요.' },
    move:   { do: '새 환경·새 배움터로의 이동이 도움이 돼요. 연고 있는 곳에서 시작하면 적응이 빠릅니다.',
              watch: '주변의 권유에만 따라 이동하지 말고, 내 목표와 맞는지 먼저 적어 비교해 보세요.' }
  }
};

/* ---------- v4.9.1 — 5분야 메타 · 집중 분야 연결 ---------- */
const NY_AREA_META = {
  money:  { label: '재물운',      en: 'WEALTH',        em: '💰' },
  career: { label: '직업·성취운', en: 'CAREER',        em: '🧭' },
  love:   { label: '연애·대인운', en: 'LOVE · PEOPLE', em: '💞' },
  health: { label: '건강운',      en: 'HEALTH',        em: '🌿' },
  move:   { label: '이동·변화운', en: 'MOVE · CHANGE', em: '🧳' }
};
const NY_AREA_ORDER = ['money', 'career', 'love', 'health', 'move'];
const NY_FOCUS_AREAS = { all: [], money: ['money', 'career'], love: ['love'], health: ['health'] };
const NY_DAY_AREAS = [
  { key: 'money',  label: '재물·소비',     en: 'MONEY',  em: '💰' },
  { key: 'work',   label: '직장·학업',     en: 'WORK',   em: '🧭' },
  { key: 'love',   label: '애정·인간관계', en: 'LOVE',   em: '💞' },
  { key: 'health', label: '건강·컨디션',   en: 'HEALTH', em: '🌿' }
];

/* ---------- GA4 익명 이벤트 ---------- */
function nyTrack(name, params) {
  try { if (typeof gtag === 'function') gtag('event', String(name), params || {}); } catch (e) {}
}

/* ---------- v4.9.1 공용 계산 헬퍼 ---------- */
/* 2027년 각 달의 월간(干) — 기존 pillars() 월간 공식 재사용 (입춘 이후 월 기준 · 1월=丑월) */
function nyMonthPillar(year, m) {
  const yg = ((year - 4) % 10 + 10) % 10;
  const mj = m % 12;
  const order = (((m + 10) % 12) + 1);
  const mg = ((yg * 2 + 2 + (order - 1)) % 10 + 10) % 10;
  return { mg, mj };
}
/* 임의의 두 지지 관계 (육합·충·형·삼합·겹침) */
const NY_BR_SHAPE = {
  yukhap: { score: 6, kw: '육합' }, chung: { score: -6, kw: '충' }, hyeong: { score: -3, kw: '형' },
  samhap: { score: 4, kw: '삼합' }, same: { score: 2, kw: '겹침' }, none: { score: 0, kw: '무난' }
};
function nyBranchPair(a, b) {
  if (isHapPair(a, b)) return NY_BR_SHAPE.yukhap;
  if (isChungPair(a, b)) return NY_BR_SHAPE.chung;
  if (a === b) return NY_BR_SHAPE.same;
  const hy = [[2, 5], [5, 8], [8, 2], [1, 10], [10, 7], [7, 1], [0, 3], [3, 0]];
  if (hy.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a))) return NY_BR_SHAPE.hyeong;
  const grp = [[8, 0, 4], [11, 3, 7], [2, 6, 10], [5, 9, 1]];
  if (grp.some(g => g.indexOf(a) >= 0 && g.indexOf(b) >= 0)) return NY_BR_SHAPE.samhap;
  return NY_BR_SHAPE.none;
}

/* 행운의 요소 (컬러 스와치 실제 hex · 숫자 · 방향 · 시간대) */
const NY_LUCKY = {
  mok: { colors: [{ name: '세이지 그린', hex: '#7FA98A' }, { name: '올리브 그린', hex: '#8A9A5B' }], nums: [3, 8], dir: '동쪽', time: '오전 5–7시 (묘시)' },
  hwa: { colors: [{ name: '코랄 레드', hex: '#D96C55' }, { name: '웜 테라코타', hex: '#C96F4A' }], nums: [2, 7], dir: '남쪽', time: '오전 11시–오후 1시 (오시)' },
  to:  { colors: [{ name: '샴페인 베이지', hex: '#D4B483' }, { name: '웜 샌드', hex: '#C9A46B' }], nums: [5, 0], dir: '남서쪽', time: '오후 1–3시 (미시)' },
  geum:{ colors: [{ name: '웜 실버', hex: '#B9C0C7' }, { name: '아이보리 실버', hex: '#D9D6CE' }], nums: [4, 9], dir: '서쪽', time: '오후 5–7시 (유시)' },
  su:  { colors: [{ name: '딥 네이비', hex: '#3F6E93' }, { name: '미드나잇 블루', hex: '#2E4A6B' }], nums: [1, 6], dir: '북쪽', time: '오후 9–11시 (해시)' }
};
function nyLucky(seed, el) {
  const m = NY_LUCKY[el] || NY_LUCKY.su;
  const h = hashStr(seed + '|lucky|' + el);
  const c = m.colors[h % m.colors.length];
  const n = m.nums[Math.floor(h / 7) % m.nums.length];
  return { el, elKr: ELEM[el].kr, elHan: ELEM[el].han, color: c.name, hex: c.hex, num: n, dir: m.dir, time: m.time };
}

/* 오행 분포 — 기존 만세력 elCount(시주 미상 시 6글자) 기준 */
const NY_ELEM_ADVICE = {
  mok: '배우기·기록처럼 자라게 하는 루틴을 주 1회 넣어 보세요.',
  hwa: '발표·글쓰기처럼 드러낼 자리를 한 달에 한 번 만들어 보세요.',
  to: '수면·식사 시간을 고정하고 월 1회 정리하는 습관이 도움이 돼요.',
  geum: '구독 정리·지출 기준처럼 끊고 정리하는 규칙을 하나 세워 보세요.',
  su: '잠 7시간·물 충분히·15분 산책처럼 회복 시간을 먼저 챙기세요.'
};
function nyElemDist(base) {
  const total = EK.reduce((s, k) => s + (base[k] || 0), 0) || 1;
  const items = EK.map(k => ({ k, han: ELEM[k].han, kr: ELEM[k].kr, hex: ELEM[k].hex, count: base[k] || 0, pct: Math.round((base[k] || 0) / total * 100) }));
  const maxC = Math.max(...items.map(x => x.count));
  const minC = Math.min(...items.map(x => x.count));
  return { items, total, strong: items.find(x => x.count === maxC), weaks: items.filter(x => x.count === minC), maxC, minC };
}
function nyElemHTML(dist) {
  const rows = dist.items.map(it =>
    `<div class="ed-row"><span class="ed-h" style="color:${it.hex}">${it.han}<i>${it.kr}</i></span>` +
    `<span class="ed-track"><i style="width:${Math.max(5, Math.round(it.count / dist.total * 100))}%;background:linear-gradient(90deg,${it.hex}cc,${it.hex})"></i></span>` +
    `<span class="ed-c"><span class="ed-ct"><b>${it.count}</b>/${dist.total}</span><em>${it.pct}%</em></span></div>`).join('');
  const wk = dist.weaks.map(x => `${x.kr}(${x.han})`).join('·');
  const line = `가장 강한 기운 <b>${dist.strong.kr}(${dist.strong.han}) ${dist.strong.pct}%</b> · 가장 부족한 기운 <b>${wk} ${dist.weaks[0].pct}%</b> — ${NY_ELEM_ADVICE[dist.weaks[0].k]}`;
  return { rows, line };
}

/* 2027 월별 에너지 흐름 (월간·월지 × 내 일주 · 결정론적) */
function nyMonths(p, seed, need) {
  const tgW = { 식신: 5, 정재: 5, 정관: 4, 정인: 4, 편재: 2, 비견: 2, 상관: 1, 편인: 0, 편관: -2, 겁재: -2 };
  const months = [];
  for (let m = 1; m <= 12; m++) {
    const mp = nyMonthPillar(2027, m);
    const mtg = nyTenGod(p.dg, mp.mg);
    let s = 62 + (tgW[mtg] || 0);
    const b1 = nyBranchPair(p.dj, mp.mj);
    const b2 = nyBranchPair(p.yj, mp.mj);
    s += b1.score * 0.9 + b2.score * 0.3;
    if (GAN_EL[mp.mg] === need) s += 3;
    if (JI_EL[mp.mj] === need) s += 2;
    s += (hashStr(seed + '|mo' + m) % 7) - 3;
    s = Math.max(35, Math.min(95, Math.round(s)));
    months.push({ m, score: s, mg: mp.mg, mj: mp.mj, mgKr: GAN_KR[mp.mg], mjKr: JI_KR[mp.mj], kw: b1.kw, tone: 'normal' });
  }
  const desc = months.slice().sort((a, b) => b.score - a.score || a.m - b.m);
  const best = desc.slice(0, 2).map(x => x.m);
  let asc = months.slice().sort((a, b) => a.score - b.score || a.m - b.m);
  let caution = asc.filter(x => x.score <= 60).slice(0, 2).map(x => x.m);
  if (!caution.length) caution = asc.slice(0, 1).map(x => x.m);
  caution.sort((a, b) => a - b);
  months.forEach(x => { x.tone = best.indexOf(x.m) >= 0 ? 'best' : (caution.indexOf(x.m) >= 0 ? 'caution' : 'normal'); });
  return { months, best, caution };
}

/* 2027 삼재 참고 — 2025 을사(들) ~ 2026 병오(눌) ~ 2027 정미(날) 삼재는 돼지·토끼·양띠(亥卯未) */
function nySamjae(p) {
  const active = [11, 3, 7].indexOf(p.yj) >= 0;
  return {
    active,
    zodiac: NY_ZODIAC[p.yj] || '',
    badge: active ? '날삼재 · 삼재 3년차' : '삼재 해당 없음',
    line: active
      ? '2025 을사(들삼재) → 2026 병오(눌삼재) → 2027 정미(날삼재). 지난 2년을 정리하고 빠져나가는 마무리 해예요. 새 판을 무리하게 벌이기보다 정리·마무리·건강 챙기기에 집중하면 다음 9년이 가벼워집니다.'
      : '2027 정미년 삼재는 돼지·토끼·양띠(亥卯未)의 날삼재예요. 내 띠는 삼재에 해당하지 않습니다.',
    note: '참고용 민속 기준(태어난 해 띠 한 글자 · 입춘 기준) · 공포가 아니라 참고용 정보로만 봐 주세요.'
  };
}

/* 2027 5분야 점수 + 총운 (0~100) */
function nyAreaScores(p, tgName, yearRel, dayRel, monthRel, projPct, need, seed) {
  const tgType = ({ 비견: '비겁', 겁재: '비겁', 식신: '식상', 상관: '식상', 편재: '재성', 정재: '재성', 편관: '관성', 정관: '관성', 편인: '인성', 정인: '인성' })[tgName] || '기타';
  const yTone = ({ good: 5, caution: -3, amplify: 2, neutral: 1 })[yearRel.tone] || 0;
  const dTone = ({ good: 5, caution: -4, amplify: 2, neutral: 1 })[dayRel.tone] || 0;
  const mTone = ({ good: 3, caution: -2, amplify: 1, neutral: 0 })[monthRel.tone] || 0;
  const gapProj = Math.max(...EK.map(k => projPct[k])) - Math.min(...EK.map(k => projPct[k]));
  const J = (salt, n) => ((hashStr(seed + '|as|' + salt) % ((n || 4) * 2 + 1)) - (n || 4));
  const clamp = v => Math.max(42, Math.min(96, Math.round(v)));
  const sc = {};
  sc.money = clamp(63 + (tgType === '재성' ? 10 : tgType === '식상' ? 6 : tgType === '관성' ? 1 : tgType === '인성' ? 2 : 0) + yTone + dTone * 0.5 + (dayRel.code === 'yukhap' ? 3 : 0) + J('money', 4));
  sc.career = clamp(63 + (tgType === '관성' ? 9 : tgType === '인성' ? 7 : tgType === '식상' ? 6 : tgType === '재성' ? 3 : 0) + yTone + dTone * 0.4 + mTone + J('career', 4));
  sc.love = clamp(63 + dTone * 1.2 + mTone + ((tgType === '인성' || tgType === '식상') ? 3 : 0) + (dayRel.tone === 'good' ? 4 : dayRel.tone === 'caution' ? -3 : 0) + J('love', 4));
  sc.health = clamp(63 + (gapProj <= 26 ? 4 : gapProj >= 36 ? -4 : 0) + (tgName === '편관' ? -5 : 0) + (yearRel.tone === 'caution' ? -2 : 1) + ((need === 'su' || need === 'mok') ? 3 : 0) + J('health', 4));
  sc.move = clamp(63 + (['chung', 'hyeong', 'hae'].indexOf(yearRel.code) >= 0 ? 7 : yearRel.tone === 'good' ? 5 : yearRel.tone === 'amplify' ? 5 : 3) + (dayRel.tone === 'caution' ? 3 : dayRel.tone === 'good' ? 2 : 0) + ((tgType === '식상' || tgType === '재성') ? 3 : 0) + J('move', 4));
  sc.total = Math.round((sc.money + sc.career + sc.love + sc.health + sc.move) / 5);
  return sc;
}
function nyScoreTier(s) {
  if (s >= 80) return { cls: 'great', label: '매우 좋음' };
  if (s >= 70) return { cls: 'good', label: '좋음' };
  if (s >= 60) return { cls: 'mid', label: '무난' };
  if (s >= 52) return { cls: 'low', label: '조절 필요' };
  return { cls: 'warn', label: '신중' };
}
function nyTotalTitle(t) {
  if (t >= 85) return '흐름이 활짝 열려, 밀어붙이기 좋은 해';
  if (t >= 76) return '기운이 받쳐 주는 해, 하나씩 결실로';
  if (t >= 66) return '무난하게 흐르는 해, 균형이 관건';
  if (t >= 56) return '속도를 조절하며 내실을 쌓을 해';
  return '쉬어 가며 정리하면 좋은 해';
}

/* ============================================================
   결정론적 풀이 엔진
   ============================================================ */
function nyAnalyze(inp) {
  const h = (inp.h === '' || inp.h === null || inp.h === undefined) ? null : +inp.h;
  const p = pillars(inp.y, inp.m, inp.d, h);
  const base = elCount(p);
  const bp = pct(base);
  const ilEl = GAN_EL[p.dg];
  const tgName = nyTenGod(p.dg, NY_YEAR.gan);
  const tg = Object.assign({}, NY_TG[tgName] || NY_TG['정재'], NY_TG_EXTRA[tgName] || {});
  const yearRel = nyBranchRel(p.yj);
  const dayRel = nyBranchRel(p.dj);
  const monthRel = nyBranchRel(p.mj);
  const zodiac = NY_ZODIAC[p.yj] || '양';

  /* 2027 丁(화)·未(토)를 내 사주에 얹었다고 보고, 가장 얇아지는 기운 = 보완 기운 */
  const proj = {};
  EK.forEach(k => { proj[k] = bp[k] + (k === 'hwa' ? 12 : 0) + (k === 'to' ? 12 : 0); });
  const need = EK.reduce((a, k) => proj[k] < proj[a] ? k : a, 'mok');
  const needInfo = NY_NEED[need];
  const projPct = pct(proj);

  /* 2027 행운의 한 잔 — 알콜 1종 + 논알콜 1종 (보완 기운 축 · 생년 기준 결정론적 선택) */
  const focus = (NY_FOCUS.some(f => f.id === inp.focus)) ? inp.focus : 'all';
  const seed = hashStr(`ny2027|${inp.y}-${inp.m}-${inp.d}|${inp.h || ''}|${need}|${focus}`);
  const pickOf = pool => pool.slice().sort((a, b) => (hashStr(seed + '|' + a.id) % 997) - (hashStr(seed + '|' + b.id) % 997))[0];
  const alcPool = DRINKS.filter(d => d.axis === need && !isNA(d));
  const naPool = DRINKS.filter(d => d.axis === need && isNA(d));
  const drinkAlc = pickOf(alcPool.length ? alcPool : DRINKS.filter(d => !isNA(d)));
  const drinkNa = pickOf(naPool.length ? naPool : DRINKS.filter(d => isNA(d)));

  /* 사분기 흐름 */
  const brQ = NY_BR_Q[yearRel.code] || NY_BR_Q.none;
  const basePower = [3, 5, 4, 3];
  const quarters = [0, 1, 2, 3].map(i => {
    let power = basePower[i];
    if (yearRel.tone === 'caution' && i === 2) power -= 1;
    if (yearRel.tone === 'good' && (i === 1 || i === 3)) power = Math.min(5, power + 1);
    if (yearRel.tone === 'amplify' && i === 1) power = Math.min(5, power + 1);
    power = Math.max(1, Math.min(5, power));
    let point = tg.q[i].p;
    if (brQ[i]) point += ' ' + brQ[i];
    return {
      key: 'Q' + (i + 1),
      months: ['1–3월', '4–6월', '7–9월', '10–12월'][i],
      phase: ['정비', '실행', '점검', '수확'][i],
      title: tg.q[i].t,
      point,
      action: NY_FOCUS_Q[focus][i],
      power
    };
  });

  /* 5분야 점수 + DO/WATCH — 선택한 집중 분야 우선 배치 */
  const scores = nyAreaScores(p, tgName, yearRel, dayRel, monthRel, projPct, need, seed);
  const focusKeys = NY_FOCUS_AREAS[focus] || [];
  const order = focusKeys.length
    ? [...focusKeys, ...NY_AREA_ORDER.filter(k => focusKeys.indexOf(k) < 0)]
    : NY_AREA_ORDER.slice();
  const areas = order.map(k => ({
    key: k,
    label: NY_AREA_META[k].label,
    en: NY_AREA_META[k].en,
    em: NY_AREA_META[k].em,
    focus: focusKeys.indexOf(k) >= 0,
    score: scores[k],
    tier: nyScoreTier(scores[k]),
    do: tg[k].do,
    watch: tg[k].watch
  }));

  /* v4.9.1 — 월별 흐름 · 오행 분포 · 행운 요소 · 삼재 */
  const elDist = nyElemDist(base);
  const lucky = nyLucky(seed, need);
  const mon = nyMonths(p, seed, need);
  const samjae = nySamjae(p);
  const totalTitle = nyTotalTitle(scores.total);

  const kws = [tg.kw[0], tg.kw[1], yearRel.kw].filter((v, i, a) => v && a.indexOf(v) === i).slice(0, 3);
  while (kws.length < 3) kws.push(['정리', '실행', '균형'][kws.length]);

  const oneLine = `${GAN[p.dg]}${JI[p.dj]}일주 · ${zodiac}띠 × 丁未년 — 천간 丁은 ${tgName}, 지지 未는 ${yearRel.kw}. ${tg.core}`;

  return {
    inp: { ...inp, focus, h: inp.h || '' },
    p, base, bp, proj, projPct, need, needInfo,
    tgName, tg, ilEl, zodiac,
    yearRel, dayRel, monthRel,
    kws, oneLine, quarters, areas, focus, scores, totalTitle,
    elDist, lucky, months: mon.months, bestMonths: mon.best, cautionMonths: mon.caution, samjae,
    drinkAlc, drinkNa,
    cardNeed: `2027 보완 기운 — ${needInfo.kr}(${needInfo.han}) ${projPct[need]}% · ${needInfo.cardTip}`
  };
}

function nyRelChips(res) {
  const chip = (rel, where) => {
    const cls = rel.tone === 'good' ? 'good' : (rel.tone === 'caution' ? 'caution' : '');
    return `<span class="ny-relchip ${cls}">${where} × 未 · ${esc(rel.kw)}</span>`;
  };
  const out = [
    chip(res.yearRel, `띠 ${res.zodiac}(${JI[res.p.yj]})`),
    chip(res.dayRel, `일지 ${JI[res.p.dj]}`)
  ];
  if (res.monthRel.code !== 'none') out.push(chip(res.monthRel, `월지 ${JI[res.p.mj]}`));
  return out.join('');
}

function nyDrinkHTML(drink, kind, res) {
  const isNa = kind === 'na';
  const kindLabel = isNa ? 'NON-ALCOHOL · 논알콜' : 'ALCOHOL · 19+';
  const glassKr = (typeof GLASS_KR !== 'undefined' && GLASS_KR[drink.glass]) || drink.glass || '';
  const tl = (drink.cat === '전통주' && typeof TL_SHOP !== 'undefined' && TL_SHOP[drink.id]) ? TL_SHOP[drink.id] : null;
  const oref = (typeof officialRefFor === 'function') ? officialRefFor(drink) : null;
  const links = [];
  if (tl) links.push(`<a class="tl" href="${tl.url}" target="_blank" rel="noopener noreferrer" data-ny-tl="${drink.id}" data-kind="${kind}">술담화에서 보기 ↗</a>`);
  else if (oref) links.push(`<a class="tl" href="${oref.url}" target="_blank" rel="noopener noreferrer" data-ny-tl="${drink.id}" data-kind="${kind}">공식 정보 보기 ↗</a>`);
  return `<article class="ny-drink ${isNa ? 'na' : ''}" aria-label="2027 행운의 ${isNa ? '논알콜' : '알콜'} 한 잔 — ${esc(drink.name)}">
    <div class="top">
      <span class="th"><img src="assets/${drink.img}" alt="${esc(drink.name)} 일러스트" loading="lazy"></span>
      <div class="tx">
        <span class="kind">${kindLabel}</span>
        <div class="nm">${esc(drink.name)}</div>
        <div class="en">${esc(drink.en || '')}</div>
        <div class="mt">${esc(drink.cat)} · ${esc(drink.abv)} · ${esc(glassKr)}</div>
      </div>
    </div>
    <p class="tg">${esc(drink.tag || '')}</p>
    <div class="acts">
      <button class="rc" type="button" data-ny-recipe="${drink.id}" data-kind="${kind}">레시피·재료·글래스 보기 →</button>
      ${links.join('')}
    </div>
  </article>`;
}

/* ---------- 공용 HTML 조각 (v4.9.1) ---------- */
function nyGaugeHTML(score, label, idSuffix) {
  const C = 2 * Math.PI * 52;
  const off = C * (1 - Math.max(0, Math.min(100, score)) / 100);
  const gid = 'gaugeGold_' + (idSuffix || 'x');
  return `<div class="gauge" role="img" aria-label="${esc(label || '총운')} ${score}점 (100점 만점)">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FFF8EA"/><stop offset=".5" stop-color="#F5E6C4"/><stop offset="1" stop-color="#E4C578"/>
      </linearGradient></defs>
      <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="10"/>
      <circle cx="60" cy="60" r="52" fill="none" stroke="url(#${gid})" stroke-width="10" stroke-linecap="round"
        stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 60 60)"/>
    </svg>
    <div class="gauge-in"><b>${score}</b><small>${esc(label || '총운')} · 100</small></div>
  </div>`;
}

function nyLuckyHTML(lucky) {
  const cells = [
    `<div class="lk-cell"><span class="lk-k">행운의 컬러</span><span class="lk-sw" style="background:${lucky.hex}" aria-hidden="true"></span><b class="lk-v">${esc(lucky.color)}</b><small>${lucky.hex.toUpperCase()}</small></div>`,
    `<div class="lk-cell"><span class="lk-k">행운의 숫자</span><b class="lk-v big">${lucky.num}</b><small>${lucky.elHan}(${lucky.elKr}) 기운의 수</small></div>`,
    `<div class="lk-cell"><span class="lk-k">행운의 방향</span><b class="lk-v">${esc(lucky.dir)}</b><small>${lucky.elHan}(${lucky.elKr})의 자리</small></div>`,
    `<div class="lk-cell"><span class="lk-k">행운의 시간대</span><b class="lk-v sm">${esc(lucky.time)}</b><small>그 시간에 하나만 실행</small></div>`
  ].join('');
  return `<div class="lk-grid" role="group" aria-label="행운의 요소 — 컬러·숫자·방향·시간대">${cells}</div>`;
}

function nyMonthChartHTML(res) {
  const scores = res.months.map(m => m.score);
  const lo = Math.min(40, Math.floor(Math.min(...scores) / 5) * 5 - 5);
  const hi = Math.max(85, Math.ceil(Math.max(...scores) / 5) * 5 + 5);
  const bars = res.months.map(mo => {
    const h = Math.max(8, Math.round((mo.score - lo) / (hi - lo) * 100));
    return `<div class="nym-col ${mo.tone}" title="2027년 ${mo.m}월 · ${mo.mgKr}${mo.mjKr}월 · ${mo.score}점" aria-label="2027년 ${mo.m}월 ${mo.score}점">
      <span class="nym-sc">${mo.score}</span>
      <div class="nym-track"><i style="height:${h}%"></i></div>
      <span class="nym-m">${mo.m}</span>
    </div>`;
  }).join('');
  const bestTxt = res.bestMonths.map(m => m + '월').join(' · ');
  const cauTxt = res.cautionMonths.map(m => m + '월').join(' · ');
  return `<div class="nym" role="group" aria-label="2027 월별 에너지 흐름 그래프">
    <div class="nym-bars">${bars}</div>
    <div class="nym-badges">
      <span class="nym-b best">✨ 가장 빛나는 달 <b>${bestTxt}</b></span>
      <span class="nym-b caution">⚠️ 속도 조절할 달 <b>${cauTxt}</b></span>
    </div>
    <p class="nym-note">1~12월 점수는 2027년 절입 기준 월지·월간을 내 일주와 견준 간이 계산이에요. 달력 월 기준이며, 가장 높은 달과 낮은 달을 배지로 짚어 드렸어요.</p>
  </div>`;
}

function nySamjaeHTML(sj) {
  return `<div class="ny-samjae ${sj.active ? 'on' : ''}">
    <div class="sj-head">
      <span class="sj-k">2027 삼재 참고</span>
      <span class="sj-b">${sj.active ? '🐑 ' + esc(sj.badge) : esc(sj.badge)}</span>
    </div>
    <p class="sj-line">${esc(sj.line)}</p>
    <small class="sj-note">${esc(sj.note)}</small>
  </div>`;
}

/* ============================================================
   v4.9.3 — 고급술 7등급 매핑 (LIQUOR GRADE) · v4.9.9 % 표시 전면 제거
   등급 구간(limit)은 앱의 실제 점수 분포(신년운세 8,000건 · 오늘의 운세 8,000건,
   서로 다른 생년월일·날짜 무작위 추출)로 내부 계산만 하고, 화면·카드·공유 이미지에는
   % 숫자를 일절 노출하지 않는다.
   ============================================================ */
const LIQ_TIERS = [
  /* v4.9.4 — subNy: 2027 신년운세('해') · subDay: 오늘의 운세('날') — 모드별 문구 분리 */
  { id: 'sp', rank: 'S+', limit: 1, name: '로마네 꽁띠 DRC', en: 'ROMANÉE-CONTI · GRAND CRU',
    subNy: '전설의 한 병 — 돔 페리뇽보다 더 귀한, 세상에서 가장 비싼 와인이 빛나는 해',
    subDay: '전설의 한 병 — 돔 페리뇽보다 더 귀한, 세상에서 가장 비싼 와인이 빛나는 날',
    gradeDay: '전설의 날 — 모든 기운이 한데 모여 빛나는 날', accent: '#F0B4C8',
    img: 'assets/tier-splus.webp', alt: '로마네 꽁띠 DRC를 닮은 와인 한 병과 버건디 잔' },
  { id: 's', rank: 'S', limit: 4, name: '돔 페리뇽 빈티지', en: 'DOM PÉRIGNON VINTAGE',
    subNy: '샴페인의 왕관 — 열어야 할 이유가 생긴 해',
    subDay: '샴페인의 왕관 — 열어야 할 이유가 생긴 날',
    gradeDay: '정점의 날 — 열어야 할 이유가 생긴 날', accent: '#F7E1A6',
    img: 'assets/tier-s.webp', alt: '돔 페리뇽 빈티지를 닮은 샴페인 한 병과 샴페인 잔' },
  { id: 'a', rank: 'A', limit: 10, name: '발렌타인 30년산', en: 'BALLANTINE’S 30 YEARS',
    subNy: '깊은 숙성의 품격 — 묵혀 온 30년이 빛을 보는 해',
    subDay: '깊은 숙성의 품격 — 묵혀 온 30년이 빛을 보는 날',
    gradeDay: '깊은 숙성의 품격 — 묵혀 온 시간이 빛을 보는 날', accent: '#F0BE88',
    img: 'assets/tier-a.webp', alt: '30년 숙성 위스키를 닮은 한 병과 온더락 잔' },
  { id: 'b', rank: 'B', limit: 25, name: '글렌피딕 15년', en: 'GLENFIDDICH 15 YEARS',
    subNy: '균형 잡힌 싱글몰트 — 부드럽게, 그러나 분명하게 흐르는 해',
    subDay: '균형 잡힌 싱글몰트 — 부드럽게, 그러나 분명하게 흐르는 날',
    gradeDay: '균형 잡힌 날 — 부드럽게, 그러나 분명하게 흐르는 날', accent: '#E5BE95',
    img: 'assets/tier-b.webp', alt: '싱글몰트 위스키를 닮은 한 병과 테이스팅 잔' },
  { id: 'c', rank: 'C', limit: 50, name: '클래식 진토닉', en: 'CLASSIC GIN & TONIC',
    subNy: '산뜻하고 무난한 한 잔 — 어디에나 잘 어울리는 해',
    subDay: '산뜻하고 무난한 한 잔 — 어디에나 잘 어울리는 날',
    gradeDay: '산뜻하고 무난한 날 — 어디에나 잘 어울리는 날', accent: '#C9E6D8',
    img: 'assets/tier-c.webp', alt: '라임과 로즈메리를 얹은 클래식 진토닉 한 잔' },
  { id: 'd', rank: 'D', limit: 75, name: '시원한 생맥주 500cc', en: 'DRAFT BEER · 500CC',
    subNy: '잠시 숨 고르는 해 — 여유롭게 흘려보내면 되는 해',
    subDay: '잠시 숨 고르는 날 — 여유롭게 흘려보내면 되는 날',
    gradeDay: '잠시 숨 고르는 날 — 여유롭게 흘려보내면 되는 날', accent: '#F0D68C',
    img: 'assets/tier-d.webp', alt: '하얀 거품이 가득한 생맥주 한 잔' },
  { id: 'e', rank: 'E', limit: 90, name: '초록병 소주 한 잔', en: 'SOJU · ONE SHOT',
    subNy: '액운 털어내는 리셋의 해 — 한 잔 기울이고 새해를 새로',
    subDay: '액운 털어내는 리셋의 날 — 한 잔 기울이고 내일을 새로',
    gradeDay: '액운 털어내는 리셋의 날 — 마음을 비우고 내일을 새로', accent: '#A9E6BF',
    img: 'assets/tier-e.webp', alt: '초록병 소주 한 병과 소주잔' }
];
/* 모드별 술 등급 한 줄 카피 — 신년운세는 '해', 오늘의 운세는 '날' */
function liqSub(t, mode) { return (mode === 'day' ? t.subDay : t.subNy) || t.subNy || t.subDay || ''; }
/* 점수 → 등급 구간값 (내부 계산 전용 · 화면 표시 없음). 표본: 신년운세 8,000건 · 오늘의 운세 8,000건 */
const LIQ_PCT_NY = {35:100,36:100,37:100,38:100,39:100,40:100,41:100,42:100,43:100,44:100,45:100,46:100,47:100,48:100,49:100,50:100,51:100,52:100,53:100,54:100,55:100,56:100,57:100,58:100,59:100,60:99,61:99,62:97,63:93,64:87,65:79,66:68,67:56,68:43,69:32,70:21,71:14,72:8,73:4,74:2,75:1,76:1,77:1,78:1,79:1,80:1,81:1,82:1,83:1,84:1,85:1,86:1,87:1,88:1,89:1,90:1,91:1,92:1,93:1,94:1,95:1,96:1,97:1,98:1,99:1,100:1};
const LIQ_PCT_DAY = {35:100,36:100,37:100,38:100,39:100,40:100,41:100,42:100,43:100,44:100,45:100,46:100,47:100,48:100,49:100,50:100,51:100,52:100,53:100,54:100,55:100,56:99,57:98,58:95,59:91,60:86,61:82,62:79,63:74,64:65,65:53,66:40,67:27,68:17,69:9,70:4,71:2,72:1,73:1,74:1,75:1,76:1,77:1,78:1,79:1,80:1,81:1,82:1,83:1,84:1,85:1,86:1,87:1,88:1,89:1,90:1,91:1,92:1,93:1,94:1,95:1,96:1,97:1,98:1,99:1,100:1};

function liqPercentile(score, mode) {
  const tb = (mode === 'day') ? LIQ_PCT_DAY : LIQ_PCT_NY;
  const s = Math.max(0, Math.min(100, Math.round(+score || 0)));
  return tb[s] || 100;
}
function liqTierOfPct(pct) {
  for (let i = 0; i < LIQ_TIERS.length; i++) if (pct <= LIQ_TIERS[i].limit) return LIQ_TIERS[i];
  return LIQ_TIERS[LIQ_TIERS.length - 1];
}
function liqRank(score, mode) {
  const m = (mode === 'day') ? 'day' : 'ny';
  const sc = Math.round(+score || 0);
  const pct = liqPercentile(sc, m);
  return { mode: m, score: sc, pct, tier: liqTierOfPct(pct) };
}

/* 총운 게이지 바로 아래 — 술 등급 배지 카드 (v4.9.9 · % 숫자 없음) */
function liqCardHTML(score, mode) {
  const r = liqRank(score, mode), t = r.tier, idx = LIQ_TIERS.indexOf(t);
  const isDay = r.mode === 'day';
  const cells = LIQ_TIERS.map((x, i) => `<span class="lq-cell${i === idx ? ' on' : ''}"${i === idx ? ' aria-current="true"' : ''}><b>${x.rank}</b></span>`).join('');
  return `<section class="lq-card" data-liq-mode="${r.mode}" data-liq-tier="${t.id}" data-liq-score="${r.score}" style="--lq-accent:${t.accent}" aria-label="주모댕이 술 등급 — ${t.rank}등급 ${esc(t.name)}">
    <div class="lq-head">
      <span class="lq-k">LIQUOR GRADE · 주모댕이 술 등급</span>
      <button class="lq-all" type="button" data-liq-open>전 등급 도감 보기 →</button>
    </div>
    <div class="lq-main">
      <button class="lq-photo" type="button" data-liq-open aria-label="전 등급 도감 보기 — ${esc(t.name)}">
        <img src="${t.img}" alt="${esc(t.alt)}" width="92" height="92" loading="lazy" decoding="async">
        <span class="lq-grade" aria-hidden="true">${t.rank}</span>
      </button>
      <div class="lq-tx">
        <div class="lq-pct"><b>${t.rank}</b>등급</div>
        <div class="lq-name">${esc(t.name)}</div>
        <p class="lq-sub">${esc(liqSub(t, r.mode))}</p>
      </div>
    </div>
    <div class="lq-scale" role="img" aria-label="술 등급 7단계 중 내 위치 — ${t.rank}등급">${cells}</div>
    <p class="lq-foot">${isDay ? '오늘 총운' : '2027 총운'} <b>${r.score}점</b> — 이 기운에 어울리는 한 잔은 <b>${t.rank}등급 ${esc(t.name)}</b></p>
  </section>`;
}

/* v4.9.11 — 오늘의 운세 등급 카드 (일 운세 전용)
   술 사진·술 이름·술 등급 도감 버튼 없이, 오늘의 운세 등급(S+~E)과 컨디션 한 줄만 보여 준다.
   신년운세의 「LIQUOR GRADE · 주모댕이 술 등급」 카드(liqCardHTML)는 그대로 유지한다. */
function dayGradeCardHTML(score) {
  const r = liqRank(score, 'day'), t = r.tier, idx = LIQ_TIERS.indexOf(t);
  const cells = LIQ_TIERS.map((x, i) => `<span class="lq-cell${i === idx ? ' on' : ''}"${i === idx ? ' aria-current="true"' : ''}><b>${x.rank}</b></span>`).join('');
  return `<section class="lq-card dg-card" data-grade-mode="day" data-grade-tier="${t.id}" data-grade-score="${r.score}" style="--lq-accent:${t.accent}" aria-label="오늘의 운세 등급 — ${t.rank}등급">
    <div class="lq-head">
      <span class="lq-k">TODAY'S GRADE · 오늘의 운세 등급</span>
    </div>
    <div class="dg-main">
      <div class="dg-badge"><b>${t.rank}</b><span>등급</span></div>
      <p class="dg-sub">${esc(t.gradeDay)}</p>
    </div>
    <div class="lq-scale" role="img" aria-label="오늘의 운세 등급 7단계 중 내 위치 — ${t.rank}등급">${cells}</div>
    <p class="lq-foot">오늘 총운 <b>${r.score}점</b> — <b>${t.rank}등급</b> 흐름</p>
  </section>`;
}

/* ---------- 술 등급 도감 모달 (신년운세 전용 · v4.9.11부터 일 운세에서는 술 등급을 쓰지 않는다) ---------- */
const LIQ = { cur: null, opener: null };
function liqFillModal() {
  const cur = LIQ.cur, box = $('#liq-mcur'), list = $('#liq-list');
  if (!cur || !box || !list) return;
  const idx = LIQ_TIERS.indexOf(cur.tier);
  box.innerHTML = `<div class="lq-mcur-in" style="--lq-accent:${cur.tier.accent}">
    <img src="${cur.tier.img}" alt="" width="46" height="46">
    <div class="lq-mcur-tx"><span>${cur.mode === 'day' ? '오늘의 운세' : '2027 신년운세'} · 내 등급</span>
    <b>${cur.tier.rank}등급 · ${esc(cur.tier.name)}</b></div>
  </div>`;
  list.innerHTML = LIQ_TIERS.map((t, i) => `<li class="lq-row${i === idx ? ' on' : ''}" style="--lq-accent:${t.accent}"${i === idx ? ' aria-current="true"' : ''}>
      <span class="lq-rimg"><img src="${t.img}" alt="${esc(t.alt)}" width="56" height="56" loading="lazy" decoding="async"></span>
      <span class="lq-rtx">
        <span class="lq-rname"><span class="lq-rgrade">${t.rank}</span>${esc(t.name)}${i === idx ? '<em class="lq-me">내 등급</em>' : ''}</span>
        <span class="lq-rsub">${esc(liqSub(t, cur.mode))}</span>
      </span>
      <span class="lq-rr"><small>${esc(t.en)}</small></span>
    </li>`).join('');
}
function liqOpenModal(rank, opener) {
  const m = $('#liq-modal'); if (!m) return;
  if (rank) LIQ.cur = rank;
  if (!LIQ.cur) return;
  LIQ.opener = opener || document.activeElement;
  liqFillModal();
  m.hidden = false;
  document.body.classList.add('liq-lock');
  const c = $('#liq-close'); if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  try { nyTrack('liq_rank_open', { mode: LIQ.cur.mode, tier: LIQ.cur.tier.id, pct: LIQ.cur.pct }); } catch (e) {}
}
function liqCloseModal() {
  const m = $('#liq-modal'); if (!m || m.hidden) return;
  m.hidden = true;
  document.body.classList.remove('liq-lock');
  const op = LIQ.opener;
  if (op && typeof op.focus === 'function') { try { op.focus({ preventScroll: true }); } catch (e) {} }
}

/* ---------- 오늘의 운세 — 총운 게이지 · 4분야 점수 · 실전 풀이 ---------- */
const NY_DAY_TEXT = {
  money: {
    good: [
      '들어오는 흐름이 괜찮아요. 견적 비교·구독 정리처럼 작은 돈 결정은 오늘 해 두면 유리합니다.',
      '지출 계획을 세우기 좋은 날이에요. 카드 내역 한 번 훑고 불필요한 결제 하나를 정리해 보세요.'
    ],
    mid: [
      '큰 지출보다 점검 위주가 맞아요. 결제는 장바구니에 담고 하루 뒤에 결정하세요.',
      '무난한 흐름이에요. 고정비 세 줄만 확인해도 새는 돈을 막을 수 있습니다.'
    ],
    low: [
      '충동 결제가 나오기 쉬워요. 3만 원이 넘는 결제는 하루 묵혔다가 결정하고, 지인과의 돈 거래는 피하세요.',
      '예상 밖 지출이 생기기 쉬운 날이에요. 오늘은 체크카드 위주로 쓰고 큰 결제는 미루세요.'
    ]
  },
  work: {
    good: [
      '집중이 잘 붙는 날이에요. 꼭 마무리할 일 하나를 오전에 먼저 끝내 두세요.',
      '풀리는 날이에요. 미뤄 둔 보고·연락을 먼저 꺼내면 반응이 좋습니다.'
    ],
    mid: [
      '무난하게 흐르는 날이에요. 회의·보고는 한 줄 요약으로 준비하면 깔끔하게 통합니다.',
      '평소 페이스를 지키기 좋은 날이에요. 할 일 세 개만 정해 순서대로 처리해 보세요.'
    ],
    low: [
      '일정이 꼬이거나 말이 어긋나기 쉬워요. 메일·메시지는 보내기 전 한 번 더 읽고, 약속은 하루 전 확인하세요.',
      '집중이 흐트러지기 쉬운 날이에요. 중요한 결정은 미루고, 문서 확인 위주로 처리하세요.'
    ]
  },
  love: {
    good: [
      '관계의 호흡이 부드러워요. 먼저 연락하는 쪽이 이득입니다. 고마운 일 한 가지를 말로 전해 보세요.',
      '마음이 잘 통하는 날이에요. 오랜만에 만나고 싶었던 사람에게 가볍게 연락해 보세요.'
    ],
    mid: [
      '사람보다 내 리듬이 편한 날이에요. 답장은 미루지 말고 짧게라도 보내 두세요.',
      '무난한 관계 흐름이에요. 상대 이야기를 10분만 더 들어 주면 분위기가 좋아집니다.'
    ],
    low: [
      '서운함이 말로 튀어나오기 쉬워요. 감정이 올라오면 그날 결론 내지 말고 하루 뒤에 이야기하세요.',
      '오해가 생기기 쉬운 날이에요. 추측하지 말고 짧게라도 확인하는 한마디를 하세요.'
    ]
  },
  health: {
    good: [
      '컨디션이 받쳐 주는 날이에요. 평소 미루던 운동·산책을 20분만 더해 보세요.',
      '몸이 가뿐한 날이에요. 물을 자주 마시고 저녁은 조금 가볍게 먹어 흐름을 이어 가세요.'
    ],
    mid: [
      '무난한 체력이에요. 물 한 잔과 짧은 스트레칭으로 흐름을 이어 가세요.',
      '평소 리듬을 지키기 좋아요. 한 시간마다 일어나 3분만 움직여 주세요.'
    ],
    low: [
      '몸이 먼저 피곤을 알리는 날이에요. 카페인은 일찍 끊고 30분 일찍 잠자리에 들어 보세요.',
      '체력이 떨어지기 쉬운 날이에요. 무리한 운동은 줄이고 따뜻한 물·충분한 수면을 우선하세요.'
    ]
  }
};

function nyDayFortune(r) {
  const p = r.p, day = r.day;
  const seed = hashStr(`df|${r.dateKey}|${p.yg}${p.yj}${p.mg}${p.mj}${p.dg}${p.dj}`);
  const j = (salt, n) => ((hashStr(seed + salt) % ((n || 4) * 2 + 1)) - (n || 4));
  const relScore = ({ saeng: 10, same: 7, pi: 5, seol: 2, geuk: -4 })[day.rel] || 0;
  const jiScore = ({ hap: 10, same: 3, none: 2, chung: -6 })[day.jiRel];
  const jiS = (jiScore === undefined ? 2 : jiScore);
  const el = GAN_EL[p.dg], te = day.dayEl;
  const balBonus = r.gap <= 14 ? 6 : r.gap >= 24 ? -5 : 0;
  const clamp = v => Math.max(38, Math.min(97, Math.round(v)));
  const money = clamp(62 + relScore * 0.5 + (KE_EL[el] === te ? 8 : KE_EL[te] === el ? -5 : SHENG[el] === te ? 5 : SHENG[te] === el ? 2 : 1) + j('money', 4));
  const work = clamp(62 + relScore * 0.6 + (SHENG[te] === el ? 6 : KE_EL[te] === el ? 5 : SHENG[el] === te ? 3 : 2) + j('work', 4));
  const love = clamp(62 + jiS + (day.rel === 'saeng' ? 3 : day.rel === 'geuk' ? -2 : 1) + j('love', 4));
  const health = clamp(62 + balBonus + (day.rel === 'geuk' ? -4 : day.rel === 'saeng' ? 5 : day.rel === 'seol' ? 0 : 2) + j('health', 4));
  const scores = { money, work, love, health };
  const total = Math.round((money + work + love + health) / 4);
  const tierOf = s => s >= 78 ? 'good' : s >= 62 ? 'mid' : 'low';
  const areas = NY_DAY_AREAS.map(a => {
    const sc = scores[a.key], t = tierOf(sc);
    const pool = NY_DAY_TEXT[a.key][t];
    const text = pool[hashStr(seed + '|txt|' + a.key) % pool.length];
    return { key: a.key, label: a.label, en: a.en, em: a.em, score: sc, tier: t, text };
  });
  const title = total >= 86 ? '흐름이 활짝 열린 날' : total >= 76 ? '기운이 받쳐 주는 날' : total >= 66 ? '무난하게 흐르는 날' : total >= 56 ? '속도를 조절하면 좋은 날' : '쉬어 가며 정리할 날';
  const jiTxt = day.jiRel === 'hap' ? ' · 일지 육합' : day.jiRel === 'chung' ? ' · 일지 육충' : day.jiRel === 'same' ? ' · 일지 겹침' : '';
  const sub = `${day.labelKr}일(${day.label}) · ${day.relShort}${jiTxt} — ${day.trait}`;
  const elDist = nyElemDist(r.base);
  const lucky = nyLucky(seed + '|lucky', r.lack);
  return { total, title, sub, areas, elDist, lucky };
}

function nyDayFortuneHTML(r, f) {
  const ed = nyElemHTML(f.elDist);
  const rows = f.areas.map(a => `<div class="fd-area ${a.tier}" data-key="${a.key}">
    <div class="fd-a-top"><span class="fd-a-lb"><i aria-hidden="true">${a.em}</i>${esc(a.label)}</span><b class="fd-a-num">${a.score}<small>점</small></b></div>
    <div class="fd-a-bar" role="img" aria-label="${esc(a.label)} ${a.score}점 (100점 만점)"><i style="width:${a.score}%"></i></div>
    <p class="fd-a-tx">${esc(a.text)}</p>
  </div>`).join('');
  return `<section class="fd-card" aria-label="오늘의 운세 리포트">
    <div class="fd-head"><span class="fd-k">TODAY'S FORTUNE REPORT</span><span class="fd-k2">오늘의 운세 리포트</span></div>
    <div class="fd-top">
      ${nyGaugeHTML(f.total, '오늘 총운', 'day')}
      <div class="fd-top-tx">
        <div class="fd-tlab">오늘의 총운</div>
        <h3 class="fd-title">${esc(f.title)}</h3>
        <p class="fd-sub">${esc(f.sub)}</p>
      </div>
    </div>
    ${dayGradeCardHTML(f.total)}
    <div class="fd-areas">${rows}</div>
    <div class="fd-elem">
      <div class="fd-subh"><span>내 사주 오행 분포</span><small>FIVE ELEMENTS · ${f.elDist.total}글자 기준</small></div>
      <div class="ed-bars">${ed.rows}</div>
      <p class="ed-line">${ed.line}</p>
    </div>
    <div class="fd-lucky">
      <div class="fd-subh"><span>오늘의 행운 요소</span><small>LUCKY ELEMENTS</small></div>
      ${nyLuckyHTML(f.lucky)}
      <button class="lk-drink" type="button" data-fd-recipe>오늘의 행운의 한 잔 — <b>${esc(r.drink.name)}</b> 레시피·재료 보기 →</button>
    </div>
  </section>`;
}

function nyRenderDayFortune(r) {
  const box = $('#c-fortune'); if (!box || !r || !r.p || !r.day) return;
  const f = nyDayFortune(r);
  box.innerHTML = nyDayFortuneHTML(r, f);
  box.hidden = false;
}

function nyResultHTML(res) {
  const focusMeta = NY_FOCUS.find(f => f.id === res.focus) || NY_FOCUS[0];
  const focusLabel = focusMeta.label;
  const ed = nyElemHTML(res.elDist);
  const totalTier = nyScoreTier(res.scores.total);

  const qHTML = res.quarters.map(q => `
    <article class="ny-q">
      <span class="qb">${q.key}</span>
      <div class="qh">
        <span class="qt">${esc(q.title)}</span>
        <span class="qp">${esc(q.phase)}</span>
        <span class="qmonths">${esc(q.months)}</span>
        <span class="qbar" aria-hidden="true">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= q.power ? 'on' : ''}"></i>`).join('')}</span>
      </div>
      <p class="qtext">${esc(q.point)}</p>
      <div class="qact"><b>DO</b><span>${esc(q.action)}</span></div>
    </article>`).join('');

  const aHTML = res.areas.map(a => `
    <article class="ny-area${a.focus ? ' is-focus' : ''}" data-area="${a.key}">
      <div class="ny-ahead">
        <span class="em" aria-hidden="true">${a.em}</span>
        <span class="lb">${esc(a.label)}</span>
        ${a.focus ? '<span class="fb">집중 분야</span>' : ''}
        <span class="sc-inline"><em class="sc-tier ${a.tier.cls}">${a.tier.label}</em><b>${a.score}</b>점</span>
      </div>
      <div class="ny-abar" role="img" aria-label="${esc(a.label)} ${a.score}점 (100점 만점)"><i style="width:${a.score}%"></i></div>
      <div class="ny-dw">
        <div class="row do"><span class="tag">DO</span><span class="tx">${esc(a.do)}</span></div>
        <div class="row watch"><span class="tag">WATCH</span><span class="tx">${esc(a.watch)}</span></div>
      </div>
    </article>`).join('');

  /* 빠른 5분야 점수 오버뷰 (원래 순서 유지) */
  const ovHTML = NY_AREA_ORDER.map(k => res.areas.find(a => a.key === k)).filter(Boolean).map(a => `
    <div class="ny-ov-row${a.focus ? ' is-focus' : ''}" data-area="${a.key}">
      <span class="ny-ov-lb">${a.em} ${esc(a.label)}</span>
      <span class="ny-ov-bar"><i style="width:${a.score}%"></i></span>
      <b class="ny-ov-num">${a.score}</b>
    </div>`).join('');

  return `
  <div class="ny-res">
    <!-- v4.9.14 — 상단 한 줄 핵심 티저·키워드만 무료 공개 (2027 연간운세 게이트 앞) -->
    <section class="ny-top ny-top-teaser" aria-label="2027 총운 핵심 티저">
      <div class="ny-top-k">2027 丁未年 新年運勢 · 新年總運</div>
      <div class="ny-tgline">${esc(res.tgName)}(${res.tg.hanja}) · 2027 총운</div>
      <h2 class="ny-headline">${esc(res.tg.headline)}</h2>
      <div class="ny-kws">${res.kws.map(k => `<span class="ny-kw">#${esc(k)}</span>`).join('')}</div>
      <p class="ny-oneline">${esc(res.oneLine)}</p>
      <p class="ny-gate-note"><span aria-hidden="true">🔒</span> 2027 연간운세 본론 — 총운 점수·분야별 처방·월별 흐름·행운의 한 잔은 990원 체험권에 포함</p>
    </section>

    <!-- v4.9.14 — 2027 연간운세 본론: 잠금 상태면 블러 미리보기, 입장 코드 해제 시 전체 공개 -->
    <div class="ny-gate" data-ny-gate>
    <div class="ny-gate-in">
      <section class="ny-top ny-top-more" aria-label="2027 총운 상세">
      <div class="ny-relrow">${nyRelChips(res)}</div>

      <div class="ny-scorecard">
        ${nyGaugeHTML(res.scores.total, '2027 총운', 'ny')}
        <div class="ny-score-tx">
          <div class="ny-score-k">2027 총운 <small>TOTAL SCORE</small></div>
          <div class="ny-score-title">${esc(res.totalTitle)}</div>
          <p class="ny-score-sub">5개 분야 평균 <b>${res.scores.total}점</b> · ${esc(res.tgName)}(${res.tg.hanja}) · ${esc(res.yearRel.kw)}의 해</p>
        </div>
      </div>
      ${liqCardHTML(res.scores.total, 'ny')}
      <div class="ny-ov" role="group" aria-label="2027 5분야 점수 요약">${ovHTML}</div>

      <div class="ny-yearstrip" aria-label="2027 정미년 구성">
        <div class="ny-ycell"><div class="k">2027 천간</div><div class="v" style="color:#FFA58C">丁 · 정(화)</div><div class="s">촛불 같은 불</div></div>
        <div class="ny-ycell"><div class="k">2027 지지</div><div class="v" style="color:#F0C98F">未 · 미(토)</div><div class="s">양(羊)의 해</div></div>
        <div class="ny-ycell"><div class="k">입춘</div><div class="v">02.04</div><div class="s">2027 10:46 KST</div></div>
      </div>
    </section>

    <section class="ny-sec" aria-label="내 사주 오행 분포">
      <div class="ny-sec-h"><span class="no">1</span><h3>내 사주 오행 분포</h3><small>FIVE ELEMENTS · ${res.elDist.total}글자</small></div>
      <div class="ny-box">
        <div class="ed-head"><span>목·화·토·금·수</span><small>${res.p.hg !== null && res.p.hg !== undefined ? '년·월·일·시주 8글자' : '년·월·일주 6글자 (시주 미상)'}</small></div>
        <div class="ed-bars">${ed.rows}</div>
        <p class="ed-line">${ed.line}</p>
      </div>
    </section>

    <section class="ny-sec" aria-label="2027 월별 에너지 흐름">
      <div class="ny-sec-h"><span class="no">2</span><h3>2027 월별 에너지 흐름</h3><small>MONTHLY FLOW</small></div>
      ${nyMonthChartHTML(res)}
      ${nySamjaeHTML(res.samjae)}
    </section>

    <section class="ny-sec" aria-label="2027 사분기 에너지 흐름">
      <div class="ny-sec-h"><span class="no">3</span><h3>2027 사분기 에너지 흐름</h3><small>QUARTER FLOW</small></div>
      ${qHTML}
    </section>

    <section class="ny-sec" aria-label="분야별 운세 점수와 DO·WATCH 처방">
      <div class="ny-sec-h"><span class="no">4</span><h3>분야별 운세 · DO / WATCH</h3><small>${esc(focusLabel)}</small></div>
      ${aHTML}
    </section>

    <section class="ny-sec" aria-label="2027 행운의 요소">
      <div class="ny-sec-h"><span class="no">5</span><h3>2027 행운의 요소</h3><small>LUCKY ELEMENTS</small></div>
      <p class="ny-need">2027 정미년의 火·土 기운을 내 사주에 얹어 보면 가장 얇아지는 쪽은 <b>${esc(res.needInfo.kr)}(${res.needInfo.han}) ${res.projPct[res.need]}%</b>예요. ${esc(res.needInfo.tip)}</p>
      ${nyLuckyHTML(res.lucky)}
      <p class="lk-hint">행운의 컬러·숫자·방향·시간대는 <b>${esc(res.needInfo.kr)}(${res.needInfo.han})</b> 보완 기운에서 골랐어요. 아래 행운의 한 잔도 같은 결로 이어집니다.</p>
    </section>

    <section class="ny-sec" aria-label="2027 행운의 한 잔">
      <div class="ny-sec-h"><span class="no">6</span><h3>2027 행운의 한 잔</h3><small>LUCKY POUR 2027</small></div>
      <p class="ny-need">2027년의 보완 기운 <b>${esc(res.needInfo.kr)}(${res.needInfo.han}) ${res.projPct[res.need]}%</b>을 채워 주는 두 잔 — 알콜 1종 · 논알콜 1종이에요.</p>
      <div class="ny-drinks">
        ${nyDrinkHTML(res.drinkAlc, 'alc', res)}
        ${nyDrinkHTML(res.drinkNa, 'na', res)}
      </div>
      <button class="ny-tarot-cta" id="ny-tarot-cta" type="button" aria-label="2027 신년운세와 타로로 더 깊이 보기">
        <span class="ic" aria-hidden="true">🔮</span>
        <span class="tx">
          <span class="k">SAJU × TAROT · 2027 DEEP READING</span>
          <span class="t">2027 신년운세 × 타로로 더 깊이 보기 →</span>
          <span class="s">집중 분야 ‘${esc(focusLabel)}’ 자동 연동 · 생년월일 다시 입력 없이 이어서 봅니다</span>
        </span>
        <span class="go" aria-hidden="true">›</span>
      </button>
    </section>

    <section class="ny-save" aria-label="2027 신년운세 카드 저장">
      <button class="ny-save-btn" id="ny-save-btn" type="button">2027 신년운세 카드 저장 · 공유</button>
      <p class="ny-save-sub">1080 × 1920 신년운세 카드 · 저장해서 새해 첫 카드로 올려 보세요</p>
    </section>
    </div><!-- /ny-gate-in -->
    </div><!-- /ny-gate -->

    <!-- v4.9.14 — 시크릿 바 (990원 체험권) 슬롯: 잠금 시 잠금 카드(블러 미리보기 아래) · 해제 시 시크릿 바 전체 (v4-secret.js가 마운트) -->
    <div class="sb-slot sb-slot-ny" data-sb-slot="ny2027"></div>

    <div class="ny-actions" role="group" aria-label="다음 단계">
      <button id="ny-again" type="button">↺ 생년월일 바꿔 다시 보기</button>
      <button id="ny-today" type="button">오늘의 사주 보러 가기 →</button>
    </div>

    <p class="ny-fine">참고용 간이 만세력(절입일 매월 4~8일 근사값)으로 계산한 오락용 콘텐츠입니다.<br>
      2027년은 <b>입춘 2027-02-04 10:46 KST</b>부터 정미년(丁未年)으로 봅니다 · 의학적·재무적 조언이 아닙니다 · 만 19세 이상</p>

    <div class="foot">
      <div class="brand">주모댕이</div>
      <div class="tag">SIMYA HANOK BAR · @issue_puppy</div>
    </div>
  </div>`;
}

/* ============================================================
   신년운세 상태 · 뷰 전환
   ============================================================ */
const NY = {
  inp: null, result: null, focus: 'all',
  prevView: 'v-intro', ctx: null, prevMain: null,
  tarotTopic: null
};

function nySetStep(step) {
  const inp = $('#ny-step-input'), res = $('#ny-step-result');
  if (inp) inp.classList.toggle('on', step === 'input');
  if (res) res.classList.toggle('on', step === 'result');
}

function nyRenderFocus() {
  const box = $('#ny-focus-grid'); if (!box) return;
  box.innerHTML = NY_FOCUS.map(f => `
    <button class="ny-fbtn${f.id === NY.focus ? ' sel' : ''}" type="button" data-focus="${f.id}" aria-pressed="${f.id === NY.focus ? 'true' : 'false'}">
      <span class="tick" aria-hidden="true">✓</span>
      <span class="em" aria-hidden="true">${f.em}</span>
      <span><span class="lb">${esc(f.label)}</span><span class="sb">${esc(f.sub)}</span></span>
    </button>`).join('');
  $$('.ny-fbtn', box).forEach(b => b.addEventListener('click', () => {
    NY.focus = b.dataset.focus;
    $$('.ny-fbtn', box).forEach(x => {
      const on = x.dataset.focus === NY.focus;
      x.classList.toggle('sel', on);
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { blip(520 + NY_FOCUS.findIndex(f => f.id === NY.focus) * 50, .03, .14); } catch (e) {}
  }));
}

function nyReadBirth() {
  const y = +$('#ny-in-y').value, m = +$('#ny-in-m').value, d = +$('#ny-in-d').value;
  const h = $('#ny-in-h').value;
  if (!y || !m || !d || y < 1900 || y > 2030 || m < 1 || m > 12 || d < 1 || d > 31) return { err: '생년월일을 정확히 적어 주세요' };
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return { err: '달력에 없는 날짜예요' };
  return { y, m, d, h };
}

function nyFlashErr(msg) {
  const f = $('#ny-foot'); if (!f) return;
  const base = '참고용 간이 만세력 · 입춘 2027-02-04 10:46 KST 기준 · 오락용 콘텐츠';
  f.textContent = msg; f.style.color = '#FF9B85';
  setTimeout(() => { f.style.color = ''; f.textContent = base; }, 2600);
}

function nySubmit() {
  const v = nyReadBirth();
  if (v.err) { nyFlashErr(v.err); return; }
  NY.inp = { y: v.y, m: v.m, d: v.d, h: v.h, focus: NY.focus };
  NY.result = nyAnalyze(NY.inp);
  const box = $('#ny-result');
  if (box) box.innerHTML = nyResultHTML(NY.result);
  nySetStep('result');
  window.scrollTo({ top: 0, behavior: 'auto' });
  nyTrack('ny2027_submit', { focus: NY.focus });
  try { blip(660, .04, .22); chimeComplete(); } catch (e) {}
  ['assets/bg-hanok-bar.webp', 'assets/' + NY.result.drinkAlc.img, 'assets/' + NY.result.drinkNa.img, 'assets/jumodangi-welcome.webp'].forEach(src => {
    try { const im = new Image(); im.src = src; } catch (e) {}
  });
}

function nyOpen(entry) {
  const cur = document.querySelector('.scene-view.on');
  const curId = cur ? cur.id : 'v-intro';
  if (curId !== 'v-ny2027') NY.prevView = curId;
  if (typeof show === 'function') show('v-ny2027');
  nySetStep(NY.result ? 'result' : 'input');
  if (NY.result) { const box = $('#ny-result'); if (box && !box.innerHTML.trim()) box.innerHTML = nyResultHTML(NY.result); }
  window.scrollTo({ top: 0, behavior: 'auto' });
  nyTrack('ny2027_open', { entry: String(entry || 'banner').slice(0, 24) });
  try { blip(720, .035, .18); } catch (e) {}
}

function nyLeaveToPrev() {
  const target = (NY.prevView === 'v-card') ? 'v-card' : 'v-intro';
  if (typeof show === 'function') show(target);
  nyClearCtx();
}

/* ---------- v-card 안 신년운세 컨텍스트 바 ---------- */
function nyUpdateCtxBars() {
  const ctx = NY.ctx;
  const rx = $('#ny-ctx-rx'), recipe = $('#ny-ctx-recipe'), tarot = $('#ny-ctx-tarot');
  if (rx) rx.hidden = !ctx;
  if (recipe) recipe.hidden = ctx !== 'recipe';
  if (tarot) tarot.hidden = ctx !== 'tarot';
  if (ctx && NY.inp) {
    const dateStr = `${NY.inp.y}.${pad(+NY.inp.m)}.${pad(+NY.inp.d)}`;
    const fMeta = NY_FOCUS.find(f => f.id === (NY.inp.focus || 'all')) || NY_FOCUS[0];
    const sT = $('#ny-ctx-tarot-s');
    if (sT) {
      const tLabel = (typeof TAROT_TOPICS !== 'undefined' && TAROT_TOPICS.find(t => t.code === NY.tarotTopic)) ? TAROT_TOPICS.find(t => t.code === NY.tarotTopic).label : '오늘의 조언';
      sT.textContent = `${dateStr}생 · 집중 분야 ${fMeta.label} → 타로 ‘${tLabel}’ 주제로 자동 연결`;
    }
    const sR = $('#ny-ctx-recipe-s');
    if (sR && NY.ctxDrink) sR.textContent = `행운의 한 잔 · ${NY.ctxDrink.name} — 레시피·재료·글래스·전통주 정보`;
    const sX = $('#ny-ctx-rx-s');
    if (sX) sX.textContent = (ctx === 'recipe' && NY.ctxDrink)
      ? `행운의 한 잔 · ${NY.ctxDrink.name} 처방 화면`
      : `집중 분야 ${fMeta.label} · ${dateStr}생 기준`;
  }
}

function nyClearCtx() {
  NY.ctx = null;
  NY.ctxDrink = null;
  nyUpdateCtxBars();
}

/* 기본 기분 칩 — 이 기기에 저장된 최근 기분, 없으면 차분(중립) */
function nyDefaultChip() {
  try {
    const lm = JSON.parse(store.get('guest.lastMood') || 'null');
    if (lm && CHIPS.some(c => c.id === lm.chip)) return lm.chip;
  } catch (e) {}
  return (CHIPS.find(c => c.id === 'chip-calm') || CHIPS[0]).id;
}

/* 신년운세 생년월일시로 기준 결과를 만들고 main-flow 저장값은 건드리지 않는다 */
function nyRenderBase(r) {
  const plr = store.get('guest.lastResult');
  const plm = store.get('guest.lastMood');
  renderResult(r);
  if (plr !== null) store.set('guest.lastResult', plr); else store.del('guest.lastResult');
  if (plm !== null) store.set('guest.lastMood', plm); else store.del('guest.lastMood');
}

function nyMakeBaseResult() {
  const inp = NY.inp;
  const r = analyze({
    y: inp.y, m: inp.m, d: inp.d, h: inp.h,
    chip: nyDefaultChip(), inten: 2.2, text: '', mode: 'alc'
  });
  r.__ny = true;
  return r;
}

/* ---------- 신년운세 → 레시피·재료 연결 ---------- */
function nyOpenRecipe(drinkId, kind) {
  const res = NY.result; if (!res) return;
  const drink = DRINKS.find(d => d.id === drinkId); if (!drink) return;
  nyTrack('ny2027_drink_click', { drink_id: drink.id, kind: isNA(drink) ? 'na' : 'alc' });
  if (last && !last.__ny) NY.prevMain = last;
  if (!NY.inp) return;
  const r = analyze({
    y: NY.inp.y, m: NY.inp.m, d: NY.inp.d, h: NY.inp.h,
    chip: nyDefaultChip(), inten: 2.2, text: '', mode: isNA(drink) ? 'na' : 'alc'
  });
  r.__ny = true;
  r.drink = drink;
  r.axis = drink.axis;
  const pool = DRINKS.filter(d => d.id !== drink.id && d.axis === drink.axis && isNA(d) === isNA(drink));
  pool.sort((a, b) => (Math.abs(a.tier - drink.tier) - Math.abs(b.tier - drink.tier)) || ((hashStr('nyalts|' + drink.id + '|' + a.id) % 997) - (hashStr('nyalts|' + drink.id + '|' + b.id) % 997)));
  r.alts = pool.slice(0, 2);
  try { buildNarrative(r); } catch (e) {}
  NY.ctx = 'recipe';
  NY.ctxDrink = drink;
  nyRenderBase(r);
  nyUpdateCtxBars();
  if (typeof show === 'function') show('v-card');
  if (typeof resultTab === 'function') resultTab('recipe', { silent: true });
  try { blip(620, .03, .16); } catch (e) {}
}

/* ---------- 신년운세 → 타로 심화 퍼널 ---------- */
function nyOpenTarot() {
  const res = NY.result; if (!res || !NY.inp) return;
  const focus = NY.inp.focus || 'all';
  nyTrack('ny2027_tarot_click', { focus });
  if (last && !last.__ny) NY.prevMain = last;
  const r = nyMakeBaseResult();
  NY.ctx = 'tarot';
  NY.ctxDrink = null;
  NY.tarotTopic = NY_FOCUS_TAROT[focus] || 'daily';
  nyRenderBase(r);
  if (typeof show === 'function') show('v-card');
  if (typeof TAROT !== 'undefined') {
    TAROT.topic = NY.tarotTopic;
    TAROT.question = '';
  }
  if (typeof tarotRenderTopics === 'function') tarotRenderTopics();
  if (typeof resultTab === 'function') resultTab('tarot', { silent: true });
  nyUpdateCtxBars();
  window.scrollTo({ top: 0, behavior: 'auto' });
  try { blip(560, .035, .18); } catch (e) {}
}

/* ---------- 오늘의 사주로 ---------- */
function nyGoToday() {
  if (NY.prevMain) {
    const prev = NY.prevMain;
    $('#ny-ctx-rx').hidden = true; $('#ny-ctx-recipe').hidden = true; $('#ny-ctx-tarot').hidden = true;
    NY.ctx = null;
    renderResult(prev);
    if (typeof show === 'function') show('v-card');
    if (typeof resultTab === 'function') resultTab('rx', { silent: true });
  } else {
    if (typeof show === 'function') show('v-input');
  }
}

/* ============================================================
   1080×1920 신년운세 카드 (Canvas · AI 이미지 0건 · 텍스트 감사 로그)
   ============================================================ */
function nyRoundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y); c.arcTo(x + w, y, x + w, y + r, r);
  c.lineTo(x + w, y + h - r); c.arcTo(x + w, y + h, x + w - r, y + h, r);
  c.lineTo(x + r, y + h); c.arcTo(x, y + h, x, y + h - r, r);
  c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r);
  c.closePath();
}

async function makeNyCard() {
  const res = NY.result; if (!res) return null;
  try {
    await Promise.all([
      document.fonts.load('700 24px Inter'), document.fonts.load('600 16px Inter'),
      document.fonts.load('800 30px Pretendard'), document.fonts.load('400 18px Pretendard')
    ]);
    await document.fonts.ready;
  } catch (e) {}
  const W = 1080, H = 1920, M = 64;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  const F = (w, s, fam) => `${w} ${s}px ${fam}`;

  const [bg, dogImg, alcImg, naImg] = await Promise.all([
    loadImg('assets/bg-hanok-bar.webp'),
    loadImg('assets/jumodangi-welcome.webp'),
    loadImg('assets/' + res.drinkAlc.img),
    loadImg('assets/' + res.drinkNa.img)
  ]);

  if (bg) drawCover(c, bg, 0, 0, W, H); else { c.fillStyle = '#081210'; c.fillRect(0, 0, W, H); }
  let g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(4,9,8,.74)'); g.addColorStop(.35, 'rgba(4,9,8,.86)');
  g.addColorStop(.72, 'rgba(4,9,8,.93)'); g.addColorStop(1, 'rgba(3,7,6,.97)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  let rg = c.createRadialGradient(W / 2, 520, 60, W / 2, 520, 640);
  rg.addColorStop(0, 'rgba(245,230,196,.11)'); rg.addColorStop(.6, 'rgba(245,230,196,.03)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = rg; c.fillRect(0, 0, W, H);

  /* 압지 프레임 (여백 38px 프레임, 콘텐츠 여백 64px+) */
  c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2.4; c.strokeRect(38, 38, W - 76, H - 76);
  c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 1.4; c.strokeRect(56, 56, W - 112, H - 112);
  c.strokeStyle = 'rgba(245,230,196,.85)'; c.lineWidth = 4;
  [[38, 38, 1, 1], [W - 38, 38, -1, 1], [38, H - 38, 1, -1], [W - 38, H - 38, -1, -1]].forEach(([x, y, sx, sy]) => {
    c.beginPath(); c.moveTo(x, y + sy * 44); c.lineTo(x, y); c.lineTo(x + sx * 44, y); c.stroke();
  });

  /* 텍스트 감사(audit) — 모든 텍스트의 좌우 42px 여백·겹침을 기록 */
  const audit = [], issues = [];
  function tx(txt, x, y, font, fill, align, track, maxW) {
    c.font = font; c.fillStyle = fill; c.textBaseline = 'alphabetic';
    const m = font.match(/(\d+(?:\.\d+)?)px/);
    const size = m ? parseFloat(m[1]) : 20;
    let w;
    if (track) {
      letterSpaced(c, txt, x, y, track, align || 'center');
      w = c.measureText(txt).width + track * Math.max(0, [...txt].length - 1);
    } else {
      c.textAlign = align || 'center';
      c.fillText(txt, x, y);
      w = c.measureText(txt).width;
    }
    const al = align || 'center';
    const l = al === 'center' ? x - w / 2 : (al === 'right' ? x - w : x);
    const r = l + w;
    const item = { txt: String(txt).slice(0, 48), left: +l.toFixed(1), right: +r.toFixed(1), top: +(y - size * 0.86).toFixed(1), bottom: +(y + size * 0.22).toFixed(1), size };
    if (l < 42 - 0.5 || r > W - 42 + 0.5) issues.push('x-margin: ' + item.txt + ' [' + item.left + '~' + item.right + ']');
    if (maxW && w > maxW + 0.6) issues.push('maxW: ' + item.txt + ' w=' + w.toFixed(1) + ' > ' + maxW);
    audit.push(item);
    return item;
  }
  function wrapped(txt, x, y, font, fill, maxW, lineH, maxLines, align) {
    c.font = font; c.textAlign = align || 'center';
    const lines = wrapLines(c, txt, maxW);
    const use = lines.slice(0, maxLines);
    use.forEach((ln, i) => tx(ln, x, y + i * lineH, font, fill, align || 'center', 0, maxW));
    if (lines.length > maxLines) issues.push('lines-truncated: ' + String(txt).slice(0, 30));
    return { n: use.length, endY: y + (use.length - 1) * lineH };
  }
  function hair(y, x1, x2) {
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(x1 || 120, y); c.lineTo(x2 || W - 120, y); c.stroke();
  }
  function circleNo(n, cx, cy) {
    c.beginPath(); c.arc(cx, cy, 14, 0, Math.PI * 2);
    c.fillStyle = '#F0D68C'; c.fill();
    tx(String(n), cx, cy + 6, F(700, 17, 'Inter'), '#221A0C');
  }
  function secHead(no, title, en, y) {
    circleNo(no, M + 16, y - 8);
    tx(title, M + 44, y, F(800, 26, 'Pretendard'), '#F8F5EE', 'left');
    tx(en, W - M, y - 2, F(600, 15, 'Inter'), 'rgba(242,239,232,.52)', 'right', 2.4);
    hair(y + 13, M, W - M);
    return y + 32;
  }

  /* 헤더 */
  tx('SIMYA HANOK BAR · SPECIAL EVENT', W / 2, 96, F(600, 19, 'Inter'), 'rgba(245,230,196,.86)', 'center', 5);
  let tg = c.createLinearGradient(0, 106, 0, 170);
  tg.addColorStop(0, '#FFFFFF'); tg.addColorStop(.42, '#FBF1DC'); tg.addColorStop(.78, '#F5E6C4'); tg.addColorStop(1, '#E4C578');
  tx('2027 丁未年 신년운세', W / 2, 162, F(800, 52, 'Pretendard'), tg, 'center', 0, 920);
  tx('붉은 양의 해 · 나만의 한 해 처방', W / 2, 198, F(400, 22, 'Pretendard'), 'rgba(242,239,232,.86)');
  hair(222, 140, W - 140);

  /* ① 총운 — v4.9.3 술 등급 배지 밴드 + 7단계 미니 스케일 */
  const lr = liqRank(res.scores.total, 'ny'), lt = lr.tier, ltIdx = LIQ_TIERS.indexOf(lt);
  const tierImg = await loadImg(lt.img);
  const BY = 232, BH = 88, BX = M, BW = W - M * 2;
  nyRoundRect(c, BX, BY, BW, BH, 20);
  c.fillStyle = 'rgba(255,255,255,.045)'; c.fill();
  c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1.8; c.stroke();
  /* 등급 사진 (브랜드 로고 없는 무라벨 병·잔) */
  const px = BX + 12, py = BY + 10, ps = 68;
  c.save(); nyRoundRect(c, px, py, ps, ps, 14); c.clip();
  if (tierImg) drawCover(c, tierImg, px, py, ps, ps); else { c.fillStyle = '#0b1512'; c.fillRect(px, py, ps, ps); }
  c.restore();
  nyRoundRect(c, px, py, ps, ps, 14); c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1.8; c.stroke();
  nyRoundRect(c, px + 4, py + 4, Math.max(34, lt.rank.length * 11 + 14), 22, 7); c.fillStyle = '#F0D68C'; c.fill();
  tx(lt.rank, px + 4 + Math.max(34, lt.rank.length * 11 + 14) / 2, py + 20, F(700, 15, 'Inter'), '#221A0C');
  const txX = px + ps + 18, txMax = BW - 110;
  tx(res.tgName + '(' + res.tg.hanja + ') · 2027 총운 ' + res.scores.total + '점 · 주모댕이 술 등급', txX, BY + 23, F(600, 14.5, 'Inter, Pretendard'), 'rgba(245,230,196,.85)', 'left', 0, txMax);
  const mainTxt = lt.rank + '등급 · ' + lt.name;
  let ms = 25; c.font = F(800, ms, 'Pretendard');
  while (c.measureText(mainTxt).width > txMax && ms > 17) { ms -= 1; c.font = F(800, ms, 'Pretendard'); }
  let tgMain = c.createLinearGradient(0, BY + 30, 0, BY + 62);
  tgMain.addColorStop(0, '#FFFFFF'); tgMain.addColorStop(.55, '#F5E6C4'); tgMain.addColorStop(1, '#E4C578');
  tx(mainTxt, txX, BY + 55, F(800, ms, 'Pretendard'), tgMain, 'left', 0, txMax);
  tx(liqSub(lt, 'ny'), txX, BY + 77, F(400, 15.5, 'Pretendard'), 'rgba(242,239,232,.86)', 'left', 0, txMax);
  /* 7단계 미니 스케일 — 내 등급을 샴페인으로 점등 */
  const SY = BY + BH + 8, SH = 22, SG = 6, SW = (BW - SG * 6) / 7;
  LIQ_TIERS.forEach((t, i) => {
    const sx = BX + i * (SW + SG), on = i === ltIdx;
    nyRoundRect(c, sx, SY, SW, SH, 7);
    c.fillStyle = on ? '#F0D68C' : 'rgba(255,255,255,.04)'; c.fill();
    c.strokeStyle = on ? 'rgba(255,255,255,.65)' : 'rgba(255,255,255,.12)'; c.lineWidth = on ? 1.8 : 1.2; c.stroke();
    tx(t.rank, sx + SW / 2, SY + 16, F(700, 14, 'Inter'), on ? '#221A0C' : 'rgba(242,239,232,.72)', 'center');
  });
  let y = SY + SH + 22 + 38;
  let hs = 42;
  c.font = F(800, hs, 'Pretendard');
  let hlines = wrapLines(c, res.tg.headline, 900);
  if (hlines.length > 1) { hs = 35; c.font = F(800, hs, 'Pretendard'); hlines = wrapLines(c, res.tg.headline, 920); }
  hlines = hlines.slice(0, 2);
  hlines.forEach((ln, i) => tx(ln, W / 2, y + i * (hs + 8), F(800, hs, 'Pretendard'), '#F8F5EE', 'center', 0, 930));
  y += (hlines.length - 1) * (hs + 8);
  y += 34;

  /* 키워드 pills */
  let kfont = F(700, 19, 'Pretendard');
  c.font = kfont;
  const kpad = 20, kgap = 10, kh = 38;
  let kws = res.kws.slice(0, 3), kwsW = kws.map(k => c.measureText(k).width + kpad * 2);
  let ktotal = kwsW.reduce((a, b) => a + b, 0) + kgap * (kws.length - 1);
  if (ktotal > 920) { kfont = F(700, 17, 'Pretendard'); c.font = kfont; kwsW = kws.map(k => c.measureText(k).width + kpad * 2); ktotal = kwsW.reduce((a, b) => a + b, 0) + kgap * (kws.length - 1); }
  let kx = W / 2 - ktotal / 2;
  kws.forEach((k, i) => {
    nyRoundRect(c, kx, y, kwsW[i], kh, 19);
    c.fillStyle = 'rgba(245,230,196,.08)'; c.fill();
    c.strokeStyle = 'rgba(245,230,196,.45)'; c.lineWidth = 1.6; c.stroke();
    tx(k, kx + kwsW[i] / 2, y + 26, kfont, '#F5E6C4');
    kx += kwsW[i] + kgap;
  });
  y += kh + 26;

  /* 한 줄 요약 (최대 2줄) */
  const ol = wrapped(res.oneLine, W / 2, y, F(400, 19.5, 'Pretendard'), 'rgba(242,239,232,.84)', 900, 26, 2);
  y = ol.endY + 30;

  /* ② 사분기 흐름 */
  y = secHead(1, '2027 사분기 에너지 흐름', 'QUARTER FLOW', y);
  y -= 6;
  res.quarters.forEach(q => {
    c.font = F(400, 18.5, 'Pretendard');
    const pl = wrapLines(c, q.point, 830).slice(0, 2);
    const rowH = 8 + 26 + pl.length * 22 + 5;
    nyRoundRect(c, M, y, W - M * 2, rowH, 15);
    c.fillStyle = 'rgba(255,255,255,.035)'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.10)'; c.lineWidth = 1.4; c.stroke();
    const midY = y + rowH / 2;
    c.beginPath(); c.arc(M + 36, midY, 22, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255,255,255,.05)'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1.6; c.stroke();
    tx(q.key, M + 36, midY + 7, F(700, 20, 'Inter'), '#F5E6C4');
    tx(q.title, M + 72, y + 28, F(700, 21, 'Pretendard'), '#F8F5EE', 'left');
    tx(q.phase + ' · ' + q.months, W - M - 16, y + 27, F(600, 15.5, 'Inter, Pretendard'), 'rgba(245,230,196,.82)', 'right');
    pl.forEach((ln, i) => tx(ln, M + 72, y + 54 + i * 22, F(400, 18.5, 'Pretendard'), 'rgba(242,239,232,.8)', 'left'));
    y += rowH + 6;
  });

  /* ③ 5분야 DO / WATCH */
  y += 22;
  y = secHead(2, '분야별 운세 · DO / WATCH', 'SCORE · DO · WATCH', y);
  y -= 6;
  res.areas.forEach(a => {
    c.font = F(400, 16.5, 'Pretendard');
    const dl = wrapLines(c, a.do, 850).slice(0, 2);
    const wl = wrapLines(c, a.watch, 850).slice(0, 2);
    const rowH = 6 + 22 + dl.length * 20 + wl.length * 20 + 6;
    nyRoundRect(c, M, y, W - M * 2, rowH, 14);
    c.fillStyle = a.focus ? 'rgba(245,230,196,.08)' : 'rgba(255,255,255,.03)'; c.fill();
    c.strokeStyle = a.focus ? 'rgba(245,230,196,.38)' : 'rgba(255,255,255,.10)'; c.lineWidth = 1.4; c.stroke();
    tx(a.label, M + 18, y + 24, F(700, 19, 'Pretendard'), '#F8F5EE', 'left');
    tx(a.score + '점 · ' + a.tier.label, W - M - 18, y + 24, F(700, 16, 'Inter, Pretendard'), '#FFFFFF', 'right');
    let ly = y + 46;
    tx('DO', M + 18, ly, F(700, 14, 'Inter'), '#F0D68C', 'left');
    dl.forEach((ln, i) => tx(ln, M + 92, ly + i * 20, F(400, 16.5, 'Pretendard'), 'rgba(242,239,232,.86)', 'left'));
    ly += dl.length * 20;
    tx('WATCH', M + 18, ly, F(700, 14, 'Inter'), '#FF9B7F', 'left');
    wl.forEach((ln, i) => tx(ln, M + 92, ly + i * 20, F(400, 16.5, 'Pretendard'), 'rgba(242,239,232,.72)', 'left'));
    y += rowH + 6;
  });

  /* ④ 행운의 한 잔 */
  y += 22;
  y = secHead(3, '2027 행운의 한 잔', 'LUCKY POUR 2027', y);
  y -= 6;
  const nw = wrapped(res.cardNeed, W / 2, y + 14, F(400, 18.5, 'Pretendard'), 'rgba(242,239,232,.8)', 900, 25, 2);
  y = nw.endY + 18;

  const cw2 = (W - M * 2 - 20) / 2;
  [[res.drinkAlc, 'ALCOHOL · 19+', alcImg, false], [res.drinkNa, 'NON-ALCOHOL', naImg, true]].forEach(([d, kindLabel, img, isNa], i) => {
    const x = M + i * (cw2 + 20);
    nyRoundRect(c, x, y, cw2, 144, 18);
    c.fillStyle = isNa ? 'rgba(90,180,140,.08)' : 'rgba(255,255,255,.04)'; c.fill();
    c.strokeStyle = isNa ? 'rgba(150,220,190,.4)' : 'rgba(255,255,255,.14)'; c.lineWidth = 1.6; c.stroke();
    const icx = x + 62, icy = y + 62, ir = 42;
    c.save();
    c.beginPath(); c.arc(icx, icy, ir, 0, Math.PI * 2); c.clip();
    if (img) drawCover(c, img, icx - ir, icy - ir, ir * 2, ir * 2); else { c.fillStyle = '#0b1512'; c.fillRect(icx - ir, icy - ir, ir * 2, ir * 2); }
    c.restore();
    c.strokeStyle = isNa ? 'rgba(150,220,190,.7)' : 'rgba(245,230,196,.7)'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(icx, icy, ir, 0, Math.PI * 2); c.stroke();
    tx(kindLabel, x + 122, y + 31, F(600, 14, 'Inter'), isNa ? '#A9E0C6' : 'rgba(245,230,196,.85)', 'left', 2);
    let ns = 26; c.font = F(400, ns, 'Jua, "Do Hyeon"');
    while (c.measureText(d.name).width > cw2 - 136 && ns > 18) { ns -= 1; c.font = F(400, ns, 'Jua, "Do Hyeon"'); }
    tx(d.name, x + 122, y + 64, F(400, ns, 'Jua, "Do Hyeon"'), '#F8F5EE', 'left', 0, cw2 - 136);
    tx(d.en || '', x + 122, y + 86, F(600, 13, 'Inter'), 'rgba(242,239,232,.52)', 'left', 0, cw2 - 136);
    c.font = F(400, 14.5, 'Pretendard');
    const tl = wrapLines(c, d.tag || '', cw2 - 138).slice(0, 2);
    tl.forEach((ln, k) => tx(ln, x + 122, y + 109 + k * 19, F(400, 14.5, 'Pretendard'), 'rgba(242,239,232,.78)', 'left', 0, cw2 - 138));
  });
  y += 144 + 4;

  /* 푸터 */
  hair(1658, 140, W - 140);
  tx('오락용 콘텐츠입니다 · 의학적·재무적 조언이 아닙니다 · 만 19세 이상', W / 2, 1692, F(400, 18, 'Pretendard'), 'rgba(242,239,232,.7)');
  tx('참고용 간이 만세력(절입일 근사) · 2027년은 입춘 2027-02-04 10:46 KST부터 정미년', W / 2, 1720, F(400, 15.5, 'Pretendard'), 'rgba(242,239,232,.48)');
  if (dogImg) {
    c.save(); c.beginPath(); c.arc(W / 2, 1772, 30, 0, Math.PI * 2); c.clip();
    drawCover(c, dogImg, W / 2 - 30, 1772 - 30, 60, 60); c.restore();
    c.strokeStyle = 'rgba(245,230,196,.75)'; c.lineWidth = 2.2; c.beginPath(); c.arc(W / 2, 1772, 30, 0, Math.PI * 2); c.stroke();
  }
  tx('주모댕이 · @issue_puppy', W / 2, 1834, F(400, 28, 'Hanna, "Do Hyeon"'), 'rgba(245,230,196,.9)');
  tx('YOUR 2027 NEW YEAR POUR', W / 2, 1858, F(600, 14, 'Inter'), 'rgba(242,239,232,.42)', 'center', 3.5);

  /* 겹침 검사 */
  for (let i = 0; i < audit.length; i++) {
    for (let j = i + 1; j < audit.length; j++) {
      const a = audit[i], b = audit[j];
      const v = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      const h = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      if (v > 1.5 && h > 1.5) issues.push('overlap: "' + a.txt + '" × "' + b.txt + '"');
    }
  }
  window.__nyCardAudit = { W, H, count: audit.length, contentEndY: +y.toFixed(1), issues, items: audit };
  return cv;
}

async function nySaveCard() {
  const btn = $('#ny-save-btn'); if (!btn) return;
  const old = btn.textContent;
  btn.disabled = true; btn.textContent = '카드를 그리는 중…';
  try {
    const cv = await makeNyCard();
    if (!cv) throw new Error('no canvas');
    await showImageModal(cv, 'jumodaengi-2027-newyear.png',
      '2027 정미년 신년운세 카드가 준비되었어요.<br>새해 첫 카드로 스토리·피드에 올려 보세요.');
    nyTrack('ny2027_save', {});
  } catch (e) {
    try { console.error('[ny2027 card]', e); } catch (_) {}
  }
  btn.disabled = false; btn.textContent = old;
}

/* ============================================================
   이벤트 · 초기화
   ============================================================ */
(function nyInit() {
  if (typeof SCENES !== 'undefined' && SCENES.indexOf('v-ny2027') < 0) SCENES.push('v-ny2027');

  /* renderResult 래퍼 — 신년운세 베이스 결과가 아닌 새 처방이 렌더되면 컨텍스트 바 정리 */
  try {
    const origRR = window.renderResult;
    if (typeof origRR === 'function' && !origRR.__nyWrapped) {
      const wrapped = function (r) {
        origRR(r);
        try { nyRenderDayFortune(r); } catch (e) { try { console.error('[day fortune]', e); } catch (_) {} }
        if (!r || !r.__ny) nyClearCtx();
      };
      wrapped.__nyWrapped = true;
      window.renderResult = wrapped;
    }
  } catch (e) {}

  /* v4.9.3 — 술 등급 도감 모달 (신년운세·오늘의 운세 공용) */
  const lqModal = $('#liq-modal');
  if (lqModal) {
    document.addEventListener('click', e => {
      const op = e.target.closest('[data-liq-open]');
      if (op) {
        const card = op.closest('.lq-card');
        if (card) liqOpenModal(liqRank(+card.dataset.liqScore, card.dataset.liqMode), op);
        return;
      }
      if (e.target === lqModal || e.target.closest('#liq-close')) liqCloseModal();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lqModal.hidden) liqCloseModal(); });
  }

  /* 오늘의 운세 리포트 — '행운의 한 잔' 링크 → 레시피 탭 */
  const fbox = $('#c-fortune');
  if (fbox) fbox.addEventListener('click', e => {
    if (e.target.closest('[data-fd-recipe]')) {
      try { if (typeof resultTab === 'function') resultTab('recipe'); } catch (_) {}
    }
  });

  /* 진입 배너 · 결과 배지 · 뒤로 */
  const banner = $('#ny-banner');
  if (banner) banner.addEventListener('click', () => nyOpen('banner'));
  const badge = $('#ny-badge-rx');
  if (badge) badge.addEventListener('click', () => nyOpen('result_badge'));
  const back = $('#ny-back-main');
  if (back) back.addEventListener('click', nyLeaveToPrev);

  /* 입력 */
  nyRenderFocus();
  const sub = $('#ny-submit');
  if (sub) sub.addEventListener('click', nySubmit);
  [['ny-in-y', 'ny-in-m', null, 4], ['ny-in-m', 'ny-in-d', 'ny-in-y', 2], ['ny-in-d', null, 'ny-in-m', 2]].forEach(cfg => {
    const el = $('#' + cfg[0]); if (!el) return;
    let prevLen = el.value.length;
    el.addEventListener('focus', () => { prevLen = el.value.length; });
    el.addEventListener('input', () => {
      const clean = el.value.replace(/\D/g, '').slice(0, cfg[3]);
      if (clean !== el.value) el.value = clean;
      const newLen = clean.length, grew = newLen > prevLen;
      prevLen = newLen;
      if (!cfg[1] || !grew || newLen < cfg[3]) return;
      const nx = $('#' + cfg[1]); if (!nx) return;
      nx.focus(); try { nx.select(); } catch (e) {}
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); nySubmit(); return; }
      if ((e.key === 'Backspace' || e.keyCode === 8) && cfg[2] && el.value === '') {
        e.preventDefault();
        const pv = $('#' + cfg[2]);
        if (pv) { pv.focus(); try { const n = pv.value.length; pv.setSelectionRange(n, n); } catch (e) {} }
      }
    });
  });
  const nyh = $('#ny-in-h');
  if (nyh) nyh.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); nySubmit(); } });

  /* v4.9.2 — 초기 생년월일은 중립 placeholder만 표시한다.
     이 기기에 저장된 생년월일시로 미리 채우지 않고, 페이지 진입 시 입력칸을 빈 값으로 되돌린다. */
  ['#ny-in-y', '#ny-in-m', '#ny-in-d'].forEach(s => { const el = $(s); if (el) el.value = ''; });
  if (nyh) nyh.value = '';

  /* 결과 영역 위임 클릭 */
  const resBox = $('#ny-result');
  if (resBox) resBox.addEventListener('click', e => {
    const rec = e.target.closest('[data-ny-recipe]');
    if (rec) { nyOpenRecipe(rec.dataset.nyRecipe, rec.dataset.kind); return; }
    const tl = e.target.closest('[data-ny-tl]');
    if (tl) { nyTrack('ny2027_drink_click', { drink_id: String(tl.dataset.nyTl || '').slice(0, 40), kind: tl.dataset.kind === 'na' ? 'na' : 'alc' }); return; }
    if (e.target.closest('#ny-tarot-cta')) { nyOpenTarot(); return; }
    if (e.target.closest('#ny-save-btn')) { nySaveCard(); return; }
    if (e.target.closest('#ny-again')) { nySetStep('input'); window.scrollTo({ top: 0, behavior: 'auto' }); return; }
    if (e.target.closest('#ny-today')) { nyGoToday(); return; }
  });

  /* v-card 컨텍스트 바의 '← 신년운세 결과로' */
  $$('.ny-ctx-bar [data-ny-back]').forEach(b => b.addEventListener('click', () => {
    nyClearCtx();
    if (typeof show === 'function') show('v-ny2027');
    nySetStep(NY.result ? 'result' : 'input');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }));

  nyUpdateCtxBars();
})();
