/* 홈 첫 화면 「AI가 틀린 곳 하나」 — 누른 부분이 맞는지 바로 보여 주고, 맞히면 연습 시험으로 보낸다. 2026-12-13
   HTML: [data-tz-box] 안의 button[data-tz="1"](틀린 곳) · button[data-tz="0"](맞는 곳) · [data-tz-ok] · [data-tz-no] */
(function () {
  var boxes = document.querySelectorAll('[data-tz-box]');
  Array.prototype.forEach.call(boxes, function (s) {
    var ok = s.querySelector('[data-tz-ok]'), no = s.querySelector('[data-tz-no]'), hint = s.querySelector('[data-tz-hint]');
    s.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-tz]') : null;
      if (!b || b.disabled) return;
      var good = b.getAttribute('data-tz') === '1';
      b.classList.add(good ? 'tz-good' : 'tz-bad');
      if (ok) ok.hidden = !good;
      if (no) no.hidden = good;
      if (hint) hint.hidden = true;
      if (good) Array.prototype.forEach.call(s.querySelectorAll('button[data-tz]'), function (x) { x.disabled = true; });
    });
  });
})();
