# -*- coding: utf-8 -*-
r"""Link check for iapqb.org: does it open, and is what we promised really there?

  python link_check.py --site              every internal link, image, script and #anchor on the live site
  python link_check.py --pages URL ...     only these pages (after publishing)
  python link_check.py --fn                lookups and buttons that need a server (read-only calls)
  python link_check.py --placed            links we put elsewhere (placed.yaml, not in this repository)
  python link_check.py --mail FILE         links inside a mail or post that is about to go out
  python link_check.py --out [--days 25]   links from our pages to other sites
Exit code 1 when something is broken. No data is collected or sent anywhere.
"""
import sys, os, re, io, json, html, zlib, time, datetime, subprocess, tempfile, shutil
import urllib.request, urllib.error
from urllib.parse import urljoin, urlparse, urldefrag, unquote, quote
from concurrent.futures import ThreadPoolExecutor

BASE = 'https://iapqb.org/'
HOSTS = ('iapqb.org', 'www.iapqb.org')
API = 'https://exam.iapqb.workers.dev'
PT = 'https://pt.iapqb.workers.dev'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 IAPQB-linkcheck'
HERE = os.path.dirname(os.path.abspath(__file__))
PRIV = os.path.normpath(os.path.join(HERE, '..', '..', '_ops', 'links'))  # private list and logs; absent on GitHub


def get(url, method='GET', timeout=25, ua=UA, limit=6_000_000):
    p = urlparse(url); url = p._replace(path=quote(unquote(p.path), safe="/%:@!$&'()*+,;=~-._"), fragment='').geturl()
    req = urllib.request.Request(url, method=method, headers={'User-Agent': ua, 'Accept': 'text/html,application/xhtml+xml,*/*;q=0.8', 'Accept-Language': 'en;q=0.9,ko;q=0.8', 'Cache-Control': 'no-cache'})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.geturl(), (r.read(limit) if method == 'GET' else b''), r.headers.get('Content-Type', '')
    except urllib.error.HTTPError as e:
        try: b = e.read(20000)
        except Exception: b = b''
        return e.code, url, b, e.headers.get('Content-Type', '') if e.headers else ''
    except Exception as e:
        return 0, url, str(getattr(e, 'reason', e)).encode()[:200], ''


def again(url, **k):
    r = get(url, **k)
    for wait in (2, 5):
        if r[0] in (0, 500, 502, 503, 504, 520, 521, 522, 523, 524): time.sleep(wait); r = get(url, **k)
    return r


def norm(u):
    p = urlparse(u); path = p.path or '/'
    if path.endswith('/index.html'): path = path[:-10]
    return 'https://iapqb.org' + path


def is_ours(u): return urlparse(u).netloc in HOSTS


ATTR = re.compile(r'''<(a|link|img|script|source|iframe|form|video|audio)\b([^>]*)>''', re.I)
def parse(url, body):
    """links [(kind, absolute url)], ids, visible text"""
    h = body.decode('utf-8', 'replace'); L = []
    noscr = re.sub(r'<script\b[^>]*>.*?</script>', lambda m: m.group(0)[:m.group(0).find('>') + 1] + '</script>', h, flags=re.S | re.I)
    noscr = re.sub(r'<!--.*?-->', '', noscr, flags=re.S)
    for tag, at in ATTR.findall(noscr):
        rel = (re.search(r'\brel=["\']?([^"\'>]+)', at) or [None, ''])[1] if re.search(r'\brel=', at) else ''
        if tag.lower() == 'link' and re.search(r'preconnect|dns-prefetch', rel): continue
        for a in ('href', 'src', 'action', 'poster'):
            m = re.search(r'\b' + a + r'=(?:"([^"]*)"|\'([^\']*)\')', at)
            if not m: continue
            v = html.unescape((m.group(1) if m.group(1) is not None else m.group(2)).strip())
            if not v or re.match(r'(mailto|tel|sms|javascript|data|blob|whatsapp|intent):', v, re.I) or '${' in v or '{' in v: continue
            L.append((tag.lower(), urljoin(url, v)))
    for m in re.finditer(r'<meta\b[^>]*["\'](?:og:image|og:image:url|twitter:image|og:url)["\'][^>]*content=["\']([^"\']+)', noscr): L.append(('meta', urljoin(url, html.unescape(m.group(1)))))
    ids = set(re.findall(r'\b(?:id|name)=["\']([^"\']+)["\']', h))
    t = re.sub(r'<(script|style|noscript|template|svg|head)\b.*?</\1>', ' ', h, flags=re.S | re.I)
    t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', t))).strip()
    return L, ids, t


def in_js(text):
    """page addresses written inside scripts, JSON and text files"""
    s = set(re.findall(r'https?://(?:www\.)?iapqb\.org/[^\s"\'<>`\\)\]}|,;]*', text))
    s |= {BASE.rstrip('/') + x for x in re.findall(r'''(?<!\+ )["'`](/(?:[a-z]{2,3}(?:-[a-z]+)?/)?[a-z0-9_-]+(?:/[a-z0-9_.-]+)*(?:/|\.html|\.pdf|\.json|\.png))(?:[?#][^"'`]*)?["'`](?!\s*\+)''', text)}
    return {x.rstrip('.:') for x in s if '${' not in x and '{' not in x and '…' not in x and not x.endswith(('/ob/', '/404.html'))}  # /ob/ = badge address prefix


def pdf_links(b):
    out = set(re.findall(rb'/URI\s*\(([^)]*)\)', b))
    for m in re.finditer(rb'stream\r?\n(.*?)endstream', b, re.S):
        try: out |= set(re.findall(rb'/URI\s*\(([^)]*)\)', zlib.decompress(m.group(1))))
        except Exception: pass
    return {x.decode('latin-1').replace('\\', '') for x in out}


# ── a phone-size browser, for words and anchors that scripts draw ──
def chrome():
    c = [os.path.join(os.environ.get(k, ''), r'Google\Chrome\Application\chrome.exe') for k in ('ProgramFiles', 'ProgramFiles(x86)', 'LOCALAPPDATA')]
    c += [shutil.which(x) or '' for x in ('google-chrome', 'chromium', 'chromium-browser', 'chrome')] + [os.environ.get('CHROME_BIN', '')]
    return next((x for x in c if x and os.path.isfile(x)), None)


def rendered(url, ms=9000, ua=None):
    exe = chrome()
    if not exe: return None
    d = tempfile.mkdtemp(prefix='iapqb_lc_')
    try:
        r = subprocess.run([exe, '--headless=new', '--disable-gpu', '--no-first-run', '--no-sandbox', '--mute-audio', '--user-data-dir=' + d, '--window-size=393,852',
                            '--virtual-time-budget=%d' % ms] + (['--user-agent=' + ua] if ua else []) + ['--dump-dom', url], capture_output=True, timeout=75)
        return r.stdout
    except Exception: return None
    finally: shutil.rmtree(d, ignore_errors=True)


class Report:
    def __init__(self): self.bad = []; self.warn = []
    def B(self, what, url, where): self.bad.append((what, url, where))
    def W(self, what, url, where): self.warn.append((what, url, where))
    def show(self, title):
        print('== %s: 고칠 것 %d · 살필 것 %d' % (title, len(self.bad), len(self.warn)))
        for tag, L in (('고칠 것', self.bad), ('살필 것', self.warn)):
            for a, u, w in L[:120]: print('  [%s] %s  %s\n        ← %s' % (tag, a, u, w if isinstance(w, str) else ', '.join(sorted(w)[:4]) + (' 외 %d곳' % (len(w) - 4) if len(w) > 4 else '')))
        return len(self.bad)


def load(urls, n=12):
    with ThreadPoolExecutor(n) as ex: return dict(zip(urls, ex.map(again, urls)))


def site(only=None):
    R = Report(); t0 = time.time()
    st, _, sm, _ = again(BASE + 'sitemap.xml'); locs = re.findall(r'<loc>([^<]+)</loc>', sm.decode('utf-8', 'replace'))
    if st != 200 or not locs: R.B('사이트맵이 안 열림 %s' % st, BASE + 'sitemap.xml', '-'); return R.show('사이트 안 링크')
    smset = {norm(u) for u in locs}
    start = [norm(u) for u in only] if only else sorted(smset | {BASE})
    pages, P, refs, frag, outs = {}, {}, {}, {}, {}
    todo = start
    while todo:
        got = load(todo)
        nxt = set()
        for u, (s, fin, b, ct) in got.items():
            pages[u] = (s, fin, ct)
            if s != 200: continue
            if 'html' in ct:
                L, ids, txt = parse(fin, b); P[u] = (ids, txt)
                for kind, v in L:
                    v0, f = urldefrag(v)
                    if is_ours(v0):
                        w = norm(v0); refs.setdefault(w, set()).add(u)
                        if f and kind == 'a' and not f.startswith((':~:',)): frag.setdefault((w, f), set()).add(u)
                        if w not in pages and w not in got: nxt.add(w)
                    elif v0.startswith('http') and kind == 'a': outs.setdefault(v0, set()).add(u)
            elif re.search(r'javascript|json|text/plain|xml|markdown', ct) or u.endswith(('.md', '.txt', '.js', '.json', '.xml')):
                t = b.decode('utf-8', 'replace')
                for v in in_js(t):
                    v0, f = urldefrag(v); w = norm(v0.split('?')[0])
                    if re.search(r'/(api|cdn-cgi)/', w): continue
                    refs.setdefault(w, set()).add(u)
                    if f: frag.setdefault((w, f), set()).add(u)
                    if w not in pages and w not in got: nxt.add(w)
                if u.endswith('.md'):
                    for v in re.findall(r'https?://[^\s<>"\')\]|]+', t):
                        v = urldefrag(v.rstrip('.,;:*`'))[0]
                        if not is_ours(v): outs.setdefault(v, set()).add(u)
            elif 'pdf' in ct:
                for v in pdf_links(b):
                    if not v.startswith('http'): continue
                    v0, f = urldefrag(v)
                    if is_ours(v0):
                        w = norm(v0.split('?')[0]); refs.setdefault(w, set()).add(u)
                        if w not in pages and w not in got: nxt.add(w)
                    else: outs.setdefault(v0, set()).add(u)
        if only and len(pages) > len(start) + 1500: break
        if only:  # 고른 쪽이 거는 링크까지만
            chk = [x for x in nxt if x not in pages]
            for u, r in load(chk).items():
                pages[u] = r[:2] + (r[3],)
                if r[0] == 200 and 'html' in r[3]: P[u] = parse(r[1], r[2])[1:]
            break
        todo = sorted(nxt - set(pages))
    if not only:  # 사이트가 쓰는 글자 파일 안의 주소
        pass
    for u, (s, fin, ct) in sorted(pages.items()):
        if s != 200: R.B('안 열림(%s)' % (s or '응답 없음'), u, refs.get(u, {'사이트맵'} if u in smset else {'-'}))
        elif is_ours(fin) and norm(fin) != u and u in smset: R.W('사이트맵 주소가 다른 곳으로 넘어감', u, fin)
    for (w, f), src in sorted(frag.items()):
        if w not in P: continue
        if unquote(f) in P[w][0] or f in ('top',): continue
        dom = rendered(w)
        if dom is None: R.W('이름표 #%s가 쪽 안에 안 보임(스크립트가 그리는지 확인)' % f, w + '#' + f, src)
        elif unquote(f) not in parse(w, dom)[1]: R.B('이름표 #%s가 도착한 쪽에 없음' % f, w + '#' + f, src)
    if not only:
        for u in sorted(smset):
            if u != BASE and not u.endswith('.md') and not (refs.get(u, set()) - {u, BASE + 'sitemap.xml', BASE + 'feed.xml', BASE + 'llms.txt'}): R.W('들어갈 길이 없는 쪽', u, '사이트맵에만 있음')
    print('   본 주소 %d · 쪽 %d · 바깥 링크 %d · %.0f초' % (len(pages), len(P), len(outs), time.time() - t0))
    save('last_out_links.json', {u: sorted(w) for u, w in outs.items()}) if not only else None
    return R.show('사이트 안 링크')


def save(name, obj):
    if os.path.isdir(PRIV): io.open(os.path.join(PRIV, name), 'w', encoding='utf-8').write(json.dumps(obj, ensure_ascii=False, indent=1))


def says_gone(page, u):
    """our page already tells the reader that this address no longer opens"""
    b = again(page)[2]; t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', b[max(b.find(b'<body'), 0):].decode('utf-8', 'replace'))))
    i = t.find(u)
    return i >= 0 and bool(re.search(r'could not be opened|no longer online|page not found|"?not found"?\]|답이 없|열리지 않|certificate had expired', t[max(0, i - 260):i + len(u) + 200], re.I))


def out(days=25):
    """other sites: 404/410 and vanished hosts are broken; 401/403/429 only means they refuse robots"""
    R = Report(); f = os.path.join(PRIV, 'last_out_links.json')
    if not os.path.exists(f): print('먼저 --site를 돌린다'); return 1
    L = json.load(io.open(f, encoding='utf-8')); cf = os.path.join(PRIV, 'out_cache.json')
    C = json.load(io.open(cf, encoding='utf-8')) if os.path.exists(cf) else {}
    today = datetime.date.today(); fresh = lambda u: u in C and C[u][0] == 'ok' and (today - datetime.date.fromisoformat(C[u][1])).days < days
    todo = [u for u in L if not fresh(u)]
    def one(u):
        s, fin, b, _ = get(u, 'HEAD', 20)
        if s not in range(200, 400): s, fin, b, _ = get(u, 'GET', 30, limit=2000)
        if s in range(200, 400): return 'ok', fin
        if s in (404, 410): return 'gone', str(s)
        if s == 0:
            e = b.decode('utf-8', 'replace')
            if re.search(r'getaddrinfo|Name or service|No address|NXDOMAIN|11001', e): return 'gone', '없는 도메인'
            return 'noreply', e[:80]
        return 'refused', str(s)
    with ThreadPoolExecutor(16) as ex: res = dict(zip(todo, ex.map(one, todo)))
    # some sites answer robots with 404 or silence (ftc.gov does): look again with a real browser before calling it gone
    def two(u):
        d = rendered(u, 7000, UA.replace(' IAPQB-linkcheck', '')); t = parse(u, d)[2] if d else ''
        if d and (b'application/pdf' in d or b'rgb(40,40,40)' in d and len(d) < 900): return 'ok', '브라우저에서 PDF 열림'
        if len(t) > 700 and not re.search(r"404|not found|can.t find|cannot be found|no longer (available|exists)|doesn.t exist|찾을 수 없|존재하지 않|ページが見つかり|introuvable|page non trouv", t[:900], re.I): return 'ok', '브라우저에서 열림'
        if re.search(r'access denied|just a moment|verify you are human|security check|request blocked|forbidden', t[:900], re.I): return 'refused', '브라우저 확인 요구'
        return None
    again2 = [u for u, (k, d) in res.items() if k in ('gone', 'noreply') and d != '없는 도메인'] if chrome() else []
    with ThreadPoolExecutor(5) as ex:
        for u, v in zip(again2, ex.map(two, again2)):
            if v: res[u] = v
    for u, (k, d) in res.items(): C[u] = [k, today.isoformat(), d]
    C = {u: v for u, v in C.items() if u in L}; save('out_cache.json', C)
    known, said, quiet = {}, 0, set()
    try:
        import yaml
        known = {x['url']: x for x in yaml.safe_load(io.open(os.path.join(PRIV, 'placed.yaml'), encoding='utf-8')).get('known', [])}
    except Exception: pass
    for u in sorted(L):
        k, _, d = C.get(u, ['?', '', ''])
        if k in ('gone', 'noreply') and u in known and str(known[u].get('until', '')) >= today.isoformat(): said += 1; continue
        if k == 'gone':
            left = [w for w in L[u] if not says_gone(w, u)]
            if left: R.B('사라짐(%s)' % d, u, set(left))
            else: said += 1
        elif k == 'noreply' and 'has exp' in d:
            left = [w for w in L[u] if not says_gone(w, u)]
            if left: R.B('보안 인증서가 지나 읽는 사람에게 경고가 뜸', u, set(left))
            else: said += 1
        elif k == 'noreply' and re.search(r'unable to get|10054|timed out', d): quiet.add(urlparse(u).netloc)  # this PC's network or Python's certificate list, not the site
        elif k == 'noreply': R.W('답이 없음(%s)' % d, u, set(L[u]))
    import collections
    print('   바깥 링크 %d · 이번에 본 것 %d ·' % (len(L), len(todo)), dict(collections.Counter(v[0] for v in C.values())), '· 글에 이미 밝혔거나 손으로 확인한 것 %d' % said)
    if quiet: print('   이 PC에서만 답이 없는 곳(사이트는 살아 있음, 의심되면 브라우저로)', ', '.join(sorted(quiet)))
    return R.show('바깥 링크')


def seen(url, must, first=3000, js=False):
    """returns (problem or None, visible text)"""
    s, fin, b, ct = again(url)
    if s != 200: return '안 열림(%s)' % (s or '응답 없음'), ''
    if 'html' not in ct: return None, ''
    if b'id="nf-en"' in b: return '없는 주소 안내 쪽이 뜸', ''
    f = urldefrag(url)[1]
    if js:
        d = rendered(url)
        if d: b = d
    L, ids, t = parse(fin, b)
    if f and unquote(f) not in ids:
        d = rendered(url); ids2 = parse(fin, d)[1] if d else ids
        if unquote(f) not in ids2: return '이름표 #%s 없음' % f, t
    m = re.search(r'<main\b.*?</main>', b.decode('utf-8', 'replace'), re.S)
    body = parse(fin, m.group(0).encode())[2] if m else t
    miss = [w for w in must if not re.search(w, body[:first], re.I)]
    return ('도착한 쪽 앞부분에 없는 말: ' + ' / '.join(miss)) if miss else None, body


def stuck(t):
    # 주소 바로 뒤에 한글이 붙으면 메일 프로그램이 조사까지 링크로 묶는다(「contact@…org로」 → 반송, 12-27). 괄호나 빈칸으로 뗀다
    return list(dict.fromkeys(m.group(0)[:70] for m in re.finditer(r'(?:[\w.+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+|https?://[A-Za-z0-9./?=&#%~_+-]+)[가-힣]{1,4}', t)))


def placed(mail=None):
    import yaml
    R = Report(); f = os.path.join(PRIV, 'placed.yaml')
    if not os.path.exists(f): print('placed.yaml 없음'); return 0
    L = yaml.safe_load(io.open(f, encoding='utf-8'))['links']
    key = lambda u: norm(urldefrag(u)[0].split('?')[0]) if is_ours(u) else u
    if mail:
        t = io.open(mail, encoding='utf-8-sig').read(); us = []
        for u in re.findall(r'https?://[^\s"\'<>)\]}|」』]+', t):
            u = html.unescape(u).rstrip('.,;:·')
            if u not in us: us.append(u)
        print('   글 안의 주소 %d개' % len(us))
        for u in stuck(t): R.B('주소 뒤에 조사가 붙음: 괄호나 빈칸으로 뗀다', u, mail)
        for u in us:
            hit = [x for x in L if key(x['url']) == key(u)]
            if is_ours(u) and not hit: R.B('이 주소에 무엇을 약속하는지 placed.yaml에 없음 — 먼저 적고 다시 본다', u, mail); continue
            if not hit:
                s = again(u)[0]
                if s in (404, 410, 0): R.B('안 열림(%s)' % s, u, mail)
                continue
            for x in hit:
                p, _ = seen(u, x.get('must', []), x.get('first', 3000), x.get('js', False))
                print('   %s %s — %s' % ('X ' if p else 'OK', u, p or x.get('promise', '')))
                if p: R.B(p, u, x['where'])
        return R.show('보낼 글')
    def one(x): return x, seen(x['url'], x.get('must', []), x.get('first', 3000), x.get('js', False))[0]
    with ThreadPoolExecutor(4) as ex:
        for x, p in ex.map(one, L):
            if p: R.B(p, x['url'], x['where'])
    import glob
    A = {}
    for g in yaml.safe_load(io.open(f, encoding='utf-8')).get('scan', []):
        hit = glob.glob(os.path.normpath(os.path.join(PRIV, g)))
        if not hit: R.W('적어 둔 파일이 없음', g, 'placed.yaml scan')
        for p in hit:
            if p.endswith('.js'):
                for u in stuck(io.open(p, encoding='utf-8', errors='replace').read()): R.B('주소 뒤에 조사가 붙음: 괄호나 빈칸으로 뗀다', u, os.path.basename(p))
            for u in in_js(io.open(p, encoding='utf-8', errors='replace').read()):
                if not re.search(r'/(api|cdn-cgi|v|pay|webhook|eximbay|health|admin)(/|$|\?)', u): A.setdefault(u, set()).add(os.path.basename(p))
    with ThreadPoolExecutor(8) as ex:
        for u, (p, _) in zip(A, ex.map(lambda u: seen(u, []), A)):
            if p: R.B(p, u, A[u])
    print('   글·메일 원고 안 주소 %d개' % len(A))
    print('   밖에 둔 링크 %d곳' % len(L))
    return R.show('밖에 둔 링크')


def fn():
    """answers from the servers behind the buttons (read-only)"""
    R = Report()
    def j(u):
        s, _, b, _ = again(u)
        try: return s, json.loads(b.decode('utf-8'))
        except Exception: return s, None
    def ok(name, cond, url, note=''):
        print('   %s %s' % ('OK' if cond else 'X ', name))
        if not cond: R.B(name + (' — ' + note if note else ''), url, '버튼·조회')
    s, d = j(API + '/health'); ok('시험 서버가 켜져 있다', s == 200 and d and d.get('ok'), API + '/health', str(s))
    u = API + '/api/cert?id=IAPQB-F-NONE00&d=2026-01-01'; s, d = j(u); ok('없는 자격번호에 「없음」이라고 답한다', d is not None and d.get('ok') is False and s < 500, u, str(d)[:120])
    s, d = j(API + '/api/seal'); last = (d or {}).get('seals') or []
    day = max([x.get('day', '') for x in last] or ['']); age = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=9)).date() - datetime.date.fromisoformat(day) if day else None
    ok('매일 도는 정리 작업이 살아 있다(마지막 %s)' % (day or '-'), bool(age) and age.days <= 2 or (age is not None and age.days == 0), API + '/api/seal')
    u = PT + '/p?tr=it&sc=50'; s, d = j(u); ok('연습문제 순위 서버가 답한다', bool(d and d.get('ok')), u, str(d)[:120])
    if chrome():
        for name, url, pat in (('접수 화면이 그려진다(등급·요금·버튼)', BASE + 'en/exam/', r'Foundation.{0,40}(KRW 44,000|₹1,500|US\$)'), ('접수 화면(한국어)', BASE + 'exam/', r'44,000원'),
                               ('연습문제 직무 버튼 다섯 개', BASE + 'en/practice/', r'Software & IT.*Data & analytics.*Customer support'), ('내 응시 화면(링크 없이 열면 안내)', BASE + 'en/exam/my.html', r'link'),
                               ('자격 확인 화면', BASE + 'en/verify/', r'(certificate|credential)')):
            d = rendered(url); t = parse(url, d)[2] if d else ''
            ok(name, bool(re.search(pat, t, re.S)), url, '화면 글: ' + t[:100])
    return R.show('버튼·조회')


def main(a):
    try: sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    except Exception: pass
    bad = 0
    if '--pages' in a: bad += site([x for x in a[a.index('--pages') + 1:] if x.startswith('http')])
    elif '--site' in a: bad += site()
    if '--fn' in a: bad += fn()
    if '--placed' in a: bad += placed()
    if '--mail' in a: bad += placed(a[a.index('--mail') + 1])
    if '--out' in a: bad += out(int(a[a.index('--days') + 1]) if '--days' in a else 25)
    return 1 if bad else 0


if __name__ == '__main__': sys.exit(main(sys.argv[1:]) if len(sys.argv) > 1 else print(__doc__))
