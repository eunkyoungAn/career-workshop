# 우리 아이 맞춤 학습지 · Index

- 붙여 넣을 곳: Apps Script 편집기의 `Index.html` 파일에 붙여 넣습니다.
- 아래 코드 블록 안의 내용만 처음부터 끝까지 복사합니다. 맨 위와 맨 아래의 백틱(`) 기호 줄은 복사하지 않습니다.
- API 키는 코드에 넣지 않고 프로젝트 설정 > 스크립트 속성에 `GEMINI_API_KEY`로 저장합니다.
- 붙여 넣고 저장한 뒤 배포 > 배포 관리 > 연필 > 버전: 새 버전 > 배포를 누릅니다.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<base target="_top">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>우리 아이 맞춤 학습지</title>
<link href="https://fonts.googleapis.com/css2?family=Jua&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<style>
/* 수업 사이트(AI로 만드는 우리 아이 학습자료)와 같은 공책 테마: 밝은 노랑 머리, 흰 카드, 빨간 강조, 병아리 */
:root{--ink:#1b1d24;--mute:#5a5f6b;--line:#eadfb0;--yel:#ffe75a;--soft:#fff1a8;--gold:#f2c200;--red:#e8432a;--blue:#2457d6;--ok:#1f8a4c;color-scheme:light}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#fff;color:var(--ink);font:16px/1.6 "Noto Sans KR",system-ui,sans-serif;word-break:keep-all}
h1,h2,h3{font-family:Jua,"Noto Sans KR",sans-serif;font-weight:400;line-height:1.2;margin:0 0 .5em}
.in{max-width:1080px;margin:0 auto;padding:0 max(4vw,16px)}
header{background-color:var(--yel);background-image:linear-gradient(rgba(214,160,0,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(214,160,0,.12) 1px,transparent 1px);background-size:24px 24px;padding:28px 0 24px;position:relative;overflow:hidden}
header h1{font-size:clamp(28px,4.5vw,42px)}
header p{margin:0;max-width:60ch}
.chick{position:absolute;right:max(4vw,16px);top:12px;width:110px;height:110px}
.status{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.pill{background:#fff;border:1.5px solid var(--gold);border-radius:99px;padding:3px 12px;font-size:14px}
.pill.bad{border-color:var(--red);color:var(--red);font-weight:700}
main{padding:24px 0 40px}
.step{background:#fff;border:2px solid var(--line);border-radius:16px;padding:18px 20px;margin-bottom:16px}
.step h2{font-size:22px;display:flex;align-items:center;gap:10px}
.no{display:inline-grid;place-items:center;min-width:2.2em;height:1.6em;border-radius:8px;background:var(--ink);color:#fff;font:700 14px "Noto Sans KR",sans-serif}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
label.f{display:grid;gap:4px;font-weight:500;flex:1 1 180px}
select,textarea{width:100%;font:inherit;font-size:16px;padding:10px 12px;border-radius:10px;border:1.5px solid var(--line);background:#fff;color:var(--ink)}
.btn{font:inherit;font-size:16px;min-height:44px;padding:8px 18px;border-radius:10px;border:1.5px solid var(--ink);background:#fff;color:var(--ink);cursor:pointer}
.btn.main{background:var(--ink);color:#fff}
.btn:disabled{opacity:.45;cursor:default}
button:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.unit{background:var(--soft);border:2px solid var(--gold);border-radius:12px;padding:12px 16px;margin-top:12px;display:grid;grid-template-columns:7em minmax(0,1fr);gap:4px 12px;font-size:15px}
.unit dt{color:var(--mute)}.unit dd{margin:0}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.sheet{border:1.5px solid var(--line);border-radius:12px;padding:14px 16px;background:#fff}
.sheet h3{font-size:19px}
.sheet ol{margin:0;padding-left:1.3em}.sheet li{margin-bottom:10px}
.sheet .ex{display:block;color:var(--mute);font-size:14px}
.tag{display:inline-block;font-size:12px;font-weight:700;padding:0 8px;border-radius:99px;margin-left:6px;vertical-align:2px}
.t-st{background:var(--ink);color:#fff}.t-pa{background:var(--red);color:#fff}
.checks{list-style:none;padding:0;margin:8px 0 12px;display:grid;gap:2px}
.checks label{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line);cursor:pointer}
.checks input{width:20px;height:20px;flex:none;margin-top:3px;accent-color:var(--red)}
.msg{margin-top:12px;border-radius:12px;padding:12px 16px;font-weight:700}
.msg.ok{background:#e8f6ee;border:2px solid var(--ok);color:#145c33}
.msg.err{background:#fdecea;border:2px solid var(--red);color:#9f2716}
.msg.info{background:var(--soft);border:2px solid var(--gold)}
pre{white-space:pre-wrap;background:var(--soft);border-radius:10px;padding:12px;font:14px/1.6 "Noto Sans KR",sans-serif;margin:8px 0}
.muted{color:var(--mute);font-size:14px}
.mk{display:grid;grid-template-columns:2.2em minmax(0,1fr) auto;gap:8px 10px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0}
.mk .n{font-weight:700}
.ox{display:flex;gap:6px}
.ox button{font:700 15px "Noto Sans KR",sans-serif;width:46px;height:40px;border-radius:8px;border:1.5px solid var(--ink);background:#fff;cursor:pointer}
.ox button[aria-pressed=true].o{background:var(--ok);border-color:var(--ok);color:#fff}
.ox button[aria-pressed=true].x{background:var(--red);border-color:var(--red);color:#fff}
.mk .why{grid-column:2/4;display:flex;flex-wrap:wrap;gap:8px}
.mk .why[hidden]{display:none}
.mk .why select{flex:0 1 190px;width:auto;padding:6px 10px}
.mk .why input{flex:1 1 200px;font:inherit;font-size:16px;padding:6px 10px;border-radius:10px;border:1.5px solid var(--line)}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.chip{background:#fdecea;color:#9f2716;border-radius:99px;padding:2px 12px;font-size:14px;font-weight:700}
.wlist{display:grid;gap:10px;margin-top:10px}
.wn{border:1.5px solid var(--line);border-left:5px solid var(--red);border-radius:12px;padding:10px 14px;background:#fff}
.wn .meta{font-size:13px;color:var(--mute);display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.wn .q{margin:4px 0;white-space:pre-wrap}
.rec{margin-top:8px;background:var(--soft);border-radius:10px;padding:8px 12px}
.rec ol{margin:4px 0 0;padding-left:1.3em}.rec li{margin-bottom:6px}
details{margin-top:4px;font-size:14px}summary{cursor:pointer;color:var(--blue);font-weight:700}
input[type=text]:focus-visible,summary:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.demo{background:var(--ink);color:#fff;text-align:center;font-size:14px;padding:6px 12px}
footer{background:var(--yel);padding:16px 0;font-size:14px}
.spin{display:inline-block;width:16px;height:16px;border:3px solid var(--soft);border-top-color:var(--red);border-radius:50%;animation:sp 1s linear infinite;vertical-align:-3px;margin-right:6px}
@keyframes sp{to{transform:rotate(360deg)}}
@media(max-width:700px){.two{grid-template-columns:minmax(0,1fr)}.chick{width:70px;height:70px;top:8px}header h1{padding-right:72px}.unit{grid-template-columns:minmax(0,1fr)}}
/* 오답노트 인쇄: 화면에서는 숨기고, 인쇄 단추를 눌렀을 때만 이 종이 한 벌을 찍습니다. */
#wnSheet{display:none}
.wnp h2{font-size:24px;margin:0 0 4px}
.wnp .who{display:flex;gap:24px;font-size:15px;margin:0 0 6px}
.wnp .lead{font-size:14px;color:#5a5f6b;margin:0 0 14px}
.wnp-item{border:1.5px solid #bbb;border-radius:10px;padding:12px 14px;margin:0 0 12px;break-inside:avoid;page-break-inside:avoid}
.wnp-item .hd{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;color:#5a5f6b;margin-bottom:4px}
.wnp-item .num{font-weight:700;color:#1b1d24;font-size:15px}
.wnp-item .why{border:1px solid #999;border-radius:99px;padding:0 8px;color:#1b1d24}
.wnp-item .qq{margin:0;white-space:pre-wrap;font-size:16px}
.wnp-item .lb{font-size:13px;font-weight:700;margin:10px 0 4px}
.wnp-item .box{border:1px dashed #999;border-radius:8px;height:92px}
.wnp-item .box.sm{height:64px}
.wnp-item .line{border-bottom:1px solid #999;height:26px}
.wnp-item .ans{margin:4px 0 0;white-space:pre-wrap;font-size:15px}
.wnp-item ol{margin:4px 0 0;padding-left:1.3em}.wnp-item ol li{margin-bottom:8px}
.wnp-btns{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0 12px;padding:10px 12px;border:1.5px dashed var(--gold);border-radius:12px;background:#fffdf3}
.wnp-btns span{font-size:14px;color:var(--mute);flex:1 1 220px}
@media print{body.pwn>*:not(#wnSheet){display:none!important}body.pwn #wnSheet{display:block;padding:0 8px}}
@media(prefers-reduced-motion:reduce){.spin{animation:none}}
@media print{header,footer,.demo,.noprint,.step:not(.printme){display:none!important}.printme{border:0;padding:0}.printme .sheet:not(.pick){display:none}.two{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="demo" id="demoBar" hidden>미리보기 화면입니다. 예시 단원과 예시 학습지로 동작하며, AI를 호출하지 않습니다.</div>
<header><div class="in">
<svg class="chick" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="112" rx="34" ry="5" fill="rgba(120,80,0,.14)"/><path d="M50 100v9m-5 0h10M66 100v9m-5 0h10" stroke="#f08a1c" stroke-width="3.5" stroke-linecap="round" fill="none"/><ellipse cx="56" cy="72" rx="38" ry="31" fill="#fff7c7" stroke="#d9a400" stroke-width="2.5"/><circle cx="79" cy="40" r="24" fill="#fff7c7" stroke="#d9a400" stroke-width="2.5"/><path d="M58 76q14 10 28-2q-10-14-28 2z" fill="#ffe680" stroke="#d9a400" stroke-width="2"/><path d="M74 18q3-11 8-1q5-8 6 3" stroke="#d9a400" stroke-width="2.5" fill="#fff7c7" stroke-linecap="round"/><circle cx="87" cy="36" r="3.8" fill="#1b1d24"/><circle cx="85" cy="48" r="4.5" fill="#ffad9e" opacity=".85"/><path d="M100 39l13 4.5-13 5z" fill="#f08a1c" stroke="#c96a00" stroke-width="1.5" stroke-linejoin="round"/></svg>
<h1>우리 아이 맞춤 학습지</h1>
<p>아이가 배운 단원을 고르면, 내 AI가 복습 문제 3개를 만들고 학생용 문제지와 부모용 정답지를 나눠 줍니다. 아이 이름, 학교, 성적은 입력하지 않습니다.</p>
<div class="status" id="status"></div>
</div></header>

<main><div class="in">
<section class="step"><h2><span class="no">1</span>단원 고르기</h2>
<div class="row">
<label class="f">학년<select id="grade"></select></label>
<label class="f">과목<select id="subject"></select></label>
<label class="f">단원<select id="unit"></select></label>
</div>
<dl class="unit" id="unitInfo"></dl>
</section>

<section class="step noprint"><h2><span class="no">2</span>학습지 만들기</h2>
<div class="row"><button class="btn main" type="button" id="gen">학습지 만들기</button><button class="btn" type="button" id="copyPrompt">프롬프트 복사</button></div>
<p class="muted">키가 연결되지 않았거나 무료 한도에 걸렸다면 '프롬프트 복사'로 요청문을 복사해 다른 AI 화면에 붙여 넣을 수 있습니다.</p>
<div id="genMsg" aria-live="polite"></div>
<pre id="promptBox" hidden></pre>
</section>

<section class="step printme" id="result" hidden><h2><span class="no">3</span>학습지</h2>
<div class="two">
<div class="sheet" id="stuSheet"><h3>학생용 문제지<span class="tag t-st">아이에게</span></h3><ol id="qList"></ol>
<div class="row noprint"><button class="btn" type="button" data-print="stuSheet">문제지 인쇄</button></div></div>
<div class="sheet" id="parSheet"><h3>부모용 정답·해설<span class="tag t-pa">부모만</span></h3><ol id="aList"></ol>
<div class="row noprint"><button class="btn" type="button" data-print="parSheet">정답지 인쇄</button></div></div>
</div>
</section>

<section class="step noprint" id="review" hidden><h2><span class="no">4</span>검수하고 저장하기</h2>
<ul class="checks" id="checks"></ul>
<label class="f">검수 메모(고친 곳과 이유 한 줄)<textarea id="note" rows="2" placeholder="예: 3번은 분모가 다른 분수라 범위를 벗어나서 분모가 같은 분수로 바꿨다."></textarea></label>
<div class="row" style="margin-top:10px"><button class="btn main" type="button" id="save" disabled>검수 완료, 저장하기</button></div>
<div id="saveMsg" aria-live="polite"></div>
</section>

<section class="step noprint" id="markStep" hidden><h2><span class="no">5</span>채점하고 오답노트에 적기</h2>
<p class="muted">아이가 푼 학습지를 문항마다 O/X로 채점하세요. X를 누르면 틀린 이유를 고르고, 아이가 한 말이나 막힌 곳을 한 줄로 적을 수 있습니다. 이름, 학교, 성적은 적지 않습니다.</p>
<div id="marks"></div>
<div class="row" style="margin-top:10px"><button class="btn main" type="button" id="saveWrong" disabled>오답노트에 저장</button></div>
<div id="wrongMsg" aria-live="polite"></div>
</section>

<section class="step noprint"><h2><span class="no">6</span>오답노트 보고 인쇄하기</h2>
<p class="muted">저장한 오답을 모아 보고, 종이 오답노트로 인쇄합니다. 오답마다 '비슷한 문제 추천'을 누르면 같은 단원 범위에서 비슷한 문제 2개를 만들어 '오답노트' 탭에 함께 적습니다(생성 1회로 셉니다). 추천 문제도 부모가 먼저 풀어 보고 아이에게 주세요.</p>
<div class="row"><label class="f">보기 범위<select id="wnScope"><option value="unit">지금 고른 단원</option><option value="all">모든 단원</option></select></label><button class="btn main" type="button" id="wnLoad">오답노트 보기</button></div>
<div id="wnMsg" aria-live="polite"></div>
<div id="wnOut"></div>
</section>
</div></main>
<div id="wnSheet"></div>

<footer><div class="in">커리어캐쳐 학부모 AI 자녀교육 워크숍 2회기 · 내 계정에서만 작동하는 개인용 웹앱</div></footer>

<script>
(function(){
var DEMO=(typeof google==='undefined'||!google.script||!google.script.run);
var $=function(id){return document.getElementById(id)};
var units=[],current=null,result=null,marks={},reasons={},demoNotes=[];
var WHY_LIST=['계산 실수','개념을 몰라서','문제를 잘못 읽어서','끝까지 못 풀어서','기타'];
var CHECKS=['단원 기준표의 출제 범위 안에 있다.','정답을 직접 풀어 확인했다.','해설이 아이 학년이 이해할 수 있는 말이다.','아이 이름, 학교, 성적이 들어 있지 않다.'];

var SAMPLE_UNITS=[
{id:'E4-M01',level:'초등',grade:'초4',subject:'수학',curriculum:'2022 개정',unit:'분수의 덧셈과 뺄셈',scope:'분모가 같은 진분수의 덧셈·뺄셈',compose:'덧셈 1, 뺄셈 1, 틀린 풀이 고치기 1',exclude:'분모가 다른 분수·통분 제외',difficulty:'기초',count:3},
{id:'M2-S02',level:'중등',grade:'중2',subject:'과학',curriculum:'2022 개정',unit:'물질의 구성',scope:'기본 원소 이름과 기호 짝짓기: H, C, O, Na, Cl, Fe',compose:'이름→기호 1, 기호→이름 1, 짝 오류 찾기 1',exclude:'화학식·원자량 계산 제외. 카드 6쌍으로도 활용',difficulty:'기초',count:3}];
var SAMPLE_RESULT={questions:[{no:1,question:'2/7 + 3/7을 계산하세요.'},{no:2,question:'6/9 - 2/9를 계산하세요.'},{no:3,question:'민지는 1/5 + 2/5 = 3/10이라고 풀었습니다. 틀린 곳을 찾아 바르게 고쳐 보세요.'}],answers:[{no:1,answer:'5/7',explanation:'분모가 같으면 분모는 그대로 두고 분자끼리 더해요. 2+3=5이므로 5/7이에요.'},{no:2,answer:'4/9',explanation:'분모는 그대로 두고 분자끼리 빼요. 6-2=4이므로 4/9예요.'},{no:3,answer:'3/5',explanation:'분모끼리 더하면 안 돼요. 분모 5는 그대로 두고 분자 1+2=3을 써서 3/5예요.'}]};

function call(fn,arg,ok,fail){
 if(DEMO){setTimeout(function(){try{ok(demo(fn,arg))}catch(e){fail(e)}},500);return}
 var r=google.script.run.withSuccessHandler(ok).withFailureHandler(fail);r[fn](arg);
}
function demo(fn,arg){
 if(fn==='getUnits')return SAMPLE_UNITS;
 if(fn==='getStatus')return {used:3,limit:20,hasKey:true,model:'gemini-3.5-flash-lite'};
 if(fn==='getPrompt')return '너는 초·중등 학습지를 만드는 교사야. 아래 단원의 복습 문제를 새로 만들어 줘.\n- 학년·과목: '+current.grade+' '+current.subject+'\n- 단원: '+current.unit+'\n- 출제 범위: '+current.scope+'\n(미리보기용 요약)';
 if(fn==='generateWorksheet'){var r=JSON.parse(JSON.stringify(SAMPLE_RESULT));r.unit=current;return r}
 if(fn==='saveWorksheet')return true;
 if(fn==='saveWrongNotes'){var u=units.filter(function(x){return x.id===arg[0]})[0];arg[1].forEach(function(x){demoNotes.push({row:demoNotes.length+2,time:'미리보기',unitId:u.id,unit:u.grade+' '+u.subject+' · '+u.unit,question:x.question,answer:x.answer,explanation:x.explanation,why:x.why||'미기록',note:x.note||'',recsText:''})});return arg[1].length}
 if(fn==='getWrongNotes'){var ns=demoNotes.filter(function(n){return !arg||n.unitId===arg}).slice().reverse();var by={};ns.forEach(function(n){by[n.why]=(by[n.why]||0)+1});return {notes:ns,byWhy:by}}
 if(fn==='recommendSimilar'){var n=demoNotes.filter(function(x){return x.row===arg})[0];var recs=[{question:'[미리보기 예시] 1/6 + 4/6을 계산하세요.',answer:'5/6',explanation:'분모는 그대로 두고 분자끼리 더해요. 1+4=5예요.'},{question:'[미리보기 예시] 3/8 + 4/8을 계산하세요.',answer:'7/8',explanation:'분모 8은 그대로, 분자 3+4=7이에요.'}];
  n.recsText=recs.map(function(x,i){return (i+1)+'. '+x.question+'\n   정답: '+x.answer+'\n   해설: '+x.explanation}).join('\n');return recs}
}
function msg(el,cls,text,spin){el.innerHTML='';var d=document.createElement('div');d.className='msg '+cls;if(spin){var s=document.createElement('span');s.className='spin';d.appendChild(s)}d.appendChild(document.createTextNode(text));el.appendChild(d)}
function opts(sel,vals){sel.innerHTML='';vals.forEach(function(v){var o=document.createElement('option');o.value=v;o.textContent=v;sel.appendChild(o)})}
function uniq(a){return a.filter(function(v,i){return a.indexOf(v)===i})}
function fillSubjects(){opts($('subject'),uniq(units.filter(function(u){return u.grade===$('grade').value}).map(function(u){return u.subject})));fillUnits()}
function fillUnits(){var list=units.filter(function(u){return u.grade===$('grade').value&&u.subject===$('subject').value});
 $('unit').innerHTML='';list.forEach(function(u){var o=document.createElement('option');o.value=u.id;o.textContent=u.unit;$('unit').appendChild(o)});showUnit()}
function showUnit(){current=units.filter(function(u){return u.id===$('unit').value})[0]||null;var dl=$('unitInfo');dl.innerHTML='';if(!current)return;
 [['출제 범위',current.scope],['문항 구성',current.compose],['제외·확인',current.exclude],['난이도·문항 수',current.difficulty+' · '+current.count+'문항']].forEach(function(p){var dt=document.createElement('dt');dt.textContent=p[0];var dd=document.createElement('dd');dd.textContent=p[1];dl.appendChild(dt);dl.appendChild(dd)})}
function status(){call('getStatus',null,function(s){var b=$('status');b.innerHTML='';
 [[s.hasKey?'내 API 키 연결됨':'API 키 미연결',!s.hasKey],['오늘 생성 '+s.used+' / '+s.limit+'회',s.used>=s.limit],['모델 '+s.model,false]].forEach(function(p){var e=document.createElement('span');e.className='pill'+(p[1]?' bad':'');e.textContent=p[0];b.appendChild(e)})},function(){})}
function render(r){result=r;var q=$('qList'),a=$('aList');q.innerHTML='';a.innerHTML='';
 r.questions.forEach(function(x){var li=document.createElement('li');li.textContent=x.question;q.appendChild(li)});
 r.answers.forEach(function(x){var li=document.createElement('li');var b=document.createElement('b');b.textContent=x.answer;var s=document.createElement('span');s.className='ex';s.textContent=x.explanation;li.appendChild(b);li.appendChild(s);a.appendChild(li)});
 $('result').hidden=false;$('review').hidden=false;
 $('checks').innerHTML='';CHECKS.forEach(function(c,i){var li=document.createElement('li');li.innerHTML='<label><input type="checkbox"><span></span></label>';li.querySelector('span').textContent=c;$('checks').appendChild(li)});
 $('save').disabled=true;$('saveMsg').innerHTML='';renderMarks();}

function el(tag,props,kids){var e=document.createElement(tag);if(props)Object.keys(props).forEach(function(k){if(k==='text')e.textContent=props[k];else if(k==='cls')e.className=props[k];else e.setAttribute(k,props[k])});(kids||[]).forEach(function(c){if(c!=null)e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}
function errText(e){return (e&&e.message)||String(e)}
function ansOf(no){return result.answers.filter(function(a){return a.no===no})[0]||{}}
function renderMarks(){var box=$('marks');box.innerHTML='';marks={};reasons={};$('wrongMsg').innerHTML='';$('markStep').hidden=false;
 result.questions.forEach(function(q,i){
  var o=el('button',{type:'button',cls:'o','aria-pressed':'false','aria-label':(i+1)+'번 맞음',text:'O'}),x=el('button',{type:'button',cls:'x','aria-pressed':'false','aria-label':(i+1)+'번 틀림',text:'X'});
  var why=el('select',{'aria-label':(i+1)+'번 틀린 이유'});opts(why,['틀린 이유 고르기'].concat(WHY_LIST));why.options[0].value='';
  var note=el('input',{type:'text',maxlength:'200','aria-label':(i+1)+'번 메모',placeholder:'메모(선택) 예: 분모끼리도 더했다고 말함'});
  var wrap=el('div',{cls:'why'},[why,note]);wrap.hidden=true;
  function keep(){reasons[q.no]={why:why.value,note:note.value}}
  why.addEventListener('change',keep);note.addEventListener('input',keep);
  function set(v){marks[q.no]=v;o.setAttribute('aria-pressed',String(v===true));x.setAttribute('aria-pressed',String(v===false));wrap.hidden=(v!==false);if(v===false)keep();else delete reasons[q.no];
   $('saveWrong').disabled=Object.keys(marks).length<result.questions.length}
  o.addEventListener('click',function(){set(true)});x.addEventListener('click',function(){set(false)});
  box.appendChild(el('div',{cls:'mk'},[el('span',{cls:'n',text:(i+1)+'번'}),el('span',{text:q.question}),el('div',{cls:'ox'},[o,x]),wrap]))});
 $('saveWrong').disabled=true}
/* ---------- 오답노트 인쇄 ----------
 * mode 'solve': 다시 풀기용(문제와 풀이 칸만, 정답 없음) / 'answer': 정답·해설용
 * notes = [{meta, why, note, question, choices, answer, explanation, recs:[{question, choices, answer, explanation}]}] */
function wnPrint(mode,title,who,notes){
 var solve=mode==='solve';var s=$('wnSheet');s.innerHTML='';
 var wrap=el('div',{cls:'wnp'},[el('h2',{text:title+(solve?' · 다시 풀기':' · 정답과 해설')}),
  el('div',{cls:'who'},[el('span',{text:who}),el('span',{text:'날짜: __________'})]),
  el('p',{cls:'lead',text:solve?'틀렸던 문제를 다시 풀어 봅니다. 풀이 과정을 칸 안에 쓰고, 다 풀면 어디에서 틀렸었는지 한 줄로 적어 보세요.':'다시 풀기 종이와 번호가 같습니다. 아이가 다 푼 뒤에 함께 확인합니다.'})]);
 notes.forEach(function(n,i){
  var kids=[el('div',{cls:'hd'},[el('span',{cls:'num',text:(i+1)+'번'}),el('span',{cls:'why',text:'지난번 틀린 이유: '+(n.why||'미기록')}),n.meta?el('span',{text:n.meta}):null]),
   el('p',{cls:'qq',text:n.question}),n.choices?el('p',{cls:'qq',text:n.choices}):null];
  if(solve){kids.push(el('p',{cls:'lb',text:'다시 풀기'}),el('div',{cls:'box'}),el('p',{cls:'lb',text:'어디에서 틀렸었나요? (한 줄)'}),el('div',{cls:'line'}))}
  else{kids.push(el('p',{cls:'ans'},[el('b',{text:'정답 '}),n.answer||'-']),el('p',{cls:'ans'},[el('b',{text:'해설 '}),n.explanation||'-']));if(n.note)kids.push(el('p',{cls:'ans'},[el('b',{text:'메모 '}),n.note]))}
  if(n.recs&&n.recs.length){kids.push(el('p',{cls:'lb',text:'비슷한 문제'}));
   kids.push(el('ol',null,n.recs.map(function(r){return el('li',null,solve?[el('p',{cls:'qq',text:r.question}),r.choices?el('p',{cls:'qq',text:r.choices}):null,el('div',{cls:'box sm'})]
    :[el('p',{cls:'qq',text:r.question}),el('p',{cls:'ans'},[el('b',{text:'정답 '}),r.answer||'-']),el('p',{cls:'ans'},[el('b',{text:'해설 '}),r.explanation||'-'])])})))}
  wrap.appendChild(el('div',{cls:'wnp-item'},kids))});
 s.appendChild(wrap);document.body.classList.add('pwn');window.print();
}
window.addEventListener('afterprint',function(){document.body.classList.remove('pwn')});
function wnButtons(onSolve,onAnswer,hint){var a=el('button',{type:'button',cls:'btn main',text:'오답노트 인쇄(다시 풀기용)'}),b=el('button',{type:'button',cls:'btn',text:'정답·해설 인쇄'});
 a.addEventListener('click',onSolve);b.addEventListener('click',onAnswer);return el('div',{cls:'wnp-btns'},[a,b,el('span',{text:hint})])}
/** 시트에 글로 적어 둔 추천 문제("1. 문제 / 정답: / 해설:")를 다시 문항으로 나눕니다. */
function parseRecs(t){return String(t||'').split(/\n(?=\d+\. )/).map(function(b){var m=b.match(/^\d+\.\s*([\s\S]*?)\n\s*정답:\s*([\s\S]*?)\n\s*해설:\s*([\s\S]*)$/);return m?{question:m[1].trim(),answer:m[2].trim(),explanation:m[3].trim()}:null}).filter(function(x){return x})}
function wnData(d){return d.notes.map(function(n){return {meta:n.unit,why:n.why,note:n.note,question:n.question,answer:n.answer,explanation:n.explanation,recs:n.recs||parseRecs(n.recsText)}})}
function recBox(recs){return el('div',{cls:'rec'},[el('b',{text:'비슷한 문제'}),el('ol',null,recs.map(function(r){return el('li',null,[r.question,el('details',null,[el('summary',{text:'정답·해설(부모용)'}),el('p',{text:'정답: '+r.answer}),el('p',{cls:'muted',text:r.explanation})])])}))])}
function renderNotes(d){var out=$('wnOut');out.innerHTML='';
 if(!d.notes.length){out.appendChild(el('p',{cls:'muted',text:'저장된 오답이 없습니다. 5단계에서 채점하고 저장하세요.'}));return}
 out.appendChild(el('p',null,[el('b',{text:'오답 '+d.notes.length+'개'})]));
 out.appendChild(el('div',{cls:'chips'},Object.keys(d.byWhy).map(function(k){return el('span',{cls:'chip',text:k+' '+d.byWhy[k]})})));
 out.appendChild(wnButtons(function(){wnPrint('solve','오답노트','이름: __________',wnData(d))},function(){wnPrint('answer','오답노트','부모용',wnData(d))},'지금 보이는 오답 '+d.notes.length+'개와 추천해 둔 비슷한 문제를 종이로 뽑습니다. 다시 풀기용에는 정답이 나오지 않습니다.'));
 var list=el('div',{cls:'wlist'});
 d.notes.forEach(function(n){
  var slot=el('div');if(n.recsText)slot.appendChild(el('div',{cls:'rec'},[el('b',{text:'추천해 둔 문제(정답 포함, 부모용)'}),el('pre',{text:n.recsText})]));
  var btn=el('button',{type:'button',cls:'btn',text:n.recsText?'다시 추천':'비슷한 문제 추천'});var m=el('div',{'aria-live':'polite'});
  btn.addEventListener('click',function(){btn.disabled=true;msg(m,'info','비슷한 문제를 만드는 중입니다. 10~30초쯤 걸릴 수 있어요.',true);
   call('recommendSimilar',n.row,function(recs){btn.disabled=false;btn.textContent='다시 추천';m.innerHTML='';slot.innerHTML='';slot.appendChild(recBox(recs));n.recs=recs;status()},function(e){btn.disabled=false;msg(m,'err',errText(e))})});
  list.appendChild(el('div',{cls:'wn'},[el('div',{cls:'meta'},[el('span',{cls:'chip',text:n.why}),el('span',{text:n.unit+' · '+n.time})]),
   el('p',{cls:'q',text:n.question}),el('p',{cls:'muted',text:'정답 '+n.answer+(n.note?' · 메모: '+n.note:'')}),slot,el('div',{cls:'row'},[btn]),m]))});
 out.appendChild(list)}
$('saveWrong').addEventListener('click',function(){if(!result)return;
 var wrong=result.questions.filter(function(q){return marks[q.no]===false}).map(function(q){var a=ansOf(q.no),r=reasons[q.no]||{};return {question:q.question,answer:a.answer,explanation:a.explanation,why:r.why,note:r.note}});
 if(!wrong.length){msg($('wrongMsg'),'ok','모두 맞았어요. 오답노트에 적을 문항이 없습니다.');return}
 $('saveWrong').disabled=true;msg($('wrongMsg'),'info','오답노트에 적는 중입니다.',true);
 call('saveWrongNotes',[result.unit.id,wrong],function(n){msg($('wrongMsg'),'ok',(DEMO?'미리보기에서는 시트에 저장하지 않습니다. ':'')+'틀린 '+n+'문항을 오답노트에 적었어요. 6단계에서 비슷한 문제를 추천받을 수 있어요.');loadNotes()},
  function(e){$('saveWrong').disabled=false;msg($('wrongMsg'),'err',errText(e))})});
function loadNotes(){var uid=$('wnScope').value==='unit'&&current?current.id:'';msg($('wnMsg'),'info','오답노트를 읽는 중입니다.',true);
 call('getWrongNotes',uid,function(d){$('wnMsg').innerHTML='';renderNotes(d)},function(e){msg($('wnMsg'),'err',errText(e))})}
$('wnLoad').addEventListener('click',loadNotes);
$('grade').addEventListener('change',fillSubjects);$('subject').addEventListener('change',fillUnits);$('unit').addEventListener('change',showUnit);
$('gen').addEventListener('click',function(){if(!current)return;$('gen').disabled=true;msg($('genMsg'),'info','학습지를 만드는 중입니다. 10~30초쯤 걸릴 수 있어요.',true);
 call('generateWorksheet',current.id,function(r){$('gen').disabled=false;msg($('genMsg'),'ok','학습지를 만들었어요. 아래에서 먼저 직접 풀어 보고 검수하세요.');render(r);status()},
 function(e){$('gen').disabled=false;msg($('genMsg'),'err',(e&&e.message)||String(e))})});
$('copyPrompt').addEventListener('click',function(){if(!current)return;call('getPrompt',current.id,function(t){var p=$('promptBox');p.hidden=false;p.textContent=t;
 try{navigator.clipboard.writeText(t).then(function(){msg($('genMsg'),'ok','프롬프트를 복사했어요.')},function(){msg($('genMsg'),'info','아래 요청문을 직접 선택해 복사하세요.')})}catch(e){msg($('genMsg'),'info','아래 요청문을 직접 선택해 복사하세요.')}},function(e){msg($('genMsg'),'err',(e&&e.message)||String(e))})});
$('checks').addEventListener('change',function(){var all=[].every.call($('checks').querySelectorAll('input'),function(i){return i.checked});$('save').disabled=!all});
$('save').addEventListener('click',function(){$('save').disabled=true;call('saveWorksheet',[result,$('note').value],function(){msg($('saveMsg'),'ok',DEMO?'미리보기에서는 저장하지 않습니다. 실제 웹앱에서는 "저장된 학습지" 시트에 한 줄로 저장됩니다.':'"저장된 학습지" 시트에 저장했어요.')},function(e){$('save').disabled=false;msg($('saveMsg'),'err',(e&&e.message)||String(e))})});
document.addEventListener('click',function(e){var b=e.target.closest('[data-print]');if(!b)return;['stuSheet','parSheet'].forEach(function(id){$(id).classList.toggle('pick',id===b.dataset.print)});window.print()});

if(DEMO)$('demoBar').hidden=false;
call('getUnits',null,function(u){units=u;opts($('grade'),uniq(u.map(function(x){return x.grade})));fillSubjects()},function(e){msg($('genMsg'),'err',(e&&e.message)||String(e))});
status();
})();
</script>
</body>
</html>
```
