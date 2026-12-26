// IAPQB 응시 화면(접수 · 내 응시) — 2026-11-20 · 2026-11-21 시험별 상태·환불 기준 확인. 2026-11-27 자격증 칸·링크드인 추가·자격 확인 창구. 서버가 모든 것을 판정한다. 이 파일은 보여 주기만 한다.
(function () {
  'use strict';
  var API = 'https://exam.iapqb.workers.dev';
  var LANG = (document.documentElement.lang || 'ko').toLowerCase(), EN = LANG === 'en';  // 12-05 다국어 P1: 확인 창구는 58개 언어(ko·en 밖은 ui-data 문구)
  var T = EN ? {
    sending: 'Sending…', sent: 'We sent a confirmation email to {m}. Open the link in it within 24 hours to finish registering. If it does not arrive in a few minutes, check your spam folder.',
    relinkSent: 'If that address has a registration, we have sent a new exam link to it.',
    orgPrice: 'Covered by your institution\u2019s agreement (nothing to pay)', red: { resit50: 'resit reduction, 50% off', next20: 'next-grade reduction, 20% off' }, stOrg: 'Paid by your institution \u2014 you can sit the exam', cBtnOrg: 'Cancel registration',
    cAskOrg: 'Cancel this registration? It will be removed and your place on your institution\u2019s list will open again. The fee is settled under your institution\u2019s agreement, so nothing is refunded to you. This cannot be undone.',
    need: { name: 'Please enter your full name.', birth: 'Please enter your date of birth.', email: 'Please check your email address.', typo: 'Did you mean {m}? If the address you typed is right, press the button again.', cTerms: 'Please tick this box to agree to the Examination Terms.', cPriv: 'Please tick this box to agree to the Privacy Policy.', cGuard: 'Please tick this box to confirm that your parent or guardian agrees.', cOrg: 'Please tick this box to register with your institution code.' },
    err: { org: 'The institution code, email address and grade do not match your institution\u2019s list, or that place has already been used. Please check with your institution\u2019s coordinator.', look: 'Please check the registration number and access code.', retake_limit: 'You can sit the same grade up to 4 times in any 12 months, so this registration cannot be paid for. Please contact contact@iapqb.org.', not_open: 'Registration is not open yet. It opens on 18 December 2026 at 10:00 Korea time for the notification list and on 19 December for everyone.', under14: 'Candidates under 14 cannot register online. Please email contact@iapqb.org.', consent: 'Please tick the required agreements.', birth: 'Please check your date of birth.', bad_request: 'Please check the fields.', net: 'We could not connect. Please check your internet connection and try again.', srv: 'Something went wrong on our side. Please try again in a minute. If it keeps happening, write to contact@iapqb.org.', rate: 'Too many requests. Please try again in a minute.', rate_email: 'This email address has been used for several registrations today. Check your inbox and spam folder, or try again tomorrow.', busy: 'Registration is busy right now. Please try again in a few hours. If it keeps happening, write to contact@iapqb.org.', mail: 'We could not send the email. Please check the address and try again.', auth: 'This link is not valid any more. Ask for a new link below.', state: 'This step is not available now.', pay_unavailable: 'Payment is not open yet.', checkout: 'The payment page could not be opened. Please try again.', link: 'The link has expired or has already been used. Register again, or ask for a new exam link.', agree: 'Please tick the box to confirm the refund rule.', prio_only: 'On 18 December, registration is open only through the priority link in the notification email. Open that link, or register from 19 December at 10:00 Korea time.', started: 'The exam has already started, so it can no longer be cancelled.', not_ready: 'We are still preparing the exam papers for this grade and language, so payment is not open yet. You have not been charged. Once they are ready, you can pay on this page.' },
    st: { email: 'Waiting for email confirmation', elig: 'Waiting for the eligibility check (send your documents to contact@iapqb.org with your registration number)', ready: 'Ready to pay', paid: 'Paid — you can start the exam', started: 'Exam in progress', done: 'Finished', expired: 'Deadline passed', refunded: 'Refunded', void: 'Cancelled', cancel_req: 'Cancellation requested — refund in progress' },
    cBtnReady: 'Cancel registration', cBtnPaid: 'Cancel and get a full refund', cAskReady: 'Cancel this registration? This cannot be undone.',
    cAskPaid: 'Cancel this registration? We will refund the full fee to your payment method within 3 working days. This cannot be undone.', cYes: 'Cancel registration', cNo: 'Go back', cDone: 'Your cancellation has been received.',
    pay: 'Pay', payIntl: 'Pay with a card or method from outside Korea', payFail: 'The payment was not completed. No money was taken. You can try again.', paying: 'Opening the payment page…', ext: 'Extend once by 90 days', checking: 'Checking your payment…', none: 'No registration is saved on this device. Open the link from your email, or enter your registration number and access code below.', forget: 'Remove from this device', deadline: 'Start by', krw: ' KRW',
    part: { W: 'Written exam', R: 'Practical exam' }, qs: ' questions', tks: ' tasks', mins: ' min',
    pStart: 'Start the exam', pResume: 'Continue the exam', pLeft: function (m) { return 'About ' + m + ' min left'; },
    pOpenAt: 'You can start from 19 December 2026, 10:00 Korea time.', pNotReady: 'The practical exam screen is being prepared. It opens before exams begin on 19 December.',
    pVoid: 'Your previous paper was cancelled because the time you were disconnected passed 20% of the exam time. You can take the exam again at no extra cost.',
    pScore: function (s, m) { return 'Automatic score ' + s + ' / 100 (pass mark ' + m + ', and at least 40% in each subject)'; },
    pOfficial: function (s, p) { return 'Official result: ' + s + ' / 100 — ' + (p ? 'Pass' : 'Fail'); }, pPending: 'The official result will be posted here within 5 working days of the exam.',
    pExpired: 'The deadline to start has passed.'
  } : {
    sending: '보내는 중…', sent: '확인 메일을 {m} 주소로 보냈습니다. 24시간 안에 메일의 링크를 눌러야 접수가 끝납니다. 몇 분 안에 오지 않으면 스팸함을 확인해 주세요.',
    relinkSent: '그 주소로 접수한 기록이 있으면 새 「내 응시」 링크를 보냈습니다.',
    orgPrice: '기관 협약으로 처리(응시자 부담 없음)', red: { resit50: '재응시 감면 50% 적용', next20: '연속 응시 감면 20% 적용' }, stOrg: '기관 결제 완료 — 응시할 수 있습니다', cBtnOrg: '접수 취소',
    cAskOrg: '접수를 취소할까요? 이 접수는 없어지고 기관 명단의 자리가 다시 열립니다. 응시료는 기관 협약에 따라 정산되므로 응시자에게 돌려드리는 돈은 없습니다. 취소하면 되돌릴 수 없습니다.',
    need: { name: '성명을 적어 주세요.', birth: '생년월일을 적어 주세요.', email: '전자우편 주소를 확인해 주세요.', typo: '{m} 아닌가요? 적은 주소가 맞으면 버튼을 한 번 더 눌러 주세요.', cTerms: '응시 약관 동의에 표시해 주세요.', cPriv: '개인정보 처리방침 동의에 표시해 주세요.', cGuard: '보호자 동의에 표시해 주세요.', cOrg: '기관 코드로 접수하려면 이 동의가 필요합니다.' },
    err: { org: '기관 코드·전자우편·등급이 기관 명단과 맞지 않거나 이미 쓴 자리입니다. 기관 담당자에게 확인해 주세요.', look: '접수 번호와 접속 코드를 확인해 주세요.', retake_limit: '같은 등급은 어느 12개월 동안에도 4회까지 응시할 수 있어 이 접수는 결제할 수 없습니다. contact@iapqb.org로 문의해 주세요.', not_open: '아직 접수 전입니다. 2026년 12월 18일 10:00(알림 신청자), 19일 10:00(누구나)에 엽니다.', under14: '만 14세 미만은 온라인으로 접수할 수 없습니다. contact@iapqb.org로 문의해 주세요.', consent: '필수 동의 항목에 표시해 주세요.', birth: '생년월일을 확인해 주세요.', bad_request: '입력한 내용을 확인해 주세요.', net: '연결되지 않았습니다. 인터넷 연결을 확인하고 다시 해 주세요.', srv: '저희 쪽에서 문제가 생겼습니다. 1분 뒤 다시 해 주세요. 계속 안 되면 contact@iapqb.org로 알려 주세요.', rate: '요청이 많습니다. 1분 뒤 다시 해 주세요.', rate_email: '이 주소로 오늘 여러 번 접수했습니다. 받은편지함과 스팸함을 확인하시거나 내일 다시 해 주세요.', busy: '지금 접수가 몰려 있습니다. 몇 시간 뒤 다시 해 주세요. 계속 안 되면 contact@iapqb.org로 알려 주세요.', mail: '메일을 보내지 못했습니다. 주소를 확인하고 다시 해 주세요.', auth: '이 링크는 더 쓸 수 없습니다. 아래에서 새 링크를 받으세요.', state: '지금은 할 수 없는 단계입니다.', pay_unavailable: '아직 결제를 열지 않았습니다.', checkout: '결제 화면을 열지 못했습니다. 다시 해 주세요.', link: '링크가 만료되었거나 이미 쓰였습니다. 다시 접수하거나 새 「내 응시」 링크를 받으세요.', agree: '환불 기준을 확인했다는 칸에 표시해 주세요.', prio_only: '12월 18일에는 알림 메일에 있는 우선 접수 링크로만 접수할 수 있습니다. 그 링크로 들어오시거나 19일 10:00(한국 시각)부터 접수해 주세요.', started: '이미 시험을 시작해 취소할 수 없습니다.', not_ready: '이 등급·언어의 시험지를 아직 준비하고 있어 결제를 열지 않았습니다. 결제 전이라 비용은 들지 않았습니다. 준비가 끝나면 이 화면에서 결제할 수 있습니다.' },
    st: { email: '전자우편 확인 대기', elig: '응시자격 서류 확인 대기(접수 번호를 적어 contact@iapqb.org로 서류를 보내 주세요)', ready: '결제 대기', paid: '결제 완료 — 응시할 수 있습니다', started: '응시 중', done: '응시 끝', expired: '응시 기한 지남', refunded: '환불됨', void: '취소됨', cancel_req: '취소 요청 — 환불 처리 중' },
    cBtnReady: '접수 취소', cBtnPaid: '응시 취소(전액 환불)', cAskReady: '접수를 취소할까요? 취소하면 되돌릴 수 없습니다.',
    cAskPaid: '응시를 취소할까요? 낸 응시료 전액을 3영업일 안에 결제한 수단으로 돌려드립니다. 취소하면 되돌릴 수 없습니다.', cYes: '취소하기', cNo: '돌아가기', cDone: '취소 요청을 받았습니다.',
    pay: '결제하기', payIntl: '해외 발급 카드로 결제', payFail: '결제가 끝나지 않았습니다. 돈은 나가지 않았으니 다시 시도해 주세요.', paying: '결제 화면을 여는 중…', ext: '한 번 90일 연장', checking: '결제를 확인하는 중…', none: '이 기기에 저장된 접수가 없습니다. 메일의 링크를 열거나, 아래에 접수 번호와 접속 코드를 넣어 주세요.', forget: '이 기기에서 지우기', deadline: '응시 기한', krw: '원',
    part: { W: '필기', R: '실기' }, qs: '문항', tks: '과제', mins: '분',
    pStart: '시험 시작', pResume: '이어서 풀기', pLeft: function (m) { return '남은 시간 약 ' + m + '분'; },
    pOpenAt: '2026년 12월 19일 10:00(한국 시각)부터 시작할 수 있습니다.', pNotReady: '실기 시험 화면은 준비 중입니다. 12월 19일 응시 개시 전에 엽니다.',
    pVoid: '끊긴 시간이 시험 시간의 20%를 넘어 앞 시험지는 무효가 되었습니다. 추가 비용 없이 다시 볼 수 있습니다.',
    pScore: function (s, m) { return '자동 채점 ' + s + '점 / 100점 (합격 기준 ' + m + '점 이상, 과목마다 40% 이상)'; },
    pOfficial: function (s, p) { return '공식 성적 ' + s + '점 — ' + (p ? '합격' : '불합격'); }, pPending: '공식 성적은 응시일부터 5영업일 안에 이 화면에 게시합니다.',
    pExpired: '응시 기한이 지났습니다.'
  };
  // 12-26 사는 곳에 맞춘 응시료 표시 — 기기 시간대로만 판단하고 서버로 보내지 않는다. 실제 금액과 통화는 결제창이 정한다(공고 제2026-2호)
  var TZ = (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } })();
  var KOREA = TZ === 'Asia/Seoul', INDIA = TZ === 'Asia/Kolkata' || TZ === 'Asia/Calcutta';
  var INR = { F: 1500, A: 2300, P: 3450 }, USD = { F: 32, A: 49, P: 73 }, CUT = { resit50: 0.5, next20: 0.8 };
  function inr(g) { return '\u20b9' + INR[g].toLocaleString('en-IN'); }  // 인도 청구지는 재응시·연속 감면을 더하지 않는다(공고 제2026-3호 5.)
  function feeText(r) {
    var cut = r.red && T.red && T.red[r.red] ? ' \u00b7 ' + T.red[r.red] : '';
    if (!EN) return r.price.toLocaleString('ko-KR') + T.krw + cut;
    if (INDIA && INR[r.grade]) return inr(r.grade) + ', GST included';
    return 'KRW ' + r.price.toLocaleString('en-US') + (KOREA || !USD[r.grade] ? '' : ' (about US$' + Math.round(USD[r.grade] * (CUT[r.red] || 1)) + ')') + cut;
  }
  function $(id) { return document.getElementById(id); }
  function msg(el, text, bad) { el.textContent = text; el.className = 'msg' + (bad ? ' bad' : ''); el.hidden = false; }
  function errText(j) { return (j && j.error && T.err[j.error]) || T.err.srv; }
  function call(path, data, sess) {
    var h = { 'Content-Type': 'application/json' }; if (sess) h.Authorization = 'Bearer ' + sess;
    return fetch(API + path, { method: 'POST', headers: h, body: JSON.stringify(data || {}) }).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'srv' }; }); }, function () { return { ok: false, error: 'net' }; });  // 12-26 연결이 끊기면 버튼이 잠긴 채 남던 것
  }
  function store(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* 저장 안 되면 링크로만 */ } }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var q = new URLSearchParams(location.search);
  // ── 자격증(2026-11-27): 「내 응시」 자격증 칸 · 링크드인 추가 · 자격 확인 창구가 같이 쓴다 ──
  var SITE = 'https://iapqb.org';
  var V_EN = {
    st: { valid: 'Valid', expired: 'Expired', revoked: 'Revoked' },
    why: { fraud: 'misconduct', 'false': 'obtained by false or improper means', 'void': 'the exam it was based on was invalidated', other: 'other reasons' },
    test: 'This is a test record made to check the system. It is not a real qualification.', checking: 'Checking…',
    found: 'Verified — IAPQB issued this certificate and it is valid.', expired: 'IAPQB issued this certificate, but it has expired.', revoked: 'This certificate has been revoked.',
    none: 'Not verified. Check that you entered the certificate number and the issue date exactly as printed. If it still does not match, email contact@iapqb.org.',
    bad: 'Please enter the certificate number (for example CF2612-ABCDEF) and the issue date.', rate: 'Too many requests. Please try again in a minute.', err: 'We could not check this right now. Please try again.',
    rows: { status: 'Status', qual: 'Qualification', name: 'Name', id: 'Certificate No.', issued: 'Issued', expires: 'Valid until', lang: 'Exam language', revoked: 'Revoked on', why: 'Reason', cohort: 'Cohort' },
    founding: 'Founding cohort: certified between 19 December 2026 and 31 March 2027',
    langs: { ko: 'Korean', en: 'English' }, until: '', copied: 'Copied', org: 'International AI Practice Qualification Board (IAPQB)',
    line: function (c, u) { return 'IAPQBCertifiedAppliedAI ' + c.grade_name + ' — IAPQB (registered private qualification, Republic of Korea, No. 2026-008253) · Certificate No. ' + c.id + ' · issued ' + c.issued + ' · verify: ' + u; },
    share: function (c) { return 'I earned IAPQBCertifiedAppliedAI ' + c.grade_name + ', an AI practice qualification. Anyone can verify it here:'; }, snipAlt: 'verify',
    rcH: 'Free 10-minute re-check for employers', rcBtn: 'Create re-check links', rcHolder: 'Link for the holder — send it to them', rcEmp: 'Link for the result — keep it yourself (it is not shown again)',
    rcP: 'You can ask this holder to answer written questions of the same grade for 10 minutes; questions they have not seen are chosen first. You get two links: send the first to the holder and keep the second to see the result. The result is shown to you only if the holder agrees on the start screen, and it stays visible for up to one year. To see that the holder answers personally, have them take it while you watch, in person or on a video call. Up to 3 re-checks per certificate in 30 days.',
    cfBad: 'This link does not match or is more than 24 hours old. Please register again, or get a new link from the registration page.', cfWait: 'Confirming…', cfUsed: 'This registration is already confirmed. Open the exam-page link we emailed you separately. If you cannot find it, use Get a new link on the registration page.',
    rcUntil: function (d, n) { return 'The holder can start until ' + d + ' (' + n + ' questions, 10 minutes).'; }, rcLimit: 'This certificate already has 3 re-checks in the last 30 days. Please use a link you created earlier.'
  }, V_KO = {
    st: { valid: '유효', expired: '만료', revoked: '취소됨' },
    why: { fraud: '부정행위', 'false': '거짓 또는 부정한 방법으로 취득', 'void': '근거가 된 시험의 무효', other: '그 밖의 사유' },
    test: '시스템 점검용으로 만든 기록이며 실제 자격이 아닙니다.', checking: '확인하는 중…',
    found: '확인되었습니다 — 본원이 발급한 자격증이며 지금 유효합니다.', expired: '본원이 발급한 자격증이지만 유효기간이 지났습니다.', revoked: '취소된 자격증입니다.',
    none: '확인되지 않았습니다. 자격증에 적힌 번호와 발급일을 그대로 넣었는지 확인해 주세요. 그래도 맞지 않으면 contact@iapqb.org로 문의해 주세요.',
    bad: '자격번호(예: CF2612-ABCDEF)와 발급일을 넣어 주세요.', rate: '요청이 많습니다. 1분 뒤 다시 해 주세요.', err: '지금 확인하지 못했습니다. 다시 해 주세요.',
    rows: { status: '상태', qual: '자격', name: '성명', id: '자격번호', issued: '발급일', expires: '유효기간', lang: '시험 언어', revoked: '취소일', why: '취소 사유', cohort: '기수' },
    founding: '창립 기수: 2026년 12월 19일부터 2027년 3월 31일 사이에 취득',
    langs: { ko: '한국어', en: '영어' }, until: '까지', copied: '복사했습니다', org: '국제AI실무자격검정원(IAPQB)',
    line: function (c, u) { return 'IAPQBCertifiedAppliedAI ' + c.grade_name + ' (등록민간자격 2026-008253, 국제AI실무자격검정원) · 자격번호 ' + c.id + ' · ' + c.issued + ' 발급 · 확인 ' + u; },
    share: function (c) { return 'IAPQBCertifiedAppliedAI ' + c.grade_name + ' 자격을 취득했습니다(AI 실무 자격). 진위는 여기서 확인할 수 있습니다:'; }, snipAlt: '자격 확인',
    rcH: '고용주 10분 재확인(무료)', rcBtn: '재확인 링크 만들기', rcHolder: '응시자용 링크 — 보유자에게 보내기', rcEmp: '결과용 링크 — 직접 보관(다시 보여 드리지 않습니다)',
    rcP: '이 보유자에게 같은 등급의 필기 문항으로 10분 재확인을 요청할 수 있습니다(보유자가 본 적 없는 문항을 먼저 고릅니다). 링크가 둘 나옵니다. 응시자용은 보유자에게 보내고, 결과용은 직접 보관해 결과를 보세요. 결과는 보유자가 시작 화면에서 동의해야 보이고, 만든 날부터 최대 1년 동안 볼 수 있습니다. 보유자 본인이 푸는지 보려면 대면이나 화상으로 지켜보는 자리에서 하게 하세요. 자격 하나당 30일에 3번까지 만들 수 있습니다.',
    cfBad: '링크가 맞지 않거나 24시간이 지났습니다. 다시 접수하거나 접수 화면의 「새 링크 받기」를 쓰세요.', cfWait: '확인하는 중…', cfUsed: '이미 확인된 접수입니다. 따로 보내 드린 「내 응시」 링크 메일을 여세요. 메일이 없으면 접수 화면의 「새 링크 받기」를 쓰세요.',
    rcUntil: function (d, n) { return '보유자는 ' + d + '까지 시작할 수 있습니다(' + n + '문항, 10분).'; }, rcLimit: '이 자격은 최근 30일에 재확인을 이미 3번 만들었습니다. 앞서 만든 링크를 쓰세요.'
  };
  var V = EN ? V_EN : V_KO;
  // ko·en 밖 언어: 쪽에 실린 ui-data(JSON, 실행 안 됨)의 v 문구를 영어 사전 위에 덮는다. 빠진 키는 영어로 — 문구 하나 빠져도 화면이 깨지지 않게
  var fillT = function (t, o) { return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? String(o[k]) : ''; }); };
  var UIX = (function () { var e = document.getElementById('ui-data'); if (!e) return null; try { return JSON.parse(e.textContent); } catch (x) { return null; } })();
  if (UIX && UIX.v && LANG !== 'ko' && !EN) {
    V = {}; Object.keys(V_EN).forEach(function (k) { var b = V_EN[k], a = UIX.v[k];
      if (typeof b === 'function') V[k] = (k === 'rcUntil' && typeof a === 'string') ? function (d, n) { return fillT(a, { d: d, n: n }); } : b;
      else if (b && typeof b === 'object') { V[k] = {}; Object.keys(b).forEach(function (j) { V[k][j] = a && a[j] != null ? a[j] : b[j]; }); }
      else V[k] = a != null ? a : b; });
    if (UIX.v.copy) V.copy = UIX.v.copy;
  }
  function NAVER(u, t) { return 'https://share.naver.com/web/shareView?url=' + encodeURIComponent(u) + '&title=' + encodeURIComponent(t); }
  function verifyUrl(c) { return SITE + (EN ? '/en/verify/' : '/verify/') + '?id=' + encodeURIComponent(c.id) + '&d=' + encodeURIComponent(c.issued); }
  function liUrl(c, u) {  // 링크드인 Add to Profile(자격증): 회사 페이지가 없으므로 organizationName
    var p = [['startTask', 'CERTIFICATION_NAME'], ['name', 'IAPQBCertifiedAppliedAI ' + c.grade_name], ['organizationName', V.org],
      ['issueYear', c.issued.slice(0, 4)], ['issueMonth', String(Number(c.issued.slice(5, 7)))], ['expirationYear', c.expires.slice(0, 4)], ['expirationMonth', String(Number(c.expires.slice(5, 7)))],
      ['certUrl', u], ['certId', c.id]];
    return 'https://www.linkedin.com/profile/add?' + p.map(function (x) { return x[0] + '=' + encodeURIComponent(x[1]); }).join('&');
  }
  function copyText(text, btn) {
    var o = btn.textContent, done = function () { btn.textContent = V.copied; setTimeout(function () { btn.textContent = o; }, 1500); };
    var old = function () { var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px'; document.body.appendChild(ta); ta.select(); try { if (document.execCommand('copy')) done(); } catch (e) { /* 직접 복사 */ } document.body.removeChild(ta); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, old); else old();
  }

  // ── 접수 화면 ──
  function mailTypo(e) {  // 12-26 흔한 오타(gmial.com, gmail.con)면 고친 주소를 돌려준다. 아니면 ''
    var k = e.lastIndexOf('@'), d = e.slice(k + 1).toLowerCase(), f = '';
    if (k < 1) return '';
    if (/^(gmail|gmial|gamil|gmai|gmal|gnail|gmaill|gmil|gimail)\.(com|con|co|cm|om|cmo|ocm|comm|vom|xom|in|net)$/.test(d) && d !== 'gmail.com') f = 'gmail.com';
    else if (/^(naver|navr|naevr|nave|nvaer)\.(com|con|co|cm|om|cmo|ocm|comm|net)$/.test(d) && d !== 'naver.com') f = 'naver.com';
    else if (/\.(con|cmo|ocm|vom|xom|comm)$/.test(d)) f = d.replace(/\.[a-z]+$/, '.com');
    return f ? e.slice(0, k + 1) + f : '';
  }
  var form = $('regForm');
  if (form) {
    if (q.get('e') === 'link') msg($('regMsg'), T.err.link, true);
    var birth = $('birth'), guard = $('guardRow');
    var minorCheck = function () {
      var v = birth.value; if (!v) { guard.hidden = true; return; }
      var b = new Date(v + 'T00:00:00'), n = new Date(), a = n.getFullYear() - b.getFullYear();
      if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--;
      guard.hidden = !(a >= 14 && a < 19);
    };
    birth.addEventListener('change', minorCheck);
    if (EN && INDIA) Array.prototype.forEach.call(document.querySelectorAll('.fee[data-g]'), function (x) { x.textContent = inr(x.getAttribute('data-g')) + ', GST included'; });  // 12-26 인도에서는 루피로
    var orgRow = $('orgRow'), orgIn = $('org'), orgQ = $('orgQ');  // 12-04 기관 협약 응시 — ?org=코드 링크면 채워서 연다
    if (orgRow && orgIn && orgQ) {
      var oc = (q.get('org') || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);
      if (oc) { orgIn.value = oc; orgRow.hidden = false; orgQ.hidden = true; }
      $('orgQa').addEventListener('click', function (e) { e.preventDefault(); orgRow.hidden = false; orgQ.hidden = true; orgIn.focus(); });
    }
    var typoSeen = '', flag = function (x, t) {  // 12-26 빠진 칸으로 데려가서 그 자리에 말풍선으로 알려 준다
      msg($('regMsg'), t, true); x.setCustomValidity(t); x.reportValidity();
      var off = function () { x.setCustomValidity(''); }; x.addEventListener('input', off, { once: true }); setTimeout(off, 4000);
    };
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var m = $('regMsg'), btn = $('regBtn'), mail = $('email').value.trim(), typo = mailTypo(mail), miss = null;
      if (!$('name').value.trim()) miss = 'name';
      else if (!birth.value) miss = 'birth';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) miss = 'email';
      else if (typo && typoSeen !== mail) { typoSeen = mail; flag($('email'), T.need.typo.replace('{m}', typo)); return; }
      else if (orgIn && orgIn.value.trim() && $('cOrg') && !$('cOrg').checked) miss = 'cOrg';
      else if (!$('cTerms').checked) miss = 'cTerms';
      else if (!$('cPriv').checked) miss = 'cPriv';
      else if (!guard.hidden && !$('cGuard').checked) miss = 'cGuard';
      if (miss) { flag($(miss), T.need[miss]); return; }
      btn.disabled = true; msg(m, T.sending);
      var g = form.querySelector('input[name=grade]:checked'), l = form.querySelector('input[name=lang]:checked');
      call('/api/reg', { name: $('name').value, birth: birth.value, phone: $('phone').value, email: $('email').value, grade: g ? g.value : '', lang: l ? l.value : (EN ? 'en' : 'ko'), k: q.get('k') || '', org: orgIn ? orgIn.value.trim().toLowerCase() : '', src: (q.get('src') || '').slice(0, 24),
        consent: { terms: $('cTerms').checked, privacy: $('cPriv').checked, guardian: $('cGuard').checked, org: $('cOrg') ? $('cOrg').checked : false } })
        .then(function (j) { btn.disabled = false; if (j.ok) { form.reset(); guard.hidden = true; msg(m, T.sent.replace('{m}', mail)); } else msg(m, errText(j), true); });
    });
  }
  var rl = $('relinkForm');
  if (rl) rl.addEventListener('submit', function (ev) {
    ev.preventDefault(); var m = $('relinkMsg'); msg(m, T.sending);
    call('/api/relink', { email: $('relinkEmail').value }).then(function (j) { msg(m, j.ok ? T.relinkSent : errText(j), !j.ok); });
  });

  // ── 내 응시 화면 ──
  var box = $('myBox');
  if (box) {
    var h = location.hash.slice(1);
    if (/^IA[A-Z2-9]{10}\.[A-Za-z0-9_-]{20,64}$/.test(h)) { store('iapqb_exam', h); history.replaceState(null, '', location.pathname + location.search); }
    var sess = load('iapqb_exam') || (/^IA/.test(h) ? h : null);
    var m = $('myMsg'), agree = $('payAgree');
    var lf = $('lookForm'), showLook = function (on) { if (lf) lf.hidden = !on; };
    var renderParts = function (r) {
      var wrap = $('parts'); wrap.textContent = '';
      if (!r.parts || !(r.status === 'paid' || r.status === 'started' || r.status === 'done' || r.status === 'expired')) { wrap.hidden = true; return; }
      r.parts.forEach(function (p) {
        var c = el('div', 'part'); c.id = 'part' + p.k;
        c.appendChild(el('h3', null, T.part[p.k] + (p.n ? ' · ' + p.n + T.qs : '') + (p.tasks ? ' · ' + p.tasks + T.tks : '') + ' · ' + p.min + T.mins));
        if (p.voids && p.state === 'todo') c.appendChild(el('p', 'muted', T.pVoid));
        if (p.state === 'todo') {
          if (p.can_start) { var a = el('a', 'btn', T.pStart); a.href = 'sit.html?p=' + p.k; a.id = 'start' + p.k; c.appendChild(a); }
          else if (!p.ready) c.appendChild(el('p', 'muted', T.pNotReady));
          else if (r.status === 'expired' || (r.deadline && Date.now() > r.deadline)) c.appendChild(el('p', 'muted', T.pExpired));
          else if (r.exam_open && Date.now() < r.exam_open) c.appendChild(el('p', 'muted', T.pOpenAt));
        } else if (p.state === 'live') {
          var b = el('a', 'btn', T.pResume); b.href = 'sit.html?p=' + p.k; b.id = 'start' + p.k; c.appendChild(b);
          if (p.ends) c.appendChild(el('p', 'muted', T.pLeft(Math.max(0, Math.round((p.ends - Date.now()) / 60000)))));
        } else if (p.state === 'done' && p.result) {
          c.appendChild(el('p', 'v', p.result.official ? T.pOfficial(p.result.score, p.result.pass) : T.pScore(p.result.score, p.result.mark)));
          if (!p.result.official) c.appendChild(el('p', 'muted', T.pPending));
        }
        wrap.appendChild(c);
      });
      wrap.hidden = false;
    };
    // 12-05 보유자 공유: 링크드인 게시·X·왓츠앱·기기 공유 · 확인 주소 QR(GIF 저장) · 웹사이트 배지 코드 — 미리보기·코드에 성명은 넣지 않는다
    var shareCert = function (c, u) {
      var t = V.share(c), gt = 'IAPQBCertifiedAppliedAI ' + c.grade_name;
      if ($('shLi')) { $('shLi').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(u); $('shX').href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(t) + '&url=' + encodeURIComponent(u); $('shWa').href = 'https://wa.me/?text=' + encodeURIComponent(t + ' ' + u); }
      if ($('shNb')) $('shNb').href = NAVER(u, t);  // 12-21 D-525 한국어 화면만(요소가 있을 때)
      var nb = $('certNative'); if (nb && navigator.share) { nb.hidden = false; nb.onclick = function () { navigator.share({ title: gt, text: t, url: u }).catch(function () {}); }; }
      if ($('certQr') && window.qrcode) { try { var qr = qrcode(0, 'M'); qr.addData(u); qr.make(); $('certQr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); $('certQrSave').href = qr.createDataURL(6, 8); } catch (e) { $('certQr').textContent = ''; } }
      if ($('certSnip')) $('certSnip').textContent = '<a href="' + u.replace(/&/g, '&amp;') + '"><img src="' + SITE + '/ob/badge-' + c.grade + '.png" alt="' + gt + ' — ' + V.snipAlt + '" width="120" height="120"></a>';
    };
    var renderCert = function (c) {  // 공식 성적이 확정된 합격자에게만 서버가 cert를 준다
      var cb = $('certBox'); if (!cb) return;
      if (!c) { cb.hidden = true; return; }
      $('certId').textContent = c.id; $('certName').textContent = c.name || '—'; $('certIssued').textContent = c.issued || '—';
      $('certExpires').textContent = c.expires ? c.expires + V.until : '—';
      $('certStatus').textContent = (V.st[c.status] || c.status) + (c.status === 'revoked' && c.revoked ? ' (' + c.revoked + ')' : '');
      $('certTest').hidden = !c.test; $('certTest').textContent = c.test ? V.test : '';
      var live = c.status === 'valid'; $('certShare').hidden = !live;
      if (live && $('certPdf')) $('certPdf').href = '/exam/certificate.html#' + [c.id, c.issued, EN ? 'en' : 'ko'].join('.');  // 12-27 자격증 종이(PDF)
      if (live) { var u = verifyUrl(c); $('certLi').href = liUrl(c, u); $('certUrl').href = u; $('certUrl').textContent = u; $('certLine').textContent = V.line(c, u); var ob = API + '/ob/' + encodeURIComponent(c.id); $('certOb').href = ob; $('certOb').textContent = ob; shareCert(c, u); }
      cb.hidden = false;
    };
    var render = function (r) {
      $('myId').textContent = r.id; $('myGrade').textContent = ({ F: 'Foundation', A: 'Associate', P: 'Professional' })[r.grade] || r.grade;
      $('myStatus').textContent = (r.org && r.status === 'paid') ? T.stOrg : (T.st[r.status] || r.status);
      $('myPrice').textContent = r.org ? T.orgPrice : feeText(r);
      $('myDeadline').textContent = r.deadline_kst ? r.deadline_kst + (r.extended ? (EN ? ' (extended)' : ' (연장함)') : '') : r.can_pay ? (EN ? '90 days from payment' : '결제일부터 90일') : '—';
      $('payBox').hidden = !r.can_pay; $('payBtn').disabled = !agree.checked;
      var kb = $('payKrBtn'), kr = !!(r.can_pay && r.kr);  // 국내 결제(엑심베이, 12-22) — 서버에 키가 들어 있을 때만
      if (kb) { kb.disabled = !agree.checked; $('payKrRow').hidden = !kr; $('payIntlNote').hidden = !kr; $('payBtn').textContent = kr ? T.payIntl : T.pay; if (!EN) $('payBtn').classList.toggle('ghost', kr); }
      var fx = $('payFx'), ask = $('payKrAsk');
      if (fx && ask && EN && !KOREA && r.can_pay) {  // 한국 밖 응시자: 그 나라 금액과 결제 수단을 버튼 옆에 적고, 한국 카드 결제는 접어 둔다
        $('payBtn').textContent = INDIA && INR[r.grade] ? 'Pay ' + inr(r.grade) : T.pay;
        fx.textContent = (INDIA ? 'Pay by UPI or card. The payment page shows the amount in rupees before you confirm.' : 'The payment page shows the amount in your own currency before you confirm. Tax is included and no conversion fee is added.' + (INR[r.grade] ? ' In India the fee is ' + inr(r.grade) + ', GST included.' : '')) + ' Dodo Payments sells the exam on our behalf, so your card statement may show DODOPAY_IAPQB.';
        fx.hidden = false; $('payIntlNote').hidden = true; $('payKrRow').hidden = true; ask.hidden = !kr;
        $('payKrShow').onclick = function (e) { e.preventDefault(); ask.hidden = true; $('payKrRow').hidden = false; };
      }
      $('prepNote').hidden = !r.not_ready; $('prepNote').textContent = r.not_ready ? T.err.not_ready : '';
      $('extBtn').hidden = !r.can_extend; $('startNote').hidden = !(r.status === 'paid' || r.status === 'started');
      renderParts(r);
      renderCert(r.cert);
      $('cancelBox').hidden = !r.can_cancel; $('cancelConfirm').hidden = true;
      $('cancelBtn').textContent = r.status === 'paid' ? (r.org ? T.cBtnOrg : T.cBtnPaid) : T.cBtnReady; $('cancelText').textContent = r.status === 'paid' ? (r.org ? T.cAskOrg : T.cAskPaid) : T.cAskReady;
      box.hidden = false;
    };
    agree.addEventListener('change', function () { $('payBtn').disabled = !agree.checked; if ($('payKrBtn')) $('payKrBtn').disabled = !agree.checked; });
    var netTry = 0, refresh = function (tries) {
      if (!sess) { msg(m, T.none, true); showLook(true); return; }
      call('/api/me', {}, sess).then(function (j) {
        if (!j.ok) { msg(m, errText(j), true); if (j.error === 'auth') { store('iapqb_exam', null); showLook(true); } else if (j.error === 'net' && netTry++ < 10) setTimeout(function () { refresh(tries); }, 3000); return; }
        render(j.reg); showLook(false);
        if (q.get('paid') === 'fail' && j.reg.status === 'ready' && tries === 10) msg(m, T.payFail, true);
        if (q.get('via') === 'kr' && q.get('paid') === '1' && j.reg.status === 'ready' && (tries === 8 || tries === 5 || tries === 2)) call('/api/pay_kr/check', {}, sess);  // 알림이 늦으면 서버가 엑심베이에 직접 조회
        if (q.get('paid') === '1' && j.reg.status === 'ready' && tries > 0) { msg(m, T.checking); setTimeout(function () { refresh(tries - 1); }, 3000); } else if (m.textContent === T.checking || m.textContent === T.err.net) m.hidden = true;
      });
    };
    refresh(10);
    $('payBtn').addEventListener('click', function () {
      var b = this; if (!agree.checked) { msg(m, T.err.agree, true); return; }
      b.disabled = true; msg(m, T.paying);
      call('/api/checkout', { agree: true }, sess).then(function (j) { b.disabled = false; if (j.ok && /^https:\/\//.test(j.checkout_url)) location.href = j.checkout_url; else msg(m, errText(j), true); });
    });
    if ($('payKrBtn')) $('payKrBtn').addEventListener('click', function () {
      var b = this; if (!agree.checked) { msg(m, T.err.agree, true); return; }
      b.disabled = true; msg(m, T.paying);
      call('/api/pay_kr', { agree: true, mobile: /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) }, sess).then(function (j) {
        b.disabled = !agree.checked;
        if (!j.ok || !j.cfg || !/^https:\/\/api(-test)?\.eximbay\.com\/v3\/javascriptSDK\.js$/.test(j.sdk || '')) { msg(m, errText(j), true); return; }
        var u = new TextEncoder().encode(JSON.stringify({ sdk: j.sdk, cfg: j.cfg, ts: Date.now() })), x = ''; for (var i = 0; i < u.length; i++) x += String.fromCharCode(u[i]);
        location.href = API + '/pay#p=' + btoa(x).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');  // 결제창은 응시 서버의 /pay 쪽이 연다(# 뒤는 서버로 가지 않는다)
      });
    });
    $('extBtn').addEventListener('click', function () {
      call('/api/extend', {}, sess).then(function (j) { if (j.ok) render(j.reg); else msg(m, errText(j), true); });
    });
    $('forgetBtn').addEventListener('click', function () { store('iapqb_exam', null); sess = null; box.hidden = true; msg(m, T.none); showLook(true); });
    if (lf) lf.addEventListener('submit', function (e) {  // 접수 번호 + 접속 코드(메일 링크의 마지막 부분)로 열기 = 비회원 조회
      e.preventDefault();
      var id = ($('lookId').value || '').replace(/\s+/g, '').toUpperCase(), code = ($('lookCode').value || '').replace(/\s+/g, '');
      if (code.indexOf('#') >= 0) code = code.slice(code.indexOf('#') + 1);
      if (/^IA[A-Z2-9]{10}\./.test(code)) code = code.slice(13);
      var v = id + '.' + code;
      if (!/^IA[A-Z2-9]{10}\.[A-Za-z0-9_-]{20,64}$/.test(v)) { msg(m, T.err.look, true); return; }
      call('/api/me', {}, v).then(function (j) {
        if (!j.ok) { msg(m, j.error === 'auth' ? T.err.look : errText(j), true); return; }
        store('iapqb_exam', v); sess = v; m.hidden = true; render(j.reg); showLook(false);
      });
    });
    $('certUrlCopy').addEventListener('click', function () { copyText($('certUrl').textContent, this); });
    $('certLineCopy').addEventListener('click', function () { copyText($('certLine').textContent, this); });
    $('certObCopy').addEventListener('click', function () { copyText($('certOb').textContent, this); });  // 12-04 Open Badges 2.0
    if ($('certSnipCopy')) $('certSnipCopy').addEventListener('click', function () { copyText($('certSnip').textContent, this); });  // 12-05 배지 코드
    $('cancelYes').textContent = T.cYes; $('cancelNo').textContent = T.cNo;
    $('cancelBtn').addEventListener('click', function () { $('cancelConfirm').hidden = false; });
    $('cancelNo').addEventListener('click', function () { $('cancelConfirm').hidden = true; });
    $('cancelYes').addEventListener('click', function () {
      var b = this; b.disabled = true;
      call('/api/cancel', { agree: true }, sess).then(function (j) { b.disabled = false; if (j.ok) { render(j.reg); msg(m, T.cDone); } else msg(m, errText(j), true); });
    });
  }

  // ── 자격 확인 창구(GOV-002 제21조②): 번호 + 발급일이 둘 다 맞아야 답한다(D-143) ──
  var vf = $('verifyForm');
  if (vf) {
    var vId = $('vId'), vDate = $('vDate'), vMsg = $('vMsg'), vOut = $('vOut'), vT = $('vTable');
    var row = function (k, v) { var tr = el('tr'); tr.appendChild(el('th', null, V.rows[k])); tr.appendChild(el('td', 'v', v)); vT.appendChild(tr); };
    // 12-05 고용주 10분 재확인(D-459): 유효한 F·A 자격을 확인한 뒤 링크 두 개(응시자용·결과용)를 만든다
    var rcOffer = function (id, d) {
      var old = $('rcBox'); if (old) old.parentNode.removeChild(old);
      var box = el('div', 'key'); box.id = 'rcBox'; box.appendChild(el('h3', null, V.rcH)); box.appendChild(el('p', null, V.rcP));
      var btn = el('button', null, V.rcBtn); btn.type = 'button'; var p0 = el('p'); p0.appendChild(btn); box.appendChild(p0);
      var res = el('div'); box.appendChild(res); vOut.parentNode.insertBefore(box, vOut.nextSibling);
      var line = function (label, u) { res.appendChild(el('p', 'lh', label)); var a = el('p', 'cline'); var lk = el('a', null, u); lk.href = u; lk.target = '_blank'; lk.rel = 'noopener'; a.appendChild(lk); res.appendChild(a); var b2 = el('button', 'ghost', V.copy || (EN ? 'Copy' : '복사')); b2.type = 'button'; b2.addEventListener('click', function () { copyText(u, b2); }); var p2 = el('p'); p2.appendChild(b2); res.appendChild(p2); };
      btn.addEventListener('click', function () {
        btn.disabled = true;
        fetch(API + '/api/recheck/new', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id, d: d, lang: LANG }) }).then(function (r) { return r.json(); }).then(function (j) {
          res.textContent = '';
          if (!j.ok) { btn.disabled = false; var em = el('p', 'msg bad', j.error === 'limit' ? V.rcLimit : j.error === 'rate' ? V.rate : V.err); em.dir = 'auto'; res.appendChild(em); return; }  // dir auto: 영어로 남은 문구가 RTL 쪽에서 문장부호가 뒤집히지 않게
          btn.hidden = true; line(V.rcHolder, j.holder); line(V.rcEmp, j.employer); res.appendChild(el('p', 'muted', V.rcUntil(j.until, j.n)));
        }).catch(function () { btn.disabled = false; res.textContent = ''; res.appendChild(el('p', 'msg bad', V.err)); });
      });
    };
    var check = function () {
      var id = (vId.value || '').replace(/\s+/g, '').toUpperCase(), d = vDate.value || '';
      vOut.hidden = true; vT.textContent = ''; if ($('vShare')) $('vShare').hidden = true; var ob = $('rcBox'); if (ob) ob.parentNode.removeChild(ob);
      if (!/^C[FAP]\d{4}-[A-Z2-9]{6}$/.test(id) || !/^\d{4}-\d{2}-\d{2}$/.test(d)) { msg(vMsg, V.bad, true); return; }
      vId.value = id;
      try { history.replaceState(null, '', location.pathname + '?id=' + encodeURIComponent(id) + '&d=' + encodeURIComponent(d)); } catch (e) { /* 주소만 못 바꿈 */ }
      msg(vMsg, V.checking);
      fetch(API + '/api/cert?id=' + encodeURIComponent(id) + '&d=' + encodeURIComponent(d)).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok) { msg(vMsg, j.error === 'rate' ? V.rate : V.bad, true); return; }
        if (!j.found) { msg(vMsg, V.none, true); return; }
        var c = j.cert, qual = 'IAPQBCertifiedAppliedAI ' + c.grade_name;
        if (c.status === 'revoked') {
          msg(vMsg, (c.test ? V.test + ' ' : '') + V.revoked, true);
          row('status', V.st.revoked); row('qual', qual); row('id', c.id); if (c.revoked) row('revoked', c.revoked); row('why', V.why[c.why] || V.why.other);
        } else {
          msg(vMsg, (c.test ? V.test + ' ' : '') + (c.status === 'valid' ? V.found : V.expired), c.status !== 'valid' || !!c.test);
          row('status', V.st[c.status] || c.status); row('qual', qual); row('name', c.name || '—'); row('id', c.id);
          row('issued', c.issued); if (!c.test && c.issued >= '2026-12-19' && c.issued <= '2027-03-31') row('cohort', V.founding); row('expires', c.expires + V.until); row('lang', V.langs[c.lang] || c.lang);
          if (c.status === 'valid' && (c.grade === 'F' || c.grade === 'A')) rcOffer(c.id, c.issued);
          if ($('vShare') && c.status === 'valid' && !c.test) { $('vNb').href = NAVER(verifyUrl(c), qual + ' 자격 확인'); $('vShare').hidden = false; }
        }
        vOut.hidden = false;
      }).catch(function () { msg(vMsg, V.err, true); });
    };
    vf.addEventListener('submit', function (e) { e.preventDefault(); check(); });
    var qi = q.get('id'), qd = q.get('d');
    if (qi) vId.value = qi;
    if (qd) vDate.value = qd;
    if (qi && qd) check();
  }
  // ── 버튼식 전자우편 확인(12-05): confirm.html#접수.토큰 → 「확인 완료」 → POST /api/confirm → 「내 응시」 ──
  var cfBtn = $('cfBtn');
  if (cfBtn) {
    var cfMsg = $('cfMsg'), ch = (location.hash || '').replace(/^#/, '').split('.'), cr = ch[0] || '', ct = ch.slice(1).join('.');
    if (!/^IA[A-Z2-9]{10}$/.test(cr) || ct.length < 20) { msg(cfMsg, V.cfBad, true); cfBtn.hidden = true; }
    else cfBtn.addEventListener('click', function () {
      cfBtn.disabled = true; msg(cfMsg, V.cfWait);
      fetch(API + '/api/confirm', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ r: cr, t: ct }) }).then(function (r) { return r.json(); }).then(function (j) {
        if (j.ok && j.my) { location.href = j.my; return; }
        cfBtn.disabled = j.error !== 'used'; msg(cfMsg, j.error === 'used' ? V.cfUsed : j.error === 'rate' ? V.rate : V.cfBad, true);
      }).catch(function () { cfBtn.disabled = false; msg(cfMsg, V.err, true); });
    });
  }
})();
