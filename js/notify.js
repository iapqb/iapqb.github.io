/* IAPQB 1회차 알림 신청 — _ops/waitlist/notify_script.js */
// IAPQB 1회차 알림 신청 — 페이지 안의 모든 form.wl-form(ko·en)을 처리한다. 2026-11-06 작성 · 2026-11-08 R-18 반영(순번·광고 동의 없음)
(function () {
  var forms = document.querySelectorAll('form.wl-form');
  if (!forms.length) return;
  var epf = document.querySelector('form.wl-form[data-ep]');   // 문서 순서상 영문 양식(#en)이 먼저 나온다 — data-ep가 있는 양식에서 읽는다
  var EP = (epf && epf.getAttribute('data-ep')) || 'https://wl.iapqb.workers.dev';
  var SENDER = { ko: '국제AI실무자격검정원(IAPQB)', en: 'IAPQB (국제AI실무자격검정원, Republic of Korea)' };
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function dateText(d, L) {
    var p = String(d || '').split('-'); if (p.length !== 3) return d;
    return L === 'en' ? (+p[2]) + ' ' + MON[+p[1] - 1] + ' ' + p[0] : p[0] + '년 ' + (+p[1]) + '월 ' + (+p[2]) + '일';
  }
  var T = {
    ko: {
      ok: '알림 신청을 받았습니다. 1회차의 접수가 열리면 공개 접수 하루 전에 우선 접수 링크를 이 주소로 보내 드립니다(보내는 곳 contact@iapqb.org). 확인 메일은 따로 보내지 않습니다.',
      email: '이메일 주소를 확인해 주세요.',
      consent: '[필수] 개인정보 수집·이용에 동의하셔야 알림을 보낼 수 있습니다.',
      rate: '같은 네트워크(학교·회사 와이파이 등)에서 신청이 몰렸습니다. 휴대폰 데이터로 하시거나 {m}분 뒤에 다시 해 주세요.',
      closed: '1회차 우선 안내 신청은 마감했습니다. 접수 일정은 공고를 확인해 주세요.',
      err: '지금은 신청을 받지 못했습니다. 잠시 뒤 다시 시도해 주세요. 장애가 길어지면 사이트 공지로 알립니다.',
      left: '[처리 결과] {d} · 요청한 주소({e})의 1회차 알림 신청을 처리했습니다. 이 주소로 된 신청이 있었다면 지웠습니다. 주소가 다르면 다시 넣어 주세요.',
      count: '지금까지 {n}명이 1회차 알림을 신청했습니다.'
    },
    en: {
      ok: 'Thank you. When registration for the first session opens, we will email the priority registration link to this address one day before public registration (from contact@iapqb.org). We do not send a confirmation email.',
      email: 'Please check the email address.',
      consent: 'We need your consent to the collection and use of your personal data to send the notice.',
      rate: 'Too many sign-ups from the same network (school or office Wi-Fi). Please use mobile data or try again in {m} minutes.',
      closed: 'Sign-up for the first-session notice is closed. Please check the official announcement.',
      err: 'We could not take your sign-up right now. Please try again later.',
      left: '[Result] {d} · The sign-up for the address you entered ({e}) has been processed. If it was on the list, it has been deleted. If the address was different, please enter it again.',
      count: '{n} people have signed up for the first-session notice so far.'
    }
  };
  function post(path, body) {
    return fetch(EP + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); });
  }
  Array.prototype.forEach.call(forms, function (f) {
    f.hidden = false;   // JavaScript가 없으면 양식을 숨겨 둔다(주소가 URL로 새지 않게)
    var L = f.getAttribute('data-lang') === 'en' ? 'en' : 'ko', M = T[L];
    var msg = f.querySelector('.wl-msg'), note = f.querySelector('.wl-notice'), btn = f.querySelector('button[type=submit]');
    function say(s, j) { msg.textContent = s ? s.replace('{m}', Math.max(1, Math.ceil(((j && j.retry_after) || 600) / 60))) : ''; }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); note.textContent = '';
      var b = { email: f.email.value, grade: f.grade.value, lang: L, pi: f.pi.checked, website: f.website.value };
      if (!b.pi) return say(M.consent);
      btn.disabled = true;
      post('/join', b).then(function (x) {
        if (x.j.ok) return say(M.ok);
        say(M[x.j.error] || M.err, x.j);
      }).catch(function () { say(M.err); }).then(function () { btn.disabled = false; });
    });
    Array.prototype.forEach.call(f.querySelectorAll('[data-leave]'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); say(''); note.textContent = '';
        var addr = String(f.email.value || '').trim();
        post('/leave', { email: addr }).then(function (x) {
          if (x.j.ok) { f.pi.checked = false; note.textContent = M.left.replace('{d}', dateText(x.j.day, L)).replace('{e}', addr); return; }
          say(M[x.j.error] || M.err, x.j);
        }).catch(function () { say(M.err); });
      });
    });
  });
  fetch(EP + '/count').then(function (r) { return r.json(); }).then(function (j) {
    if (!j.ok || !j.total) return;
    Array.prototype.forEach.call(document.querySelectorAll('.wl-count'), function (el) {
      var L = el.closest('form') && el.closest('form').getAttribute('data-lang') === 'en' ? 'en' : 'ko';
      el.textContent = T[L].count.replace('{n}', j.total.toLocaleString(L === 'en' ? 'en-US' : 'ko-KR'));
    });
  }).catch(function () {});
})();
