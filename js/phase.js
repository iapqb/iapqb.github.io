/* IAPQB 시각 전환 — data-show-from / data-show-until(ISO 시각) 요소를 지금 시각에 맞춰 보이거나 숨긴다.
   1회차 알림 신청 마감(2026-12-17 24:00 KST)과 접수 개시(12-19 10:00 KST) 전후 문구를 세션 없이 바꾸려고 둔다. 2026-12-12
   JavaScript가 없으면 HTML 기본값(…from 요소는 hidden, …until 요소는 보임)이 그대로 남는다. */
(function () {
  var now = Date.now(), els = document.querySelectorAll('[data-show-from],[data-show-until]');
  for (var i = 0; i < els.length; i++) {
    var e = els[i], a = Date.parse(e.getAttribute('data-show-from') || ''), b = Date.parse(e.getAttribute('data-show-until') || '');
    e.hidden = (a === a && now < a) || (b === b && now >= b);
  }
})();
