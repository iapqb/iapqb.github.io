  // 30초 자가 점검. 점수 계산은 브라우저 안에서 하고, 선택지만 익명 집계로 보낸다(POL-001 제10조의2).
  var IAPQB_A = {};
  var IAPQB_G = [
    {t:'기록이', d:'D5 검증·사실확인', w:'AI가 틀리는 건 문제가 아닙니다. 틀렸을 때 어디서 어긋났는지 되짚을 수 없는 게 문제입니다. 기록이 없으면 그 결과물은 아무도 책임지지 못합니다.'},
    {t:'절차가', d:'D4 자동화·에이전트 구축', w:'한 사람의 감으로 잘 나오는 건 역량이 아니라 운입니다. 절차가 글로 남아야 팀의 것이 됩니다.'},
    {t:'측정이', d:'D7 업무 통합·성과 측정', w:'재지 않으면 다음 예산이 안 나오고 도입은 거기서 끝납니다. 측정은 마지막 단계가 아니라 조건입니다.'}
  ];
  function iapqbPick(b, i, v){
    var q = b.parentNode.parentNode;
    var bs = q.querySelectorAll('button');
    for (var j=0;j<bs.length;j++) bs[j].classList.remove('on');
    b.classList.add('on'); IAPQB_A[i] = v; iapqbScore();
  }
  function iapqbScore(){
    var k = Object.keys(IAPQB_A); if (k.length < 3) return;
    var n = 0; for (var j=0;j<k.length;j++) n += IAPQB_A[k[j]];
    var lv = document.getElementById('chklv'), ds = document.getElementById('chkds'), gp = document.getElementById('chkgaps');
    if (n === 0){ lv.textContent='0 / 3 · 쓰고는 있는데 되짚을 게 없습니다';
      ds.innerHTML='문제가 생겼을 때 어디서 어긋났는지 찾을 방법이 없다는 뜻입니다. 셋 중 <b>기록</b>부터가 제일 빠릅니다.'; }
    else if (n === 1){ lv.textContent='1 / 3 · 한 축만 서 있습니다';
      ds.innerHTML='하나는 이미 하고 계십니다. 나머지 둘이 없으면 그 하나도 개인 습관에서 멈추고 팀으로 넘어가지 않습니다.'; }
    else if (n === 2){ lv.textContent='2 / 3 · 둘은 갖추셨습니다';
      ds.innerHTML='거의 다 왔습니다. 그런데 확산을 막는 건 대개 이 남은 하나입니다.'; }
    else { lv.textContent='3 / 3 · 이미 기준을 갖고 일하십니다';
      ds.innerHTML='세 축이 다 서 있습니다. 이 단계에서 필요한 건 배우는 게 아니라 <b>증명</b>입니다. Professional은 만들어 온 결과물과 그 검증 기록으로 평가합니다.'; }
    var h = '';
    for (var i=0;i<3;i++){ if (IAPQB_A[i] === 0) h += '<div class="gap"><b>' + IAPQB_G[i].t + ' 비어 있습니다 · ' + IAPQB_G[i].d + '</b><br>' + IAPQB_G[i].w + '</div>'; }
    gp.innerHTML = h;
    document.getElementById('chkres').classList.add('on');
    iapqbSend('score', {a0:IAPQB_A[0], a1:IAPQB_A[1], a2:IAPQB_A[2], n:n});
    iapqbAsk();
  }

  // 익명 집계 전송. 개인 식별자 없음. 저장 항목은 POL-001 제10조의2 제2항에 적힌 것뿐이다.
  var IAPQB_EP = 'https://chk.iapqb.workers.dev/';
  function iapqbSend(ev, data){
    try{
      var ref='';
      try{ ref = document.referrer ? new URL(document.referrer).hostname : 'direct'; }catch(e){ ref='direct'; }
      var d = new Date(), day = d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
      var body = JSON.stringify(Object.assign({e:ev, d:day, ref:ref}, data));
      if (navigator.sendBeacon) { navigator.sendBeacon(IAPQB_EP, new Blob([body],{type:'text/plain;charset=UTF-8'})); }
      else { fetch(IAPQB_EP,{method:'POST',headers:{'Content-Type':'application/json'},body:body,keepalive:true}).catch(function(){}); }
    }catch(e){}
  }

  // 점수를 보여준 뒤에 맥락을 묻는다. 선택이며, 답하지 않아도 점수는 이미 집계된다.
  var IAPQB_CTX = {};
  function iapqbAsk(){
    var box = document.getElementById('chkask');
    if (!box || box.dataset.done) return;
    box.innerHTML =
      '<div class="askq"><span>지금 어느 쪽에 가까우십니까? <i>선택</i></span><div class="askb">'
      + ['재직 중','구직 중','학생','그 외'].map(function(t,i){
          return '<button type="button" data-ctx="0,'+i+'">'+t+'</button>';}).join('')
      + '</div></div>'
      + '<div class="askq"><span>하시는 일에 가장 가까운 것은? <i>선택</i></span><div class="askb">'
      + ['기획·영업','개발·데이터','디자인·콘텐츠','제조·품질','교육·연구','그 외'].map(function(t,i){
          return '<button type="button" data-ctx="1,'+i+'">'+t+'</button>';}).join('')
      + '</div></div>'
      + '<p class="askn">응답은 점수와 선택하신 분류만 익명으로 집계합니다. 이름·연락처·기기 정보는 수집하지 않고, 누가 무엇을 골랐는지는 저장하지 않습니다. 집계 결과는 공개 지수와 조직 진단의 기준값으로 씁니다. 근거 조문은 <a href="docs/IAPQB-POL-001.html#a10-2">POL-001</a> 제10조의2·제10조의3입니다.</p>';
    box.classList.add('on');
  }
  function iapqbCtx(b, k, v){
    var g = b.parentNode.querySelectorAll('button');
    for (var j=0;j<g.length;j++) g[j].classList.remove('on');
    b.classList.add('on'); IAPQB_CTX[k] = v;
    if (IAPQB_CTX[0]!=null && IAPQB_CTX[1]!=null){
      var n=document.querySelector('#chkask .askn');
      if(n && !n.dataset.p){ n.dataset.p=1;
        iapqbSend('full', {a0:IAPQB_A[0], a1:IAPQB_A[1], a2:IAPQB_A[2],
          n:Object.keys(IAPQB_A).reduce(function(t,x){return t+IAPQB_A[x];},0),
          st:IAPQB_CTX[0], job:IAPQB_CTX[1]});
        n.insertAdjacentHTML('beforebegin','<p class="askr">집계는 <b>100건 단위</b>로 이 자리에 공개합니다. 높게 나오든 낮게 나오든 그대로 냅니다.</p>'); }
    }
  }
  // 자격번호 조회. 발급 전이므로 레지스트리는 비어 있음(정직 동작). 발급 개시 시 registry.json 연동.
  function iapqbVerify(e){
    e.preventDefault();
    var v = e.target.cid.value.trim().toUpperCase();
    var r = document.getElementById('vres'); r.style.display='block';
    if(!/^IAPQB-\d{4}-\d{6}$/.test(v)){
      r.textContent = '형식이 올바르지 않습니다. 예: IAPQB-2026-000001';
      return false;
    }
    r.textContent = '조회 결과: 해당 번호로 등록된 자격이 없습니다. (검정 개시 전이라 발급된 자격이 아직 없습니다)';
    return false;
  }
  // AI 동향 자동 피드. news.json이 있으면 렌더(깃허브 액션이 하루 3회 갱신)
  fetch('news.json?ts=' + new Date().getTime())
    .then(function(r){ return r.ok ? r.json() : []; })
    .then(function(items){
      if(!items || !items.length) return;
      var el = document.getElementById('feed'); el.innerHTML = '';
      items.slice(0,9).forEach(function(n){
        var a = document.createElement('a');
        a.className='nitem'; a.href=n.link; a.target='_blank'; a.rel='noopener';
        a.innerHTML = '<span class="src"></span><h4></h4><p></p><div class="d"></div>';
        a.querySelector('.src').textContent = n.source || '출처';
        a.querySelector('h4').textContent = n.title;
        a.querySelector('p').textContent = n.summary || '';
        a.querySelector('.d').textContent = (n.date||'') + ' · 원문 보기 →';
        el.appendChild(a);
      });
    }).catch(function(){});

  // 2024 AI 자격 조회
  var QD=null;
  function qFmt(n){return n==null?'—':n.toLocaleString('ko-KR');}
  function qRender(list,note){
    var el=document.getElementById('qres');
    if(!list.length){el.innerHTML='<p class="muted" style="padding:14px 2px">해당하는 자격이 없습니다. 다른 이름으로 찾아보십시오.</p>';return;}
    var h='<table><tr><th>자격명</th><th style="width:16%;text-align:right">응시</th><th style="width:16%;text-align:right">합격</th><th style="width:18%;text-align:right">합격률</th></tr>';
    list.forEach(function(x){
      var st = x.s==='examined' ? (x.pr==null?'—':(x.pr===100?'<span class="hi">100%</span>':x.pr+'%'))
             : (x.s==='reported_zero' ? '<span class="zz">실적 0 신고</span>' : '<span class="zz">실적 미신고</span>');
      h+='<tr><td>'+x.n+'<span class="org">'+x.o+'</span></td>'
        +'<td class="num">'+(x.s==='examined'?qFmt(x.c):'—')+'</td>'
        +'<td class="num">'+(x.s==='examined'?qFmt(x.p):'—')+'</td>'
        +'<td class="num">'+st+'</td></tr>';
    });
    h+='</table>';
    el.innerHTML='<p class="muted" style="margin:0 0 8px;font-size:12.5px">'+note+' · '+list.length+'건</p>'+h;
  }
  function qLoad(cb){
    if(QD){cb();return;}
    fetch('quals2024.json').then(function(r){return r.json();}).then(function(d){
      QD=d;
      var m=d.meta,ds=document.getElementById('dstat');
      if(ds)ds.innerHTML=
        '<div><b>'+m.total+'</b><span>등록된 AI 관련 자격</span></div>'+
        '<div><b>'+m.examined+'</b><span>2024년에 시험을 연 자격</span></div>'+
        '<div><b>'+m.candidates.toLocaleString('ko-KR')+'</b><span>총 응시자</span></div>';
      cb();
    }).catch(function(){document.getElementById('qres').innerHTML='<p class="muted">데이터를 불러오지 못했습니다.</p>';});
  }
  function qSearch(e){
    if(e)e.preventDefault();
    qLoad(function(){
      var q=(document.getElementById('qq').value||'').trim();
      if(!q){qPreset('big');return;}
      var k=q.replace(/\s/g,'').toLowerCase();
      var r=QD.rows.filter(function(x){return (x.n+x.o).replace(/\s/g,'').toLowerCase().indexOf(k)>-1;});
      r.sort(function(a,b){return (b.c||0)-(a.c||0);});
      qRender(r,'&ldquo;'+q+'&rdquo; 조회 결과');
    });
    return false;
  }
  function qPreset(kind){
    qLoad(function(){
      var r=QD.rows.slice(),note='';
      if(kind==='perfect'){r=r.filter(function(x){return x.s==='examined'&&x.pr===100;});r.sort(function(a,b){return (b.c||0)-(a.c||0);});note='2024년 응시자 전원이 합격한 자격';}
      else if(kind==='small'){r=r.filter(function(x){return x.s==='examined'&&(x.c||0)<100;});r.sort(function(a,b){return (b.c||0)-(a.c||0);});note='응시자 100명 미만';}
      else if(kind==='none'){r=r.filter(function(x){return x.s!=='examined';});note='2024년 검정 실적을 신고하지 않았거나 0으로 신고한 자격';}
      else {r=r.filter(function(x){return x.s==='examined';});r.sort(function(a,b){return (b.c||0)-(a.c||0);});note='응시자 많은 순';}
      qRender(r,note);
    });
  }
  if(document.getElementById('qres')) qPreset('big');

  // 2026-12-05 CSP: 화면의 처리기를 속성(data-*)으로 바꾸고 여기서 붙인다 — script-src에서 'unsafe-inline'을 빼려고
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-pick],[data-preset],[data-ctx]') : null; if (!b) return;
    if (b.hasAttribute('data-pick')) { var p = b.getAttribute('data-pick').split(','); iapqbPick(b, +p[0], +p[1]); }
    else if (b.hasAttribute('data-preset')) qPreset(b.getAttribute('data-preset'));
    else { var c = b.getAttribute('data-ctx').split(','); iapqbCtx(b, +c[0], +c[1]); }
  });
  (function bindForms() {
    var go = function () { var fs = document.querySelectorAll('form[data-submit]'); for (var k = 0; k < fs.length; k++) (function (f) {
      f.addEventListener('submit', function (e) { var fn = window[f.getAttribute('data-submit')]; if (typeof fn === 'function' && fn(e) === false) e.preventDefault(); });
    })(fs[k]); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  })();
