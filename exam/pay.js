// 국내 결제창 열기(엑심베이, 2026-12-22) — 「내 응시」가 이 탭의 sessionStorage에 담아 둔 결제 요청(주문 번호·금액·결제창 키)만 쓴다. 접수 정보와 접속 코드는 없다.
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, m = $('pMsg'), b = $('pBtn'), s = null;
  try { s = JSON.parse(sessionStorage.getItem('iapqb_pay') || 'null'); } catch (e) { s = null; }
  var en = !!(s && s.cfg && s.cfg.payment && s.cfg.payment.lang === 'EN');
  var T = en ? { h: 'Korean payment', back: 'Back to My exam', open: 'Opening the payment window…', btn: 'Open the payment window', gone: 'There is no payment to open here, or it has expired. Go back to My exam and press the payment button again.', fail: 'The payment window did not open. No money was taken. Press the button to try again.' }
    : { h: '국내 결제', back: '「내 응시」로 돌아가기', open: '결제창을 여는 중입니다…', btn: '결제창 열기', gone: '열 결제가 없거나 시간이 지났습니다. 「내 응시」로 돌아가 결제 단추를 다시 눌러 주세요.', fail: '결제창이 열리지 않았습니다. 돈은 나가지 않았습니다. 단추를 눌러 다시 시도해 주세요.' };
  if (en) { document.documentElement.lang = 'en'; $('pH').textContent = T.h; document.title = T.h + ' | IAPQB'; $('pBack').textContent = T.back; $('pBack').href = '/en/exam/my.html'; }
  b.textContent = T.btn;
  var ok = !!(s && s.cfg && s.cfg.fgkey && s.cfg.payment && s.cfg.payment.order_id && /^https:\/\/api(-test)?\.eximbay\.com\/v3\/javascriptSDK\.js$/.test(s.sdk || '') && Date.now() - Number(s.ts || 0) < 20 * 60000);
  if (!ok) { m.textContent = T.gone; return; }
  var bad = function () { m.textContent = T.fail; b.hidden = false; };
  window.alert = bad;  // 엑심베이 스크립트는 통신 오류를 alert로 띄운다 → 화면 글자로 바꾼다
  var go = function () { m.textContent = T.open; b.hidden = true; try { window.EXIMBAY.request_pay(s.cfg); } catch (e) { bad(); } };
  var sc = document.createElement('script'); sc.src = s.sdk; sc.onload = go; sc.onerror = bad; document.head.appendChild(sc);
  b.addEventListener('click', go);
  setTimeout(function () { if (m.textContent === T.open) b.hidden = false; }, 8000);
})();
