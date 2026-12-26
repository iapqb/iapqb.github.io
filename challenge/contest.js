// 공개 대회 화면(POL-001 제10조의9) — /challenge/ · /en/challenge/. #h.<번호>.<열쇠> = 본인 기록(이어 풀기·점수·순위·풀이·삭제), #off.<번호>.<표> = 소식 그만 받기
(function () {
  'use strict';
  var root = document.getElementById('ct'); if (!root) return;
  var KO = document.documentElement.lang === 'ko', CODE = root.getAttribute('data-code') || '', NAME = root.getAttribute('data-name') || '', API = root.getAttribute('data-api') || 'https://exam.iapqb.workers.dev', AID = root.getAttribute('data-aid') || '', HOME = 'https://iapqb.org' + (KO ? '/challenge/' : '/' + (AID || 'en') + '/challenge/'), showEn = false;
  var TOP = function (t, p) { return t >= 30 && p <= 50; };
  var T = KO ? {
    soon: function (d) { return d + '부터 응시할 수 있습니다.'; }, open: function (d) { return '접수 중 (' + d + ' 마감)'; }, full: '참가 인원이 마감되었습니다.', closed: '대회가 종료되었습니다.', count: function (n) { return '현재 참가자 ' + n + '명'; }, mine: '내 기록 보기',
    pre: '지금 신청하면 시작하는 날 이메일로 안내합니다.', apply: '신청하기', applying: '신청 중', waitH: '신청되었습니다', wait: function (d) { return d + '부터 이 페이지에서 응시할 수 있습니다. 시작하는 날 이메일로도 안내합니다.'; }, waitO: '대회가 시작되었습니다. 객관식 15문항, 제한 시간 20분입니다. 시작하면 시간을 멈출 수 없습니다.', cal: '달력에 추가', cancel: '신청 취소', cancel2: '한 번 더 누르면 신청이 취소됩니다.', cancelled: '신청을 취소했습니다.', mineW: '내 신청 보기',
    start: '응시 시작', starting: '문제를 불러오는 중', q: function (i, n) { return i + ' / ' + n; }, left: '남은 시간 ', prev: '이전', next: '다음', submit: '제출', sending: '제출 중',
    miss: function (a) { return '답하지 않은 문항: ' + a.join(', ') + '번. 그대로 제출하려면 한 번 더 누르세요.'; },
    resH: '내 점수', rank: function (r, t, p, end) { return (end ? '참가자 ' : '현재 ') + t + '명 중 ' + r + '위' + (TOP(t, p) ? ' (상위 ' + p + '%)' : ''); }, time: function (m, s) { return '응시 시간 ' + m + '분 ' + s + '초'; }, moving: '최종 순위는 대회가 끝난 뒤 확정됩니다.', out: '이 기록은 순위에서 제외되었습니다. 문의: contact@iapqb.org',
    keepH: '내 기록 페이지', keep: function (d) { return '정답과 해설은 ' + d + '부터 이 페이지에서 볼 수 있습니다. 다시 들어오려면 주소를 저장해 두세요. 주소를 아는 사람은 누구나 내 기록을 볼 수 있으므로 공유하지 마세요.'; }, copy: '주소 복사', copied: '복사했습니다', mailme: '내 메일로 보내기', mailS: NAME + ' 내 기록',
    share: '대회 공유', shareT: function (r, n, p, t) { return NAME + ' ' + n + '문항 중 ' + r + '문항 정답' + (TOP(t, p) ? ' (상위 ' + p + '%)' : '') + ' '; }, img: '점수 이미지 저장',
    aff: function (a) { return a.name + ' ' + (a.rank ? a.of + '개 학교 중 ' + a.rank + '위 (참가 ' + a.n + '명)' : a.n < 5 ? '참가 ' + a.n + '명. 5명부터 학교별 순위에 표시됩니다.' : '참가 ' + a.n + '명. 학교별 순위는 10분마다 갱신됩니다.'); }, affShare: '학교에 공유', affT: function (a) { return NAME + ' ' + a.name + (a.rank ? ' 현재 ' + a.rank + '위' : ' 참가 ' + a.n + '명') + ' (온라인, 20분) '; },
    news: function (d) { return '국제AI실무자격검정원: ' + d + ' 광고성 정보(대회·시험 소식) 이메일 수신 동의를 접수했습니다. 수신 거부는 메일 속 링크나 contact@iapqb.org로 할 수 있습니다.'; }, awH: function (n) { return n + ' 수상을 축하드립니다.'; }, aw: '상장 보기', pcH: '참가 확인서', pc: '점수가 적힌 참가 확인서를 PDF로 발급합니다. 발급하면 이름, 이메일, 점수를 3년 동안 보관하며, 확인서 번호로 누구나 진위를 확인할 수 있습니다.', pcMk: '참가 확인서 발급', pcOp: '참가 확인서 보기', rcH: function (t, r) { return '참가자 ' + t + '명' + (r.avg ? ', 평균 ' + r.avg + '문항 정답' : '') + (r.cc > 1 ? ', ' + r.cc + '개국 참가' : ''); }, rcM: function (n) { return '장려상 ' + n + '명은 이메일로 개별 안내했습니다.'; }, miss1: function (p) { return '정답률 ' + (100 - p) + '%'; }, revH: '정답과 해설', mineL: '내 답', right: '정답', okq: '정답', noq: '오답', erase: '내 기록 삭제', erase2: '한 번 더 누르면 삭제됩니다. 삭제하면 이번 대회에 다시 참가할 수 없습니다.', erased: '기록을 삭제했습니다.', off: '소식 메일 수신을 해지했습니다.',
    bd: function (n) { return n + '명'; }, bdp: function (n) { return n + '점'; },
    e: { bad: '주소가 완전하지 않습니다. 저장한 주소 전체를 열어 주세요.', auth: '기록을 찾을 수 없습니다. 삭제되었거나 주소가 다릅니다.', soon: '아직 대회 시작 전입니다.', closed: '대회가 종료되었습니다.', full: '참가 인원이 마감되었습니다.', dup: '이미 참가한 이메일입니다. 점수는 저장한 기록 주소에서 볼 수 있습니다.', had: '이미 신청한 이메일입니다. 시작하는 날 이메일로 안내합니다.', input: '이름과 이메일을 확인해 주세요.', agree: '필수 항목 두 개에 모두 동의해 주세요.', rate: '요청이 많습니다. 1분 뒤에 다시 시도해 주세요.', none: '대회 준비 중입니다.', bank: '문제를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.', err: '연결이 끊겼습니다. 다시 시도해 주세요.', load: '대회 정보를 불러오지 못했습니다. 잠시 뒤 새로 고침해 주세요.' },
    cardT: NAME, cardOf: function (n) { return n + '문항 중'; }, cardTop: function (p) { return '상위 ' + p + '%'; }, cardU: 'iapqb.org/challenge'
  } : {
    soon: function (d) { return 'The test opens on ' + d + '.'; }, open: function (d) { return 'Open for entries until ' + d + '.'; }, full: 'Entries are full.', closed: 'This contest has ended.', count: function (n) { return n + ' participants so far'; }, mine: 'View my result',
    pre: 'Register now and we will email you when the contest opens.', apply: 'Register', applying: 'Registering', waitH: 'You are registered', wait: function (d) { return 'You can take the test on this page from ' + d + '. We will also email you on that day.'; }, waitO: 'The contest is open. There are 15 multiple-choice questions and the time limit is 20 minutes. The clock cannot be paused once you start.', cal: 'Add to calendar', cancel: 'Cancel registration', cancel2: 'Press again to cancel your registration.', cancelled: 'Your registration has been cancelled.', mineW: 'View my registration',
    start: 'Start the test', starting: 'Loading questions', q: function (i, n) { return i + ' / ' + n; }, left: 'Time left ', prev: 'Previous', next: 'Next', submit: 'Submit', sending: 'Submitting',
    miss: function (a) { return 'Unanswered: ' + (a.length > 1 ? 'questions ' : 'question ') + a.join(', ') + '. Press Submit again to finish anyway.'; },
    resH: 'Your score', rank: function (r, t, p, end) { return 'Rank ' + r + ' of ' + t + (end ? '' : ' so far') + (TOP(t, p) ? ' (top ' + p + '%)' : ''); }, time: function (m, s) { return 'Time taken: ' + m + ' min ' + s + ' s'; }, moving: 'Ranks are final when the contest ends.', out: 'This entry has been removed from the ranking. Contact: contact@iapqb.org',
    keepH: 'Your result page', keep: function (d) { return 'Answers and explanations will be shown on this page from ' + d + '. Save the address so that you can come back. Do not share it, because anyone with the address can see your result.'; }, copy: 'Copy address', copied: 'Copied', mailme: 'Email it to me', mailS: NAME + ': my result',
    share: 'Share the contest', shareT: function (r, n, p, t) { return NAME + ': ' + r + ' out of ' + n + (TOP(t, p) ? ' (top ' + p + '%)' : '') + ' '; }, img: 'Save score image',
    aff: function () { return ''; }, affShare: '', affT: function () { return ''; },
    news: function (d) { return 'IAPQB: on ' + d + ' you agreed to receive news about contests and exams (advertising) by email. To unsubscribe, use the link in any of those emails or write to contact@iapqb.org.'; }, awH: function (n) { return n + '. Congratulations!'; }, aw: 'View certificate', pcH: 'Certificate of participation', pc: 'You can get a PDF certificate showing your score. If you do, we keep your name, email address and score for 3 years, and anyone with the certificate number can verify it.', pcMk: 'Get certificate', pcOp: 'View certificate', rcH: function (t, r) { return t + ' participants' + (r.cc > 1 ? ' from ' + r.cc + ' countries' : '') + (r.avg ? ', average score ' + r.avg : ''); }, rcM: function (n) { return 'Merit awards: ' + n + ' participants, notified by email.'; }, miss1: function (p) { return (100 - p) + '% answered correctly'; }, revH: 'Answers and explanations', mineL: 'your answer', right: 'correct answer', okq: 'Correct', noq: 'Incorrect', erase: 'Delete my record', erase2: 'Press again to delete. You cannot enter this contest again after that.', erased: 'Your record has been deleted.', off: 'You have been unsubscribed.',
    bd: function (n) { return String(n); }, bdp: function (n) { return String(n); },
    e: { bad: 'This address is incomplete. Please open the full address you saved.', auth: 'Record not found. It may have been deleted, or the address is wrong.', soon: 'The contest has not started yet.', closed: 'This contest has ended.', full: 'Entries are full.', dup: 'This email address has already been used. You can see your score at the address you saved.', had: 'This email address is already registered. We will email you when the contest opens.', input: 'Please check your name and email address.', agree: 'Please tick both required boxes.', rate: 'Too many requests. Please try again in a minute.', none: 'The contest is being prepared.', bank: 'The questions could not be loaded. Please try again shortly.', err: 'Connection lost. Please try again.', load: 'The contest could not be loaded. Please refresh the page shortly.' },
    cardT: NAME, cardOf: function (n) { return 'out of ' + n; }, cardTop: function (p) { return 'Top ' + p + '%'; }, cardU: 'iapqb.org/en/challenge'
  };
  // 다른 언어 화면: i18n/<언어>.js가 window.CT_T에 문구를 넣어 둔다. {d} 같은 자리에 값을 끼운다
  var fill = function (s, o) { return String(s == null ? '' : s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? '' : o[k]; }); };
  if (!KO && window.CT_T) (function (d) {
    var top = function (t, p) { return TOP(t, p) ? ' (' + fill(d.top, { p: p }) + ')' : ''; }, one = function (k, n) { return function (v) { var o = {}; o[n] = v; return fill(d[k], o); }; };
    ['pre', 'apply', 'applying', 'waitH', 'waitO', 'cal', 'cancel', 'cancel2', 'cancelled', 'mineW', 'full', 'closed', 'mine', 'start', 'starting', 'left', 'prev', 'next', 'submit', 'sending', 'resH', 'moving', 'out', 'keepH', 'copy', 'copied', 'mailme', 'share', 'img', 'aw', 'pcH', 'pc', 'pcMk', 'pcOp', 'revH', 'mineL', 'right', 'okq', 'noq', 'erase', 'erase2', 'erased', 'off'].forEach(function (k) { if (d[k]) T[k] = d[k]; });
    T.soon = one('soon', 'd'); T.wait = one('wait', 'd'); T.open = one('open', 'd'); T.count = one('count', 'n'); T.keep = one('keep', 'd'); T.news = one('news', 'd'); T.awH = one('awH', 'p'); T.rcM = one('rcM', 'n'); T.cardOf = one('cardOf', 'n'); T.cardTop = one('top', 'p');
    T.miss = function (a) { return fill(d.miss, { q: a.join(', ') }); }; T.rank = function (r, t, p, end) { return fill(end ? d.rankEnd : d.rankNow, { r: r, t: t }) + top(t, p); }; T.time = function (m, s) { return fill(d.time, { m: m, s: s }); };
    T.mailS = NAME; T.shareT = function (r, n, p, t) { return NAME + ': ' + r + '/' + n + top(t, p) + ' '; }; T.rcH = function (t, r) { return fill(d.rcT, { t: t }) + (r.cc > 1 ? ' · ' + fill(d.rcC, { c: r.cc }) : '') + (r.avg ? ' · ' + fill(d.rcA, { a: r.avg }) : ''); }; T.miss1 = function (p) { return fill(d.miss1, { p: 100 - p }); };
    Object.keys(d.e || {}).forEach(function (k) { T.e[k] = d.e[k]; }); T.cardU = 'iapqb.org/' + AID + '/challenge';
  })(window.CT_T);
  var X = function (q) { return q.tr && !showEn ? { src: q.tr.src, q: q.tr.q, opts: q.tr.opts, why: q.tr.why, ans: q.ans, mine: q.mine } : q; };
  var PZ = function (band, name) { var p = !KO && window.CT_T && window.CT_T.prizes; return p ? p[{ g1: 0, g2: 1, g3: 2, m: 3 }[band]] || name : name; };
  var $ = function (i) { return document.getElementById(i); }, el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  // 자료 표기: [제목] · 「이름: 말」이 네 줄 넘게 이어지면 대화 · 「- 」 목록 · 「가 | 나」 표 · 「=」 수식. build_contest.py의 src_html과 결과가 같아야 한다
  function srcBox(t) {
    var box = el('div', 'src'), L = String(t || '').split('\n'), i = 0, m = /^\[(.+)\]$/.exec(L[0]), CH = /^([^:|៖]{1,14})[:៖] (.+)$/, run = function (f) { var j = i; while (j < L.length && L[j] && f(L[j])) j++; return j; };
    if (m) { box.appendChild(el('p', 'st', m[1])); i = 1; }
    while (i < L.length) {
      var x = L[i], j; if (!x) { i++; continue; }
      if ((j = run(function (y) { return y.indexOf(' | ') > 0; })) > i) { var w = el('div', 'tw'), tb = el('table', 'st-t'); for (; i < j; i++) { var tr = el('tr'), hd = !tb.childNodes.length; L[i].split(' | ').forEach(function (c) { tr.appendChild(el(hd ? 'th' : 'td', null, c)); }); tb.appendChild(tr); } w.appendChild(tb); box.appendChild(w); continue; }
      if ((j = run(function (y) { return y.slice(0, 2) === '- '; })) > i) { var ul = el('ul'); for (; i < j; i++) ul.appendChild(el('li', null, L[i].slice(2))); box.appendChild(ul); continue; }
      if (x.charAt(0) === '=') { m = el('p', 'fx', x); m.dir = 'ltr'; box.appendChild(m); i++; continue; }
      if ((j = run(function (y) { return CH.test(y); })) >= i + 4) { var ch = el('div', 'chat'); for (; i < j; i++) { m = CH.exec(L[i]); var g = el('p'); g.appendChild(el('b', null, m[1])); g.appendChild(el('span', null, m[2])); ch.appendChild(g); } box.appendChild(ch); continue; }
      box.appendChild(el('p', null, x)); i++;
    }
    return box;
  }
  var when = function (ms, day) {
    var F = AID && window.CT_T && window.CT_T.df, D0 = new Date(ms);  // 크롬에 날짜 자료가 없는 언어(ne·uz·mn·km·lo)는 요일·달 이름을 문구 파일에서 읽는다
    if (F && day) return fill(F.p, { w: F.w[D0.getDay()], d: D0.getDate(), m: F.m ? F.m[D0.getMonth()] : '', n: D0.getMonth() + 1 });
    var o = { month: 'long', day: 'numeric', weekday: 'long' }; if (KO) o.timeZone = 'Asia/Seoul'; else o.numberingSystem = 'latn'; if (!day) { o.hour = 'numeric'; o.minute = '2-digit'; if (!KO) o.timeZoneName = 'short'; }
    if (AID && !day) try { var DL = document.documentElement.lang, zz = new Intl.DateTimeFormat('en-GB', { timeZoneName: 'short', hour: 'numeric' }).format(new Date(ms)).split(' ').pop(); return when(ms, true) + (DL === 'ar' ? '، ' : DL === 'ja' || DL === 'zh-Hans' ? ' ' : ', ') + new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(ms)) + ' (' + zz + ')'; } catch (e) {}
    try { return new Intl.DateTimeFormat(KO ? 'ko-KR' : AID ? document.documentElement.lang : /^en/.test(navigator.language || '') ? navigator.language : 'en-GB', o).format(new Date(ms)); } catch (e) { return new Date(ms).toISOString().slice(0, 10); }
  };
  var post = function (p, b, keep) { return fetch(API + '/api/ct/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), keepalive: !!keep }).then(function (r) { return r.json(); }); };
  var say = function (t, bad) { ['ctMsg', 'ctFormMsg', 'ctLiveMsg'].forEach(function (i) { $(i).hidden = true; }); if (!t) return; var m = $(!$('ctIntro').hidden && !$('ctJoin').hidden ? 'ctFormMsg' : !$('ctLive').hidden ? 'ctLiveMsg' : 'ctMsg'); m.textContent = t; m.className = 'msg' + (bad ? ' bad' : ''); m.hidden = false; try { m.scrollIntoView({ block: 'nearest' }); } catch (e) {} };
  var errOf = function (j) { return T.e[j && j.error] || T.e.err; };
  var show = function (id) { ['ctIntro', 'ctLive', 'ctDone'].forEach(function (x) { $(x).hidden = x !== id; }); };
  var store = function (k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return null; };
  var hp = (location.hash || '').replace(/^#/, '').split('.'), id = '', key = '', cur = null, ans = {}, at = 0, timer = 0, dirty = false, busy = false, armed = false, skew = 0, src = '', soon = false;
  try { src = (new URLSearchParams(location.search).get('src') || '').toLowerCase(); } catch (e) {}
  try { if (src && src !== 'ctprac') sessionStorage.setItem('ct.src', src); else src = sessionStorage.getItem('ct.src') || src; } catch (e) {}  // 연습 문제를 풀고 와도 처음 온 게시판으로 센다(탭을 닫으면 지워짐)

  function board(list) {
    var w = $('ctBoard'); if (!w) return; w.hidden = !(list && list.length); if (w.hidden) return; var tb = $('ctBoardT'); tb.textContent = '';
    list.forEach(function (x, i) { var tr = el('tr'); tr.appendChild(el('td', 'r', String(i + 1))); tr.appendChild(el('td', null, x.name)); tr.appendChild(el('td', 'r', T.bd(x.n))); tr.appendChild(el('td', 'r', T.bdp(x.pts))); tb.appendChild(tr); });
  }
  function record(v, r) {
    var w = $('ctRecord'); if (!r) { w.hidden = true; return; } w.hidden = false; $('ctRecordP').textContent = T.rcH(r.total, r); var tb = $('ctWin'), hd = $('ctHard'); tb.textContent = ''; hd.textContent = '';
    (r.win || []).forEach(function (x, i) { var tr = el('tr'); tr.appendChild(el('td', null, PZ('g' + (i + 1), x.prize))); tr.appendChild(el('td', null, x.name)); tr.appendChild(el('td', null, x.aff || '')); tb.appendChild(tr); }); $('ctMerit').textContent = r.merit ? T.rcM(r.merit) : '';
    $('ctHardH').hidden = !(r.hard && r.hard.length); (r.hard || []).forEach(function (q0) { var q = X(q0); q.miss = q0.miss; var d = el('div', 'hard'); d.appendChild(el('p', 'missp', T.miss1(q.miss))); d.appendChild(srcBox(q.src)); d.appendChild(el('p', 'ask', q.q)); lines(d, q); d.appendChild(el('p', 'why', q.why)); hd.appendChild(d); });
  }
  function lines(d, q) { q.opts.forEach(function (o, j) { var bad = j + 1 === q.ans; d.appendChild(el('p', 'ol' + (bad ? ' bad' : ''), (j + 1) + '. ' + o + (bad ? ' ← ' + T.right : '') + (q.mine && j + 1 === q.mine && !bad ? ' ← ' + T.mineL : ''))); }); }
  function intro(v, bd, rec) {
    show('ctIntro'); $('ctState').textContent = v.state === 'open' ? T.open(when(v.closes)) : v.state === 'soon' ? T.soon(when(v.opens)) : v.state === 'full' ? T.full : T.closed;
    $('ctCount').textContent = v.state === 'soon' ? T.pre : v.done >= 30 && !rec ? T.count(v.done) : ''; $('ctJoin').hidden = $('ctGo').hidden = v.state !== 'open' && v.state !== 'soon'; $('ctPractice').hidden = v.state === 'open'; soon = v.state === 'soon'; $('ctPractice').className = 'btn' + (soon ? ' ghost' : ''); $('ctStart').textContent = soon ? T.apply : T.start; board(bd); record(v, rec);
    var me = store('ct.me.' + CODE); if (me && me.id && me.k) { var a = $('ctMine'); a.hidden = false; a.textContent = me.w ? T.mineW : T.mine; a.href = '#h.' + me.id + '.' + me.k; a.onclick = function () { setTimeout(function () { location.reload(); }, 0); }; }
    if (location.hash === '#ctJoin' && !$('ctJoin').hidden) $('ctJoin').scrollIntoView({ block: 'start' });
  }
  function waiting(v) {  // 신청만 해 둔 사람: 날짜, 달력, 취소. 대회가 열려 있으면 시작 단추
    cur = v; store('ct.me.' + (v.code || CODE), { id: id, k: key, w: 1 }); show('ctDone'); say(''); var r = $('ctRes'), n = $('ctKeep'), er = $('ctErase'); r.textContent = ''; n.textContent = ''; n.hidden = true; $('ctReview').hidden = true;
    r.appendChild(el('h2', null, T.waitH)); r.appendChild(el('p', null, v.phase === 'open' ? T.waitO : v.phase === 'soon' ? T.wait(when(v.opens)) : v.phase === 'full' ? T.full : T.closed));
    if (v.phase === 'open') r.appendChild(btn(T.start, 'btn wide', function (b) { b.disabled = true; b.textContent = T.starting; post('go', { id: id, k: key }).then(function (j) { if (!j.ok) { b.disabled = false; b.textContent = T.start; say(errOf(j), true); return; } if (j.ct.state === 'done') done(j.ct); else live(j.ct); try { window.scrollTo(0, 0); } catch (e) {} }).catch(function () { b.disabled = false; b.textContent = T.start; say(T.e.err, true); }); }));
    if (v.phase === 'soon') { var row = el('p', 'row'), g = link(T.cal, 'btn', calendar(v)); if (/^https/.test(g.href) && g.host !== location.host) { g.target = '_blank'; g.rel = 'noopener'; } row.appendChild(g); row.appendChild(link($('ctPractice').textContent, 'btn ghost', $('ctPractice').getAttribute('href'))); row.appendChild(btn(T.share, 'btn ghost', function (b) { send(NAME + ' ', HOME + '?src=friend', b); })); r.appendChild(row); if (v.opens - v.now < 864e5) setTimeout(function () { location.reload(); }, Math.max(3000, v.opens - v.now + 1500)); }
    if (v.news) r.appendChild(el('p', 'mut', T.news(when(v.news, true)))); er.textContent = T.cancel; er.onclick = function () { if (er.textContent !== T.cancel2) { er.textContent = T.cancel2; return; } post('erase', { id: id, k: key }).then(function (j) { if (!j.ok) { say(errOf(j), true); return; } store('ct.me.' + (v.code || CODE), null); show(''); say(T.cancelled); try { history.replaceState(null, '', location.pathname); } catch (e) {} }).catch(function () { say(T.e.err, true); }); };
  }
  function calendar(v) {  // 애플 기기는 달력 파일, 그 밖은 구글 캘린더. 둘 다 시작 시각 30분짜리 일정
    var P = KO ? '/challenge/' : '/' + (AID || 'en') + '/challenge/'; if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) return (KO ? '' : '/en') + '/challenge/start.ics';
    var z = function (ms) { return new Date(ms).toISOString().replace(/[-:]|\.\d+/g, ''); }; return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(NAME) + '&dates=' + z(v.opens) + '/' + z(v.opens + 18e5) + '&details=' + encodeURIComponent('https://iapqb.org' + P);
  }
  function live(v) {
    cur = v; skew = v.now - Date.now(); show('ctLive'); ans = {}; var a = v.saved || {}, b = store('ct.' + id) || {}; Object.keys(a).forEach(function (k) { ans[k] = a[k]; }); Object.keys(b).forEach(function (k) { ans[k] = b[k]; });
    at = 0; while (at < v.n - 1 && ans[at]) at++; draw(); clearInterval(timer); timer = setInterval(tick, 500); tick();
  }
  function tick() { var left = cur.ends - (Date.now() + skew); if (left <= 0) { clearInterval(timer); $('ctTime').textContent = T.left + '0:00'; finish(true); return; } var s = Math.ceil(left / 1000), t = $('ctTime'); t.textContent = T.left + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); t.className = left < 120000 ? 'warn' : ''; }
  function save(keep) { if (!dirty || busy || !cur || cur.state === 'done') return; dirty = false; post('save', { id: id, k: key, answers: ans }, keep).catch(function () { dirty = true; }); }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') save(true); });
  function draw() {
    var it = X(cur.items[at]), box = $('ctQ'), lg = $('ctLang'); box.textContent = ''; if (lg) { lg.hidden = !cur.items[at].tr; lg.textContent = showEn ? (window.CT_T || {}).native || '' : 'English'; } $('ctNo').textContent = T.q(at + 1, cur.n); $('ctBar').style.width = ((at + 1) / cur.n * 100) + '%';
    box.appendChild(srcBox(it.src)); box.appendChild(el('p', 'ask', it.q));
    it.opts.forEach(function (o, j) { var b = el('button', 'line' + (ans[at] === j + 1 ? ' on' : '')); b.type = 'button'; b.setAttribute('aria-pressed', ans[at] === j + 1 ? 'true' : 'false'); b.appendChild(el('span', 'n', String(j + 1))); b.appendChild(el('span', 't', o)); b.addEventListener('click', function () { pick(j + 1); }); box.appendChild(b); });
    $('ctPrev').disabled = at === 0; $('ctNext').textContent = at === cur.n - 1 ? T.submit : T.next; armed = false; say('');
  }
  function pick(v) { ans[at] = v; dirty = true; store('ct.' + id, ans); var bs = $('ctQ').querySelectorAll('button.line'); for (var i = 0; i < bs.length; i++) { bs[i].className = 'line' + (i + 1 === v ? ' on' : ''); bs[i].setAttribute('aria-pressed', i + 1 === v ? 'true' : 'false'); } }
  function go(d) { at = Math.max(0, Math.min(cur.n - 1, at + d)); draw(); save(); try { $('ctLive').scrollIntoView({ block: 'start' }); } catch (e) {} }
  function finish(auto) {
    if (busy) return; var miss = []; for (var i = 0; i < cur.n; i++) if (!ans[i]) miss.push(i + 1);
    if (!auto && miss.length && !armed) { armed = true; say(T.miss(miss), true); return; }
    busy = true; var b = $('ctNext'); b.disabled = true; b.textContent = T.sending;
    post('finish', { id: id, k: key, answers: ans }).then(function (j) { busy = false; b.disabled = false; if (!j.ok) { b.textContent = T.submit; say(errOf(j), true); return; } done(j.ct); try { window.scrollTo(0, 0); } catch (e) {} }).catch(function () { busy = false; b.disabled = false; b.textContent = T.submit; say(T.e.err, true); if (auto) setTimeout(function () { finish(true); }, 4000); });
  }
  function btn(t, c, f) { var b = el('button', c, t); b.type = 'button'; b.addEventListener('click', function () { f(b); }); return b; }
  function link(t, c, h) { var a = el('a', c, t); a.href = h; return a; }
  function copy(t, b) { var old = b.textContent, ok = function () { b.textContent = T.copied; setTimeout(function () { b.textContent = old; }, 2500); }, box = function () { var i = el('input', 'cp'); i.value = t; i.readOnly = true; b.parentNode.appendChild(i); i.select(); }; try { navigator.clipboard.writeText(t).then(ok, box); } catch (e) { box(); } }
  function send(txt, url, b) { if (navigator.share) navigator.share({ text: txt, url: url }).catch(function () {}); else copy(txt + url, b); }
  function done(v) {
    cur = v; clearInterval(timer); store('ct.' + id, null); store('ct.me.' + (v.code || CODE), { id: id, k: key }); show('ctDone'); say(''); var r = $('ctRes'), n = $('ctKeep'), rv = $('ctReview'), er = $('ctErase'); r.textContent = ''; n.textContent = ''; rv.textContent = ''; n.hidden = !!v.out;
    if (v.out) { r.appendChild(el('p', null, T.out)); } else {
      var AH = function (no) { return (KO ? '' : '/en') + '/challenge/award/?no=' + no + '#k.' + id + '.' + key; }; if (v.award && v.award.band !== 'p') { var aw = el('div', 'aw'); aw.appendChild(el('b', null, T.awH(PZ(v.award.band, v.award.name)))); aw.appendChild(link(T.aw, 'btn', AH(v.award.no))); r.appendChild(aw); }
      r.appendChild(el('h2', null, T.resH)); var s = el('p', 'score'); s.appendChild(el('b', null, String(v.right))); s.appendChild(el('span', null, ' / ' + v.n)); r.appendChild(s);
      r.appendChild(el('p', 'rank', T.rank(v.rank, v.total, v.top, !!v.review))); var sec = Math.round(v.used / 1000); r.appendChild(el('p', 'mut', T.time(Math.floor(sec / 60), sec % 60) + (v.review ? '' : ' · ' + T.moving)));
      var row = el('p', 'row'); if (!v.review) row.appendChild(btn(T.share, 'btn', function (b) { send(T.shareT(v.right, v.n, v.top, v.total), HOME + '?src=friend', b); })); row.appendChild(btn(T.img, 'btn ghost', function () { card(v); })); r.appendChild(row);
      if (v.aff) { var a = el('div', 'aff'); a.appendChild(el('p', null, T.aff(v.aff))); if (!v.review) a.appendChild(btn(T.affShare, 'btn ghost', function (b) { send(T.affT(v.aff), HOME + '?src=school', b); })); r.appendChild(a); }
      if (!v.award || v.award.band === 'p') { var pc = el('div', 'aff'); pc.appendChild(el('p', null, T.pcH)); if (v.award) pc.appendChild(link(T.pcOp, 'btn ghost', AH(v.award.no))); else { pc.appendChild(el('p', 'fine0', T.pc)); pc.appendChild(btn(T.pcMk, 'btn ghost', function (b) { b.disabled = true; post('keep', { id: id, k: key }).then(function (j) { b.disabled = false; if (!j.ok) { say(errOf(j), true); return; } location.href = AH(j.no); }).catch(function () { b.disabled = false; say(T.e.err, true); }); })); } r.appendChild(pc); }
      n.appendChild(el('h2', null, T.keepH)); n.appendChild(el('p', null, v.review ? '' : T.keep(when(v.closes + 1000, true)))); var k = el('p', 'row'); k.appendChild(btn(T.copy, 'btn ghost', function (b) { copy(location.href, b); })); k.appendChild(link(T.mailme, 'btn ghost', 'mailto:?subject=' + encodeURIComponent(T.mailS) + '&body=' + encodeURIComponent(location.href))); n.appendChild(k); if (v.news) n.appendChild(el('p', 'mut', T.news(when(v.news, true)))); if (v.review) n.hidden = true;
      if (v.review) { rv.appendChild(el('h2', null, T.revH)); v.review.forEach(function (q0, i) { var q = X(q0), d = el('details', 'rv'), good = q.mine === q.ans; d.appendChild(el('summary', good ? 'ok' : 'no', (i + 1) + '. ' + (good ? T.okq : T.noq))); d.appendChild(srcBox(q.src)); d.appendChild(el('p', 'ask', q.q)); lines(d, q); d.appendChild(el('p', 'why', q.why)); rv.appendChild(d); }); }
    }
    rv.hidden = !v.review; er.textContent = T.erase; er.onclick = function () { if (er.textContent !== T.erase2) { er.textContent = T.erase2; return; } post('erase', { id: id, k: key }).then(function (j) { if (!j.ok) { say(errOf(j), true); return; } store('ct.me.' + (v.code || CODE), null); show(''); say(T.erased); try { history.replaceState(null, '', location.pathname); } catch (e) {} }).catch(function () { say(T.e.err, true); }); };
  }
  function card(v) {
    var c = document.createElement('canvas'), W = 1080, H = 1080; c.width = W; c.height = H; var x = c.getContext('2d'), F = KO ? '"Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif' : 'Inter,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';
    x.fillStyle = '#fdf6ef'; x.fillRect(0, 0, W, H); x.fillStyle = '#f37021'; x.fillRect(0, 0, W, 22); x.textAlign = 'center';
    x.fillStyle = '#3a2317'; x.font = '700 56px ' + F; x.fillText(T.cardT, W / 2, 190); x.fillStyle = '#c9530f'; x.font = '800 330px ' + F; x.fillText(String(v.right), W / 2, 570);
    x.fillStyle = '#5c4f45'; x.font = '600 50px ' + F; x.fillText(T.cardOf(v.n), W / 2, 660); if (v.total >= 30 && v.top <= 50) { x.fillStyle = '#3a2317'; x.font = '800 90px ' + F; x.fillText(T.cardTop(v.top), W / 2, 812); }
    x.fillStyle = '#5c4f45'; x.font = '600 40px ' + F; x.fillText(T.cardU, W / 2, 985);
    c.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'iapqb-challenge.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }, 'image/png');
  }
  var sm = document.querySelectorAll('#ctSample button.line'); for (var i = 0; i < sm.length; i++) (function (b) { b.addEventListener('click', function () { for (var k = 0; k < sm.length; k++) sm[k].className = 'line'; var good = b.hasAttribute('data-ok'), a = $('ctSampleA'); b.className = 'line ' + (good ? 'good' : 'on'); a.textContent = a.getAttribute(good ? 'data-good' : 'data-no'); a.className = 'ans' + (good ? ' good' : ''); }); })(sm[i]);
  $('ctGo').addEventListener('click', function (e) { e.preventDefault(); $('ctJoin').scrollIntoView({ behavior: 'smooth', block: 'start' }); }); if ($('ctLang')) $('ctLang').addEventListener('click', function () { showEn = !showEn; draw(); }); $('ctPrev').textContent = T.prev; $('ctPrev').addEventListener('click', function () { go(-1); }); $('ctNext').addEventListener('click', function () { if (at < cur.n - 1) go(1); else finish(false); });
  $('ctForm').addEventListener('submit', function (e) {
    e.preventDefault(); var b = $('ctStart'); if (!$('ctAdult').checked || !$('ctAgree').checked) { say(T.e.agree, true); return; } var was = b.textContent; b.disabled = true; b.textContent = soon ? T.applying : T.starting;
    post('start', { code: CODE, aid: AID || undefined, name: $('ctName').value, aff: $('ctAff') ? $('ctAff').value : '', email: $('ctEmail').value, adult: true, agree: true, news: $('ctNews').checked, src: src }).then(function (j) { b.disabled = false; b.textContent = was; if (!j.ok) { say(errOf(j), true); return; } id = j.id; key = j.k; store('ct.me.' + CODE, { id: id, k: key }); try { history.replaceState(null, '', location.pathname + '#h.' + id + '.' + key); } catch (x) { location.hash = 'h.' + id + '.' + key; } if (j.ct.state === 'wait') waiting(j.ct); else live(j.ct); try { window.scrollTo(0, 0); } catch (x) {} }).catch(function () { b.disabled = false; b.textContent = was; say(T.e.err, true); });
  });
  if (hp[0] === 'off') { show(''); post('off', { id: hp[1] || '', t: hp[2] || '' }).then(function (j) { say(j.ok ? T.off : T.e.auth, !j.ok); }).catch(function () { say(T.e.err, true); }); return; }
  if (hp[0] === 'h') { id = hp[1] || ''; key = hp.slice(2).join('.'); show(''); if (!/^CS[A-Z2-9]{10}$/.test(id) || key.length < 20) { say(T.e.bad, true); return; } post('state', { id: id, k: key }).then(function (j) { if (!j.ok) { say(errOf(j), true); return; } if (j.ct.state === 'done') done(j.ct); else if (j.ct.state === 'wait') waiting(j.ct); else live(j.ct); }).catch(function () { say(T.e.load, true); }); return; }
  post('info', { code: CODE, aid: AID || undefined }).then(function (j) { if (!j.ok) { show('ctIntro'); $('ctJoin').hidden = true; $('ctState').textContent = errOf(j); return; } intro(j.ct, j.board, j.record); }).catch(function () { show('ctIntro'); $('ctJoin').hidden = true; $('ctState').textContent = T.e.load; });
})();
