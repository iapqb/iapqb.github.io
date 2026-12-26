// 자격증 종이(PDF 저장·인쇄) — /exam/certificate.html#번호.발급일.언어. 번호와 발급일이 둘 다 맞을 때만 서버(/api/cert)가 답한다. 유효한 자격만 종이를 보여 준다
(function () {
  'use strict';
  var API = 'https://exam.iapqb.workers.dev', $ = function (i) { return document.getElementById(i); };
  var T = { ko: { h: '자격증', pr: 'PDF 저장·인쇄', lg: 'English', tip: '인쇄 창에서 대상을 「PDF로 저장」으로 고르면 파일로 남습니다. 창이 열리지 않으면 크롬이나 사파리에서 이 주소를 여세요.', none: '확인되지 않는 자격번호입니다. 「내 응시」 화면에서 다시 열어 주세요.', st: '지금 유효하지 않은 자격증이라 인쇄본을 보여 드리지 않습니다.', err: '연결이 끊겼습니다. 다시 시도해 주세요.', rate: '요청이 많습니다. 1분 뒤에 다시 시도해 주세요.' },
    en: { h: 'Certificate', pr: 'Save as PDF or print', lg: '한국어', tip: 'In the print window, choose Save as PDF to keep it as a file. If the window does not open, open this address in Chrome or Safari.', none: 'No certificate matches this number. Please open it again from your exam page.', st: 'This certificate is not valid at the moment, so there is no printable copy.', err: 'Connection lost. Please try again.', rate: 'Too many requests. Please try again in a minute.' } };
  var FEE = { ko: { F: '44,000원', A: '66,000원', P: '99,000원' }, en: { F: 'KRW 44,000 (\u20b91,500 in India)', A: 'KRW 66,000 (\u20b92,300 in India)', P: 'KRW 99,000 (\u20b93,450 in India)' } };  // 공고 제2026-1호·제2026-2호
  var h = (location.hash || '').replace(/^#/, '').split('.'), id = (h[0] || '').toUpperCase(), d = h[1] || '', L = h[2] === 'en' ? 'en' : 'ko', cert = null;
  var day = function (s, l) { return new Intl.DateTimeFormat(l === 'ko' ? 'ko-KR' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(s + 'T00:00:00Z')); };
  var fail = function (k) { $('msg').textContent = T[L][k]; $('msg').hidden = false; };
  function fill(l) {
    var p = $('p-' + l), nm = String(cert.name || ''), u = 'https://iapqb.org' + (l === 'en' ? '/en' : '') + '/verify/?id=' + encodeURIComponent(cert.id) + '&d=' + encodeURIComponent(cert.issued);
    var v = { id: cert.id, d: cert.issued, name: nm, grade: cert.grade_name, issued: day(cert.issued, l), until: day(cert.expires, l) + (l === 'ko' ? '까지' : ''), fee: FEE[l][cert.grade] || '' };
    p.querySelectorAll('[data-f]').forEach(function (e) { var k = e.getAttribute('data-f'); if (k !== 'qr') e.textContent = v[k]; else { try { var q = qrcode(0, 'M'); q.addData(u); q.make(); e.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (x) { e.textContent = ''; } } });
    if (l === 'en') p.querySelector('.nm').className = 'nm' + (nm.length > 22 ? ' lg' : ''); else p.querySelector('td.b').className = 'b' + (nm.length > 10 ? ' lg' : '');
    p.querySelector('.smp').hidden = !cert.test;
  }
  function show(l) {
    L = l; document.documentElement.lang = l; $('h').textContent = T[l].h; document.title = T[l].h + (cert ? ' ' + cert.id : '') + ' | IAPQB'; $('pr').textContent = T[l].pr; $('lg').textContent = T[l].lg; $('lg').lang = l === 'ko' ? 'en' : 'ko'; $('tip').textContent = T[l].tip;
    $('p-ko').hidden = !cert || l !== 'ko'; $('p-en').hidden = !cert || l !== 'en'; $('act').hidden = !cert;
    if (cert) { try { history.replaceState(null, '', '#' + [cert.id, cert.issued, l].join('.')); } catch (e) {} }
  }
  $('pr').addEventListener('click', function () { window.print(); }); $('lg').addEventListener('click', function () { show(L === 'ko' ? 'en' : 'ko'); });
  show(L);
  if (!/^C[FAP]\d{4}-[A-Z2-9]{6}$/.test(id) || !/^\d{4}-\d{2}-\d{2}$/.test(d)) { fail('none'); return; }
  fetch(API + '/api/cert?id=' + encodeURIComponent(id) + '&d=' + encodeURIComponent(d)).then(function (r) { return r.json(); }).then(function (j) {
    if (!j.ok) { fail(j.error === 'rate' ? 'rate' : 'none'); return; } if (!j.found) { fail('none'); return; }
    if (j.cert.status !== 'valid' || !j.cert.name) { fail('st'); return; }
    cert = j.cert; fill('ko'); fill('en'); show(L);
  }).catch(function () { fail('err'); });
})();
