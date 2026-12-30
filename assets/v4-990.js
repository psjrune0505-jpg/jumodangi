/* ============================================================
   주모댕이 v4.9.8 — A0 무료 UI 수요 검증 배너
   「2027 열두 달 성찰 카드 (990원 출시 예정)」
   · 결제 0건 · 결제 SDK 0건 · 외부 폼 0건 · 개인정보(이메일·전화번호) 입력 0건
   · 클릭 시 이 기기에만 관심 표시(localStorage)를 남기고, 같은 기기에서는 1회만 집계
   · GA4 이벤트 : saju_990_interest_click { variant:'a0', result_type:'today'|'ny2027' }
     — 개인정보·생년월일 등은 전송하지 않는다. gtag 미로드 시에도 오류 없이 동작.
   ============================================================ */
(function () {
  var LS_KEY = 'jumodangi_saju990_a0';
  var VARIANT = 'a0';
  var TYPES = { today: 1, ny2027: 1 };

  var BTN_IDLE = '출시 알림 관심 있어요';
  var BTN_DONE = '관심 표시 완료 ✓ 감사해요';
  var NOTE_IDLE = '지금은 결제 없이 관심만 확인하는 단계예요 · 개인정보를 받지 않아요.';
  var NOTE_DONE = '<b>결제는 전혀 진행되지 않아요</b> — 관심 표시가 완료됐어요. 감사해요!';

  function readState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      return (o && o.v === VARIANT) ? o : null;
    } catch (e) { return null; }
  }

  function writeState(type) {
    try { localStorage.setItem(LS_KEY, JSON.stringify({ v: VARIANT, result_type: type, ts: Date.now() })); } catch (e) {}
  }

  function trackClick(type) {
    try {
      if (typeof gtag === 'function') gtag('event', 'saju_990_interest_click', { variant: VARIANT, result_type: type });
    } catch (e) {}
  }

  function cardHTML(type, done) {
    return '<aside class="p990-card' + (done ? ' is-done' : '') + '" data-p990-type="' + type + '" aria-label="2027 열두 달 성찰 카드 990원 출시 예정 안내">' +
      '<div class="p990-k"><span class="pill">COMING SOON</span><span>2027 PREVIEW · 990</span></div>' +
      '<h3 class="p990-t">✨ 2027 열두 달 성찰 카드 <small>(990원 출시 예정)</small></h3>' +
      '<p class="p990-d">내 오행에 맞춘 12개월 흐름·행동 처방 요약본을 990원 체험판으로 준비 중이에요.</p>' +
      '<button class="p990-btn" type="button" data-p990-btn' + (done ? ' disabled aria-disabled="true"' : '') + '>' + (done ? BTN_DONE : BTN_IDLE) + '</button>' +
      '<p class="p990-note" data-p990-note role="status" aria-live="polite">' + (done ? NOTE_DONE : NOTE_IDLE) + '</p>' +
    '</aside>';
  }

  function markDone(card) {
    if (!card || card.classList.contains('is-done')) return;
    card.classList.add('is-done');
    var btn = card.querySelector('[data-p990-btn]');
    if (btn) { btn.disabled = true; btn.setAttribute('aria-disabled', 'true'); btn.textContent = BTN_DONE; }
    var note = card.querySelector('[data-p990-note]');
    if (note) note.innerHTML = NOTE_DONE;
  }

  function mountAll() {
    var slots = document.querySelectorAll('[data-p990-slot]');
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i];
      if (s.getAttribute('data-p990-ready') === '1') continue;
      var type = s.getAttribute('data-p990-slot');
      if (!TYPES[type]) type = 'today';
      s.innerHTML = cardHTML(type, !!readState());
      s.setAttribute('data-p990-ready', '1');
    }
  }

  document.addEventListener('click', function (e) {
    try {
      var btn = e.target && e.target.closest ? e.target.closest('[data-p990-btn]') : null;
      if (!btn) return;
      var card = btn.closest('.p990-card');
      if (!card || card.classList.contains('is-done') || btn.disabled) return;
      var type = card.getAttribute('data-p990-type');
      if (!TYPES[type]) type = 'today';
      markDone(card);
      if (readState()) return;      /* 같은 기기 중복 집계 방지 */
      writeState(type);
      trackClick(type);
    } catch (err) {}
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAll);
  else mountAll();

  if (typeof MutationObserver !== 'undefined') {
    var mo = new MutationObserver(function () { mountAll(); });
    ['#v-card', '#ny-result'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) mo.observe(el, { childList: true, subtree: true });
    });
  }
})();
