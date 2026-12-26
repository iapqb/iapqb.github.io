(function () {
'use strict';
var D = JSON.parse(document.getElementById('pt-data').textContent);
var U = D.ui, EP = D.ep, app = document.getElementById('app');
var Q; try { Q = new URLSearchParams(location.search); } catch (e) { Q = { get: function () { return null; } }; }
// 12-12 개시 연동: 12-19 10:00 KST 전엔 시작 화면에 개시일 한 줄 + 결과 화면 우선 링크 신청, 그 뒤엔 「공식 시험 접수」(우선 링크 신청은 목적이 끝나 숨김)
var OPEN_AT = Date.parse('2026-12-19T01:00:00Z');
var WL_CLOSE = Date.parse('2026-12-17T15:00:00Z');  // 12-12 알림 신청 마감(wl JOIN_UNTIL 12-17 KST) 뒤엔 신청 양식 대신 개시일 한 줄
var LANG = (document.documentElement.lang || 'en').slice(0, 2);
var REG_URL = (LANG === 'ko' ? '/exam/' : '/en/exam/') + '?src=practice';
var L12 = {"ko": ["공식 시험은 2026년 12월 19일에 열립니다.", "공식 시험 접수가 열려 있습니다.", "공식 시험 접수하기"], "en": ["The official exam opens on 19 December 2026.", "Registration for the official exam is open.", "Register for the official exam"], "hi": ["आधिकारिक परीक्षा 19 दिसंबर 2026 को शुरू होगी।", "आधिकारिक परीक्षा के लिए रजिस्ट्रेशन खुला है।", "आधिकारिक परीक्षा के लिए रजिस्टर करें"], "fr": ["L'examen officiel ouvre le 19 décembre 2026.", "Les inscriptions à l'examen officiel sont ouvertes.", "S'inscrire à l'examen officiel"], "ar": ["يبدأ الاختبار الرسمي في 19 ديسمبر 2026.", "التسجيل في الاختبار الرسمي مفتوح.", "سجّل في الاختبار الرسمي"], "pt": ["O exame oficial abre em 19 de dezembro de 2026.", "As inscrições para o exame oficial estão abertas.", "Inscrever-se no exame oficial"], "es": ["El examen oficial abre el 19 de diciembre de 2026.", "La inscripción al examen oficial está abierta.", "Inscribirse en el examen oficial"], "bn": ["অফিসিয়াল পরীক্ষা শুরু হবে 19 ডিসেম্বর 2026-এ।", "অফিসিয়াল পরীক্ষার রেজিস্ট্রেশন চালু আছে।", "অফিসিয়াল পরীক্ষার জন্য রেজিস্টার করুন"], "te": ["అధికారిక పరీక్ష 19 డిసెంబర్ 2026న ప్రారంభమవుతుంది.", "అధికారిక పరీక్షకు రిజిస్ట్రేషన్ తెరిచి ఉంది.", "అధికారిక పరీక్షకు రిజిస్టర్ చేసుకోండి"], "mr": ["अधिकृत परीक्षा 19 डिसेंबर 2026 रोजी सुरू होईल.", "अधिकृत परीक्षेची नोंदणी सुरू आहे.", "अधिकृत परीक्षेसाठी नोंदणी करा"], "ta": ["அதிகாரப்பூர்வ தேர்வு 19 டிசம்பர் 2026 அன்று தொடங்குகிறது.", "அதிகாரப்பூர்வ தேர்வுக்கான பதிவு திறந்துள்ளது.", "அதிகாரப்பூர்வ தேர்வுக்குப் பதிவு செய்யுங்கள்"], "gu": ["સત્તાવાર પરીક્ષા 19 ડિસેમ્બર 2026ના રોજ શરૂ થશે.", "સત્તાવાર પરીક્ષા માટે નોંધણી ચાલુ છે.", "સત્તાવાર પરીક્ષા માટે નોંધણી કરો"], "kn": ["ಅಧಿಕೃತ ಪರೀಕ್ಷೆ 19 ಡಿಸೆಂಬರ್ 2026 ರಂದು ಆರಂಭವಾಗುತ್ತದೆ.", "ಅಧಿಕೃತ ಪರೀಕ್ಷೆಗೆ ನೋಂದಣಿ ತೆರೆದಿದೆ.", "ಅಧಿಕೃತ ಪರೀಕ್ಷೆಗೆ ನೋಂದಾಯಿಸಿ"], "ml": ["ഔദ്യോഗിക പരീക്ഷ 2026 ഡിസംബർ 19-ന് ആരംഭിക്കും.", "ഔദ്യോഗിക പരീക്ഷയുടെ രജിസ്ട്രേഷൻ തുറന്നിരിക്കുന്നു.", "ഔദ്യോഗിക പരീക്ഷയ്ക്ക് രജിസ്റ്റർ ചെയ്യുക"], "sw": ["Mtihani rasmi unafunguliwa tarehe 19 Desemba 2026.", "Usajili wa mtihani rasmi uko wazi.", "Jisajili kwa mtihani rasmi"]};
function lx(i) { return (L12[LANG] || L12.en)[i]; }
function examOpen() { return Date.now() >= OPEN_AT; }
// 12-26 결과 첫 화면의 「다음」 칸: 점수 바로 아래에 공식 시험 합격선·요금·버튼. 요금은 접수 화면(exam/app.js)과 같은 기준(시간대)으로 인도면 루피, 아니면 원화
var TZ = ''; try { TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
var INDIA = TZ === 'Asia/Kolkata' || TZ === 'Asia/Calcutta', FEE = INDIA ? '\u20b91,500' : (LANG === 'ko' ? '44,000\uc6d0' : 'KRW 44,000');
var RESIT_END = Date.parse('2027-02-01T15:00:00Z');  // 공고 제2026-4호 1. 인도 Foundation 무료 재응시(1-5~2-1에 끝낸 시험)
var NX = {"en": {"h": "You need 60 to pass the official exam", "up": "Foundation is 30 questions like these in 50 minutes, and you can keep AI open. You pass with 60 overall and at least 40% in each subject. Your certificate comes with a number that recruiters can check on our site.", "in": "₹1,500 with GST, by UPI or card. After you pay, start on any day within 90 days. Cancel before you start and you get it all back.", "ot": "KRW 44,000 (about US$32) with tax. After you pay, start on any day within 90 days. Cancel before you start and you get it all back.", "re": "Finish the exam between 5 January and 1 February, and if you don't pass, you can take it once more for free within 30 days.", "b": "Take the exam", "low": "Practice is free, as many times as you like. Get past 60 here first, then take the exam.", "l": "About the official exam"}, "ko": {"h": "공식 시험은 60점부터 합격입니다", "up": "Foundation 시험은 방금처럼 AI를 켜 놓고 30문항을 50분 동안 풉니다. 전체 60점 이상, 과목마다 40% 이상이면 합격입니다. 합격하면 누구나 조회해 볼 수 있는 자격번호가 나옵니다.", "in": "₹1,500(GST 포함)이고 UPI나 카드로 냅니다. 결제하고 90일 안에 원하는 날 보면 되고, 시작하기 전에 취소하면 전액 돌려드립니다.", "ot": "응시료는 44,000원(부가세 포함)입니다. 결제하고 90일 안에 원하는 날 보면 되고, 시작하기 전에 취소하면 전액 돌려드립니다.", "re": "1월 5일부터 2월 1일 사이에 시험을 마쳤는데 합격하지 못하면, 30일 안에 한 번 더 무료로 볼 수 있습니다.", "b": "공식 시험 접수하기", "low": "연습은 몇 번을 해도 무료입니다. 여기서 60점을 넘긴 다음에 공식 시험을 보세요.", "l": "공식 시험 알아보기"}, "hi": {"h": "आधिकारिक परीक्षा में 60 अंक पर पास होते हैं", "up": "Foundation परीक्षा में इसी तरह के 30 सवाल 50 मिनट में करने होते हैं और AI खुला रख सकते हैं। पास होने के लिए कुल 60 अंक और हर विषय में कम से कम 40% चाहिए। पास होने पर सर्टिफ़िकेट नंबर मिलता है, जिसे कोई भी हमारी साइट पर जाँच सकता है।", "in": "₹1,500, GST शामिल। UPI या कार्ड से भुगतान करें और 90 दिनों के भीतर किसी भी दिन परीक्षा शुरू करें। शुरू करने से पहले रद्द करने पर पूरा पैसा वापस मिलता है।", "ot": "KRW 44,000 (लगभग US$32), टैक्स शामिल। भुगतान के बाद 90 दिनों के भीतर किसी भी दिन परीक्षा शुरू करें। शुरू करने से पहले रद्द करने पर पूरा पैसा वापस मिलता है।", "re": "5 जनवरी से 1 फ़रवरी के बीच परीक्षा पूरी करें। पास न हों, तो 30 दिनों के भीतर एक बार मुफ़्त में दोबारा दे सकते हैं।", "b": "परीक्षा दें", "low": "अभ्यास मुफ़्त है, जितनी बार चाहें। पहले यहाँ 60 से ऊपर लाएँ, फिर परीक्षा दें।", "l": "आधिकारिक परीक्षा के बारे में"}, "bn": {"f": "লিখিত, 30টি বহুনির্বাচনী প্রশ্ন, 50 মিনিট", "b": "নিবন্ধন পাতা"}, "ta": {"f": "எழுத்துத் தேர்வு, 30 பல்தேர்வு வினாக்கள், 50 நிமிடம்", "b": "பதிவுப் பக்கம்"}, "te": {"f": "రాత పరీక్ష, 30 బహుళైచ్ఛిక ప్రశ్నలు, 50 నిమిషాలు", "b": "నమోదు పేజీ"}, "mr": {"f": "लेखी, 30 बहुपर्यायी प्रश्न, 50 मिनिटे", "b": "नोंदणी पान"}, "gu": {"f": "લેખિત, 30 બહુવિકલ્પ પ્રશ્નો, 50 મિનિટ", "b": "નોંધણી પેજ"}, "kn": {"f": "ಲಿಖಿತ, 30 ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು, 50 ನಿಮಿಷ", "b": "ನೋಂದಣಿ ಪುಟ"}, "ml": {"f": "എഴുത്തുപരീക്ഷ, 30 മൾട്ടിപ്പിൾ ചോയ്സ് ചോദ്യങ്ങൾ, 50 മിനിറ്റ്", "b": "രജിസ്ട്രേഷൻ പേജ്"}, "ar": {"f": "كتابي، 30 سؤالًا (اختيار من متعدد)، 50 دقيقة", "b": "صفحة التسجيل"}, "es": {"f": "Escrito, 30 preguntas de opción múltiple, 50 min", "b": "Página de inscripción"}, "fr": {"f": "Écrit, 30 questions à choix multiples, 50 min", "b": "Page d’inscription"}, "pt": {"f": "Escrita, 30 questões de múltipla escolha, 50 min", "b": "Página de inscrição"}, "sw": {"f": "Maandishi, maswali 30 ya kuchagua jibu, dakika 50", "b": "Ukurasa wa usajili"}};
function nextCard(sc) {
  var n = NX[LANG] || NX.en, c, up = sc >= 60, url = REG_URL + '-top';
  if (!n.h) {  // 한국어·영어·힌디어가 아닌 말: 언어 홈에 이미 쓰는 문장으로만 만든다
    return h('section', { class: 'card nx' }, [h('h2', { text: U.off_h }), h('p', { style: 'margin:0' }, [h('b', { lang: 'en', text: 'Foundation' }), ' \u00b7 ' + n.f + ' \u00b7 ', h('bdi', { lang: 'en', dir: 'ltr', text: INDIA ? '\u20b91,500 (India, GST incl.)' : 'KRW 44,000 (\u2248 US$32)' })]),
      h('p', { style: 'margin:14px 0 0' }, h('a', { class: 'btn', href: url, text: n.b }))]);
  }
  c = h('section', { class: 'card nx' }, [h('h2', { text: n.h }), h('p', { style: 'margin:0', text: up ? n.up : n.low })]);
  if (up) {
    c.appendChild(h('p', { style: 'margin:14px 0 0' }, h('a', { class: 'btn wide', href: url, text: n.b + ' \u00b7 ' + FEE })));
    c.appendChild(h('p', { class: 'small', style: 'margin:10px 0 0;color:var(--steel)', text: INDIA ? n['in'] : n.ot }));
    if (INDIA && Date.now() < RESIT_END) c.appendChild(h('p', { class: 'small', style: 'margin:6px 0 0;color:var(--steel)', text: n.re }));
  } else {
    c.appendChild(h('p', { style: 'margin:14px 0 0' }, h('button', { type: 'button', class: 'btn wide', text: U.again, onclick: again })));
    c.appendChild(h('p', { style: 'margin:12px 0 0;text-align:center' }, h('a', { href: url, text: n.l + ' (' + FEE + ')' })));
  }
  return c;
}
// 인도에서 연습을 끝낸 사람에게 지금 사람을 뽑는 회사 목록을 보여 준다(12-26)
var JB = { en: { h: 'Looking for work?', p: 'These companies in India are hiring people to label data and check AI answers. Most of them take freshers.', a: 'See who is hiring' },
  hi: { h: '\u0928\u094c\u0915\u0930\u0940 \u0922\u0942\u0901\u0922 \u0930\u0939\u0947 \u0939\u0948\u0902?', p: 'भारत की ये कंपनियाँ डेटा लेबल करने और AI के जवाब जाँचने के लिए लोगों को नौकरी दे रही हैं। ज़्यादातर फ्रेशर्स को भी लेती हैं। सूची अंग्रेज़ी में है।', a: 'देखें, कौन भर्ती कर रहा है' } };
function jobsCard() {
  var j = JB[LANG] || JB.en, own = !!JB[LANG];
  return h('section', { class: 'card', lang: own ? null : 'en', dir: own ? null : 'ltr' }, [h('h2', { text: j.h }), h('p', { style: 'margin:0', text: j.p }),
    h('p', { style: 'margin:12px 0 0' }, h('a', { href: '/en/guide/ai-data-jobs-india.html', ping: '/c/practice-jobs', text: j.a }))]);
}
// 12-27 대회가 닫히는 1월 31일까지 결과 화면에 대회 한 칸. 대회 화면이 없는 말(구자라트어·스와힐리어 등)은 영어로
var CT_END = Date.parse('2027-01-31T14:59:59Z');
var CT = {"ko": ["AI가 정리한 글을 원문과 비교해 틀린 내용을 찾는 온라인 대회입니다. 2027년 1월 4일부터 31일까지이고 참가비는 없습니다. 지금 신청할 수 있습니다.", "참가 신청"], "en": ["An online contest in which you compare what an AI wrote with the source and find the mistake. It runs from 4 to 31 January 2027 and is free to enter. You can register now.", "Register"], "ar": ["مسابقة عبر الإنترنت: قارن ما كتبه الذكاء الاصطناعي بالنص الأصلي واعثر على الخطأ. من 4 إلى 31 يناير 2027، مجانًا.", "سجّل الآن"], "bn": ["অনলাইন প্রতিযোগিতা: AI যা লিখেছে তা মূল লেখার সঙ্গে মিলিয়ে ভুলটি খুঁজে বের করুন। 4 থেকে 31 জানুয়ারি 2027, বিনামূল্যে।", "নিবন্ধন করুন"], "es": ["Concurso en línea: compara lo que escribió una IA con la fuente original y encuentra el error. Del 4 al 31 de enero de 2027, gratis.", "Inscribirme"], "fr": ["Concours en ligne : comparez ce qu’une IA a écrit avec la source d’origine et trouvez l’erreur. Du 4 au 31 janvier 2027, gratuit.", "S’inscrire"], "hi": ["ऑनलाइन प्रतियोगिता: AI ने जो लिखा उसे मूल सामग्री से मिलाइए और गलत बात पकड़िए। 4 से 31 जनवरी 2027, मुफ़्त।", "पंजीकरण करें"], "pt": ["Concurso online: compare o que uma IA escreveu com a fonte original e encontre o erro. De 4 a 31 de janeiro de 2027, grátis.", "Inscrever-se"]};
// 시작 화면에도 한 줄(12-27) — 방문자 열에 여섯이 이 화면으로 들어오는데 대회를 끝 화면에서만 알렸다
var CTL = {"ko": "2027. 1. 4.(월) ~ 1. 31.(일), 온라인, 참가비 없음", "en": "free online contest, 4 to 31 January 2027", "hi": "मुफ़्त ऑनलाइन प्रतियोगिता, 4 से 31 जनवरी 2027", "fr": "concours en ligne gratuit, du 4 au 31 janvier 2027", "ar": "مسابقة مجانية عبر الإنترنت، من 4 إلى 31 يناير 2027", "pt": "concurso on-line gratuito, de 4 a 31 de janeiro de 2027", "es": "concurso en línea gratuito, del 4 al 31 de enero de 2027", "bn": "বিনামূল্যের অনলাইন প্রতিযোগিতা, 4 থেকে 31 জানুয়ারি 2027"};
function ctUrl(src) { return (LANG === 'ko' ? '' : '/' + (CT[LANG] ? LANG : 'en')) + '/challenge/?src=' + src; }
function ctName() { return LANG === 'ko' ? '제1회 AI 문해력 경진대회' : h('bdi', { lang: 'en', dir: 'ltr', text: 'Spot the AI Mistake 2027' }); }
function contestLine() {
  var own = !!CTL[LANG];
  return h('p', { class: 'small', style: 'margin:-6px 0 14px', lang: own ? null : 'en', dir: own ? null : 'ltr' }, [h('a', { href: ctUrl('practice-top') }, h('b', null, ctName())), ' \u00b7 ' + (CTL[LANG] || CTL.en)]);
}
function contestCard() {
  var own = !!CT[LANG], c = CT[LANG] || CT.en, url = ctUrl('practice');
  return h('section', { class: 'card', lang: own ? null : 'en', dir: own ? null : 'ltr' }, [h('h2', null, ctName()), h('p', { style: 'margin:0', text: c[0] }),
    h('p', { style: 'margin:12px 0 0' }, h('a', { href: url, text: c[1] }))]);
}
function again() { S.p.tr = ''; S.vs = null; intro(); }
var S = { p: { cc: U.defcc, tr: '', tg: 'und', si: '-', ge: '-' }, seq: [], ans: {}, i: 0, t0: 0, vs: null, r: '', sent: false };
(function () {
  var t = Q.get('t'); if (t && D.tracks[t]) S.p.tr = t;
  var v = parseInt(Q.get('vs'), 10); if (!isNaN(v) && v >= 0 && v <= 100) S.vs = v;
  S.r = String(Q.get('r') || '').replace(/[^a-z]/g, '').slice(0, 8);
})();
function h(tag, a, kids) {
  var e = document.createElement(tag);
  if (a) for (var k in a) {
    var v = a[k]; if (v == null || v === false) continue;
    if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v;
    else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  }
  if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(function (c) { if (c == null || c === false) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
  return e;
}
function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
function nf(n) { try { return Number(n).toLocaleString(U.locale); } catch (e) { return String(n); } }
function show(node) {
  app.innerHTML = ''; app.appendChild(node); window.scrollTo(0, 0);
  var f = app.querySelector('h1,h2'); if (f) { f.setAttribute('tabindex', '-1'); try { f.focus({ preventScroll: true }); } catch (e) {} }
}
function seeded(id) { var x = 7; for (var i = 0; i < id.length; i++) x = (x * 31 + id.charCodeAt(i)) >>> 0; return function () { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; return x / 4294967296; }; }
function shuffled(n, id) {
  var a = [], i; for (i = 0; i < n; i++) a.push(i);
  var r = seeded(id); for (var j = n - 1; j > 0; j--) { var k = Math.floor(r() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; }
  if (n > 1 && a.every(function (v, i2) { return v === i2; })) { var t2 = a[0]; a[0] = a[1]; a[1] = t2; }
  return a;
}
var LET = 'ABCDEFG';
function trName(c, short) { var t = D.tracks[c]; return t ? (short ? t.s : t.l) : ''; }

function intro() {
  var c = h('section', { class: 'card' }, [
    h('p', { class: 'eyebrow', text: U.eyebrow }), h('h1', { text: U.h1 }), h('p', { class: 'lead', text: U.lead }),
    h('ul', { class: 'facts' }, U.facts.map(function (f) { return h('li', { text: f }); }))
  ]);
  c.appendChild(h('p', { class: 'small', style: 'margin:12px 0 14px', 'data-open': examOpen() ? '1' : '0' }, examOpen() ? [lx(1) + ' ', h('a', { href: REG_URL, text: lx(2) + (document.documentElement.dir === 'rtl' ? ' ←' : ' →') })] : [lx(0)]));
  if (Date.now() < CT_END) c.appendChild(contestLine());
  if (S.vs != null && S.p.tr) {
    c.appendChild(h('p', { class: 'vs', text: fmt(U.vs, { s: S.vs, t: trName(S.p.tr, true) }) }));
    c.appendChild(h('button', { class: 'btn wide', type: 'button', onclick: profile, text: U.start }));
  } else {  // 12-12 한 번에 시작: 시작 화면에서 직무 트랙을 누르면 바로 1번 문항(나머지 칸은 선택이라 기본값 · 공유 링크로 온 사람은 기존 흐름)
    c.appendChild(h('div', { class: 'fldlabel', text: U.p_h, style: 'margin-top:6px' }));
    var qb = h('div', { class: 'quick', 'data-quick': '1' });
    Object.keys(D.tracks).forEach(function (code) {
      qb.appendChild(h('button', { type: 'button', class: 'opt', 'data-tr': code, onclick: function () { S.p.tr = code; begin(); } }, [h('span', { text: D.tracks[code].l })]));
    });
    c.appendChild(qb);
    c.appendChild(h('p', { class: 'small', text: U.privacy }));
  }
  c.appendChild(h('p', { class: 'small', text: U.note }));
  show(c);
}

function selField(name, label, opts, val, onchange) {
  var s = h('select', { id: 'f-' + name, name: name });
  s.appendChild(h('option', { value: '', text: U.pick }));
  opts.forEach(function (o) { var op = h('option', { value: o[0], text: o[1] }); if (o[0] === val) op.selected = true; s.appendChild(op); });
  s.addEventListener('change', function () { onchange(s.value); });
  return h('label', { class: 'fld', for: 'f-' + name }, [h('span', { text: label }), s]);
}
function profile() {
  var c = h('section', { class: 'card' });
  var msg = h('p', { class: 'warn', role: 'alert' });
  var trBox = h('div', { role: 'radiogroup', 'aria-label': U.f_tr });
  Object.keys(D.tracks).forEach(function (code) {
    var b = h('button', { type: 'button', class: 'opt', role: 'radio', 'aria-checked': String(S.p.tr === code), onclick: function () {
      S.p.tr = code; Array.prototype.forEach.call(trBox.children, function (x) { x.setAttribute('aria-checked', String(x === b)); }); msg.textContent = '';
    } }, [h('span', { text: D.tracks[code].l })]);
    trBox.appendChild(b);
  });
  var tgBox = h('div');
  function drawTg() {
    tgBox.innerHTML = '';
    var g = D.ccgrp[S.p.cc] || 'ot', list = D.targets[g];
    if (!list.some(function (o) { return o[0] === S.p.tg; })) S.p.tg = 'und';
    tgBox.appendChild(selField('tg', U.f_tg, list, S.p.tg === 'und' ? '' : S.p.tg, function (v) { S.p.tg = v || 'und'; }));
  }
  var geBox = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': U.f_ge });
  D.genders.forEach(function (o) {
    var b = h('button', { type: 'button', class: 'chip', role: 'radio', 'aria-checked': String(S.p.ge === o[0]), text: o[1], onclick: function () {
      S.p.ge = (S.p.ge === o[0]) ? '-' : o[0];
      Array.prototype.forEach.call(geBox.children, function (x) { x.setAttribute('aria-checked', 'false'); });
      if (S.p.ge !== '-') b.setAttribute('aria-checked', 'true');
    } });
    geBox.appendChild(b);
  });
  c.appendChild(h('h2', { text: U.p_h }));
  c.appendChild(h('p', { class: 'muted', text: U.p_sub }));
  c.appendChild(h('div', { class: 'fldlabel', text: U.f_tr })); c.appendChild(trBox);
  c.appendChild(selField('cc', U.f_cc, D.regions, S.p.cc, function (v) { S.p.cc = v || U.defcc; drawTg(); }));
  drawTg(); c.appendChild(tgBox);
  c.appendChild(selField('si', U.f_si, D.sits, S.p.si === '-' ? '' : S.p.si, function (v) { S.p.si = v || '-'; }));
  c.appendChild(h('div', { class: 'fldlabel', text: U.f_ge })); c.appendChild(geBox);
  c.appendChild(msg);
  c.appendChild(h('div', { class: 'navrow' }, h('button', { class: 'btn wide', type: 'button', text: U.go, onclick: function () { if (!S.p.tr) { msg.textContent = U.need_tr; return; } begin(); } })));
  c.appendChild(h('p', { class: 'small', text: U.privacy }));
  show(c);
}

function begin() {
  var cm = D.items.filter(function (x) { return x.g === 'common'; });
  var tk = D.items.filter(function (x) { return x.g === S.p.tr; });
  var vr = (D.varmap && (D.varmap[S.p.cc] || D.varmap['default'])) || 'GL';
  S.seq = [cm[2], tk[0], cm[0], tk[1], cm[1], tk[2], cm[3], tk[3], cm[4], tk[4]].map(function (x) {
    var vv = x.v[vr] || x.v[Object.keys(x.v)[0]];
    return { id: x.id, g: x.g, f: x.f, d: x.d, tol: x.tol, n: x.n, k: vv.k, t: vv.t };
  });
  S.var = vr;
  S.ans = {}; S.i = 0; S.t0 = Date.now(); S.sent = false; S.tk = '';
  try { fetch(EP + '/s?tr=' + encodeURIComponent(S.p.tr)).then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok && j.tk) S.tk = j.tk; }).catch(function () {}); } catch (e) {}
  item();
}
function dataBlock(d) {
  if (!d) return null;
  if (d.type === 'table') {
    var t = h('table', { class: 'd' });
    if (d.cap) t.appendChild(h('caption', { text: d.cap }));
    t.appendChild(h('thead', null, h('tr', null, d.head.map(function (x) { return h('th', { scope: 'col', text: x }); }))));
    var tb = h('tbody');
    d.rows.forEach(function (r, ri) {
      tb.appendChild(h('tr', (d.total && ri === d.rows.length - 1) ? { class: 'tot' } : null, r.map(function (x, ci) { return h('td', { text: x, class: (d.num && d.num.indexOf(ci) >= 0) ? 'n' : null }); })));
    });
    t.appendChild(tb); return h('div', { class: 'tw' }, t);
  }
  if (d.type === 'code') return h('pre', { class: 'code', dir: 'ltr', tabindex: '0' }, h('code', { text: d.code }));
  if (d.type === 'list') return h('ol', { class: 'tix' }, d.items.map(function (x) { return h('li', { text: x }); }));
  return null;
}
function item() {
  var it = S.seq[S.i], T = it.t, a = S.ans[it.id], last = S.i === S.seq.length - 1;
  var c = h('section', { class: 'card' });
  c.appendChild(h('div', { class: 'qhead' }, [h('span', { class: 'prog', text: fmt(U.of, { i: S.i + 1, n: S.seq.length }) }), h('span', { class: 'dom', text: it.d + ' · ' + D.doms[it.d] }), h('span', { class: 'aib', text: U.ai })]));
  c.appendChild(h('div', { class: 'bar', 'aria-hidden': 'true' }, h('i', { style: 'width:' + Math.round(100 * S.i / S.seq.length) + '%' })));
  c.appendChild(h('h2', { class: 'stem', text: T.q }));
  var db = dataBlock(T.data); if (db) c.appendChild(db);
  var body = h('div');
  if (it.f === 'single') {
    T.opts.forEach(function (o, k) {
      body.appendChild(h('button', { type: 'button', class: 'opt', 'aria-pressed': String(a === k), onclick: function () {
        S.ans[it.id] = k; Array.prototype.forEach.call(body.children, function (x, j) { x.setAttribute('aria-pressed', String(j === k)); });
      } }, [h('b', { class: 'lt', text: LET[k] }), h('span', { text: o })]));
    });
  } else if (it.f === 'multi' || it.f === 'err') {
    var cur = (a || []).slice();
    c.appendChild(h('p', { class: 'hint', text: it.f === 'err' ? U.err_rule : fmt(U.choose_n, { n: it.n }) }));
    T.opts.forEach(function (o, k) {
      var b = h('button', { type: 'button', class: 'opt', 'aria-pressed': String(cur.indexOf(k) >= 0), onclick: function () {
        var p = cur.indexOf(k); if (p >= 0) cur.splice(p, 1); else cur.push(k); cur.sort(function (x, y) { return x - y; });
        S.ans[it.id] = cur.slice(); b.setAttribute('aria-pressed', String(cur.indexOf(k) >= 0));
      } }, [h('b', { class: 'lt', text: it.f === 'err' ? String(k + 1) : LET[k] }), h('span', { text: o })]);
      body.appendChild(b);
    });
  } else if (it.f === 'order') {
    var ord = a ? a.slice() : shuffled(T.opts.length, it.id); S.ans[it.id] = ord.slice();
    c.appendChild(h('p', { class: 'hint', text: U.order_hint }));
    var drawOrd = function () {
      body.innerHTML = '';
      ord.forEach(function (si, pos) {
        body.appendChild(h('div', { class: 'ord' }, [
          h('b', { class: 'lt', text: String(pos + 1) }), h('span', { class: 'ot', text: T.opts[si] }),
          h('span', { class: 'mv' }, [
            h('button', { type: 'button', class: 'ar', 'aria-label': U.up, disabled: pos === 0, text: '▲', onclick: function () { var t = ord[pos - 1]; ord[pos - 1] = ord[pos]; ord[pos] = t; S.ans[it.id] = ord.slice(); drawOrd(); } }),
            h('button', { type: 'button', class: 'ar', 'aria-label': U.down, disabled: pos === ord.length - 1, text: '▼', onclick: function () { var t = ord[pos + 1]; ord[pos + 1] = ord[pos]; ord[pos] = t; S.ans[it.id] = ord.slice(); drawOrd(); } })
          ])
        ]));
      });
    };
    drawOrd();
  } else if (it.f === 'match') {
    var rs = shuffled(T.R.length, it.id + 'm'), m = a ? a.slice() : T.L.map(function () { return -1; }); S.ans[it.id] = m.slice();
    c.appendChild(h('p', { class: 'hint', text: U.match_hint }));
    T.L.forEach(function (l, li) {
      var s = h('select', { id: it.id + '-' + li });
      s.appendChild(h('option', { value: '-1', text: U.pick }));
      rs.forEach(function (ri) { var op = h('option', { value: String(ri), text: T.R[ri] }); if (m[li] === ri) op.selected = true; s.appendChild(op); });
      s.addEventListener('change', function () { m[li] = parseInt(s.value, 10); S.ans[it.id] = m.slice(); });
      body.appendChild(h('div', { class: 'mt' }, [h('label', { class: 'ml', for: it.id + '-' + li, text: (li + 1) + '. ' + l }), s]));
    });
  } else if (it.f === 'num') {
    var inp = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', class: 'num', placeholder: U.num_ph, 'aria-label': U.num_ph });
    inp.value = a || '';
    inp.addEventListener('input', function () { S.ans[it.id] = inp.value.slice(0, 24); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    body.appendChild(h('div', { class: 'nrow' }, [inp, T.unit ? h('span', { class: 'unit', text: T.unit }) : null]));
    body.appendChild(h('p', { class: 'hint', text: fmt(U.tol, { t: String(it.tol) }) }));
  }
  c.appendChild(body);
  function go() { if (last) result(); else { S.i++; item(); } }
  c.appendChild(h('div', { class: 'navrow' }, h('button', { class: 'btn', type: 'button', text: last ? U.finish : U.next, onclick: go })));
  if (S.i === 0) c.appendChild(h('p', { class: 'small', text: U.skip_note }));
  show(c);
}

// 12-05 다국어 P1: 어느 문자 체계의 숫자로 써도(데바나가리·벵골·구르무키·구자라트·오리야·타밀·텔루구·칸나다·말라얄람·싱할라·아랍·페르시아·태국·라오·티베트·미얀마·크메르·몽골·전각) 0~9로 바꿔 채점한다
var ZEROS = [0x0660, 0x06F0, 0x07C0, 0x0966, 0x09E6, 0x0A66, 0x0AE6, 0x0B66, 0x0BE6, 0x0C66, 0x0CE6, 0x0D66, 0x0DE6, 0x0E50, 0x0ED0, 0x0F20, 0x1040, 0x1090, 0x17E0, 0x1810, 0x19D0, 0xFF10];
function asciiDigits(s) {
  return String(s).replace(/[\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u19D0-\u19D9\uFF10-\uFF19]/g, function (d) {
    var c = d.charCodeAt(0); for (var i = 0; i < ZEROS.length; i++) if (c >= ZEROS[i] && c < ZEROS[i] + 10) return String(c - ZEROS[i]); return d; });
}
function parseNum(s) {
  if (s == null) return null;
  s = asciiDigits(s).replace(/[\s\u00a0\u202f]/g, '').replace(/٫/g, '.');
  if (/^-?\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');   // 2,5 처럼 소수점 쉼표(프랑스어·포르투갈어·스페인어)
  s = s.replace(/(\d+(?:\.\d+)?)\s*만/g, function (m0, n) { return String(Math.round(parseFloat(n) * 10000)); });
  s = s.replace(/[\s,₹원$]/g, '').replace(/[^0-9.\-]/g, '');
  if (!/^-?\d*\.?\d+$/.test(s)) return null;
  return parseFloat(s);
}
function parseNumAlt(s) {   // 4.000 · 1.150,5 처럼 점이 천 단위인 표기(포르투갈어·스페인어 일부)
  if (s == null) return null;
  s = asciiDigits(s).replace(/[\s\u00a0\u202f]/g, '').replace(/[₹원$]|US\$/g, '');
  if (!/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) return null;
  return parseFloat(s.replace(/\./g, '').replace(',', '.'));
}
function pts(it, a) {
  if (a == null) return 0;
  if (it.f === 'single') return a === it.k ? 10 : 0;
  if (it.f === 'multi') return (a.length === it.k.length && it.k.every(function (x) { return a.indexOf(x) >= 0; })) ? 10 : 0;
  if (it.f === 'err') { var c = 0, w = 0; a.forEach(function (x) { if (it.k.indexOf(x) >= 0) c++; else w++; }); return Math.max(0, Math.min(10, 5 * c - 5 * w)); }
  if (it.f === 'order') return a.every(function (v, i) { return v === i; }) ? 10 : 0;
  if (it.f === 'match') { var s = 0; a.forEach(function (v, i) { if (v === i) s += 2.5; }); return s; }
  if (it.f === 'num') { return [parseNum(a), parseNumAlt(a)].some(function (x) { return x != null && Math.abs(x - it.k) <= it.tol + 1e-9; }) ? 10 : 0; }
  return 0;
}
function enc(it, a) {
  if (a == null) return '';
  if (it.f === 'single') return String(a);
  if (it.f === 'num') { var x = parseNum(a), y = parseNumAlt(a), ok = function (q) { return q != null && Math.abs(q - it.k) <= it.tol + 1e-9; }, w = ok(x) ? x : (ok(y) ? y : x); return w == null ? (String(a).trim() ? 'x' : '') : String(w).slice(0, 16); }
  if (it.f === 'match') return a.map(function (v) { return v < 0 ? '-' : String(v); }).join(',');
  return a.join(',');
}
function refHost() {
  if (S.r) return 'r:' + S.r;
  var ref = '-';
  try { if (document.referrer) { var hn = new URL(document.referrer).hostname.toLowerCase(); if (hn && hn !== 'iapqb.org' && hn !== 'www.iapqb.org') ref = hn.slice(0, 64); } } catch (e) {}
  return ref;
}
function send(sc) {
  if (S.sent) return; S.sent = true;
  var a = {}; S.seq.forEach(function (it) { a[it.id] = enc(it, S.ans[it.id]); });
  var body = { v: D.v, lang: D.lang, cc: S.p.cc, tr: S.p.tr, tg: S.p.tg, si: S.p.si, ge: S.p.ge, sc: sc, a: a, ref: refHost(), el: Math.round((Date.now() - S.t0) / 1000), website: '', tk: S.tk || '' };
  if (!body.tk) return;
  try { fetch(EP + '/r', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(function () {}); } catch (e) {}
}
function shareUrl(sc, ch) { return D.url + '?t=' + S.p.tr + '&vs=' + sc + '&r=' + ch; }

function msgBlock(key) {
  var m = D.msgs[key]; if (!m) return null;
  var src = (m[1] || []).map(function (s2, i) { return [i ? ' · ' : '', h('a', { href: s2[1], rel: 'noopener', target: '_blank', text: s2[0] })]; });
  var sline = src.length ? h('div', { class: 's' }, [U.src + ': '].concat([].concat.apply([], src))) : null;
  return h('div', { class: 'msg' }, [h('div', { text: m[0] }), sline]);
}
function ansText(it, a, isKey) {
  var T = it.t;
  if (!isKey && (a == null || (Array.isArray(a) && !a.length) || a === '')) return [U.blank];
  if (it.f === 'single') return [LET[a] + '. ' + T.opts[a]];
  if (it.f === 'multi') return [a.map(function (k) { return LET[k] + '. ' + T.opts[k]; }).join(' / ')];
  if (it.f === 'err') return [a.map(function (k) { return String(k + 1); }).join(', ')];
  if (it.f === 'num') return [isKey ? nf(it.k) + (T.unit ? ' ' + T.unit : '') : String(a) + (T.unit ? ' ' + T.unit : '')];
  if (it.f === 'order') return [h('ol', null, a.map(function (k) { return h('li', { text: T.opts[k] }); }))];
  if (it.f === 'match') return [h('ol', null, T.L.map(function (l, i) { var v = a[i]; return h('li', { text: l + ' → ' + (v >= 0 ? T.R[v] : U.blank) }); }))];
  return [''];
}
function keyOf(it) {
  if (it.f === 'order') return it.t.opts.map(function (x, i) { return i; });
  if (it.f === 'match') return it.t.L.map(function (x, i) { return i; });
  return it.k;
}
function card(sc, band) {
  var fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('800 200px ' + D.cardFont), document.fonts.load('700 48px ' + D.cardFont)]).catch(function () {}) : Promise.resolve();
  return fontsReady.then(function () {
    var cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1080;
    var x = cv.getContext('2d'), F = D.cardFont, RT = !!D.rtl, X0 = RT ? 996 : 84;
    if (RT) { x.direction = 'rtl'; x.textAlign = 'right'; }
    x.fillStyle = '#fdf6ef'; x.fillRect(0, 0, 1080, 1080);
    x.fillStyle = '#f37021'; x.fillRect(0, 0, 1080, 22);
    x.fillStyle = '#3a2317'; x.font = '700 48px Georgia, serif'; x.fillText('IAPQB', 84, 132);
    x.fillStyle = '#8d8177'; x.font = '600 36px ' + F; x.fillText(U.card_title, X0, 192);
    var s = String(sc); x.direction = 'ltr'; x.textAlign = 'left'; x.fillStyle = '#3a2317'; x.font = '800 300px ' + F; x.fillText(s, 70, 540);
    var w = x.measureText(s).width; x.fillStyle = '#c9530f'; x.font = '700 92px ' + F; x.fillText('/100', 70 + w + 18, 540);
    if (RT) { x.direction = 'rtl'; x.textAlign = 'right'; }
    x.fillStyle = '#3a2317'; x.font = '700 54px ' + F; x.fillText(trName(S.p.tr, true), X0, 660);
    x.fillStyle = '#c9530f'; x.font = '800 50px ' + F; x.fillText(band[1], X0, 750);
    x.fillStyle = '#5c4f45'; x.font = '500 38px ' + F; x.fillText(U.card_ai, X0, 900);
    x.direction = 'ltr'; x.textAlign = 'left'; x.fillStyle = '#3a2317'; x.font = '700 42px ' + F; x.fillText(U.card_url, 84, 990);
    return new Promise(function (res) { cv.toBlob(function (b) { res(b); }, 'image/png'); });
  });
}
function wlForm(W) {
  var f = h('form', { class: 'wl-form', novalidate: true });
  var em = h('input', { type: 'email', name: 'email', required: true, maxlength: '254', autocomplete: 'email', placeholder: W.ph, 'aria-label': W.ph });
  var gr = h('select', { name: 'grade', 'aria-label': W.grade_label }, W.grades.map(function (g) { return h('option', { value: g[0], text: g[1] }); }));
  var bt = h('button', { class: 'btn', type: 'submit', text: W.btn });
  var hp = h('input', { type: 'text', name: 'website', class: 'wl-hp', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });
  var ck = h('input', { type: 'checkbox', name: 'pi' });
  var msg = h('p', { class: 'wl-msg', role: 'status', 'aria-live': 'polite' }), note = h('p', { class: 'wl-notice', 'aria-live': 'polite' });
  var lv = h('a', { href: '#', text: W.leave });
  f.appendChild(h('div', { class: 'wl-row' }, [em, gr, bt])); f.appendChild(hp);
  f.appendChild(h('label', { class: 'wl-ck' }, [ck, h('span', { html: W.consent })]));
  f.appendChild(msg); f.appendChild(note); f.appendChild(h('p', { class: 'wl-links' }, lv));
  function say(s, j) { msg.textContent = s ? s.replace('{m}', Math.max(1, Math.ceil(((j && j.retry_after) || 600) / 60))) : ''; }
  function post(path, body) { return fetch(D.wlep + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }
  f.addEventListener('submit', function (e) {
    e.preventDefault(); note.textContent = '';
    var b = { email: em.value, grade: gr.value, lang: W.lang, pi: ck.checked, website: hp.value };
    if (!b.pi) return say(W.msg.consent);
    bt.disabled = true;
    post('/join', b).then(function (j) { if (j.ok) return say(W.msg.ok); say(W.msg[j.error] || W.msg.err, j); })
      .catch(function () { say(W.msg.err); }).then(function () { bt.disabled = false; });
  });
  lv.addEventListener('click', function (e) {
    e.preventDefault(); say(''); note.textContent = '';
    var addr = String(em.value || '').trim();
    post('/leave', { email: addr }).then(function (j) { if (j.ok) { ck.checked = false; note.textContent = W.msg.left.replace('{d}', j.day).replace('{e}', addr); return; } say(W.msg[j.error] || W.msg.err, j); })
      .catch(function () { say(W.msg.err); });
  });
  return f;
}
function result() {
  var tot = 0, dom = {}, dmax = {};
  S.seq.forEach(function (it) { var p = pts(it, S.ans[it.id]); it._p = p; tot += p; dom[it.d] = (dom[it.d] || 0) + p; dmax[it.d] = (dmax[it.d] || 0) + 10; });
  var sc = Math.round(tot), band = U.bands.filter(function (b) { return sc >= b[0]; })[0];
  send(sc);
  var wrap = h('div');
  var pct = h('p', { class: 'pct', text: '' });
  var top = h('section', { class: 'card' }, [
    h('p', { class: 'eyebrow', text: fmt(U.res_track, { t: trName(S.p.tr, false) }) }),
    h('h1', { text: U.res_h }),
    h('div', { class: 'score' }, [h('b', { text: String(sc) }), h('span', { text: '/100' })]),
    h('p', { class: 'band', text: band[1] }), h('p', { text: band[2], style: 'margin:2px 0 0' }),
    S.vs != null ? h('p', { class: 'pct', text: fmt(U.vs_res, { s: S.vs }) }) : null,
    pct
  ]);
  wrap.appendChild(top);
  if (examOpen()) wrap.appendChild(nextCard(sc));
  if (INDIA) wrap.appendChild(jobsCard());
  if (Date.now() < CT_END) wrap.appendChild(contestCard());
  fetch(EP + '/p?tr=' + encodeURIComponent(S.p.tr) + '&sc=' + sc).then(function (r) { return r.json(); }).then(function (j) {
    if (j && j.ok && j.n100) pct.textContent = fmt(U.pct, { p: j.top, n: nf(j.n100), d: j.asof }); else pct.remove();
  }).catch(function () { pct.remove(); });
  var dsec = h('section', { class: 'card' }, [h('h2', { text: U.dom_h })]);
  D.domOrder.forEach(function (d) {
    if (!dmax[d]) return;
    var p = dom[d], mx = dmax[d];
    dsec.appendChild(h('div', { class: 'dbar' }, [h('span', { class: 't', text: d + ' ' + D.doms[d] }), h('span', { class: 'v', text: nf(p) + ' / ' + mx }), h('span', { class: 'g' }, h('i', { style: 'width:' + Math.round(100 * p / mx) + '%' }))]));
  });
  var insl = S.seq.map(function (it, n) { return { n: n + 1, it: it }; }).filter(function (o) { return o.it.t.ins; });
  var insp = insl.filter(function (o) { return o.it._p < 10; }).concat(insl.filter(function (o) { return o.it._p >= 10; })).slice(0, 3);
  if (insp.length) wrap.appendChild(h('section', { class: 'card' }, [h('h2', { text: U.ins_h }),
    h('ul', { class: 'ins' }, insp.map(function (o) { return h('li', null, [h('b', { text: o.n + '. ' + o.it.d + ' ' + (D.doms[o.it.d] || '') }), o.it.t.ins]); })),
    h('p', { class: 'small', text: U.ins_sub })]));
  wrap.appendChild(dsec);
  var grp = D.ccgrp[S.p.cc] || 'ot', keys = [grp + '.' + S.p.tg, 'cc.' + S.p.cc];
  if (grp === 'kr') keys.push('kr.all');  // 12-05 한경협 숫자(한국어 데이터에만 있음)
  if (S.p.si === 'back' && !(S.p.ge === 'w' && grp === 'kr')) keys.push('back.' + (grp === 'in' || grp === 'kr' ? grp : 'ot'));
  if (S.p.si === 'mil') keys.push('mil.kr');
  if (S.p.ge === 'w' && grp === 'in' && S.p.si !== 'work') keys.push('w.in');
  if (S.p.ge === 'w' && grp === 'kr' && S.p.si === 'back') keys.push('w.back.kr');
  var ms = keys.map(msgBlock).filter(Boolean);
  if (ms.length && (S.p.tg !== 'und' || keys.length > 2)) {
    var ssec = h('section', { class: 'card' }, [h('h2', { text: U.seg_h })].concat(ms));
    if (grp === 'in' && S.p.tg === 'its') ssec.appendChild(h('p', { class: 'small', text: U.names }));
    wrap.appendChild(ssec);
  }
  var osec = h('section', { class: 'card' }, [h('h2', { text: U.off_h }), h('p', { text: U.off_p, style: 'margin:0' })]);
  if (examOpen()) {
    osec.appendChild(h('p', { style: 'margin:16px 0 0' }, h('a', { class: 'btn', href: REG_URL, text: lx(2) })));
  } else if (D.wl && Date.now() < WL_CLOSE) {
    osec.appendChild(h('h3', { text: U.wl_h, style: 'margin-top:18px' }));
    if (U.wl_note) osec.appendChild(h('p', { class: 'small', text: U.wl_note, style: 'margin:0 0 8px' }));
    var wf = wlForm(D.wl);
    var gsel = wf.querySelector('select[name=grade]'); if (gsel) gsel.value = sc >= 70 ? 'A' : 'F';
    osec.appendChild(wf);
    osec.appendChild(h('p', { class: 'small', text: D.wl.small }));
  } else {
    osec.appendChild(h('p', { style: 'margin:16px 0 0' }, [h('b', { text: lx(0) })]));
  }
  wrap.appendChild(osec);
  var txt = fmt(U.share_txt, { s: sc, t: trName(S.p.tr, true) });
  var toast = h('p', { class: 'toast', role: 'status', 'aria-live': 'polite' });
  var blobP = null; function getBlob() { if (!blobP) blobP = card(sc, band); return blobP; }
  var acts = {
    native: function () {
      var url = shareUrl(sc, 'sh');
      getBlob().then(function (b) {
        var file = null; try { file = b ? new File([b], 'iapqb-practice.png', { type: 'image/png' }) : null; } catch (e) {}
        var data = { title: U.h1, text: txt, url: url };
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) data.files = [file];
        return navigator.share(data);
      }).catch(function () {});
    },
    wa: function () { window.open('https://wa.me/?text=' + encodeURIComponent(txt + ' ' + shareUrl(sc, 'wa')), '_blank', 'noopener'); },
    li: function () { window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(shareUrl(sc, 'li')), '_blank', 'noopener'); },
    tg: function () { window.open('https://t.me/share/url?url=' + encodeURIComponent(shareUrl(sc, 'tg')) + '&text=' + encodeURIComponent(txt), '_blank', 'noopener'); },
    copy: function () {
      var s = txt + ' ' + shareUrl(sc, 'cp');
      var done = function () { toast.textContent = U.copied; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, function () { fallbackCopy(s); done(); }); else { fallbackCopy(s); done(); }
    },
    img: function () {
      getBlob().then(function (b) { if (!b) return; var u = URL.createObjectURL(b); var a2 = h('a', { href: u, download: 'iapqb-practice-' + sc + '.png' }); document.body.appendChild(a2); a2.click(); setTimeout(function () { URL.revokeObjectURL(u); a2.remove(); }, 1500); });
    }
  };
  function fallbackCopy(s) { var ta = h('textarea', { style: 'position:fixed;left:-9999px' }); ta.value = s; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }
  var btns = h('div', { class: 'btns' });
  U.share_order.forEach(function (k) {
    if (k === 'native' && !navigator.share) return;
    btns.appendChild(h('button', { type: 'button', class: k === 'native' ? 'btn' : 'btn ghost', 'data-sh': k, text: U.sh[k], onclick: acts[k] }));
  });
  wrap.appendChild(h('section', { class: 'card' }, [h('h2', { text: U.share_h }), btns, toast,
    h('div', { class: 'navrow', style: 'justify-content:flex-start' }, h('button', { type: 'button', class: 'btn ghost', text: U.again, onclick: again }))]));
  var rsec = h('section', { class: 'card' }, [h('h2', { text: U.rev_h })]);
  S.seq.forEach(function (it, n) {
    var a = S.ans[it.id], full = it._p >= 10;
    rsec.appendChild(h('details', { class: 'rv' }, [
      h('summary', null, [(n + 1) + '. ' + it.d + ' · ', h('span', { class: full ? 'ok' : 'no', text: fmt(U.rev_pts, { p: nf(it._p) }) })]),
      h('div', { class: 'rb' }, [
        h('p', { text: it.t.q }),
        h('p', null, [h('span', { class: 'k', text: U.rev_you + ': ' })].concat(ansText(it, a, false))),
        h('p', null, [h('span', { class: 'k', text: U.rev_key + ': ' })].concat(ansText(it, keyOf(it), true))),
        h('p', { text: it.t.ex }),
        it.t.ins ? h('p', { class: 'ins' }, [h('span', { class: 'k', text: U.rev_ins + ': ' }), it.t.ins]) : null,
        h('p', { class: 'small', text: U.rev_basis + ': ' + it.t.basis })
      ])
    ]));
  });
  wrap.appendChild(rsec);
  show(wrap);
}
intro();
})();
