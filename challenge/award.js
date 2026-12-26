// 상장·참가 확인서 확인(POL-001 제10조의9) — /challenge/award/ · /en/challenge/award/. 확인 번호(CA…)만 넣으면 이름을 가려서, 대회에 쓴 이메일이나 본인 기록의 열쇠(#k.번호.열쇠)가 맞으면 전체를 보여 준다
// 종이 모양(마크·직인·테두리)은 paper_kit.py. 왼쪽 위 문서 번호(2027-001)는 차례대로라 확인에는 쓰지 않는다
(function () {
  'use strict';
  var root = document.getElementById('aw'); if (!root) return;
  var KO = document.documentElement.lang === 'ko', API = root.getAttribute('data-api') || 'https://exam.iapqb.workers.dev', HOME = 'https://iapqb.org' + (KO ? '' : '/en') + '/challenge/award/?no=', $ = function (i) { return document.getElementById(i); };
  var E = KO ? { none: '확인되지 않는 번호입니다. 번호를 다시 확인해 주세요.', email: '대회에 사용한 이메일과 다릅니다.', rate: '요청이 많습니다. 1분 뒤에 다시 시도해 주세요.', err: '연결이 끊겼습니다. 다시 시도해 주세요.', copied: '복사했습니다' }
    : { none: 'No certificate was found for this code. Please check it and try again.', email: 'This is not the email address used in the contest.', rate: 'Too many requests. Please try again in a minute.', err: 'Connection lost. Please try again.', copied: 'Copied' };
  var day = function (ms, noY) { var o = { month: 'long', day: 'numeric', timeZone: KO ? 'Asia/Seoul' : 'Asia/Kolkata' }; if (!noY) o.year = 'numeric'; return new Intl.DateTimeFormat(KO ? 'ko-KR' : 'en-GB', o).format(new Date(ms)); };
  var say = function (t) { var m = $('awMsg'); m.textContent = t || ''; m.hidden = !t; }, put = function (i, t) { $(i).textContent = t; }, row = function (i, t) { put(i, t || ''); $(i).parentNode.hidden = !t; }, ORD = ['', 'First', 'Second', 'Third'], MANY = 30;  // 참가자 수와 등수는 30명부터 적는다(대회 결과 화면의 평균·정답률과 같은 기준)
  function text(a) {  // [글, 굵게 할 부분, 줄을 나누지 않을 부분]
    var p = a.band === 'p'; if (KO) return [(p ? '위와 같이 본 검정원이 주최한 대회에 참가하였음을 확인합니다.' : '위 사람은 본 검정원이 주최한 「' + a.title + '」에서 우수한 성적으로 위와 같이 입상하였으므로 이 상장을 수여합니다.').replace(/AI/g, 'A\u2060I')];
    if (p) return ['This is to certify that the person named above took part in this contest, held online by IAPQB.'];
    var z = a.band === 'm' ? 'a Merit Award (top 10%)' : ORD[a.rank] + ' Prize'; return [(a.band === 'm' ? 'received ' : 'won ') + z + ' in ' + a.title + ', an online contest held from ' + day(a.opens, true) + ' to ' + day(a.closes) + (a.total >= MANY ? ' with ' + a.total + ' participants' : '') + '.', z, a.title];
  }
  function fill(box, T) { box.textContent = ''; var s = T[0]; [[T[1], 'b'], [T[2], 'span']].forEach(function (x) { var i = x[0] ? s.indexOf(x[0]) : -1; if (i < 0) return; var e = document.createElement(x[1]); e.style.whiteSpace = 'nowrap'; e.textContent = x[0]; box.appendChild(document.createTextNode(s.slice(0, i))); box.appendChild(e); s = s.slice(i + x[0].length); }); box.appendChild(document.createTextNode(s)); }
  function look(b) {
    say(''); return fetch(API + '/api/ct/award', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) { say(E[j.error] || E.err); return; } var a = j.award, p = a.band === 'p', dn = a.doc ? (KO ? '제 ' + a.doc + ' 호' : 'No. ' + a.doc) : ''; $('awCheck').hidden = false; put('cTitle', a.title); put('cPrize', a.prize); put('cName', a.name); put('cNo', a.no); put('cIssued', day(a.issued)); var sc = KO ? a.n + '문항 중 ' + a.right + '문항' : a.right + ' out of ' + a.n, rk = a.total >= MANY ? (KO ? a.total + '명 중 ' + a.rank + '위' : a.rank + ' of ' + a.total) : ''; row('cScore', sc); row('cTotal', rk); row('cDoc', dn);
      put('awNote', $('awNote').getAttribute(a.full ? 'data-full' : 'data-mask')); $('awPaper').hidden = !a.full; $('awCopy').onclick = function () { var c = this, o = c.getAttribute('data-t'); try { navigator.clipboard.writeText(HOME + a.no).then(function () { c.textContent = E.copied; setTimeout(function () { c.textContent = o; }, 2500); }, function () { c.textContent = HOME + a.no; }); } catch (e) { c.textContent = HOME + a.no; } };
      if (a.full) {
        var K = $('pKind'), N = $('pName'), nm = String(a.name || ''); K.className = 'kind' + (p ? ' part' : ''); K.parentNode.className = 'in' + (p ? ' part' : ''); put('pKind', K.getAttribute(p ? 'data-part' : a.band === 'm' ? 'data-merit' : 'data-award')); $('pHd').hidden = p; $('pRec').hidden = !p; put('pName', nm);
        if (KO) { put('pPrize', a.prize); N.className = /^[가-힣]{2,4}$/.test(nm) ? 'k' : ''; $('pWho').className = 'who' + (nm.length > 12 ? ' lg' : ''); } else N.className = 'nm' + (nm.length > 22 ? ' lg' : '');
        if (p) { put('r0', nm); put('r1', a.title); put('r2', day(a.day)); put('r3', sc); row('r4', rk); }
        fill($('pText'), text(a)); put('pDate', day(a.issued)); put('pNo', a.doc || a.no); put('pCk', a.no);
        try { var q = qrcode(0, 'M'); q.addData(HOME + a.no); q.make(); $('pQr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (e) { $('pQr').textContent = ''; }
      }
    }).catch(function () { say(E.err); });
  }
  var no = '', h = (location.hash || '').replace(/^#/, '').split('.'); try { no = (new URLSearchParams(location.search).get('no') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10); } catch (e) {}
  if (no) { $('awNo').value = no; look(h[0] === 'k' && h[1] ? { no: no, id: h[1], k: h.slice(2).join('.') } : { no: no }); }
  $('awForm').addEventListener('submit', function (e) { e.preventDefault(); look({ no: $('awNo').value.trim().toUpperCase(), email: $('awEmail').value.trim() }); }); $('awPrint').addEventListener('click', function () { window.print(); });
})();
