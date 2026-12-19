// 진단 회차 화면(POL-001 v2.4 제10조의8, 2026-12-19) — /en/diag/#c.<회차 코드>(시작) · #h.<번호>.<키>(개인 링크: 시험·결과·동의 철회·삭제). 메일은 보내지 않는다.
(function () {
  'use strict';
  var API = 'https://exam.iapqb.workers.dev';
  var CN = { IN: 'India', KR: 'Korea', US: 'the United States', GB: 'the United Kingdom', AE: 'the United Arab Emirates', SG: 'Singapore', NG: 'Nigeria', KE: 'Kenya', PH: 'the Philippines', BD: 'Bangladesh', LK: 'Sri Lanka', NP: 'Nepal' };
  var cn = function (c) { return CN[c] || c; };
  var T = {
    bad: 'This link is incomplete. Open the whole link exactly as you received it.',
    none: 'This link is not valid. Ask the organisation that sent it for a new one.',
    auth: 'This personal link is not valid, or the record has been deleted.',
    closed: 'This test is closed.', full: 'This test has reached its limit of participants.',
    dup: 'This email address has already been used for this test. Open the personal link you saved to see your result.',
    input: 'Enter your name and a valid email address.', agree: 'Tick the two boxes marked (required) to start.',
    abroad: 'To send your result to the organisation, also tick the box for the transfer abroad, or untick the box above it.',
    provided: 'Your result has already been sent, so consent can no longer be withdrawn.',
    bank: 'The test is not available right now. Please try again later.', rate: 'Too many requests. Please try again in a minute.', err: 'Something went wrong. Please try again.',
    introS: function (v) { return v.org + ' uses this test to screen applicants for the ' + v.role + ' role.'; },
    introB: function (v) { return v.org + ' uses this test as a benchmark for its team.'; },
    what: function (v) { return 'It has ' + v.n + ' multiple-choice questions on three kinds of task: checking AI output, writing instructions for AI, and working with data and documents. You have ' + v.min + ' minutes once you start.'; },
    rules: 'You may use AI tools, as you would at work, but nobody else may help you. Nobody watches you take it. You can take it once with each email address. This is a diagnostic test, not a qualification: there is no certificate and no pass or fail.',
    until: function (d) { return 'Open until ' + d + ' (Korea time).'; },
    name: 'Your name', email: 'Email address',
    nH: 'Before you start: how IAPQB uses your information (Privacy Policy, Article 10-8)',
    n1S: function (v) { return '(1) Purpose: to run this test and show you your result, and to send your result to ' + v.org + ' only if you agree in the box further down.'; },
    n1B: '(1) Purpose: to run this test and show you your result.',
    n2: '(2) What IAPQB collects: your name, email address, answers, total and task-type scores, and when you took the test. It does not ask for your date of birth, phone number or any sensitive information.',
    n3S: function (v) { return '(3) How long IAPQB keeps it: 90 days from the day your result is sent to ' + v.org + ', or 90 days from the test if it is not sent. You can delete it sooner from your personal link.'; },
    n3B: '(3) How long IAPQB keeps it: 90 days from the test. You can delete it sooner from your personal link.',
    n4: '(4) You may refuse. If you do, you cannot take this test, and nothing else changes.',
    n5B: function (v) { return '(5) ' + v.org + ' never sees your own result. If 3 or more people finish, it receives only group figures: the median score, the spread of scores and the median for each task type.'; },
    adult: 'I am 18 or older. (required)', agreeT: 'I agree to IAPQB collecting and using my information as described in (1) to (4). (required)',
    sH: function (v) { return 'Send my result to ' + v.org + ' (optional)'; },
    s1: function (v) { return 'Recipient: ' + v.org + (v.contact ? ' (' + v.contact + ')' : '') + '.'; },
    s2: function (v) { return 'Purpose: screening applicants for the ' + v.role + ' role.'; },
    s3: 'What is sent: your name, email address, total score, task-type scores and the test date. The questions and your answers are not sent.',
    s4: function (v) { return 'How long: ' + v.org + ' keeps it under its own policy. IAPQB deletes its own record 90 days after sending.'; },
    s5: 'You may refuse. You can still take the test, and your result goes only to you. Until your result is sent, you can withdraw from your personal link.',
    shareT: function (v) { return 'I agree that IAPQB sends my result to ' + v.org + ' as described above.'; },
    abroadT: function (v) { return '[Transfer abroad] ' + v.org + ' is in ' + cn(v.country) + '. If you agree above, the items listed above are sent from Korea to ' + v.org + ' in ' + cn(v.country) + ' by email, after you finish and no later than 7 days after this test closes on ' + v.untilD + ', for the purpose and period above. To refuse, untick the box above; you can still take the test. I agree to this transfer abroad.'; },
    start: function (v) { return 'Start the test (' + v.min + ' minutes)'; },
    linkH: 'Your personal link',
    linkP: 'The address of this page is your personal link. Save it (bookmark or copy it) to see your result later, withdraw your consent, or delete your record. IAPQB does not email it to you.',
    copy: 'Copy link', copied: 'Copied',
    left: 'Time left ', saved: 'Saved', submit: 'Submit my answers', sending: 'Submitting\u2026', q: 'Question ',
    unanswered: function (n) { return n + (n === 1 ? ' question is' : ' questions are') + ' not answered. Press the button again to submit anyway.'; },
    resH: 'Your result', type: 'Task type', score: 'Score',
    res: function (v) { return v.score + ' out of 100 (' + v.right + ' of ' + v.n + ' correct), ' + v.date + '.'; },
    resNote: 'This is a diagnostic test, not a qualification. There is no pass mark.',
    shareOn: function (v) { return 'You agreed to send your result to ' + v.org + '. IAPQB sends it after you finish and no later than 7 days after the test closes. Until then, you can withdraw your consent here.'; },
    shareOff: function (v) { return 'Your result is not sent to ' + v.org + '. Only you can see it.'; },
    withdrawn: function (v) { return 'You withdrew your consent on ' + v.d + '. Your result is not sent to ' + v.org + '.'; },
    sent: function (v) { return 'On ' + v.d + ', IAPQB sent ' + v.org + ' your name, email address, total score, task-type scores and test date. From then on, ' + v.org + ' handles that copy under its own policy.'; },
    bNote: function (v) { return v.org + ' never sees your own result. If 3 or more people finish, it receives only group figures.'; },
    withdraw: 'Withdraw my consent', keep: function (d) { return 'IAPQB deletes this record on ' + d + '.'; },
    erase: 'Delete my record now', eraseAgain: 'Press again to delete it permanently', erased: 'Your record has been deleted.',
    erasedSent: 'Your record has been deleted from IAPQB. The copy already sent to the organisation stays with it.'
  };
  var $ = function (i) { return document.getElementById(i); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var kt = function (ms, day) { var o = { timeZone: 'Asia/Seoul', year: 'numeric', month: 'short', day: 'numeric' }; if (!day) { o.hour = '2-digit'; o.minute = '2-digit'; } try { return new Date(ms).toLocaleString('en-GB', o); } catch (e) { return new Date(ms + 324e5).toISOString().slice(0, day ? 10 : 16).replace('T', ' '); } };
  var msg = function (t, bad) { var m = $('dgMsg'); m.textContent = t; m.className = 'msg' + (bad ? ' bad' : ''); m.hidden = false; try { m.scrollIntoView({ block: 'nearest' }); } catch (e) {} };
  var errText = function (j) { var e = j && j.error; return typeof T[e] === 'string' ? T[e] : T.err; };
  var post = function (p, b) { return fetch(API + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); };
  var hp = (location.hash || '').replace(/^#/, '').split('.'), mode = hp[0];
  var code = mode === 'c' ? String(hp[1] || '').toUpperCase() : '', id = mode === 'h' ? hp[1] || '' : '', key = mode === 'h' ? hp.slice(2).join('.') : '';
  if (!(mode === 'c' && /^DG[A-Z2-9]{8}$/.test(code)) && !(mode === 'h' && /^DS[A-Z2-9]{10}$/.test(id) && key.length >= 20)) { msg(T.bad, true); return; }
  var camp = null, cur = null, answers = {}, dirty = false, timer = null, saver = null, skew = 0, sending = false, armed = false, eArmed = false;
  var LS = function () { return 'dg.' + id; };
  var lsGet = function () { try { return JSON.parse(localStorage.getItem(LS()) || '{}') || {}; } catch (e) { return {}; } };
  var lsSet = function () { try { localStorage.setItem(LS(), JSON.stringify(answers)); } catch (e) {} };
  var lsDel = function () { try { localStorage.removeItem(LS()); } catch (e) {} };
  var linkBox = function (box) {
    box.textContent = ''; box.appendChild(el('h3', null, T.linkH)); box.appendChild(el('p', null, T.linkP));
    var inp = el('input', 'lnk'); inp.type = 'text'; inp.readOnly = true; inp.value = location.href; box.appendChild(inp);
    var cb = el('button', 'ghost', T.copy); cb.type = 'button';
    cb.addEventListener('click', function () { inp.select(); var done = function () { cb.textContent = T.copied; }; try { navigator.clipboard.writeText(inp.value).then(done, function () { try { document.execCommand('copy'); done(); } catch (e) {} }); } catch (e) { try { document.execCommand('copy'); done(); } catch (e2) {} } });
    var p = el('p'); p.appendChild(cb); box.appendChild(p);
  };
  var paras = function (box, head, lines, strong) { box.textContent = ''; box.appendChild(el('h3', null, head)); lines.forEach(function (t, i) { var p = el('p'); if (strong.indexOf(i) >= 0) p.appendChild(el('strong', null, t)); else p.textContent = t; box.appendChild(p); }); };
  var upd = function () {
    if (!camp) return;
    var sh = camp.kind === 'S' && $('dgShare').checked, needAb = sh && camp.abroad;
    $('dgAbroadBox').hidden = !needAb; if (!needAb) $('dgAbroad').checked = false;
    $('dgStart').disabled = !($('dgAdult').checked && $('dgAgree').checked && (!needAb || $('dgAbroad').checked));
  };
  var showIntro = function (v) {
    camp = v; v.untilD = kt(v.until, true);
    if (v.closed) { msg(T.closed, true); return; }
    if (v.full) { msg(T.full, true); return; }
    $('dgMsg').hidden = true; $('dgIntro').hidden = false;
    $('dgIntroText').textContent = (v.kind === 'S' ? T.introS(v) : T.introB(v)) + ' ' + T.what(v);
    $('dgRules').textContent = T.rules; $('dgOpen').textContent = T.until(v.untilD);
    paras($('dgNotice'), T.nH, v.kind === 'S' ? [T.n1S(v), T.n2, T.n3S(v), T.n4] : [T.n1B, T.n2, T.n3B, T.n4, T.n5B(v)], [0, 2]);
    if (v.kind === 'S') { $('dgShareBox').hidden = false; paras($('dgShareNotice'), T.sH(v), [T.s1(v), T.s2(v), T.s3, T.s4(v), T.s5], [0, 1, 3]); $('dgShareText').textContent = T.shareT(v); $('dgAbroadText').textContent = T.abroadT(v); }
    $('dgStart').textContent = T.start(v); upd();
  };
  var save = function () { if (!dirty || sending || !cur || cur.state !== 'live') return; dirty = false; post('/api/dg/save', { id: id, k: key, answers: answers }).then(function (j) { if (j && j.ok) $('dgSaved').textContent = T.saved; else dirty = true; }).catch(function () { dirty = true; }); };
  var show = function (v) {
    cur = v; skew = v.now - Date.now(); ['dgIntro', 'dgLive', 'dgDone'].forEach(function (i) { $(i).hidden = true; }); $('dgMsg').hidden = true;
    if (v.state === 'done') { clearInterval(timer); clearInterval(saver); lsDel(); done(v); return; }
    $('dgLive').hidden = false; linkBox($('dgLinkBox'));
    answers = {}; var sv = v.saved || {}, ls = lsGet(); Object.keys(sv).forEach(function (k) { answers[k] = sv[k]; }); Object.keys(ls).forEach(function (k) { answers[k] = ls[k]; });
    var box = $('dgItems'), last = ''; box.textContent = '';
    v.items.forEach(function (it, k) {
      if (it.s !== last) { box.appendChild(el('h2', 'sec', v.names[it.s] || it.s)); last = it.s; }
      var q = el('div', 'q'); q.appendChild(el('h3', null, T.q + (k + 1))); q.appendChild(el('p', 'stem', it.stem));
      it.opts.forEach(function (o, j) {
        var lb = el('label', 'opt'), r = el('input'); r.type = 'radio'; r.name = 'q' + it.i; r.value = String(j + 1); if (Number(answers[it.i]) === j + 1) r.checked = true;
        r.addEventListener('change', function () { answers[it.i] = j + 1; dirty = true; armed = false; $('dgWarn').hidden = true; lsSet(); $('dgSaved').textContent = ''; });
        lb.appendChild(r); lb.appendChild(el('span', null, String.fromCharCode(65 + j) + ') ' + o)); q.appendChild(lb);
      });
      box.appendChild(q);
    });
    var tick = function () { var left = v.ends - (Date.now() + skew); if (left <= 0) { clearInterval(timer); finish(true); return; } var s = Math.ceil(left / 1000); $('dgTimer').textContent = T.left + Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); $('dgBar').className = 'bar' + (left < 300000 ? ' warn' : ''); };
    clearInterval(timer); timer = setInterval(tick, 500); tick();
    clearInterval(saver); saver = setInterval(save, 20000); $('dgSubmit').textContent = T.submit; $('dgSubmit').disabled = false;
  };
  var finish = function (auto) {
    if (sending || !cur) return;
    var miss = 0; for (var i = 0; i < cur.n; i++) if (!answers[i]) miss++;
    if (!auto && miss && !armed) { armed = true; var w = $('dgWarn'); w.textContent = T.unanswered(miss); w.hidden = false; return; }
    sending = true; clearInterval(saver); $('dgSubmit').disabled = true; $('dgSubmit').textContent = T.sending;
    post('/api/dg/finish', { id: id, k: key, answers: answers }).then(function (j) { sending = false; if (!j.ok) { $('dgSubmit').disabled = false; $('dgSubmit').textContent = T.submit; msg(errText(j), true); return; } show(j.dg); })
      .catch(function () { sending = false; $('dgSubmit').disabled = false; $('dgSubmit').textContent = T.submit; msg(T.err, true); });
  };
  var done = function (v) {
    $('dgDone').hidden = false;
    var r = $('dgResult'); r.textContent = ''; r.appendChild(el('h3', null, T.resH)); r.appendChild(el('p', 'v', T.res({ score: v.score, right: v.right, n: v.n, date: kt(v.started, true) })));
    var tb = el('table'), th = el('thead'), tr = el('tr'), tbd = el('tbody'); tr.appendChild(el('th', null, T.type)); tr.appendChild(el('th', 'num', T.score)); th.appendChild(tr); tb.appendChild(th);
    Object.keys(v.names).forEach(function (k) { var s = (v.subs || {})[k]; if (!s) return; var row = el('tr'); row.appendChild(el('td', null, v.names[k])); row.appendChild(el('td', 'num', s.p + ' (' + s.r + '/' + s.n + ')')); tbd.appendChild(row); });
    tb.appendChild(tbd); r.appendChild(tb); r.appendChild(el('p', 'muted', T.resNote));
    var ss = $('dgShareState'), o = { org: v.org }, p = el('p', 'msg'); ss.textContent = '';
    p.textContent = v.kind === 'B' ? T.bNote(o) : v.provided ? T.sent({ org: v.org, d: kt(v.provided, true) }) : v.withdrawn ? T.withdrawn({ org: v.org, d: kt(v.withdrawn, true) }) : v.share ? T.shareOn(o) : T.shareOff(o);
    ss.appendChild(p);
    if (v.kind === 'S' && v.share && !v.provided) {
      var wb = el('button', 'ghost', T.withdraw); wb.type = 'button';
      wb.addEventListener('click', function () { wb.disabled = true; post('/api/dg/withdraw', { id: id, k: key }).then(function (j) { if (!j.ok) { wb.disabled = false; msg(errText(j), true); return; } show(j.dg); }).catch(function () { wb.disabled = false; msg(T.err, true); }); });
      var pp = el('p'); pp.appendChild(wb); ss.appendChild(pp);
    }
    ss.appendChild(el('p', 'muted', T.keep(kt(v.keep_until, true)))); linkBox($('dgLinkBox2'));
    eArmed = false; $('dgErase').textContent = T.erase; $('dgErase').disabled = false;
  };
  $('dgNameL').textContent = T.name; $('dgEmailL').textContent = T.email; $('dgAdultText').textContent = T.adult; $('dgAgreeText').textContent = T.agreeT;
  ['dgAdult', 'dgAgree', 'dgShare', 'dgAbroad'].forEach(function (i) { $(i).addEventListener('change', upd); });
  $('dgStart').addEventListener('click', function () {
    var b = this, sh = camp.kind === 'S' && $('dgShare').checked; b.disabled = true;
    post('/api/dg/start', { code: code, name: $('dgName').value, email: $('dgEmail').value, adult: $('dgAdult').checked === true, agree: $('dgAgree').checked === true, share: sh, abroad: sh && camp.abroad && $('dgAbroad').checked === true })
      .then(function (j) { if (!j.ok) { b.disabled = false; msg(errText(j), true); return; } id = j.id; key = j.k; mode = 'h'; try { history.replaceState(null, '', location.pathname + location.search + '#h.' + id + '.' + key); } catch (e) { location.hash = 'h.' + id + '.' + key; } show(j.dg); try { window.scrollTo(0, 0); } catch (e) {} })
      .catch(function () { b.disabled = false; msg(T.err, true); });
  });
  $('dgSubmit').addEventListener('click', function () { finish(false); });
  $('dgErase').addEventListener('click', function () {
    var b = this; if (!eArmed) { eArmed = true; b.textContent = T.eraseAgain; return; }
    b.disabled = true; post('/api/dg/erase', { id: id, k: key }).then(function (j) { if (!j.ok) { b.disabled = false; msg(errText(j), true); return; } ['dgDone', 'dgLive'].forEach(function (i) { $(i).hidden = true; }); lsDel(); msg(j.provided ? T.erasedSent : T.erased); }).catch(function () { b.disabled = false; msg(T.err, true); });
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') save(); });
  if (mode === 'c') post('/api/dg/info', { code: code }).then(function (j) { if (!j.ok) { msg(errText(j), true); return; } showIntro(j.dg); }).catch(function () { msg(T.err, true); });
  else post('/api/dg/state', { id: id, k: key }).then(function (j) { if (!j.ok) { msg(errText(j), true); return; } show(j.dg); }).catch(function () { msg(T.err, true); });
})();
