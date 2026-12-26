/* ============================================================
   주모댕이 v4.6 — 사주 × 타로 구체 행동 처방 엔진 (100% 클라이언트)
   · computeActionRx()  : 타로 3장(정/역·오행) + 역방향 수 + 오늘 일진 관계 + 일간↔3번 카드 → 방향 5종 판정
   · parseRxQuestion()  : 고민 질문 원문에서 상황·형태·시기 키워드만 브라우저 메모리에서 추출
   · sajuActionRx()     : 메인 사주 결과용 '오늘의 행동 처방' (내 일간 × 오늘 일진 관계 × 기분 칩)
   ※ 질문 원문·추출 키워드는 브라우저 메모리 안에서만 쓴다. 저장·서버·GA4 어디로도 보내지 않는다.
      (GA4에는 topic · direction · has_question(boolean)만.)
   ※ 문장은 오행 은유 클리셰 없이, 오늘 바로 쓸 수 있는 현실 행동·판단 기준으로 쓴다.
   ============================================================ */

const RX_ORDER = ['go','talk','tune','hold','cut'];
const RX_DIRS = {
  go:  { key:'go',   tag:'먼저 움직이기',   en:'MOVE FIRST'  },
  hold:{ key:'hold', tag:'한 템포 기다리기', en:'HOLD'        },
  talk:{ key:'talk', tag:'직접 확인하기',   en:'TALK & CHECK' },
  cut: { key:'cut',  tag:'덜어내고 선 긋기', en:'CUT & CLEAR' },
  tune:{ key:'tune', tag:'속도·기준 조정하기', en:'TUNE'      }
};

/* 오늘 일진 관계를 '현실 언어'로 푸는 내부 근거 (오행 은유 금지) */
const RX_REL_WHY = {
  saeng:'주변에서 들어오는 도움이 평소보다 잘 붙는 날이라, 먼저 손을 내밀면 받아지는 쪽이에요.',
  seol: '말과 감정이 생각보다 먼저 나가기 쉬운 날이라, 한 박자 늦추는 것만으로 결과가 달라져요.',
  geuk: '판단이 평소보다 한 박자 늦고 위축되기 쉬운 날이라, 큰 결정은 미루는 쪽이 안전해요.',
  pi:   '주도권은 내게 있지만 챙길 일이 한꺼번에 몰리기 쉬운 날이라, 순서를 정하는 쪽이 이겨요.',
  same: '기세는 오르는데 고집도 같이 세지는 날이라, 내 방식만 밀면 지쳐요.'
};
const RX_DIR_READ = {
  go:  '오늘은 “한 번 더 생각”보다 “작게라도 먼저 건네는 쪽”이 잘 먹혀요.',
  hold:'오늘은 오늘 안에 답을 내리지 않아도 괜찮은 날이에요.',
  talk:'오늘은 짐작을 줄이고 한 번 물어보는 쪽이 훨씬 빨라요.',
  cut: '오늘은 하나를 덜어내야 나머지가 굴러가는 날이에요.',
  tune:'오늘은 같은 일도 방식과 속도만 바꾸면 결과가 달라지는 날이에요.'
};
const RX_EL_CLOSE = {
  cardSaengMe:'게다가 오늘의 한 수 카드가 내 일간을 받쳐 주는 자리라, 카드가 가리키는 방향을 그대로 따라가도 힘이 실려요.',
  meSaengCard:'다만 오늘의 한 수 카드가 내 기운을 쏟아붓는 자리라, 한 번에 다 쏟지 말고 중간에 페이스를 점검하는 게 좋아요.',
  cardKeMe:   '오늘의 한 수 카드가 내 일간을 누르는 자리라, 서두르면 오히려 역효과가 나요 — 속도를 반으로 줄이세요.',
  meKeCard:   '오늘의 한 수 카드가 내가 다스리는 자리라, 기준을 내가 정해도 괜찮아요.',
  same:       '오늘의 한 수 카드가 내 일간과 같은 결이라, 내 방식이 그대로 굳어지기 쉬운 점만 조심하세요.'
};

/* ② 왜 이 방향인지 — 뽑은 1·2·3번 카드 이름과 정/역, 키워드를 실제로 인용 */
const rxJ = (w, pair) => (typeof josa === 'function' ? josa(w, pair) : pair.split('/')[0]);
const RX_WHY = {
  go: p => `1번 ‘${p[0].name}(${p[0].orient})’의 ‘${p[0].kw}’${rxJ(p[0].kw,'이/가')} 지금 흐름이에요 — 판은 이미 열려 있어요. 2번 ‘${p[1].name}(${p[1].orient})’의 ‘${p[1].kw}’${rxJ(p[1].kw,'이/가')} 걸림돌로 남아 있지만, 오늘의 한 수 ‘${p[2].name}(${p[2].orient})’ — 이 카드가 가리키는 ‘${p[2].kw}’${rxJ(p[2].kw,'을/를')} 보면 지금은 한 발 먼저 떼는 쪽이 이겨요. 정확히 준비되길 기다리면 그 ‘열림’이 그대로 식어요.`,
  hold: p => `1번 ‘${p[0].name}(${p[0].orient})’의 ‘${p[0].kw}’${rxJ(p[0].kw,'은/는')} 지금 흐름이긴 해도, 오늘의 한 수 ‘${p[2].name}(${p[2].orient})’ — 이 카드가 가리키는 ‘${p[2].kw}’${rxJ(p[2].kw,'은/는')} 한 박자 늦추라고 말해요. 2번 ‘${p[1].name}(${p[1].orient})’의 ‘${p[1].kw}’${rxJ(p[1].kw,'이/가')} 아직 판에 남은 변수라, 오늘 결론을 내 버리면 그 변수에 그대로 휘둘려요.`,
  talk: p => `1번 ‘${p[0].name}(${p[0].orient})’의 ‘${p[0].kw}’${rxJ(p[0].kw,'은/는')} 상대나 상황이 내 생각과 다를 수 있다는 신호예요. 2번 ‘${p[1].name}(${p[1].orient})’의 ‘${p[1].kw}’${rxJ(p[1].kw,'이/가')} 숨은 변수로 남아 있으니 짐작으로 넘기면 어긋나고, 오늘의 한 수 ‘${p[2].name}(${p[2].orient})’ — 이 카드가 가리키는 ‘${p[2].kw}’${rxJ(p[2].kw,'을/를')} 보면 한 번 확인하는 말이 가장 빠른 길이에요.`,
  cut: p => `1번 ‘${p[0].name}(${p[0].orient})’의 ‘${p[0].kw}’${rxJ(p[0].kw,'은/는')} 지금 벌여 둔 것이 이미 한계에 닿았다는 신호예요. 2번 ‘${p[1].name}(${p[1].orient})’의 ‘${p[1].kw}’${rxJ(p[1].kw,'이/가')} 계속 붙잡게 만들지만, 오늘의 한 수 ‘${p[2].name}(${p[2].orient})’ — 이 카드가 가리키는 ‘${p[2].kw}’${rxJ(p[2].kw,'을/를')} 보면 오늘은 늘리는 쪽이 아니라 덜어내는 쪽이 맞아요.`,
  tune: p => `1번 ‘${p[0].name}(${p[0].orient})’의 ‘${p[0].kw}’${rxJ(p[0].kw,'은/는')} 방향이 틀렸다기보다 속도나 기준이 안 맞았다는 뜻이에요. 2번 ‘${p[1].name}(${p[1].orient})’의 ‘${p[1].kw}’${rxJ(p[1].kw,'이/가')} 그 어긋남을 키우니, 오늘의 한 수 ‘${p[2].name}(${p[2].orient})’ — 이 카드가 가리키는 ‘${p[2].kw}’${rxJ(p[2].kw,'을/를')} 보면 방식만 한번 바꿔 보는 게 맞아요.`
};

/* 질문 형태 꼬리말 — 결정형 / 타이밍형 / 유지·정리형 */
const RX_FORM_TAIL = {
  decision:' 할까 말까 고민이라면 기준을 한 줄로 못 박아 보세요 — “이것만 확인되면 간다”를 정하고, 이번 주 안에 그게 채워지지 않으면 “지금은 아니다”가 답이에요.',
  timing:  ' 타이밍이 고민이라면 “언제”보다 “무엇이 준비되면”으로 바꿔 보세요 — 그 조건이 확인되는 순간이 실제 시작 시점이에요.',
  keepquit:' 계속할지 그만둘지 고민이라면, 이번 주 금요일 저녁에 유지 비용과 돌아오는 것을 한 줄씩 적어 보세요 — 비용이 더 크면 정리하는 쪽이 맞아요.'
};
const RX_FORM_LABEL = { decision:'결정형', timing:'타이밍형', keepquit:'유지·정리형' };
const RX_TIME_TAIL = {
  '오늘':   ' 오늘 안에 끝내야 한다면, 위 1단계 하나만 먼저 끝내고 나머지는 내일로 넘기세요.',
  '내일':   ' 내일이 기준이라면 오늘은 조건 확인·준비만 하고, 결정은 내일 오전에 하세요.',
  '이번 주':' 이번 주가 기준이라면 금요일 오후 5시를 마감으로 정해 두고, 그때까지 기준이 채워지는지 보세요.',
  '이번 달':' 이번 달이 기준이라면 월말 3일 전을 마감으로 두고, 늦어도 그때까지는 결론을 내세요.',
  '연말':   ' 연말이 기준이라면 이번 주 안에 초안 하나를 만들고, 남은 기간은 다듬는 데 쓰세요.',
  '내년':   ' 내년이 기준이라면 지금은 큰 틀 한 줄만 정하고, 세부 일정은 1월 첫째 주에 잡으세요.'
};

/* ============================================================
   주제 4종 × 방향 5종 = 20개 콘텐츠 (중복 없음 · 현실 행동 중심)
   ============================================================ */
const RX_CONTENT = {
  /* ---------------- go · 먼저 움직이기 ---------------- */
  go: {
    love: {
      conclusion:'기다리면 흐름이 식어요. 오늘 먼저 가볍게 안부를 건네 보세요.',
      do:[
        '오후 6시 전, 2줄 이내로 안부 카톡 한 통 보내기 — “오늘 어땠어?”면 충분해요.',
        '궁금했던 것 하나를 부담 없는 질문으로 물어보기 (“주말에 뭐 해?”처럼 가벼운 것)',
        '상대가 답장하면 10분 안에 다음 말을 이어 가기 — 미루면 온도가 떨어져요.'
      ],
      dont:[
        '답장이 안 온다고 30분 안에 여러 통 보내기',
        '관심을 감추려고 일부러 몇 시간씩 늦게 답하기'
      ],
      timing:'오전 11시~점심 직후가 답장이 가장 잘 오는 시간이에요. 저녁 9시 이후엔 길게 쓰지 말고 한 줄만.',
      script:'오늘 문득 생각났어요. 별일 없지? 주말에 시간 되면 커피 한잔해요.',
      step:'먼저 움직이되 “안부 한 통 → 상대 반응 보기”까지를 오늘 몫으로 정하세요. 답이 오면 그 자리에서 다음 말을 잇고, 오지 않으면 내일 오전에 한 번만 더 — 그 이상은 보내지 않는 편이 마음도 깔끔해요.'
    },
    work: {
      conclusion:'준비되길 기다리면 타이밍을 놓쳐요. 핵심만 들고 오늘 먼저 꺼내 보세요.',
      do:[
        '오전 중에 미뤄 둔 메일·메신저 1건을 “결론 + 한 줄 요청”으로 먼저 보내기',
        '이직·제안이 있다면 지원서 한 항목만 오늘 오후 3시 전에 초안으로 쓰기',
        '회의에서 할 말이 있다면 앞 2줄만 정리해 먼저 말하기'
      ],
      dont:[
        '완벽하게 다듬는다며 오늘 안에 못 보내고 내일로 넘기기',
        '상사·동료가 먼저 물어보길 기다리며 눈치만 보기'
      ],
      timing:'오전 10시~11시 사이에 결정권이 있는 사람에게 먼저 말을 꺼내는 게 가장 빠릅니다.',
      script:'지난번 건으로 하나만 여쭤볼게요. 제가 이렇게 이해했는데, 이 방향으로 먼저 진행해도 될까요?',
      step:'오늘의 목표는 “완성”이 아니라 “먼저 꺼내기”예요. 핵심 두 줄로 요청하거나 초안 한 항목만 올리고, 피드백은 받은 뒤에 다듬으세요.'
    },
    money: {
      conclusion:'둘러보기만 하다 끝나면 기회도 같이 지나가요. 오늘 한 가지는 결정하세요.',
      do:[
        '고민하던 일 1건을 오늘 정하기 — 되돌릴 수 있는 예약·신청·조건 확인부터',
        '적금·청약·환급처럼 시간이 걸리는 것 하나를 오늘 15분 안에 신청까지 끝내기',
        '가격 비교는 지금 보고 있는 것 1개만, 최종 2곳으로 좁혀 결론 내기'
      ],
      dont:[
        '비교 탭을 열어 둔 채로 즉시 결제하기',
        '“되면 좋겠다”는 기대만으로 금액을 늘려 잡기'
      ],
      timing:'오전 10시~12시에 조건을 확인하고, 점심 지나 오후 2시 전에 최종 결정하는 게 흔들림이 적어요.',
      script:'이번 건 오늘까지 정하려고요. 조건 다시 한 번 확인해서 오후에 연락드릴게요.',
      step:'오늘 결정할 것은 하나예요. 되돌릴 수 있는 것(예약·신청·조건 확인)부터 결론 내고, 비교는 두 곳까지만 보고 멈추세요.'
    },
    daily: {
      conclusion:'생각만 하다 하루가 가요. 가장 작은 것 하나를 지금 시작해 보세요.',
      do:[
        '미뤄 둔 일 중 20분 안에 끝나는 것 1개를 지금 바로 하기',
        '연락해야 할 사람 1명에게 오늘 안에 짧게 안부 보내기',
        '눈에 걸리는 곳 1곳만 5분 정리하기 (책상 위·가방 안처럼 작게)'
      ],
      dont:[
        '시작 전에 계획표부터 길게 짜느라 시간을 다 쓰기',
        '완벽하게 해야 한다는 마음에 아예 안 하기'
      ],
      timing:'오전 10시~12시가 가장 잘 움직여지는 시간대예요. 빨래·연락처럼 가벼운 것부터 시작하세요.',
      script:'할 게 생각만 하고 있었는데 오늘 하나는 꼭 하려고요. 저녁에 결과 알려 드릴게요.',
      step:'가장 작은 것 하나를 지금 시작하는 게 오늘의 정답이에요. 20분 안에 끝나는 것부터 끝내면 다음 일이 저절로 붙어요.'
    }
  },
  /* ---------------- hold · 한 템포 기다리기 ---------------- */
  hold: {
    love: {
      conclusion:'오늘은 답을 서두르면 흔들리기 쉬워요. 하루만 두고 같은 마음인지 보세요.',
      do:[
        '고백·재회·연락 같은 큰 결정은 오늘 밤 10시에 “보류”로 적어 두고, 내일 오전 10시에 다시 보기',
        '대화 중 화가 났던 부분은 메모만 해 두고 답장은 내일 보내기',
        '하고 싶은 말은 메모장에 세 줄까지만 적어 두기'
      ],
      dont:[
        '밤 10시 이후 감정이 올라온 상태로 장문 카톡 보내기',
        '답답하다고 지인에게 대신 물어봐 달라고 하기'
      ],
      timing:'내일 오전 10시~12시 사이에 다시 보면 판단이 훨씬 또렷해져요. 오늘은 정리만 하세요.',
      script:'오늘은 정리가 잘 안 돼서 내일 얘기하는 게 좋을 것 같아요. 내일 저녁에 잠깐 이야기해요.',
      step:'오늘 내릴 건 결론이 아니라 “보류”예요. 지금 느낌을 메모로 적어 두고 내일 오전 같은 질문을 다시 던져 보세요 — 그때도 같은 마음이면 그때가 움직일 시점이에요.'
    },
    work: {
      conclusion:'지금 내리면 나중에 되돌리기 쉬워요. 오늘은 확인만 하고 내일 결정하세요.',
      do:[
        '퇴사·이직·수락 같은 큰 결정은 오늘 적어만 두고, 내일 오전 10시에 같은 답이 나오는지 다시 보기',
        '상사·동료의 말에 바로 답하지 말고 “확인 후 회신드릴게요”로 한 박자 넘기기',
        '감정이 올라온 답장 초안은 보내지 말고 메모로만 남겨 두기'
      ],
      dont:[
        '사직서처럼 되돌리기 어려운 행동을 오늘 바로 실행하기',
        '야근하다 지친 상태로 “그냥 다 놓자” 식의 결정을 내리기'
      ],
      timing:'내일 오전 업무 시작 후 1~2시간 지난 시점에 다시 보세요. 오늘 저녁은 결정하지 말고 넘기세요.',
      script:'말씀은 잘 들었어요. 잠깐 정리해서 내일 오전까지 다시 말씀드려도 될까요?',
      step:'결정할 건 오늘 “안 한다”가 아니라 “내일 정한다”예요. 오늘은 조건과 사실만 모으고, 내일 오전 문서 두 줄로 다시 보세요 — 그때도 같은 결론이면 그때 밀면 돼요.'
    },
    money: {
      conclusion:'오늘은 충동이 판단을 이기기 쉬워요. 큰 지출·투자는 하루만 두고 보세요.',
      do:[
        '고민 중인 결제·투자는 장바구니에만 담고, 내일 오전 10시에 다시 열어 보기',
        '오늘 새로 생긴 지출 약속은 “내일 답할게요”로 한 박자 미루기',
        '계약서·약관 중 해지 조건과 수수료 항목 1개만 오늘 확인해 두기'
      ],
      dont:[
        '밤 10시 이후 “지금만” 할인·급한 제안에 결제하기',
        '누가 말한 수익률만 믿고 확인 없이 송금하기'
      ],
      timing:'내일 오전 10시~12시에 다시 보면 “정말 사고 싶었나”가 더 분명해져요.',
      script:'제안은 감사해요. 오늘 바로 결정하긴 어려워서 내일까지 한 번 더 보고 연락드릴게요.',
      step:'오늘은 “사지 않기”로 정해 두는 게 맞는 날이에요. 장바구니에 담고 내일 오전 10시에 다시 열었을 때도 절반 이상이면 그때 결제하세요.'
    },
    daily: {
      conclusion:'오늘은 무리한 결정보다 몸을 먼저 챙기는 게 이득이에요. 한 템포 쉬어 가세요.',
      do:[
        '큰 결정·새 시작은 내일로 넘기고, 오늘은 가벼운 일 1개만 하기',
        '오늘 밤은 10시 30분 전에 눕고, 휴대폰은 침대 밖에 두기',
        '지금의 피곤함과 기분을 문장 2줄로 적어 두기 — 내일 비교용이에요.'
      ],
      dont:[
        '지쳐 있는 상태에서 “이것도 해야지” 하고 할 일을 더 얹기',
        '밤늦게까지 영상·쇼핑·고민으로 잠을 미루기'
      ],
      timing:'오후엔 중요한 결정을 미루고, 8시 이후엔 준비만 하세요. 결정은 내일 오전 10시에.',
      script:'오늘은 좀 쉬어 가려고요. 내일 정신 차려서 다시 이야기해요.',
      step:'오늘은 “아무것도 안 정해도 되는 날”로 써 보세요. 결정은 내일 오전으로 넘기고, 오늘은 몸을 먼저 챙기는 게 이득이에요.'
    }
  },
  /* ---------------- talk · 직접 확인하기 ---------------- */
  talk: {
    love: {
      conclusion:'혼자 짐작하면 오해가 커져요. 오늘은 한 번 직접 물어보는 쪽이 빨라요.',
      do:[
        '궁금한 것 1가지를 “이렇게 이해했는데 맞아?” 형태로 직접 확인하기',
        '연락이 뜸한 이유를 추측하지 말고, 오늘 저녁 통화나 만남 한 번 잡기',
        '상대 말을 끝까지 듣고, 내 생각은 그다음에 한 문장으로 말하기'
      ],
      dont:[
        '“왜 답장 안 해?” 같은 추궁성 문장으로 시작하기',
        '주변 사람들에게 먼저 물어보고 그 말을 근거로 삼기'
      ],
      timing:'상대가 퇴근한 뒤 저녁 7시~9시 사이가 가장 솔직하게 이야기하기 좋아요.',
      script:'어제 연락이 없어서 혹시 바빴나 싶어서요. 제가 뭔가 오해한 게 있으면 편하게 말해 줘요.',
      step:'질문은 하나만, 문장은 두 줄 안으로 줄여 보세요. “이렇게 이해했는데 맞아?”로 시작해서 상대가 답할 여지를 남기면 대화가 훨씬 덜 꼬여요.'
    },
    work: {
      conclusion:'혼자 해석하면 어긋나기 쉬워요. 오늘은 직접 확인하는 말이 제일 빠릅니다.',
      do:[
        '지시·요청 중 애매한 것 1가지를 “이렇게 하면 될까요?”로 글로 확인하기',
        '의견이 엇갈렸다면 “저는 이렇게 이해했는데, 어떻게 봤어?” 한 줄 보내기',
        '면접·평가 전이라면 기준과 평가 항목을 담당자에게 직접 물어보기'
      ],
      dont:[
        '추측만으로 상사·동료를 나쁜 의도로 해석하고 마음에 담아 두기',
        '회의 뒤에 따로 지인과 얘기하며 답을 정하기'
      ],
      timing:'오전 11시~점심 전, 또는 오후 4시 전후에 짧게 물어보는 게 가장 자연스러워요.',
      script:'방향을 맞추고 싶어서요. 이 부분은 제가 이렇게 이해했는데, 맞게 잡고 있는 건가요?',
      step:'확인은 “지금 바로”가 정답이에요. 애매한 것을 하나 골라 “제가 이렇게 이해했는데 맞나요?”로 글로 남기면, 나중에 책임 소재도 깔끔해져요.'
    },
    money: {
      conclusion:'숨은 조건이 헷갈리는 날이에요. 오늘은 직접 물어서 확인해야 돈이 새지 않아요.',
      do:[
        '수수료·환불·위약 조건 중 애매한 것 1가지를 판매자·담당자에게 글로 확인하기',
        '견적·급여·정산 금액이 있다면 “이 금액이 맞나요?”로 한 번 확인하기',
        '투자·대출 상품이면 금리·수수료·상환 기간을 직접 한 줄씩 적어 보기'
      ],
      dont:[
        '광고 문구나 지인 말만 듣고 조건을 확인하지 않은 채 진행하기',
        '확인 답변이 안 왔다고 추측으로 결론 내리기'
      ],
      timing:'오전 11시~오후 4시 사이에 담당자에게 물어보는 게 가장 빨라요. 밤 전화는 피하고 문자로 남기세요.',
      script:'조건 하나만 확인하고 싶어서요. 혹시 수수료랑 환불 규정이 어떻게 되는지 알려주실 수 있나요?',
      step:'애매한 조건은 지금 확인하세요. 수수료·환불·위약금 중 하나만 골라 글로 물어보고, 답을 받은 뒤에 다음 단계로 넘어가요.'
    },
    daily: {
      conclusion:'혼자 끙끙대는 것보다 누구에게든 한 번 말해 보는 날이에요.',
      do:[
        '고민 하나를 믿는 사람 1명에게 오늘 1~2문장으로 꺼내 보기',
        '연락이 뜸했던 사람 1명에게 먼저 안부 보내기',
        '필요한 도움은 “이것만 도와줘”처럼 구체적으로 말해 보기'
      ],
      dont:[
        '도와줄 사람에게 “아무거나 좋아”처럼 뭉뚱그려 말하기',
        '괜찮은 척하다가 혼자 다 떠안기'
      ],
      timing:'점심시간이나 저녁 7시~9시 사이가 대화를 가장 편하게 꺼내기 좋아요.',
      script:'요즘 이 고민이 계속 신경 쓰여서요. 시간 될 때 10분만 들어 줘도 좋겠어요.',
      step:'고민은 꺼내야 가벼워져요. 오늘 1~2문장으로 한 명에게만 말하고, 도움은 “이것만”처럼 구체적으로 요청해 보세요.'
    }
  },
  /* ---------------- cut · 덜어내고 선 긋기 ---------------- */
  cut: {
    love: {
      conclusion:'오늘은 다 맞춰 주려다 지치기 쉬워요. 선 하나를 정확히 그어 보세요.',
      do:[
        '답장이 오지 않은 상대에게 확인 요청은 오늘 1통까지만 — 그 이상은 보내지 않기',
        '“이건 곤란해요”라고 말해야 할 한 가지를 정해 1문장으로 짧게 전하기',
        '약속 중 정말 가고 싶은 것 1개만 남기고, 나머지는 정중히 조율하기'
      ],
      dont:[
        '차단·연락 끊기 같은 큰 결론을 감정이 올라온 상태에서 실행하기',
        '상대가 바뀌길 기대하며 같은 자리에서 계속 기다리기'
      ],
      timing:'점심 직후 1시~2시처럼 차분한 시간에 짧게 전하세요. 밤 시간은 피하세요.',
      script:'솔직하게 말하면 지금은 서로 기대하는 게 달라서 잠깐 거리를 두고 싶어요. 미안한 마음은 있어요.',
      step:'기준은 간단해요 — “오늘 내가 해도 기분이 나쁘지 않은 것”만 남기세요. 나머지는 선을 긋되 이유는 한 문장으로만 말하고, 상대가 바뀌길 기대하며 같은 자리를 반복하지 않아요.'
    },
    work: {
      conclusion:'다 끌어안고 있으면 하나도 끝나지 않아요. 오늘 하나를 덜어내 보세요.',
      do:[
        '오늘 할 일 목록에서 가장 안 급한 1개를 “오늘 안 할 일”로 옮기기',
        '거절해야 할 요청 1건에 “이번 주에는 어렵고 다음 주에 가능합니다”로 선 긋기',
        '회의 전에 안건을 2개 이하로 줄이고, 나머지는 다음 회의로 넘기자고 제안하기'
      ],
      dont:[
        '다 잘하려고 야근 약속을 스스로 늘리기',
        '거절 못 한 일을 떠안고 밤 10시 이후까지 붙잡고 있기'
      ],
      timing:'오전 9시~11시에 가장 중요한 한 가지를 먼저 끝내고, 나머지 요청은 점심 후에 답하세요.',
      script:'이번 건은 제가 이번 주 안에 다 못 끝낼 것 같아요. 우선순위 하나만 정해 주시면 그건 확실히 끝내겠습니다.',
      step:'오늘 다 하려면 다 못 해요. “안 해도 되는 것 1개”를 먼저 정하고, 거절은 “이번 주엔 어렵습니다”처럼 짧게 — 이유는 길게 설명하지 않을수록 좋아요.'
    },
    money: {
      conclusion:'다 챙기려다 새는 돈이 커지기 쉬워요. 오늘 하나는 끊어 내세요.',
      do:[
        '고정비·구독 내역 1건만 확인해 쓰지 않는 것 하나 해지하기',
        '이번 달 후회한 지출 1건을 적고, 다음 달 예산에서 그 금액만 빼기',
        '고민 중인 지출 목록에서 “없어도 되는 것” 1개를 오늘 삭제하기'
      ],
      dont:[
        '모르는 카드·결제 알림을 확인하지 않고 그대로 두기',
        '“손해 안 보게”라며 살 것에 덧붙여 금액을 키우기'
      ],
      timing:'오전에 카드 내역·구독 목록을 10분만 열어 보고, 점심 전에 해지·정리를 끝내세요.',
      script:'이번 달에 안 쓰는 구독 정리하려고요. 이 부분은 다음부터 결제 안 되게 해 주세요.',
      step:'오늘의 대상은 하나면 돼요. 안 쓰는 구독 하나를 해지하거나, 이번 달 후회한 지출 하나를 다음 달에서 빼 보세요.'
    },
    daily: {
      conclusion:'오늘은 더하기보다 빼기가 잘 맞는 날이에요. 할 일을 하나 줄여 보세요.',
      do:[
        '오늘 할 일 목록에서 “꼭 내가 안 해도 되는 것” 1개를 덜어 내기',
        '알림·구독·자주 켜는 앱 1개만 정리하기',
        '약속이 겹친다면 덜 급한 것 1개를 정중히 조율하기'
      ],
      dont:[
        '쉬고 싶은 마음을 참으면서까지 약속을 다 지키기',
        '밤늦게까지 정리하고 다음 날 다시 어질러 놓기'
      ],
      timing:'오전 9시~11시에 하나를 덜어내고, 오후에는 남은 것에만 집중하세요.',
      script:'오늘은 이미 예정된 게 있어서 이번 약속은 다음으로 미뤄도 될까요? 미안해요.',
      step:'오늘의 목표는 더 하기가 아니라 덜 하기예요. “꼭 내가 안 해도 되는 것” 하나를 덜어내면 남은 것이 오히려 잘 돌아가요.'
    }
  },
  /* ---------------- tune · 속도·기준 조정하기 ---------------- */
  tune: {
    love: {
      conclusion:'마음이 없다기보다 속도가 안 맞는 거예요. 기준을 하나만 낮춰 보세요.',
      do:[
        '내가 기대하는 것 3가지를 적고, 그중 꼭 필요한 1개만 남기기',
        '연락 빈도를 “하루 한 번”처럼 숫자로 정해 상대와 부담 없이 맞춰 보기',
        '상대가 나에게 한 실제 행동 2가지만 적어 보기 — 짐작은 빼고요.'
      ],
      dont:[
        '이전 연인·다른 사람과 계속 비교하기',
        '내 기준에 맞지 않는 답장에는 응하지 않겠다고 선언하기'
      ],
      timing:'주말 오후처럼 여유 있는 시간에 “우리 연락 속도 어떻게 할까?”를 가볍게 꺼내 보세요.',
      script:'나 요즘 연락 빈도가 나랑 안 맞는 것 같아서 요 정도면 좋겠어. 너는 어떻게 생각해?',
      step:'기준을 3개에서 1개로 줄이는 것부터 시작하세요. “이것만 지키면 나는 괜찮다”를 한 줄로 정해 두고, 상대가 실제로 한 행동만 보고 판단해요.'
    },
    work: {
      conclusion:'일이 안 풀리는 게 아니라 순서가 꼬인 거예요. 방식만 한 번 바꿔 보세요.',
      do:[
        '막힌 업무 하나를 15분만 다르게 해 보기 — 범위를 줄이거나 담당자에게 먼저 묻기',
        '오늘 할 일을 “반드시 / 되면 좋은” 두 칸으로 나눠 적기',
        '시작 전에 “어떤 모습이면 충분한지” 기준 1줄을 적어 두기'
      ],
      dont:[
        '같은 방식으로 계속 밀어붙이며 밤늦게까지 붙잡기',
        '상사·동료와 비교하며 내 진도가 틀렸다고 결론 내리기'
      ],
      timing:'오전에는 기준 세우기, 오후 2시~4시에 집중해서 처리하기. 저녁 9시 이후 작업은 내일로 넘기세요.',
      script:'지금 방식으로는 자꾸 막혀서요. 순서를 이렇게 바꿔서 오늘 한 번 해보겠습니다.',
      step:'기준을 “어떤 모습이면 충분한지” 한 줄로 적고 시작하세요. 막히면 같은 방법을 반복하지 말고 범위를 줄이거나, 담당자에게 먼저 묻는 쪽으로 바꿔 보세요.'
    },
    money: {
      conclusion:'아끼는 것만 쫓으면 선택이 좁아져요. 오늘은 기준을 다시 세워 보세요.',
      do:[
        '이번 달 예산을 “꼭 쓰는 것 / 줄일 것” 두 칸으로만 나눠 보기',
        '사기 전에 “이걸 3개월 뒤에도 쓸까?”를 묻고, 답이 아니면 한 가지만 사기',
        '지금 쓰는 금액과 비슷한 대안 1개 찾아 비교하기 (구독·요금제·카드 등)'
      ],
      dont:[
        '“싸니까”라는 이유만으로 개수를 늘리기',
        '한도를 정하지 않고 비교만 계속하며 결정을 미루기'
      ],
      timing:'일요일 저녁 8시 전에 예산표를 15분만 정리해 두면 한 주가 편해요.',
      script:'이번 달은 예산을 이렇게 나눠 보려고요. 꼭 필요한 것부터 쓰고 나머지는 다음 주에 볼게요.',
      step:'금액보다 기준이 먼저예요. “3개월 뒤에도 쓸까”의 답이 아니면 한 가지만 사고, 지금 쓰는 금액과 비슷한 대안 하나만 비교하세요.'
    },
    daily: {
      conclusion:'오늘은 밀어붙이는 힘보다 다듬는 힘이 잘 먹히는 날이에요.',
      do:[
        '하던 일이 막혔다면 방법만 바꿔 15분만 다시 해 보기 (순서·장소·도구 중 하나)',
        '오늘의 목표를 “이 정도면 충분” 기준 한 줄로 낮춰 적기',
        '집중이 안 되면 25분 집중·5분 휴식으로 두 번만 나눠 해 보기'
      ],
      dont:[
        '같은 방식으로 계속 밀어붙이며 시간만 늘리기',
        '하루 계획을 빡빡하게 짜서 하나라도 못 하면 포기하기'
      ],
      timing:'오전엔 기준 세우기, 오후 2시~4시에 집중. 저녁 9시 이후엔 일을 새로 시작하지 마세요.',
      script:'지금 방식으로는 잘 안 돼서요. 조금 다르게 해 보고 저녁에 공유할게요.',
      step:'기준을 “충분”으로 낮추고 시작하세요. 막히면 15분만 방법을 바꿔 보거나, 25분 집중·5분 휴식으로 나눠 하면 돼요.'
    }
  }
};

/* ============================================================
   고민 질문 키워드 사전 — 브라우저 메모리에서만 매칭 (전송 금지)
   각 그룹: 상황 라벨 + 상황에 딱 맞는 복붙 멘트 3종(now / wait / cut)
   ============================================================ */
const RX_KW_GROUPS = [
  { id:'love-contact', label:'연락·답장', topic:'love',
    words:['연락','답장','읽씹','카톡','문자','씹'],
    scripts:{
      now:'요즘 연락이 뜸해서 궁금했어요. 바빴는지 한 마디만 해줘요.',
      wait:'바빠 보여서 연락은 천천히 해도 돼요. 다만 내가 궁금해하고 있다는 건 알아줘요.',
      cut:'연락이 계속 없으니 나도 마음을 정리하려고요. 바쁜 건지 흐지부지인 건지 한 번만 알려줘요.'
    } },
  { id:'love-crush', label:'고백·썸', topic:'love',
    words:['고백','썸','짝사랑','소개팅','호감'],
    scripts:{
      now:'오늘 같이 있는 시간이 좋았어요. 다음에 또 시간 되면 만나요.',
      wait:'오늘 분위기가 좋았는데, 이 기분이 하루 지나도 같을지 한 번 더 보고 다음에 이야기해요.',
      cut:'썸이 길어지니까 나는 답을 알고 싶어. 선을 긋는 쪽이면 편하게 말해줘.'
    } },
  { id:'love-reunion', label:'재회·이별·다툼', topic:'love',
    words:['재회','헤어','이별','다툼','싸움','싸웠','차단'],
    scripts:{
      now:'지난번엔 내가 말이 심했어. 미안해. 오늘 저녁에 짧게라도 얘기할 수 있을까?',
      wait:'화부터 풀려던 건 아니었는데 감정이 앞섰어요. 오늘은 정리만 하고 내일 차분하게 얘기해요.',
      cut:'계속 같은 일이 반복돼서 나는 이제 거리를 두려고 해. 서로 위해 그게 낫겠다는 생각이 들어.'
    } },
  { id:'love-marry', label:'결혼·만남·약속', topic:'love',
    words:['결혼','상견례','약속','만남'],
    scripts:{
      now:'결혼 얘기, 오늘 저녁에 우리 시간이랑 돈 계획만 정리해서 이야기해 볼 수 있을까?',
      wait:'결혼 얘기 조금 이르다는 거 알겠어. 다만 언제쯤 얘기하면 좋을지 기한을 하나만 정해 두었으면 해.',
      cut:'이번 상견례는 일정을 맞추기 어려워요. 다음 달 초로 한 번 미뤄서 잡죠.'
    } },
  { id:'work-quit', label:'이직·퇴사', topic:'work',
    words:['이직','퇴사','창업','사업'],
    scripts:{
      now:'이직 고민이 있어서요. 시간 될 때 커피 한잔하면서 지금 상황 얘기 좀 들어도 될까요?',
      wait:'사직서는 아직 안 내려고요. 이번 주 안에 조건이랑 선택지 정리해서 다음 주에 다시 말씀드리겠습니다.',
      cut:'이번 건은 제가 이번 주 안에 다 못 끝낼 것 같아요. 우선순위 하나만 정해 주시면 그건 확실히 끝내겠습니다.'
    } },
  { id:'work-interview', label:'면접·합격·연봉', topic:'work',
    words:['면접','합격','시험','공부','승진','연봉','이력서'],
    scripts:{
      now:'제안 주신 조건 중에 연봉이랑 시작 시점만 한 번 더 확인하고 싶습니다. 이번 주 안에 통화 가능하실까요?',
      wait:'감사하게 생각하고 있습니다. 결정 전에 조건 정리해서 다음 주 초까지 최종 회신드리겠습니다.',
      cut:'일정이 겹쳐서 이번 건은 조정이 어렵습니다. 다음 차수에 기회가 있으면 그때 다시 지원하고 싶습니다.'
    } },
  { id:'work-people', label:'상사·동료·업무', topic:'work',
    words:['상사','동료','팀장','프로젝트','업무','직장','야근','회사'],
    scripts:{
      now:'팀장님, 어제 말씀하신 건 관련해서 제가 이렇게 이해했는데 맞게 진행하고 있나요?',
      wait:'말씀은 잘 들었습니다. 정리해서 내일 오전까지 다시 말씀드리겠습니다.',
      cut:'이번 건은 제가 이번 주 안에 다 못 끝낼 것 같습니다. 우선순위 하나만 정해 주시면 그건 확실히 끝내겠습니다.'
    } },
  { id:'money-invest', label:'주식·투자·청약', topic:'money',
    words:['주식','코인','투자','매수','매도','부동산','청약'],
    scripts:{
      now:'조건 오늘 확인해서 제 기준에 맞는지 15분만 따져 보고 결정하겠습니다.',
      wait:'오늘은 매수·계약 안 하겠습니다. 내일 오전에 조건 다시 보고 기준에 맞으면 그때 움직이겠습니다.',
      cut:'이번 건은 제 기준에서 벗어나서 오늘은 들어가지 않겠습니다. 수수료·해지 조건만 확인해 두겠습니다.'
    } },
  { id:'money-spend', label:'구매·결제·지출', topic:'money',
    words:['구매','결제','쇼핑','환불','대출','지출','할부'],
    scripts:{
      now:'조건 확인했어요. 오늘 안에 결제·신청까지 끝내고 화면 캡처해 둘게요.',
      wait:'제안은 감사해요. 오늘 바로 결제하긴 어려워서 내일 오전에 다시 보고 연락드릴게요.',
      cut:'카드 내역 확인해서 안 쓰는 결제는 오늘 해지·환불 요청할게요. 수수료 확인 후 처리해 주세요.'
    } },
  { id:'money-save', label:'저축·돈·부수입', topic:'money',
    words:['저축','적금','부수입','수입','월급','돈'],
    scripts:{
      now:'이번 달 예산표 정리해서 사진 보내 줄게요. 꼭 필요한 것만 남기고 나머지는 다음 주에 보자.',
      wait:'이번 달은 아껴 보려고요. 큰 지출은 내일 다시 확인해서 결정할게요.',
      cut:'이번 달은 구독이랑 고정비부터 정리하려고요. 안 쓰는 건 오늘 해지할게요.'
    } },
  { id:'daily-health', label:'건강·수면·습관', topic:'daily',
    words:['건강','운동','수면','피곤','다이어트','휴식','습관','잠'],
    scripts:{
      now:'오늘은 저녁 30분이라도 걷고, 10시 30분 전에는 눕기로 했어요.',
      wait:'컨디션이 안 좋아서 오늘 운동·다이어트는 쉬고, 내일 오전에 다시 시작할게요.',
      cut:'오늘은 야식·알림 같은 것 하나만 끊어 볼게요. 나머지는 내일부터 해요.'
    } },
  { id:'daily-people', label:'친구·가족·부모', topic:'daily',
    words:['친구','가족','부모','엄마','아빠','형제'],
    scripts:{
      now:'오늘 문득 생각나서요. 별일 없으신지 궁금해서 연락드려요. 저녁에 잠깐 통화 가능해요?',
      wait:'그 얘기는 오늘 정리가 안 됐어요. 내일 차분하게 다시 이야기해요.',
      cut:'그 부분은 저도 좀 힘들어서요. 이번엔 제가 못 하고, 다음에 시간 맞춰서 할게요.'
    } },
  { id:'daily-move', label:'여행·이사·선택', topic:'daily',
    words:['여행','이사','선택'],
    scripts:{
      now:'이번 건 오늘 결정하려고요. 일정·비용만 확인하고 바로 예약할게요.',
      wait:'오늘은 확정 안 하겠습니다. 내일 오전까지 조건 한 번 더 보고 연락드릴게요.',
      cut:'이번 건은 우선순위에서 빼려고요. 다음에 기회가 되면 다시 알려 주세요.'
    } }
];

const RX_FORM_CUES = {
  decision:['할까','말까','갈까','볼까','살까','낼까','해도될까','해야할까','해도될지'],
  timing:['먼저','기다','언제','타이밍','지금이','시기'],
  keepquit:['계속','그만','포기','정리']
};
const RX_TIME_CUES = [
  ['이번주','이번 주'], ['이번달','이번 달'], ['오늘','오늘'], ['내일','내일'],
  ['연말','연말'], ['내년','내년'], ['2027','내년']
];

/* ---------- 질문 파싱 (메모리 전용 · 원문은 반환하지 않는다) ---------- */
function rxNorm(s){
  return String(s==null?'':s).toLowerCase().replace(/[\s\u00a0]+/g,'').replace(/[^\uAC00-\uD7A3a-z0-9]/g,'');
}
function parseRxQuestion(question){
  const raw = String(question==null?'':question).trim();
  const out = { hasQuestion:!!raw, keys:[], keyLabels:[], groups:[], form:null, timeCue:null };
  if(!raw) return out;
  const n = rxNorm(raw);
  const hits = [];
  RX_KW_GROUPS.forEach((g,gi)=>{
    let best = null;
    g.words.forEach(w=>{
      const nw = rxNorm(w);
      if(nw && n.indexOf(nw)>=0 && (!best || nw.length>best.length)) best = nw;
    });
    if(best) hits.push({ g, gi, len:best.length });
  });
  hits.sort((a,b)=> b.len-a.len || a.gi-b.gi);
  const picked = hits.slice(0,2);
  out.groups = picked.map(h=>h.g);
  out.keys = out.groups.map(g=>g.id);
  out.keyLabels = out.groups.map(g=>g.label);
  for(const k of Object.keys(RX_FORM_CUES)){
    if(RX_FORM_CUES[k].some(w=>n.indexOf(rxNorm(w))>=0)){ out.form = k; break; }
  }
  for(const [cue,label] of RX_TIME_CUES){
    if(n.indexOf(rxNorm(cue))>=0){ out.timeCue = label; break; }
  }
  return out;
}

/* ---------- 방향 판정 (결정적 · 같은 날 같은 입력이면 항상 같은 결과) ---------- */
const RX_REL_SCORE = {
  saeng:{ go:1.5, talk:1.5, hold:-0.5 },
  seol: { tune:2.0, hold:1.2, talk:-0.2 },
  geuk: { hold:2.4, cut:1.2, talk:0.6, go:-1.2 },
  pi:   { cut:2.2, go:1.0, tune:0.8, talk:0.4 },
  same: { tune:1.8, talk:1.2, hold:0.4 }
};
const RX_EL_SCORE = {
  cardSaengMe:{ talk:1.8, go:0.8 },
  meSaengCard:{ tune:1.4, hold:0.6, talk:0.4 },
  cardKeMe:   { cut:1.6, talk:0.8, go:-0.5 },
  meKeCard:   { cut:1.6, go:0.8 },
  same:       { tune:1.4, talk:0.8 }
};
function rxElRelation(myEl, cardEl){
  if(myEl===cardEl) return 'same';
  if(typeof SHENG!=='undefined' && SHENG[cardEl]===myEl) return 'cardSaengMe';
  if(typeof SHENG!=='undefined' && SHENG[myEl]===cardEl) return 'meSaengCard';
  if(typeof KE_EL!=='undefined' && KE_EL[cardEl]===myEl) return 'cardKeMe';
  return 'meKeCard';
}
function rxPickDir(score){
  let best = RX_ORDER[0];
  RX_ORDER.forEach(k=>{ if(score[k] > score[best]) best = k; });
  return best;
}
function rxCardPhrase(card, rev){
  const kw = (rev ? (card.rev && card.rev.kw) : card.kw) || [];
  const clean = kw.slice(0,2).join('·') || (card.kw && card.kw[0]) || '';
  return { name:card.kr, orient: rev ? '역방향' : '정방향', kw: clean, first: kw[0] || '' };
}

function computeActionRx(input){
  input = input || {};
  const cards = input.cards || [];
  const revs = input.revs || [];
  const topic = input.topic || { code:'daily', label:'오늘의 조언' };
  const r = input.r || {};
  const d = r.day || {};
  const act = cards[2] || cards[cards.length-1] || {};
  const actRev = !!revs[2];
  const revCount = revs.filter(Boolean).length;
  const myEl = d.myEl || (r.p ? GAN_EL[r.p.dg] : 'mok');
  const actEl = act.el || 'to';
  const elRel = rxElRelation(myEl, actEl);

  const score = { go:0, hold:0, talk:0, cut:0, tune:0 };
  const add = w => { if(!w) return; Object.keys(w).forEach(k=>{ if(k in score) score[k] += w[k]; }); };

  /* 1) 오늘의 한 수(3번 카드) 정/역방향 — 메이저 아르카나는 큰 흐름이라 가중을 조금 더 준다 */
  if(actRev) add({ hold:3.0, tune:2.0, cut:1.8 });
  else       add({ go:3.0, talk:1.8, tune:1.0 });
  if(act.arcana === 'major') add(actRev ? { hold:0.5 } : { go:0.5 });
  /* 2) 역방향 개수 0~3 */
  if(revCount===0) add({ go:1.5, talk:1.2 });
  else if(revCount===1) add({ tune:1.0, talk:0.4 });
  else if(revCount===2) add({ hold:1.5, tune:1.0, cut:1.0, talk:0.6 });
  else add({ hold:2.5, cut:2.5, talk:0.8 });
  /* 2-2) 숨은 변수(2번 카드)가 역방향이면 → 확인·조정 쪽으로 */
  if(revs[1]) add({ talk:1.2, tune:0.4 });
  /* 3) 오늘 일진 관계 */
  add(RX_REL_SCORE[d.rel] || null);
  /* 4) 내 일간 ↔ 3번 카드 오행 */
  add(RX_EL_SCORE[elRel] || null);
  /* 5) 주제 미세 가중 (동점일 때만 갈리는 수준) */
  if(topic.code==='love') add({ talk:0.3 });
  else if(topic.code==='work') add({ go:0.2, tune:0.2 });
  else if(topic.code==='money') add({ hold:0.2, cut:0.2 });
  else add({ tune:0.3 });

  const dir = rxPickDir(score);
  const dirMeta = RX_DIRS[dir];
  const pack = RX_CONTENT[dir][topic.code] || RX_CONTENT[dir].daily;

  const parsed = parseRxQuestion(input.question);
  const c1 = rxCardPhrase(cards[0] || {}, !!revs[0]);
  const c2 = rxCardPhrase(cards[1] || {}, !!revs[1]);
  const c3 = rxCardPhrase(act, actRev);

  /* ① 지금 고민 읽기 */
  const meTxt = `${d.myGan || ''}(${d.myGanKr || ''}·${d.myElKr || ''})`;
  const dayTxt = d.labelKr ? `${d.labelKr}일 ${d.relShort || ''}`.trim() : '오늘 일진';
  const relWhy = RX_REL_WHY[d.rel] || RX_REL_WHY.same;
  let read;
  if(parsed.hasQuestion && parsed.keyLabels.length){
    read = `적어주신 ${parsed.keyLabels.map(l=>`‘${l}’`).join(' · ')} 고민 — 내 일간 ${meTxt} 기운에 오늘 ${dayTxt} 흐름이 겹치는 자리예요. ${relWhy} ${RX_DIR_READ[dir]}`;
  }else if(parsed.hasQuestion){
    read = `적어주신 질문은 ‘${topic.label}’ 쪽 고민이네요. 내 일간 ${meTxt} 기운에 오늘 ${dayTxt} 흐름이 겹치는 날이에요. ${relWhy} ${RX_DIR_READ[dir]}`;
  }else{
    read = `질문을 비워두셨어요. 오늘은 ‘${topic.label}’ 주제로 내 일간 ${meTxt} · 오늘 ${dayTxt} · 뽑은 세 장(${c1.name} · ${c2.name} · ${c3.name})을 맞춰 읽었어요. ${relWhy} ${RX_DIR_READ[dir]}`;
  }

  /* ② 왜 이 방향인지 (카드 근거) */
  const why = `${RX_WHY[dir]([c1,c2,c3])} ${RX_EL_CLOSE[elRel] || ''}`.trim();

  /* ③ 이렇게 움직여 보세요 */
  let step = pack.step;
  if(parsed.form && RX_FORM_TAIL[parsed.form]) step += RX_FORM_TAIL[parsed.form];
  if(parsed.timeCue && RX_TIME_TAIL[parsed.timeCue]) step += RX_TIME_TAIL[parsed.timeCue];

  /* 한마디 스크립트 — 감지된 상황 키워드가 있으면 그 상황에 맞는 멘트로 교체 */
  let script = pack.script;
  let scriptNote = `오늘 주제(${topic.label})와 방향에 맞춘 문장이에요. 상황에 맞게 길이만 다듬어 보내 보세요.`;
  let scriptMatched = false;
  if(parsed.groups.length){
    const g = parsed.groups[0];
    const tone = (dir==='go'||dir==='talk') ? 'now' : (dir==='cut' ? 'cut' : 'wait');
    if(g.scripts && g.scripts[tone]){
      script = g.scripts[tone];
      scriptMatched = true;
      scriptNote = `‘${g.label}’ 고민에 맞춰 골랐어요 — 기본 멘트보다 지금 상황에 더 가까워요.`;
    }
  }

  const signals = [
    { k:'오늘의 한 수', v:`${c3.name} · ${c3.orient}` },
    { k:'역방향', v:`${revCount}장` },
    { k:'오늘 일진', v:`${d.labelKr || '-'}일 · ${d.relShort || '-'}` }
  ];
  if(parsed.keyLabels.length) signals.push({ k:'질문 키워드', v:parsed.keyLabels.join('·') });

  return {
    dir, tag:dirMeta.tag, dirEn:dirMeta.en,
    conclusion:pack.conclusion,
    do:pack.do.slice(0,3),
    dont:pack.dont.slice(0,2),
    timing:pack.timing,
    script, scriptDefault:pack.script, scriptMatched, scriptNote,
    step, read, why,
    signals,
    score,
    elRel,
    revCount, actRev,
    parsed,
    topicCode: topic.code
  };
}

/* ============================================================
   v4.6 · 타로 결과 화면 — '내 고민 맞춤 방향성 멘트'
   ============================================================ */
function actionRxHTML(rx, topic){
  const dir = rx.dir;
  const doItems = rx.do.map((t,i)=>`<label class="trx-check">
      <input type="checkbox" class="trx-cb" data-i="${i}">
      <span class="trx-mark" aria-hidden="true"></span>
      <span class="trx-tx">${esc(t)}</span>
    </label>`).join('');
  const dontItems = rx.dont.map(t=>`<div class="trx-dont-item"><span class="trx-x" aria-hidden="true">✕</span><span class="trx-tx">${esc(t)}</span></div>`).join('');
  const sigs = rx.signals.map(s=>`<span class="trx-sig"><i>${esc(s.k)}</i>${esc(s.v)}</span>`).join('');
  const parsed = rx.parsed || { hasQuestion:false, keyLabels:[], form:null, timeCue:null };
  const qChips = [];
  if(parsed.hasQuestion && parsed.keyLabels.length) qChips.push(`감지 키워드 · ${parsed.keyLabels.join(', ')}`);
  if(parsed.form && RX_FORM_LABEL[parsed.form]) qChips.push(`질문 형태 · ${RX_FORM_LABEL[parsed.form]}`);
  if(parsed.timeCue) qChips.push(`시기 · ${parsed.timeCue}`);
  const qLine = parsed.hasQuestion
    ? `<div class="trx-qmeta"><span>질문은 이 화면에서만 읽어요 · 저장·전송 안 함</span>${qChips.length?`<div class="trx-qchips">${qChips.map(c=>`<em>${esc(c)}</em>`).join('')}</div>`:''}</div>`
    : `<div class="trx-qmeta"><span>질문을 비워두셔도 주제 · 사주 · 카드로 맞춰 드려요</span></div>`;

  return `<section class="tr-rx trx-dir-${dir}" data-dir="${dir}" aria-label="오늘의 구체 행동 처방">
  <div class="trx-head">
    <span class="trx-k">오늘의 구체 행동 처방</span>
    <small>ACTION RX · TODAY</small>
  </div>
  <div class="trx-verdict">
    <span class="trx-tag">${esc(rx.tag)}</span>
    <p class="trx-conclusion">${esc(rx.conclusion)}</p>
  </div>
  <div class="trx-sigs">${sigs}</div>

  <div class="trx-personal">
    <div class="trx-ph">
      <span class="trx-ph-t">내 고민 맞춤 방향성</span>
      <small>FOR YOUR QUESTION</small>
    </div>
    ${qLine}
    <div class="trx-p">
      <b class="trx-p-t"><i>1</i>지금 고민 읽기</b>
      <p>${esc(rx.read)}</p>
    </div>
    <div class="trx-p">
      <b class="trx-p-t"><i>2</i>왜 이 방향인지</b>
      <p>${esc(rx.why)}</p>
    </div>
    <div class="trx-p">
      <b class="trx-p-t"><i>3</i>이렇게 움직여 보세요</b>
      <p>${esc(rx.step)}</p>
    </div>
  </div>

  <div class="trx-block trx-do">
    <div class="trx-bh"><span>오늘 할 행동</span><b>DO 3</b></div>
    <div class="trx-checks">${doItems}</div>
  </div>

  <div class="trx-block trx-dont">
    <div class="trx-bh"><span>오늘 피할 행동</span><b>DON’T 2</b></div>
    <div class="trx-donts">${dontItems}</div>
  </div>

  <div class="trx-block trx-time">
    <div class="trx-bh"><span>추천 타이밍</span><b>TIMING</b></div>
    <p class="trx-time-tx">${esc(rx.timing)}</p>
  </div>

  <div class="trx-block trx-script">
    <div class="trx-bh"><span>바로 복붙하는 한마디</span><b>SCRIPT</b></div>
    <p class="trx-script-tx">“${esc(rx.script)}”</p>
    <p class="trx-script-note">${esc(rx.scriptNote)}</p>
    <button type="button" class="trx-copy" data-script="${esc(rx.script)}" data-topic="${esc(topic.code)}" data-dir="${esc(dir)}" data-hasq="${parsed.hasQuestion?'1':'0'}"><span>복사하기</span></button>
  </div>
  <p class="trx-note">오락용 콘텐츠예요 · 큰 결정은 꼭 한 번 더 내 상황을 확인한 뒤에 하세요.<br>아래 ‘리추얼 한 잔’은 술이 아니어도 좋아요 — 따뜻한 차나 탄산수 한 잔으로 충분해요.</p>
</section>`;
}

function rxCopyLegacy(text){
  try{
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly','');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select(); ta.setSelectionRange(0, ta.value.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return !!ok;
  }catch(e){ return false; }
}
function rxCopyText(text){
  try{
    if(navigator.clipboard && navigator.clipboard.writeText){
      return navigator.clipboard.writeText(text).then(()=>true).catch(()=>rxCopyLegacy(text));
    }
  }catch(e){}
  return Promise.resolve(rxCopyLegacy(text));
}
function actionRxBind(root){
  if(!root) return;
  /* Do 체크박스 — 브라우저 메모리 상태만 (저장·전송 없음) */
  $$('.trx-cb', root).forEach(cb=>{
    cb.addEventListener('change', ()=>{
      cb.closest('.trx-check').classList.toggle('is-done', cb.checked);
      try{ blip(cb.checked ? 880 : 520, .03, .14); }catch(e){}
    });
  });
  /* 한마디 복사하기 */
  const btn = $('.trx-copy', root);
  if(btn){
    const lbl = btn.querySelector('span') || btn;
    const orig = lbl.textContent;
    btn.addEventListener('click', ()=>{
      const text = btn.getAttribute('data-script') || '';
      Promise.resolve(rxCopyText(text)).then(ok=>{
        lbl.textContent = ok ? '복사했어요 ✓' : '길게 눌러 복사해 주세요';
        btn.classList.toggle('done', !!ok);
        if(ok){
          try{ if(typeof tarotTrack==='function') tarotTrack('tarot_script_copy', { topic: btn.dataset.topic || 'none', direction: btn.dataset.dir || 'none', has_question: btn.dataset.hasq === '1' }); }catch(e){}
          try{ blip(760, .03, .16); }catch(e){}
        }
        clearTimeout(btn._t);
        btn._t = setTimeout(()=>{ lbl.textContent = orig; btn.classList.remove('done'); }, 2200);
      });
    });
  }
}

/* ============================================================
   v4.6 · 메인 사주 결과 — '오늘의 행동 처방' 미니 카드
   입력: 내 일간 오행 × 오늘 일진 관계(생조/설기/극/피극/비화) × 선택한 기분 칩
   ============================================================ */
const SRX_REL_W = {
  saeng:{ go:1.5, talk:1.0, hold:-0.4 },
  seol: { tune:2.0, hold:1.0, go:-0.4 },
  geuk: { hold:2.4, cut:1.2, go:-1.0 },
  pi:   { cut:1.8, go:1.0, tune:0.6 },
  same: { tune:1.8, talk:0.8, hold:0.4 }
};
const SRX_AX_W = {
  hwa:    { hold:1.4, tune:1.2, talk:-0.4 },
  to:     { hold:1.4, cut:0.8, go:-0.6 },
  geum:   { cut:1.2, talk:0.8 },
  su:     { talk:1.0, hold:0.8 },
  mok:    { tune:1.2, go:0.6 },
  balance:{ tune:0.6, talk:0.5, go:0.4 }
};
const SRX_CONTENT = {
  go: {
    tag:'먼저 움직이기',
    conclusion:'오늘은 재는 시간이 길수록 손해예요. 작은 것 하나만 먼저 꺼내 보세요.',
    good:[
      '오전 중에 미뤄 둔 연락·요청 1건을 2줄 이내로 먼저 보내 보세요.',
      '할 일 3개 중 제일 짧은 것 하나를 20분 안에 끝내 보세요.'
    ],
    watch:'완벽하게 다듬으려고 보내기 직전에 멈추면 타이밍을 놓치기 쉬워요.',
    pace:'작게 먼저, 나머지는 반응 보고.'
  },
  hold: {
    tag:'한 템포 기다리기',
    conclusion:'오늘은 밀어붙이는 힘보다 한 박자 쉬어 가는 쪽이 더 잘 먹히는 날이에요.',
    good:[
      '큰 결정이 있다면 오늘은 “보류”로 적어 두고, 내일 오전 10시에 같은 마음인지 다시 보세요.',
      '지금 드는 생각을 메모 두 줄로 남겨 두고, 답은 내일로 넘겨 보세요.'
    ],
    watch:'피곤한 상태에서 “그냥 빨리 끝내자” 식으로 정해 버리면 되돌리기 쉽지 않아요.',
    pace:'오늘은 확인만, 결론은 내일.'
  },
  talk: {
    tag:'직접 확인하기',
    conclusion:'오늘은 혼자 짐작할수록 오해가 커져요. 한 번 물어보는 쪽이 훨씬 빨라요.',
    good:[
      '궁금한 것은 카톡 한 통으로 직접 물어보세요 — “어떻게 생각해?” 한 줄이면 충분해요.',
      '확인할 사실 1가지를 메모에 적고, 5분 안에 담당자·상대에게 확인해 보세요.'
    ],
    watch:'상대 반응을 미리 정해 놓고 대화를 시작하면 꼬이기 쉬워요.',
    pace:'짧게 묻고, 대답을 끝까지 들어 보세요.'
  },
  cut: {
    tag:'덜어내고 선 긋기',
    conclusion:'오늘은 다 챙기려다 어느 것도 끝내지 못하기 쉬워요. 하나를 덜어내야 나머지가 굴러가요.',
    good:[
      '오늘 할 일 3개 중 가장 안 급한 것 1개를 “오늘 안 할 일”로 옮겨 보세요.',
      '거절할 일 하나에 “지금은 어려워요”로 짧게 답하고, 이유는 한 문장만 붙여 보세요.'
    ],
    watch:'밤 10시 이후에 연락·결제를 이어 가면 사소한 일이 커지기 쉬워요.',
    pace:'하나를 덜고, 나머지에 온전히 쓰세요.'
  },
  tune: {
    tag:'속도·기준 조정하기',
    conclusion:'오늘은 밀어붙이는 힘보다 다듬는 힘이 잘 먹히는 날이에요.',
    good:[
      '하던 일이 막혔다면 방법만 바꿔 15분만 다시 해 보세요 — 시간이 아니라 순서를 바꾸면 돼요.',
      '기준을 하나만 적어 보세요 — “이 정도면 납득할 만하다”를 숫자나 한 줄로 정하고 비교해 보세요.'
    ],
    watch:'같은 방식으로 계속 밀면 오늘은 지치기만 하기 쉬워요.',
    pace:'속도를 반으로 줄이고, 기준을 먼저 맞추세요.'
  }
};
const SRX_RHYTHM = {
  saeng:'오전 10시~12시에 먼저 연락·요청을 꺼내고, 오후 4시 이후엔 확인만 하세요.',
  seol: '오전엔 혼자 정리, 오후 2시~4시에 말을 꺼내고 저녁 9시 이후 대화는 피하세요.',
  geuk: '오전엔 급한 것만 처리하고, 결정은 오후 5시 이후에 한 번 더 보세요.',
  pi:   '오전 9시~11시에 가장 중요한 일 하나를 끝내고, 나머지는 오후로 넘기세요.',
  same: '오전 11시 전에 기준을 적어 두고, 저녁 7시 이후에 같은 기준으로 다시 확인하세요.'
};
const SRX_CHIP_NOTE = {
  'chip-hwa':'“짜증”이 올라와 있다면, 답장을 30분 뒤에 보내는 것만으로 결과가 달라져요 — 지금 쓴 문장은 한 번 지우고 다시 쓰세요.',
  'chip-to':'“번아웃”이면 난이도 높은 일은 오전으로 미루고, 저녁엔 10시 전에 불을 끄는 것부터 챙기세요.',
  'chip-geum':'“서운함”은 그 사람 말을 몇 번씩 다시 읽게 만들기 쉬워요 — 오늘은 대화 한 번으로 정리하고, 곱씹지 않기로 정해 보세요.',
  'chip-su':'“불안”이 꼬리를 물면 머릿속 걱정을 카톡 초안이 아니라 메모에 3줄로 적어 보세요 — 적고 나면 절반은 크기가 줄어요.',
  'chip-mok':'“설렘”에 올라탄 결정은 하루만 지나도 식기 쉬워요 — 오늘은 약속·결제만 보류해 두었다가 내일 아침에 다시 보세요.',
  'chip-drain':'“무기력”이면 의지로 버티려 하지 말고, 물·간식·10분 눕기 같은 생존 세팅부터 챙기세요.',
  'chip-proud':'“성취”가 올라온 날은 다음 숙제를 바로 얹지 말고, 잘한 일 하나만 메모에 남기고 마치세요.',
  'chip-calm':'“차분”한 날은 감정이 조용한 대신 기준이 또렷해져요 — 평소보다 보수적인 선택을 해도 괜찮아요.'
};
const SRX_UNSURE = {
  dir:'hold', tag:'가볍게 컨디션 체크',
  conclusion:'딱 뭐라 말하기 애매한 날은 기분을 억지로 정의하려 들지 않는 게 정답이에요.',
  good:[
    '지금 몸 상태만 10초 체크해 보세요 — 물 한 잔 마셨는지, 잠은 5시간 이상 잤는지.',
    '오늘은 가벼운 것 하나만 해 보세요 — 따뜻한 물 한 잔, 5분 산책, 창문 열기처럼 1분이면 되는 일.'
  ],
  watch:'기분이 애매할 때는 큰 결정부터 하지 말고, 내일 오전 10시에 같은 질문을 다시 보기로 미뤄 두세요.',
  rhythm:'오늘은 저녁 9시 이후엔 아무것도 정하지 말고, 내일 오전에 몸 상태부터 확인해요.',
  chipNote:'기분을 한 가지로 못 정하겠다는 건 몸이 지쳐 있다는 신호일 때가 많아요. 오늘은 “정하는 일”을 줄이는 게 맞아요.'
};

function sajuActionRx(r){
  const d = (r && r.day) || {};
  const chip = (r && r.chip) || {};
  if(chip.id === 'chip-unsure'){
    const u = SRX_UNSURE;
    return {
      dir:u.dir, tag:u.tag, conclusion:u.conclusion, good:u.good.slice(0,2), watch:u.watch,
      rhythm:u.rhythm, chipNote:u.chipNote, unsure:true,
      signals:[
        { k:'내 일간', v:`${d.myGan || ''}(${d.myElKr || ''})` },
        { k:'오늘 일진', v:`${d.labelKr || '-'}일 · ${d.relShort || '-'}` },
        { k:'오늘 기분', v:'잘 모르겠어요' }
      ]
    };
  }
  const score = { go:0, hold:0, talk:0, cut:0, tune:0 };
  const add = w => { if(!w) return; Object.keys(w).forEach(k=>{ if(k in score) score[k] += w[k]; }); };
  add(SRX_REL_W[d.rel]);
  add(SRX_AX_W[chip.ax] || SRX_AX_W.balance);
  if(r.coef >= 3.0) add({ hold:0.8, cut:0.5, go:-0.4 });
  else if(r.coef <= 1.3) add({ go:0.5, talk:0.3 });
  if(d.jiRel === 'chung') add({ hold:0.6, cut:0.4 });
  else if(d.jiRel === 'hap') add({ talk:0.5, go:0.3 });
  if(r.isBal) add({ tune:0.5 });
  const dir = rxPickDir(score);
  const c = SRX_CONTENT[dir];
  const chipNote = SRX_CHIP_NOTE[chip.id] || '';
  return {
    dir, tag:c.tag, conclusion:c.conclusion, good:c.good.slice(0,2), watch:c.watch,
    rhythm:`${c.pace} ${SRX_RHYTHM[d.rel] || SRX_RHYTHM.same}`,
    chipNote, unsure:false,
    signals:[
      { k:'내 일간', v:`${d.myGan || ''}(${d.myElKr || ''})` },
      { k:'오늘 일진', v:`${d.labelKr || '-'}일 · ${d.relShort || '-'}` },
      { k:'오늘 기분', v:(chip.label || '') + (r.coef >= 3.0 ? ' · 강하게' : (r.coef <= 1.3 ? ' · 약하게' : '')) }
    ]
  };
}

function sajuActionRxHTML(r){
  const rx = sajuActionRx(r);
  const sigs = rx.signals.map(s=>`<span class="srx-sig"><i>${esc(s.k)}</i>${esc(s.v)}</span>`).join('');
  const good = rx.good.map(t=>`<li><i aria-hidden="true">✓</i><span>${esc(t)}</span></li>`).join('');
  const chipLabel = r && r.chip ? r.chip.label : '';
  return `<section class="srx-card srx-dir-${rx.dir}" data-dir="${rx.dir}" aria-label="오늘의 행동 처방">
  <div class="srx-head">
    <span class="srx-k">오늘의 행동 처방</span>
    <small>SAJU ACTION RX</small>
  </div>
  <div class="srx-verdict">
    <span class="srx-tag">${esc(rx.tag)}</span>
    <p class="srx-conclusion">${esc(rx.conclusion)}</p>
  </div>
  <div class="srx-sigs">${sigs}</div>
  <div class="srx-block">
    <div class="srx-bh"><span>오늘 해보면 좋은 일</span><b>DO 2</b></div>
    <ul class="srx-good">${good}</ul>
  </div>
  <div class="srx-block srx-watch">
    <div class="srx-bh"><span>오늘 조심할 것</span><b>WATCH 1</b></div>
    <p class="srx-watch-tx"><span class="srx-x" aria-hidden="true">!</span>${esc(rx.watch)}</p>
  </div>
  <div class="srx-block srx-rhythm">
    <div class="srx-bh"><span>잘 맞는 시간대 · 리듬</span><b>RHYTHM</b></div>
    <p class="srx-rhythm-tx">${esc(rx.rhythm)}</p>
  </div>
  ${rx.chipNote ? `<p class="srx-chipnote"><b>${esc(chipLabel)}</b> 기준 한 줄 · ${esc(rx.chipNote)}</p>` : ''}
  <p class="srx-foot">아래 한 잔은 이 처방에 곁들이는 선택 리추얼이에요 — 술이 아니어도 좋아요.</p>
</section>`;
}
