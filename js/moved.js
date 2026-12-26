/* 없는 주소로 들어온 사람을 알맞은 쪽으로 보낸다(404.html에서만 부른다). 2026-12-26
   파일 이름을 바꾸거나 지울 때는 아래 MOVED에 '옛 주소': '지금 주소' 한 줄을 더한다 — 커밋 점검이 빠졌는지 본다. */
(function () {
  'use strict';
  var MOVED = {
    '/exam/pay.html': '/exam/my.html',
    '/en/exam/pay.html': '/en/exam/my.html',
    '/employers.html': '/en/employers.html',
    '/employers': '/en/employers.html',
    '/en/jobseekers.html': '/en/',
    '/en/partners.html': '/en/institutions.html',
    '/en/practice.html': '/en/practice/',
    '/practice.html': '/practice/',
    '/en/verify.html': '/en/verify/',
    '/verify.html': '/verify/',
    '/en/exam.html': '/en/exam/',
    '/exam.html': '/exam/',
    '/en/languages.html': '/languages.html',
    '/register': '/en/exam/',
    '/en/register': '/en/exam/'
  };
  var path;
  try { path = decodeURIComponent(location.pathname); } catch (e) { path = location.pathname; }
  function go(u) { location.replace(u.indexOf('#') < 0 ? u + location.search + location.hash : u); }
  if (MOVED[path]) return go(MOVED[path]);

  // 보일 글: 한국어 주소이거나 브라우저가 한국어면 한국어만, 아니면 영어만
  var en = /^\/[a-z]{2,3}(-[a-z]+)?\//.test(path), ko = !en && /^ko/i.test(navigator.language || '');
  var a = document.getElementById(ko ? 'nf-en' : 'nf-ko'); if (a) a.remove();
  if (ko) { document.documentElement.lang = 'ko'; document.title = '찾으시는 페이지가 없습니다 | IAPQB'; }

  // 기관 자료 PDF는 판이 바뀌면 파일 이름이 바뀐다 → 같은 번호의 지금 판을 찾아 보낸다
  var kit = path.match(/^\/en\/institutions\/kit\/(IAPQB-INS-\d{3})_/);
  if (kit) {
    fetch('/en/institutions.html').then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(new RegExp('institutions/kit/' + kit[1] + '_[^"\']+\\.pdf'));
      location.replace(m ? '/en/' + m[0] : '/en/institutions.html#documents');
    }).catch(function () {});
    return;
  }

  // 메일이나 메신저에서 문장부호가 붙어 오거나 대소문자·빗금이 틀린 주소: 하나씩 열어 보고 있는 쪽으로 보낸다
  var c = path.replace(/[\s)\]}>.,;:!?'"*_·…’”」』|]+$/, '').replace(/\/{2,}/g, '/').replace(/\/index\.html?$/, '/'), low = c.toLowerCase();
  var T = [c, c + '/', c + '.html', low, low + '/', low + '.html'], seen = {}; seen[path] = 1;
  T = T.filter(function (u) { if (!u || u === '/' && path === '/' || seen[u]) return false; seen[u] = 1; return true; });
  (function next(i) {
    if (i >= T.length) return;
    fetch(T[i], { method: 'HEAD' }).then(function (r) { if (r.ok) go(new URL(r.url).pathname); else next(i + 1); }).catch(function () {});
  })(0);
})();
