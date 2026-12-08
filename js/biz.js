// 사업자 정보의 상세주소는 저장소·HTML에 두지 않고 응시 서버에서 받아 화면에만 띄운다(2026-12-08).
(function () {
  var el = document.getElementById('bizd');
  if (!el || !window.fetch) return;
  fetch('https://exam.iapqb.workers.dev/api/biz', { mode: 'cors', credentials: 'omit', cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { if (j && typeof j.d === 'string') el.textContent = j.d; })
    .catch(function () {});
})();
