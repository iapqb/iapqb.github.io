// 상장·참가 확인서 확인(POL-001 제10조의9) — /challenge/award/ · /en/challenge/award/. 번호만 넣으면 이름을 가려서, 대회에 쓴 이메일이나 본인 기록의 열쇠(#k.번호.열쇠)가 맞으면 전체를 보여 준다
(function () {
  'use strict';
  var root = document.getElementById('aw'); if (!root) return;
  var KO = document.documentElement.lang === 'ko', API = root.getAttribute('data-api') || 'https://exam.iapqb.workers.dev', HOME = 'https://iapqb.org' + (KO ? '' : '/en') + '/challenge/award/?no=', $ = function (i) { return document.getElementById(i); };
  var E = KO ? { none: '확인되지 않는 번호입니다. 번호를 다시 확인해 주세요.', email: '대회에 사용한 이메일과 다릅니다.', rate: '요청이 많습니다. 1분 뒤에 다시 시도해 주세요.', err: '연결이 끊겼습니다. 다시 시도해 주세요.', copied: '복사했습니다' }
    : { none: 'No certificate was found for this number. Please check it and try again.', email: 'This is not the email address used in the contest.', rate: 'Too many requests. Please try again in a minute.', err: 'Connection lost. Please try again.', copied: 'Copied' };
  var day = function (ms, noY) { var o = { month: 'long', day: 'numeric', timeZone: KO ? 'Asia/Seoul' : 'Asia/Kolkata' }; if (!noY) o.year = 'numeric'; return new Intl.DateTimeFormat(KO ? 'ko-KR' : 'en-GB', o).format(new Date(ms)); };
  var say = function (t) { var m = $('awMsg'); m.textContent = t || ''; m.hidden = !t; }, put = function (i, t) { $(i).textContent = t; }, row = function (i, t) { put(i, t); $(i).parentNode.hidden = !t; }, ORD = ['', 'First', 'Second', 'Third'];
  function text(a) {
    var p = a.band === 'p'; if (KO) return p ? '위와 같이 본 검정원이 주최한 대회에\n참가하였음을 확인합니다.' : '위 사람은 본 검정원이 주최한\n「' + a.title + '」에서\n우수한 성적으로 위와 같이 입상하였으므로\n이 상장을 수여합니다.';
    return p ? 'This is to certify that the person named above took part in this contest, held online by IAPQB.' : (a.band === 'm' ? 'received a Merit Award (top 10%)' : 'won ' + ORD[a.rank] + ' Prize') + ' in ' + a.title + ', an online contest held from ' + day(a.opens, true) + ' to ' + day(a.closes) + ' with ' + a.total + ' participants.';
  }
  function look(b) {
    say(''); return fetch(API + '/api/ct/award', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) { say(E[j.error] || E.err); return; } var a = j.award, p = a.band === 'p'; $('awCheck').hidden = false; put('cTitle', a.title); put('cPrize', a.prize); put('cName', a.name); put('cNo', a.no); put('cIssued', day(a.issued)); var sc = KO ? a.n + '문항 중 ' + a.right + '문항' : a.right + ' out of ' + a.n, rk = a.total ? (KO ? a.total + '명 중 ' + a.rank + '위' : a.rank + ' of ' + a.total) : ''; row('cScore', sc); row('cTotal', rk);
      put('awNote', $('awNote').getAttribute(a.full ? 'data-full' : 'data-mask')); $('awPaper').hidden = !a.full; $('awCopy').onclick = function () { var c = this, o = c.getAttribute('data-t'); try { navigator.clipboard.writeText(HOME + a.no).then(function () { c.textContent = E.copied; setTimeout(function () { c.textContent = o; }, 2500); }, function () { c.textContent = HOME + a.no; }); } catch (e) { c.textContent = HOME + a.no; } };
      if (a.full) {
        $('pKind').className = 'kind' + (p ? ' part' : ''); put('pKind', $('pKind').getAttribute(p ? 'data-part' : 'data-award')); put('pPrize', KO ? a.prize : ''); $('pPrize').hidden = p || !KO; $('pPre').hidden = KO || p; put('pName', a.name); $('pName').hidden = p; $('pRec').hidden = !p;
        if (p) { put('r0', a.name); put('r1', a.title); put('r2', day(a.day)); put('r3', sc); row('r4', rk); }
        var T = text(a), at = T.indexOf(a.title), q = KO ? 1 : 0, box = $('pText'), nb = document.createElement('span'); box.textContent = ''; if (at < 0) box.textContent = T; else { nb.style.whiteSpace = 'nowrap'; nb.textContent = T.slice(at - q, at + a.title.length + q); box.appendChild(document.createTextNode(T.slice(0, at - q))); box.appendChild(nb); box.appendChild(document.createTextNode(T.slice(at + a.title.length + q))); }
        put('pDate', day(a.issued)); put('pNo', a.no);
      }
    }).catch(function () { say(E.err); });
  }
  var no = '', h = (location.hash || '').replace(/^#/, '').split('.'); try { no = (new URLSearchParams(location.search).get('no') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10); } catch (e) {}
  if (no) { $('awNo').value = no; look(h[0] === 'k' && h[1] ? { no: no, id: h[1], k: h.slice(2).join('.') } : { no: no }); }
  $('awForm').addEventListener('submit', function (e) { e.preventDefault(); look({ no: $('awNo').value.trim().toUpperCase(), email: $('awEmail').value.trim() }); }); $('awPrint').addEventListener('click', function () { window.print(); });
})();
