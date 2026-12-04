// 고용주 10분 재확인 화면(D-459, 2026-12-05) — /recheck/#h.<번호>.<키>(응시자) · #e.<번호>.<키>(결과 보기). 문항은 응시자 화면에만 온다.
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en', API = 'https://exam.iapqb.workers.dev';
  var T = EN ? {
    bad: 'This link is incomplete. Open the whole link exactly as you received it.', auth: 'This link is not valid. Ask the person who sent it for a new one.', err: 'Something went wrong. Please try again.', rate: 'Too many requests. Please try again in a minute.',
    intro: function (v) { return 'This is a 10-minute re-check for an IAPQBCertifiedAppliedAI ' + v.grade_name + ' holder (certificate ' + v.cert + '). You will answer ' + v.n + ' written questions of the same grade that you have not seen before, in 10 minutes. AI tools are allowed, as in the exam; someone else answering for you is not. The result (correct answers, score, time used) is shown to the person who created this link. The re-check record (certificate number, questions, answers, score, times) is deleted after one year. If you do not agree, simply do not start; your certificate is not affected either way.'; },
    agree: 'I agree that my result will be shown to the person who requested this re-check.', start: 'Start (10 minutes)', open: function (d) { return 'You can start until ' + d + ' (Korea time).'; },
    submit: 'Submit', sent: 'Submitting…', left: 'Time left ', expired: 'This re-check closed because it was not started within 7 days.',
    done: function (v) { return 'Submitted. ' + v.right + ' of ' + v.n + ' correct (' + v.score + ' points). The person who requested the re-check can see this result.'; },
    eNew: function (v) { return 'Not started yet. The holder can start until ' + v.open + ' (Korea time). Refresh this page to see the result.'; },
    eLive: function (v) { return 'In progress — started at ' + v.st + ' (Korea time), 10 minutes.'; },
    eDone: function (v) { return 'IAPQBCertifiedAppliedAI ' + v.grade_name + ' (certificate ' + v.cert + ') — 10-minute re-check: ' + v.right + ' of ' + v.n + ' correct (' + v.score + ' points) · time used ' + v.used + ' · ' + v.st + ' to ' + v.fin + ' (Korea time).'; },
    eNote: 'The re-check is an unproctored 10-minute set of new questions. If you want to see that the holder answers it personally, ask them to take it while you watch, in person or on a video call. You can use the exam pass mark (60) as a reference, but with this few questions a single answer changes the score a lot.',
    refresh: 'Refresh', mins: function (ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + ' min ' + (s % 60) + ' s'; }
  } : {
    bad: '링크가 온전하지 않습니다. 받은 링크 전체를 그대로 여세요.', auth: '쓸 수 없는 링크입니다. 보낸 사람에게 새 링크를 요청하세요.', err: '문제가 생겼습니다. 다시 해 주세요.', rate: '요청이 많습니다. 1분 뒤 다시 해 주세요.',
    intro: function (v) { return 'IAPQBCertifiedAppliedAI ' + v.grade_name + ' 보유자(자격번호 ' + v.cert + ')에게 온 10분 재확인입니다. 같은 등급 필기에서 처음 보는 문항 ' + v.n + '개를 10분 동안 풉니다. 시험과 같이 인공지능 도구를 써도 되고, 다른 사람이 대신 풀면 안 됩니다. 결과(맞힌 수·점수·걸린 시간)는 이 링크를 만든 사람에게 보입니다. 재확인 기록(자격번호·문항·답·점수·시각)은 1년 뒤 지웁니다. 동의하지 않으면 시작하지 않으면 되고, 어느 쪽이든 자격에는 영향이 없습니다.'; },
    agree: '결과가 재확인을 요청한 사람에게 보이는 데 동의합니다.', start: '시작(10분)', open: function (d) { return d + '(한국 시각)까지 시작할 수 있습니다.'; },
    submit: '제출', sent: '제출하는 중…', left: '남은 시간 ', expired: '7일 안에 시작하지 않아 이 재확인은 닫혔습니다.',
    done: function (v) { return '제출했습니다. ' + v.n + '문항 중 ' + v.right + '개 맞힘(' + v.score + '점). 결과는 재확인을 요청한 사람의 화면에 보입니다.'; },
    eNew: function (v) { return '아직 시작하지 않았습니다. 보유자는 ' + v.open + '(한국 시각)까지 시작할 수 있습니다. 결과는 이 화면을 새로 고치면 나옵니다.'; },
    eLive: function (v) { return '진행 중 — ' + v.st + '(한국 시각)에 시작했습니다(10분).'; },
    eDone: function (v) { return 'IAPQBCertifiedAppliedAI ' + v.grade_name + '(자격번호 ' + v.cert + ') 10분 재확인 결과: ' + v.n + '문항 중 ' + v.right + '개 맞힘(' + v.score + '점) · 걸린 시간 ' + v.used + ' · ' + v.st + '~' + v.fin + '(한국 시각)'; },
    eNote: '재확인은 감독 없는 10분짜리 새 문항입니다. 보유자 본인이 푸는지 보려면 대면이나 화상으로 지켜보는 자리에서 하게 하세요. 시험의 합격선(60점)을 참고선으로 볼 수 있지만, 문항이 적어 한 문항이 점수를 크게 바꿉니다.',
    refresh: '새로 고침', mins: function (ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + '분 ' + (s % 60) + '초'; }
  };
  var $ = function (i) { return document.getElementById(i); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var kt = function (ms) { try { return new Date(ms).toLocaleString(EN ? 'en-GB' : 'ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Date(ms).toISOString().slice(0, 16).replace('T', ' '); } };
  var msg = function (t, bad) { var m = $('rcMsg'); m.textContent = t; m.className = 'msg' + (bad ? ' bad' : ''); m.hidden = false; };
  var hp = (location.hash || '').replace(/^#/, '').split('.'), role = hp[0], rid = hp[1] || '', key = hp.slice(2).join('.');
  if (!/^[he]$/.test(role) || !/^RC[A-Z2-9]{10}$/.test(rid) || key.length < 20) { msg(T.bad, true); return; }
  var post = function (p, b) { return fetch(API + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); };
  var fail = function (j) { msg(j && j.error === 'auth' ? T.auth : j && j.error === 'rate' ? T.rate : j && j.error === 'expired' ? T.expired : T.err, true); };
  var skew = 0, timer = null, answers = {}, sending = false;
  var show = function (v) {
    skew = v.now - Date.now(); ['rcIntro', 'rcLive', 'rcEmp'].forEach(function (i) { $(i).hidden = true; });
    if (v.state === 'expired') { msg(T.expired, true); return; }
    if (role === 'e') {
      $('rcEmp').hidden = false; $('rcMsg').hidden = true;
      var t = v.state === 'done' ? T.eDone({ grade_name: v.grade_name, cert: v.cert, right: v.right, n: v.n, score: v.score, used: T.mins(v.used), st: kt(v.started), fin: kt(Math.min(v.finished, v.ends)) }) : v.state === 'live' ? T.eLive({ st: kt(v.started) }) : T.eNew({ open: kt(v.open_until) });
      $('rcEmpText').textContent = t; return;
    }
    if (v.state === 'done') { msg(T.done(v)); return; }
    if (v.state === 'new') { $('rcIntro').hidden = false; $('rcIntroText').textContent = T.intro(v); $('rcOpen').textContent = T.open(kt(v.open_until)); $('rcMsg').hidden = true; return; }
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
  $('rcAgreeText').textContent = T.agree; $('rcStart').textContent = T.start; $('rcSubmit').textContent = T.submit; $('rcRefresh').textContent = T.refresh; $('rcNote').textContent = T.eNote;
  $('rcAgree').addEventListener('change', function () { $('rcStart').disabled = !this.checked; });
  $('rcStart').addEventListener('click', function () {
    this.disabled = true;
    post('/api/recheck/start', { rid: rid, k: key, agree: $('rcAgree').checked === true }).then(function (j) { if (!j.ok) { $('rcStart').disabled = false; fail(j); return; } show(j.rc); }).catch(function () { $('rcStart').disabled = false; msg(T.err, true); });
  });
  $('rcSubmit').addEventListener('click', finish);
  $('rcRefresh').addEventListener('click', load);
  load();
})();
