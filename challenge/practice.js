// 대회 연습 문제(/challenge/practice/) — 보기를 누르면 정답과 해설. 답은 서버로 보내지 않는다
(function () {
  'use strict';
  var M = document.getElementById('pq'); if (!M) return; document.documentElement.className += ' js';
  var qs = M.querySelectorAll('section.qz'), left = qs.length, right = 0, at = function (k) { return M.getAttribute('data-' + k) || ''; };
  try { var s = (new URLSearchParams(location.search).get('src') || '').toLowerCase(); if (/^[a-z0-9-]{2,20}$/.test(s)) sessionStorage.setItem('ct.src', s); } catch (e) {}  // 어디서 왔는지 대회 신청 때 쓰게 이 탭에만 적어 둔다
  Array.prototype.forEach.call(qs, function (q) {
    var ans = Number(q.getAttribute('data-a')), bs = q.querySelectorAll('button.line'), out = q.querySelector('.ans'), ex = q.querySelector('.ex');
    Array.prototype.forEach.call(bs, function (b, i) {
      b.addEventListener('click', function () {
        var good = i + 1 === ans; Array.prototype.forEach.call(bs, function (x, j) { x.disabled = true; if (j + 1 === ans) x.className = 'line good'; });
        if (!good) b.className = 'line bad'; else right++; out.textContent = at(good ? 'ok' : 'no'); out.className = 'ans' + (good ? ' good' : ''); ex.open = true; ex.className = 'ex open';
        if (!--left) { document.getElementById('pqSum').textContent = at('sum').replace('{n}', qs.length).replace('{r}', right); document.getElementById('pqEnd').hidden = false; }
      });
    });
  });
  var sh = document.getElementById('pqShare'); sh.addEventListener('click', function () {
    var url = location.origin + location.pathname + '?src=friend', t = at('title') + ', ' + at('sum').replace('{n}', qs.length).replace('{r}', right) + ' ', old = sh.textContent;
    if (navigator.share) { navigator.share({ text: t, url: url }).catch(function () {}); return; }
    try { navigator.clipboard.writeText(t + url).then(function () { sh.textContent = at('copied'); setTimeout(function () { sh.textContent = old; }, 2500); }); } catch (e) {}
  });
})();
