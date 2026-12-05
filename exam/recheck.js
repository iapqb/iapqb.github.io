// 고용주 10분 재확인 화면(D-459, 2026-12-05) — /recheck/#h.<번호>.<키>(응시자) · #e.<번호>.<키>(결과 보기). 문항은 응시자 화면에만 온다.
(function () {
  'use strict';
  var LANG = (document.documentElement.lang || 'ko').toLowerCase(), EN = LANG === 'en', API = 'https://exam.iapqb.workers.dev';  // 12-05 다국어 P1
  var T_EN = {
    bad: 'This link is incomplete. Open the whole link exactly as you received it.', auth: 'This link is not valid. Ask the person who sent it for a new one.', err: 'Something went wrong. Please try again.', rate: 'Too many requests. Please try again in a minute.',
    intro: function (v) { return 'This is a 10-minute re-check for an IAPQBCertifiedAppliedAI ' + v.grade_name + ' holder (certificate ' + v.cert + '). You will answer ' + v.n + ' written questions of the same grade in 10 minutes; questions you have not seen are chosen first. AI tools are allowed, as in the exam; someone else answering for you is not. Read the notice below; you can start only after agreeing to both items. If you do not agree, simply do not start; your certificate is not affected either way.'; },
    agree: 'I agree that my result is shown to the requester as described in (1) to (4).',
    nH: 'Before you start: your result will be shown to the requester (provision of personal information to a third party)',
    n1: '(1) Recipient: the person who created this re-check (the requester), and anyone who has the result link they received. IAPQB does not collect the requester\u2019s name or contact details and does not verify who they are, so start only if you know who sent you this link and you are willing to let them see your result.',
    n2: '(2) The requester\u2019s purpose: checking the certificate holder\u2019s skills.',
    n3: '(3) Items shown: certificate number, grade, number of correct answers, score, time used, and start and finish times. The questions and your answers are not shown.',
    n4: '(4) Period: up to one year from the day the re-check was created; the re-check record (certificate number, questions given, answers, score and times) is then deleted automatically. IAPQB cannot delete copies the requester saves.',
    n5: '(5) You may refuse: if you do not start, no result is created or shown, and your certificate is not affected.',
    n6: function (v) { return '(6) Withdrawal: even after you start, you can withdraw by writing to IAPQB\u2019s privacy officer at contact@iapqb.org with this re-check number (' + v.rid + '); IAPQB will then stop showing the result and delete the record without delay.'; },
    abroad: '[Transfer abroad] If the requester is outside Korea, the items in (3) are viewed over the internet in that country when they open the result link. The recipient and country are the person who sent you this link and the country they are in (IAPQB verifies neither); the purpose and period are as in (2) and (4). To refuse, do not start; your certificate is not affected. \u2014 I agree that, if the requester is outside Korea, my result is viewed in that country.',
    eWho: 'IAPQB does not verify that the person who took this re-check is the certificate holder. Anyone with this result link can see the result, so do not share it. The result is shown for up to one year from the day the re-check was created and is then deleted.', needAgree: 'Tick both boxes to start.',
    start: 'Start (10 minutes)', open: function (d) { return 'You can start until ' + d + ' (Korea time).'; },
    submit: 'Submit', sent: 'Submitting…', left: 'Time left ', expired: 'This re-check closed because it was not started within 7 days.',
    done: function (v) { return 'Submitted. ' + v.right + ' of ' + v.n + ' correct (' + v.score + ' points). The person who requested the re-check can see this result.'; },
    eNew: function (v) { return 'Not started yet. The holder can start until ' + v.open + ' (Korea time). Refresh this page to see the result.'; },
    eLive: function (v) { return 'In progress — started at ' + v.st + ' (Korea time), 10 minutes.'; },
    eDone: function (v) { return 'IAPQBCertifiedAppliedAI ' + v.grade_name + ' (certificate ' + v.cert + ') — 10-minute re-check: ' + v.right + ' of ' + v.n + ' correct (' + v.score + ' points) · time used ' + v.used + ' · ' + v.st + ' to ' + v.fin + ' (Korea time).'; },
    eNote: 'The re-check is an unproctored 10-minute set of written questions; ones the holder has not seen are chosen first. If you want to see that the holder answers it personally, ask them to take it while you watch, in person or on a video call. You can use the exam pass mark (60) as a reference, but with this few questions a single answer changes the score a lot.',
    refresh: 'Refresh', mins: function (ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + ' min ' + (s % 60) + ' s'; }
  }, T_KO = {
    bad: '링크가 온전하지 않습니다. 받은 링크 전체를 그대로 여세요.', auth: '쓸 수 없는 링크입니다. 보낸 사람에게 새 링크를 요청하세요.', err: '문제가 생겼습니다. 다시 해 주세요.', rate: '요청이 많습니다. 1분 뒤 다시 해 주세요.',
    intro: function (v) { return 'IAPQBCertifiedAppliedAI ' + v.grade_name + ' 보유자(자격번호 ' + v.cert + ')에게 온 10분 재확인입니다. 같은 등급 필기 문항 ' + v.n + '개를 10분 동안 풉니다(본 적 없는 문항을 먼저 고릅니다). 시험과 같이 인공지능 도구를 써도 되고, 다른 사람이 대신 풀면 안 됩니다. 아래 안내를 읽고 두 항목에 모두 동의해야 시작할 수 있습니다. 동의하지 않으면 시작하지 않으면 되고, 어느 쪽이든 자격에는 영향이 없습니다.'; },
    agree: '위 ①~④와 같이 결과를 요청자에게 보여 주는 데 동의합니다.',
    nH: '시작하기 전에: 결과를 요청자에게 보여 줍니다(개인정보의 제3자 제공)',
    n1: '① 받는 사람: 이 재확인을 만든 사람(요청자)과, 요청자가 받은 결과 링크를 가진 사람. 본원은 요청자의 이름·연락처를 받지 않고 신원을 확인하지 않으므로, 이 링크를 보낸 사람이 누구인지 알고 그 사람에게 결과를 보여 주어도 될 때만 시작하세요.',
    n2: '② 요청자의 이용 목적: 자격 보유자의 실력 확인',
    n3: '③ 보여 주는 항목: 자격번호·등급·맞힌 수·점수·걸린 시간·시작과 종료 시각. 문항과 답은 보여 주지 않습니다.',
    n4: '④ 보여 주는 기간: 재확인을 만든 날부터 최대 1년. 그 뒤 재확인 기록(자격번호·출제한 문항·답·점수·시각)을 자동으로 지웁니다. 요청자가 따로 저장한 사본은 본원이 지울 수 없습니다.',
    n5: '⑤ 거부할 권리: 동의하지 않아도 됩니다. 시작하지 않으면 결과는 만들어지지도 보이지도 않고, 자격에는 영향이 없습니다.',
    n6: function (v) { return '⑥ 동의 철회: 시작한 뒤에도 개인정보 보호책임자(contact@iapqb.org)에게 이 재확인 번호(' + v.rid + ')를 적어 요청하면, 지체 없이 결과를 더 이상 보여 주지 않고 그 기록을 지웁니다.'; },
    abroad: '[국외 이전] 요청자가 국외에 있으면 ③의 항목은 요청자가 결과 링크를 여는 때 인터넷으로 그 나라에서 조회됩니다. 이전받는 자와 나라는 이 링크를 보낸 사람과 그 사람이 있는 나라이고(본원은 둘 다 확인하지 않습니다), 이용 목적과 기간은 ②·④와 같습니다. 거부하려면 시작하지 마세요(자격에는 영향 없음). — 요청자가 국외에 있는 경우 결과가 그 나라에서 조회되는 데 동의합니다.',
    eWho: '본원은 이 재확인에 응한 사람이 자격 보유자 본인인지 확인하지 않습니다. 결과 링크를 가진 사람은 누구나 결과를 볼 수 있으니 다른 사람과 나누지 마세요. 결과는 재확인을 만든 날부터 최대 1년 동안 보이고 그 뒤 지워집니다.', needAgree: '두 항목에 모두 동의해야 시작할 수 있습니다.',
    start: '시작(10분)', open: function (d) { return d + '(한국 시각)까지 시작할 수 있습니다.'; },
    submit: '제출', sent: '제출하는 중…', left: '남은 시간 ', expired: '7일 안에 시작하지 않아 이 재확인은 닫혔습니다.',
    done: function (v) { return '제출했습니다. ' + v.n + '문항 중 ' + v.right + '개 맞힘(' + v.score + '점). 결과는 재확인을 요청한 사람의 화면에 보입니다.'; },
    eNew: function (v) { return '아직 시작하지 않았습니다. 보유자는 ' + v.open + '(한국 시각)까지 시작할 수 있습니다. 결과는 이 화면을 새로 고치면 나옵니다.'; },
    eLive: function (v) { return '진행 중 — ' + v.st + '(한국 시각)에 시작했습니다(10분).'; },
    eDone: function (v) { return 'IAPQBCertifiedAppliedAI ' + v.grade_name + '(자격번호 ' + v.cert + ') 10분 재확인 결과: ' + v.n + '문항 중 ' + v.right + '개 맞힘(' + v.score + '점) · 걸린 시간 ' + v.used + ' · ' + v.st + '~' + v.fin + '(한국 시각)'; },
    eNote: '재확인은 감독 없는 10분짜리 필기 문항입니다(보유자가 본 적 없는 문항을 먼저 고릅니다). 보유자 본인이 푸는지 보려면 대면이나 화상으로 지켜보는 자리에서 하게 하세요. 시험의 합격선(60점)을 참고선으로 볼 수 있지만, 문항이 적어 한 문항이 점수를 크게 바꿉니다.',
    refresh: '새로 고침', mins: function (ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + '분 ' + (s % 60) + '초'; }
  };
  var T = EN ? T_EN : T_KO;
  // ko·en 밖 언어(결과 보기 쪽): ui-data의 t 문구를 영어 위에 덮는다. 응시자 쪽 문구는 응시자 시험 언어(ko·en)라 영어로 남는다
  var fillT = function (t, o) { return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? String(o[k]) : ''; }); };
  var UIX = (function () { var e = document.getElementById('ui-data'); if (!e) return null; try { return JSON.parse(e.textContent); } catch (x) { return null; } })();
  if (UIX && UIX.t && LANG !== 'ko' && !EN) {
    T = {}; Object.keys(T_EN).forEach(function (k) { var b = T_EN[k], a = UIX.t[k];
      if (typeof b !== 'function') { T[k] = a != null ? a : b; return; }
      if (typeof a !== 'string') { T[k] = b; return; }
      T[k] = k === 'mins' ? function (ms) { var x = Math.round(ms / 1000); return fillT(a, { m: Math.floor(x / 60), s: x % 60 }); } : function (v) { return fillT(a, v || {}); }; });
  }
  var $ = function (i) { return document.getElementById(i); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var kt = function (ms) { try { return new Date(ms).toLocaleString(LANG === 'ko' ? 'ko-KR' : EN ? 'en-GB' : LANG, { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Date(ms).toISOString().slice(0, 16).replace('T', ' '); } };
  var msg = function (t, bad) { var m = $('rcMsg'); m.textContent = t; m.className = 'msg' + (bad ? ' bad' : ''); m.hidden = false; };
  var hp = (location.hash || '').replace(/^#/, '').split('.'), role = hp[0], rid = hp[1] || '', key = hp.slice(2).join('.');
  if (!/^[he]$/.test(role) || !/^RC[A-Z2-9]{10}$/.test(rid) || key.length < 20) { msg(T.bad, true); return; }
  var post = function (p, b) { return fetch(API + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); };
  // v2.3 시작 화면 안내(개인정보 보호법 제17조 제2항·제28조의8 제2항) — ①②④는 굵게
  var notice = function (v) { var nb = $('rcNotice'); if (!nb) return; nb.textContent = ''; nb.appendChild(el('h3', null, T.nH)); [T.n1, T.n2, T.n3, T.n4, T.n5, T.n6(v)].forEach(function (t, i) { var p = el('p'); if (i === 0 || i === 1 || i === 3) p.appendChild(el('strong', null, t)); else p.textContent = t; nb.appendChild(p); }); };
  var fail = function (j) { msg(j && j.error === 'agree' ? T.needAgree : j && j.error === 'auth' ? T.auth : j && j.error === 'rate' ? T.rate : j && j.error === 'expired' ? T.expired : T.err, true); };
  var skew = 0, timer = null, answers = {}, sending = false;
  var show = function (v) {
    skew = v.now - Date.now(); ['rcIntro', 'rcLive', 'rcEmp'].forEach(function (i) { $(i).hidden = true; });
    if (v.state === 'expired') { msg(T.expired, true); return; }
    if (role === 'e') {
      $('rcEmp').hidden = false; $('rcMsg').hidden = true;
      var t = v.state === 'done' ? T.eDone({ grade_name: v.grade_name, cert: v.cert, right: v.right, n: v.n, score: v.score, used: T.mins(v.used), st: v.started ? kt(v.started) : '\u2014', fin: v.finished ? kt(Math.min(v.finished, v.ends)) : '\u2014' }) : v.state === 'live' ? T.eLive({ st: kt(v.started) }) : T.eNew({ open: kt(v.open_until) });
      $('rcEmpText').textContent = t; if ($('rcWho')) $('rcWho').textContent = T.eWho; return;
    }
    if (v.state === 'done') { msg(T.done(v)); return; }
    if (v.state === 'new') { $('rcIntro').hidden = false; $('rcIntroText').textContent = T.intro(v); $('rcOpen').textContent = T.open(kt(v.open_until)); notice(v); $('rcMsg').hidden = true; return; }
    $('rcLive').hidden = false; $('rcMsg').hidden = true;
    var box = $('rcItems'); box.textContent = '';
    v.items.forEach(function (it, k) {
      var q = el('div', 'q'); q.appendChild(el('h3', null, (k + 1) + '. ' + (v.names[it.s] || it.s))); q.appendChild(el('p', 'stem', it.stem));
      it.opts.forEach(function (o, j) { var lb = el('label', 'opt'), r = el('input'); r.type = 'radio'; r.name = 'q' + it.i; r.value = String(j + 1); r.addEventListener('change', function () { answers[it.i] = j + 1; }); lb.appendChild(r); lb.appendChild(el('span', null, (j + 1) + ') ' + o)); q.appendChild(lb); });
      box.appendChild(q);
    });
    var tick = function () { var left = v.ends - (Date.now() + skew); if (left <= 0) { clearInterval(timer); finish(); return; } var s = Math.ceil(left / 1000); $('rcTimer').textContent = T.left + Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
    clearInterval(timer); timer = setInterval(tick, 500); tick();
  };
  var finish = function () {
    if (sending) return; sending = true; $('rcSubmit').disabled = true; $('rcSubmit').textContent = T.sent; clearInterval(timer);
    post('/api/recheck/finish', { rid: rid, k: key, answers: answers }).then(function (j) { if (!j.ok) { sending = false; $('rcSubmit').disabled = false; $('rcSubmit').textContent = T.submit; fail(j); return; } show(j.rc); }).catch(function () { sending = false; $('rcSubmit').disabled = false; $('rcSubmit').textContent = T.submit; msg(T.err, true); });
  };
  var load = function () { post('/api/recheck/state', { rid: rid, k: key, role: role }).then(function (j) { if (!j.ok) { fail(j); return; } show(j.rc); }).catch(function () { msg(T.err, true); }); };
  $('rcAgreeText').textContent = T.agree; if ($('rcAbroadText')) $('rcAbroadText').textContent = T.abroad; $('rcStart').textContent = T.start; $('rcSubmit').textContent = T.submit; $('rcRefresh').textContent = T.refresh; $('rcNote').textContent = T.eNote;
  var both = function () { var ab = $('rcAbroad'); return $('rcAgree').checked === true && !!ab && ab.checked === true; };  // 결과 제공 동의 + 국외 조회 동의
  $('rcAgree').addEventListener('change', function () { $('rcStart').disabled = !both(); });
  if ($('rcAbroad')) $('rcAbroad').addEventListener('change', function () { $('rcStart').disabled = !both(); });
  $('rcStart').addEventListener('click', function () {
    this.disabled = true;
    post('/api/recheck/start', { rid: rid, k: key, agree: $('rcAgree').checked === true, abroad: !!$('rcAbroad') && $('rcAbroad').checked === true }).then(function (j) { if (!j.ok) { $('rcStart').disabled = false; fail(j); return; } show(j.rc); }).catch(function () { $('rcStart').disabled = false; msg(T.err, true); });
  });
  $('rcSubmit').addEventListener('click', finish);
  $('rcRefresh').addEventListener('click', load);
  load();
})();
