# 과외 교사용 레벨 테스트 문제집 만들기 · Index

- 붙여 넣을 곳: Apps Script 편집기에서 + > HTML로 만든 `Index` 파일에 붙여 넣습니다.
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
<title>레벨 테스트 문제집 만들기</title>
<link href="https://fonts.googleapis.com/css2?family=Jua&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<style>
/* 학부모 워크숍 웹앱과 같은 공책 테마. 과외 교사용은 파란 강조를 함께 씁니다. */
:root{--ink:#1b1d24;--mute:#5a5f6b;--line:#eadfb0;--yel:#ffe75a;--soft:#fff1a8;--gold:#f2c200;--red:#e8432a;--blue:#2457d6;--sky:#e8f0ff;--ok:#1f8a4c;color-scheme:light}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#fff;color:var(--ink);font:16px/1.6 "Noto Sans KR",system-ui,sans-serif;word-break:keep-all}
h1,h2,h3{font-family:Jua,"Noto Sans KR",sans-serif;font-weight:400;line-height:1.25;margin:0 0 .5em}
.in{max-width:1080px;margin:0 auto;padding:0 max(4vw,16px)}
header{background-color:var(--yel);background-image:linear-gradient(rgba(214,160,0,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(214,160,0,.12) 1px,transparent 1px);background-size:24px 24px;padding:26px 0 22px;position:relative;overflow:hidden}
header h1{font-size:clamp(26px,4.2vw,40px);padding-right:110px}
header p{margin:0;max-width:62ch}
.badge{display:inline-block;background:var(--blue);color:#fff;font-size:13px;font-weight:700;border-radius:99px;padding:1px 10px;margin-bottom:8px}
.chick{position:absolute;right:max(4vw,16px);top:14px;width:100px;height:100px}
.status{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.pill{background:#fff;border:1.5px solid var(--gold);border-radius:99px;padding:3px 12px;font-size:14px}
.pill.bad{border-color:var(--red);color:var(--red);font-weight:700}
main{padding:22px 0 40px}
.step{background:#fff;border:2px solid var(--line);border-radius:16px;padding:18px 20px;margin-bottom:16px}
.step h2{font-size:22px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.no{display:inline-grid;place-items:center;min-width:2.2em;height:1.6em;border-radius:8px;background:var(--ink);color:#fff;font:700 14px "Noto Sans KR",sans-serif}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
label.f{display:grid;gap:4px;font-weight:500;flex:1 1 160px}
select,textarea,input[type=text],input[type=number]{width:100%;font:inherit;font-size:16px;padding:9px 12px;border-radius:10px;border:1.5px solid var(--line);background:#fff;color:var(--ink)}
.btn{font:inherit;font-size:15px;min-height:42px;padding:6px 16px;border-radius:10px;border:1.5px solid var(--ink);background:#fff;color:var(--ink);cursor:pointer}
.btn.main{background:var(--ink);color:#fff}
.btn.blue{border-color:var(--blue);color:var(--blue)}
.btn:disabled{opacity:.45;cursor:default}
button:focus-visible,select:focus-visible,textarea:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}
th{background:var(--soft);font-weight:700}
td.c,th.c{text-align:center}
.tbl{overflow-x:auto}
.cell-low{background:#fdecea;color:#9f2716;font-weight:700}
.warn{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:4px}
.warn li{background:#fdecea;border-radius:8px;padding:6px 10px;color:#9f2716;font-size:14px}
.warn li.okline{background:#e8f6ee;color:#145c33}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.tab{font:inherit;font-weight:700;padding:8px 16px;border-radius:99px;border:2px solid var(--ink);background:#fff;cursor:pointer}
.tab[aria-selected=true]{background:var(--ink);color:#fff}
.panel{background:#fffdf3;border:1.5px dashed var(--gold);border-radius:12px;padding:12px 14px;margin-bottom:12px}
.panel p{margin:0 0 8px}
.counts{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}
.counts label{display:flex;align-items:center;gap:6px;font-weight:700}
.counts input{width:72px}
.list{display:grid;gap:10px}
.q{border:1.5px solid var(--line);border-radius:12px;padding:10px 14px;background:#fff}
.q.on{border-color:var(--blue);background:var(--sky)}
.q.draft{border-color:var(--red);border-style:dashed}
.q .top{display:flex;gap:10px;align-items:flex-start}
.q .inc{display:flex;gap:6px;align-items:center;font-weight:700;white-space:nowrap;padding-top:2px}
.q .inc input{width:20px;height:20px;accent-color:var(--blue)}
.meta{font-size:13px;color:var(--mute);display:flex;flex-wrap:wrap;gap:6px}
.tag{display:inline-block;font-size:12px;font-weight:700;padding:0 8px;border-radius:99px;background:#eee;color:var(--ink)}
.tag.ok{background:#e8f6ee;color:#145c33}.tag.no{background:#fdecea;color:#9f2716}.tag.lv{background:var(--ink);color:#fff}
.qt{margin:4px 0 0;white-space:pre-wrap}
.ch{margin:4px 0 0;white-space:pre-wrap;color:var(--ink);font-size:15px}
details{margin-top:6px;font-size:14px}
summary{cursor:pointer;color:var(--blue);font-weight:700}
.rev{margin-top:10px;border-top:1px dashed var(--line);padding-top:10px;display:grid;gap:8px}
.checks{list-style:none;padding:0;margin:0;display:grid;gap:2px}
.checks label{display:flex;gap:8px;align-items:flex-start;cursor:pointer;font-size:15px}
.checks input{width:18px;height:18px;flex:none;margin-top:3px;accent-color:var(--red)}
.msg{margin-top:10px;border-radius:12px;padding:10px 14px;font-weight:700}
.msg.ok{background:#e8f6ee;border:2px solid var(--ok);color:#145c33}
.msg.err{background:#fdecea;border:2px solid var(--red);color:#9f2716}
.msg.info{background:var(--soft);border:2px solid var(--gold)}
.muted{color:var(--mute);font-size:14px}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.sheet{border:1.5px solid var(--line);border-radius:12px;padding:16px 18px;background:#fff}
.sheet h3{font-size:20px}
.sheet .who{display:flex;gap:24px;margin-bottom:10px;font-size:15px}
.sheet ol{margin:0;padding-left:1.4em}
.sheet ol li{margin-bottom:14px}
.sheet .space{display:block;border-bottom:1px solid #bbb;height:28px;margin-top:4px;max-width:260px}
.marks{display:grid;gap:6px}
.mk{display:grid;grid-template-columns:2.4em minmax(0,1fr) auto;gap:10px;align-items:center;border-bottom:1px solid var(--line);padding:6px 0}
.mk .n{font-weight:700}
.mk .s{font-size:14px;color:var(--mute);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ox{display:flex;gap:6px}
.ox button{font:700 15px "Noto Sans KR",sans-serif;width:44px;height:36px;border-radius:8px;border:1.5px solid var(--ink);background:#fff;cursor:pointer}
.ox button[aria-pressed=true].o{background:var(--ok);border-color:var(--ok);color:#fff}
.ox button[aria-pressed=true].x{background:var(--red);border-color:var(--red);color:#fff}
.mk .why{grid-column:2/4;display:flex;flex-wrap:wrap;gap:8px}
.mk .why[hidden]{display:none}
.mk .why select{flex:0 1 180px;width:auto;padding:6px 10px}.mk .why input{flex:1 1 200px;padding:6px 10px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.chip{background:#fdecea;color:#9f2716;border-radius:99px;padding:2px 12px;font-size:14px;font-weight:700}
.wn{border:1.5px solid var(--line);border-left:5px solid var(--red);border-radius:12px;padding:10px 14px;background:#fff}
.rec{margin:8px 0 0;padding:8px 12px;background:var(--sky);border-radius:10px;font-size:15px}
.rec ol{margin:4px 0 0;padding-left:1.3em}.rec li{margin-bottom:6px}
.bar{height:12px;background:#eee;border-radius:99px;overflow:hidden;min-width:80px}
.bar i{display:block;height:100%;background:var(--blue)}
.bar i.pass{background:var(--ok)}
.result{background:var(--sky);border:2px solid var(--blue);border-radius:12px;padding:14px 16px;margin-top:12px}
.result .big{font-family:Jua,"Noto Sans KR",sans-serif;font-size:28px;margin:0 0 4px}
.demo{background:var(--ink);color:#fff;text-align:center;font-size:14px;padding:6px 12px}
footer{background:var(--yel);padding:16px 0;font-size:14px}
.spin{display:inline-block;width:16px;height:16px;border:3px solid var(--soft);border-top-color:var(--red);border-radius:50%;animation:sp 1s linear infinite;vertical-align:-3px;margin-right:6px}
@keyframes sp{to{transform:rotate(360deg)}}
@media(max-width:700px){.two{grid-template-columns:minmax(0,1fr)}.chick{width:64px;height:64px}header h1{padding-right:70px}}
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
@media print{header,footer,.demo,.noprint,.step:not(.printme){display:none!important}.printme{border:0;padding:0}.printme .sheet:not(.pick){display:none}.two{grid-template-columns:1fr}.sheet{border:0}}
</style>
</head>
<body>
<div class="demo" id="demoBar" hidden>미리보기 화면입니다. 예시 문제은행으로 동작하며, 시트에 저장하거나 AI를 호출하지 않습니다.</div>
<header><div class="in">
<svg class="chick" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="112" rx="34" ry="5" fill="rgba(120,80,0,.14)"/><path d="M50 100v9m-5 0h10M66 100v9m-5 0h10" stroke="#f08a1c" stroke-width="3.5" stroke-linecap="round" fill="none"/><ellipse cx="56" cy="72" rx="38" ry="31" fill="#fff7c7" stroke="#d9a400" stroke-width="2.5"/><circle cx="79" cy="40" r="24" fill="#fff7c7" stroke="#d9a400" stroke-width="2.5"/><path d="M58 76q14 10 28-2q-10-14-28 2z" fill="#ffe680" stroke="#d9a400" stroke-width="2"/><path d="M74 18q3-11 8-1q5-8 6 3" stroke="#d9a400" stroke-width="2.5" fill="#fff7c7" stroke-linecap="round"/><circle cx="87" cy="36" r="3.8" fill="#1b1d24"/><circle cx="85" cy="48" r="4.5" fill="#ffad9e" opacity=".85"/><path d="M100 39l13 4.5-13 5z" fill="#f08a1c" stroke="#c96a00" stroke-width="1.5" stroke-linejoin="round"/></svg>
<span class="badge">과외 교사용</span>
<h1>레벨 테스트 문제집 만들기</h1>
<p>내 문제은행에서 레벨별로 문제를 골라 첫 수업용 레벨 확인 문제집을 만들고, 채점하면 시작 레벨을 판정합니다. 학생 이름, 학교, 연락처는 입력하지 않고 '학생A'처럼 기호로 적습니다.</p>
<div class="status" id="status"></div>
</div></header>

<main><div class="in">

<section class="step"><h2><span class="no">1</span>레벨 기준과 문제 현황</h2>
<p class="muted">레벨 이름, 통과 기준, 최소 문항 수는 시트의 '레벨 기준표' 탭에서 고칩니다. 아래 표의 숫자는 <b>고른 문항 / 검수완료 문항</b>입니다.</p>
<div class="tbl"><table id="cover"></table></div>
<ul class="warn" id="warn"></ul>
</section>

<section class="step noprint"><h2><span class="no">2</span>문제 준비하기</h2>
<div class="tabs" role="tablist">
<button class="tab" role="tab" id="tabPick" aria-selected="true" aria-controls="pnlPick">내 문제에서 뽑기</button>
<button class="tab" role="tab" id="tabMake" aria-selected="false" aria-controls="pnlMake">내 문제를 본보기로 새로 만들기</button>
</div>

<div id="pnlPick" role="tabpanel" aria-labelledby="tabPick">
<div class="panel">
<p><b>레벨마다 몇 문항씩 낼지</b> 정하고 자동으로 고르거나, 아래 목록에서 직접 체크합니다. 검수완료 문항만 고를 수 있고, 체크는 시트의 '포함' 칸에도 그대로 저장됩니다.</p>
<div class="counts" id="counts"></div>
<div class="row"><button class="btn main" type="button" id="autoPick">레벨별로 자동 고르기</button><button class="btn" type="button" id="clearPick">체크 모두 해제</button><button class="btn" type="button" id="reload">시트에서 다시 읽기</button></div>
</div>
</div>

<div id="pnlMake" role="tabpanel" aria-labelledby="tabMake" hidden>
<div class="panel">
<p>검수를 마친 내 문제 하나를 본보기로 고르면, AI가 같은 레벨·영역·유형으로 <b>비슷한 문제 2개</b>를 만들어 문제은행 끝에 <b>미검수</b>로 붙입니다. 직접 풀어 정답을 확인하고 검수해야 문제집에 넣을 수 있습니다.</p>
<div class="row"><label class="f">본보기 문제<select id="model"></select></label></div>
<p class="muted" id="modelInfo"></p>
<div class="row"><button class="btn main" type="button" id="makeVar">비슷한 문제 2개 만들기</button></div>
<p class="muted">API 키가 없으면 이 기능만 쓸 수 없습니다. 문제집 만들기와 채점은 그대로 됩니다.</p>
</div>
</div>

<div id="prepMsg" aria-live="polite"></div>
<div class="row" style="margin:12px 0 8px">
<label class="f">레벨<select id="fLevel"></select></label>
<label class="f">영역<select id="fArea"></select></label>
<label class="f">검수 상태<select id="fReview"><option value="">전체</option><option>검수완료</option><option>미검수</option></select></label>
</div>
<div class="list" id="list"></div>
</section>

<section class="step noprint"><h2><span class="no">3</span>레벨 확인 문제집 만들기</h2>
<p class="muted">체크한 문항을 쉬운 레벨부터 차례로 놓습니다. 학생용 문제지에는 레벨을 표시하지 않고, 교사용 정답·판정표에만 표시합니다.</p>
<div class="row"><label class="f">문제집 제목<input type="text" id="title" value="중1 진입 수학 레벨 테스트"></label></div>
<p id="bookSum" class="muted"></p>
<div class="row"><button class="btn main" type="button" id="build">문제집 만들기</button></div>
<div id="buildMsg" aria-live="polite"></div>
</section>

<section class="step printme" id="bookOut" hidden><h2><span class="no">4</span>문제집 인쇄</h2>
<div class="two">
<div class="sheet" id="stuSheet"></div>
<div class="sheet" id="tchSheet"></div>
</div>
<div class="row noprint" style="margin-top:12px"><button class="btn" type="button" data-print="stuSheet">학생용 문제지 인쇄</button><button class="btn" type="button" data-print="tchSheet">교사용 정답·판정표 인쇄</button></div>
</section>

<section class="step noprint"><h2><span class="no">5</span>채점하고 레벨 판정하기</h2>
<div class="row">
<label class="f">문제집<select id="bookSel"></select></label>
<label class="f">학생 기호<input type="text" id="student" maxlength="12" placeholder="예: 학생A (실명 쓰지 않기)"></label>
</div>
<p class="muted" id="markSum"></p>
<div class="marks" id="marks"></div>
<label class="f" style="margin-top:10px">메모(선택)<input type="text" id="memo" placeholder="예: 분수 문제에서 시간이 오래 걸림"></label>
<div class="row" style="margin-top:10px"><button class="btn main" type="button" id="score" disabled>판정하기</button></div>
<div id="scoreMsg" aria-live="polite"></div>
<div id="scoreOut"></div>
</section>

<section class="step noprint"><h2><span class="no">6</span>오답노트 보고 인쇄하기</h2>
<p class="muted">5단계에서 X로 채점한 문항이 틀린 이유와 함께 '오답노트' 탭에 쌓입니다. 학생 기호를 고르면 오답과, 문제은행에서 고른 비슷한 문제(검수완료만)를 보여 주고, 종이 오답노트로 인쇄할 수 있습니다.</p>
<div class="row"><label class="f">학생 기호<select id="wnStudent"></select></label><button class="btn main" type="button" id="wnLoad">오답노트 보기</button></div>
<div id="wnMsg" aria-live="polite"></div>
<div id="wnOut"></div>
</section>

</div></main>
<div id="wnSheet"></div>

<footer><div class="in">커리어캐쳐 · 과외 교사용 레벨 테스트 문제집 만들기 · 내 계정에서만 작동하는 개인용 웹앱</div></footer>

<script>
(function(){
var DEMO=(typeof google==='undefined'||!google.script||!google.script.run);
var $=function(id){return document.getElementById(id)};
var S={levels:[],items:[],areas:[],booklets:[],marks:{},reasons:{}};
var WHY_LIST=['계산 실수','개념을 몰라서','문제를 잘못 읽어서','시간 부족','기타'];
var demoNotes=[];
var REVIEWED='검수완료';
var REVIEW_CHECKS=['직접 풀어 정답을 확인했다.','이 레벨·영역에 맞는 개념만 묻는다.','문장과 숫자가 학생이 읽기에 자연스럽다.'];

/* ---------- 미리보기용 예시 데이터 (시트의 예시와 같음) ---------- */
var SAMPLE_LEVELS=[
{level:'L1',name:'기초 (초3~4 수준)',desc:'네 자리 수 덧셈, 두 자리 곱셈, 분모가 같은 분수의 덧셈, 삼각형의 각, 자료 비교',pass:0.7,min:3,next:'L2 내용(초5 과정)으로 시작하고, 틀린 L1 문항의 개념을 첫 2주 안에 다시 봅니다.'},
{level:'L2',name:'초5 수준',desc:'약수와 배수, 분모가 다른 분수의 덧셈, 대응 관계, 삼각형의 넓이, 평균',pass:0.7,min:3,next:'L3 내용(초6 과정)으로 시작하고, 분수 계산 정확도를 먼저 점검합니다.'},
{level:'L3',name:'초6 수준',desc:'분수와 소수의 나눗셈, 비례배분, 원의 넓이, 비율',pass:0.7,min:3,next:'L4 내용(중1 정수와 문자식)으로 시작합니다.'},
{level:'L4',name:'중1 진입',desc:'정수의 계산, 일차방정식, 소인수분해, 식의 값',pass:0.7,min:3,next:'중1 과정 심화 또는 다음 단원 진도로 시작합니다.'}];
var SAMPLE_ITEMS=[{"id": "L1-01", "level": "L1", "area": "수와 연산", "type": "단답형", "question": "3456 + 2789를 계산하세요.", "choices": "", "answer": "6245", "explanation": "일의 자리부터 받아올림: 6+9=15, 5+8+1=14, 4+7+1=12, 3+2+1=6이므로 6245", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L1-02", "level": "L1", "area": "수와 연산", "type": "단답형", "question": "24 × 35를 계산하세요.", "choices": "", "answer": "840", "explanation": "24×30=720, 24×5=120, 720+120=840", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L1-03", "level": "L1", "area": "수와 연산", "type": "단답형", "question": "3/8 + 2/8을 계산하세요.", "choices": "", "answer": "5/8", "explanation": "분모는 그대로 두고 분자끼리 더합니다.", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L1-04", "level": "L1", "area": "도형과 측정", "type": "단답형", "question": "삼각형의 두 각이 50°, 60°일 때 나머지 한 각은 몇 도인가요?", "choices": "", "answer": "70°", "explanation": "삼각형 세 각의 합은 180°이므로 180−50−60=70", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L1-05", "level": "L1", "area": "자료와 가능성", "type": "단답형", "question": "좋아하는 과일을 조사했더니 사과 7명, 배 4명, 포도 9명, 귤 5명이었습니다. 가장 많이 고른 과일과 가장 적게 고른 과일의 학생 수 차이는 몇 명인가요?", "choices": "", "answer": "5명", "explanation": "포도 9명 − 배 4명 = 5명", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L2-01", "level": "L2", "area": "수와 연산", "type": "단답형", "question": "12와 18의 최소공배수를 구하세요.", "choices": "", "answer": "36", "explanation": "12의 배수 12, 24, 36과 18의 배수 18, 36에서 처음 같은 수는 36", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L2-02", "level": "L2", "area": "수와 연산", "type": "단답형", "question": "2/3 + 1/4을 계산하세요.", "choices": "", "answer": "11/12", "explanation": "통분하면 8/12 + 3/12 = 11/12", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L2-03", "level": "L2", "area": "변화와 관계", "type": "객관식", "question": "한 상자에 연필이 12자루씩 들어 있습니다. 상자 수를 □, 연필 수를 △라고 할 때 두 양의 관계를 바르게 나타낸 식은?", "choices": "① △ = □ + 12\n② △ = □ × 12\n③ □ = △ × 12\n④ △ = 12 − □", "answer": "②", "explanation": "상자가 하나 늘 때마다 연필이 12자루씩 늘어나므로 △ = □ × 12", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L2-04", "level": "L2", "area": "도형과 측정", "type": "단답형", "question": "밑변이 10 cm, 높이가 6 cm인 삼각형의 넓이는 몇 cm²인가요?", "choices": "", "answer": "30 cm²", "explanation": "10 × 6 ÷ 2 = 30", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L2-05", "level": "L2", "area": "자료와 가능성", "type": "단답형", "question": "4, 7, 9, 8의 평균을 구하세요.", "choices": "", "answer": "7", "explanation": "합 28을 개수 4로 나누면 7", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L3-01", "level": "L3", "area": "수와 연산", "type": "단답형", "question": "3/4 ÷ 3/8을 계산하세요.", "choices": "", "answer": "2", "explanation": "3/4 × 8/3 = 24/12 = 2", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L3-02", "level": "L3", "area": "수와 연산", "type": "단답형", "question": "2.4 ÷ 0.6을 계산하세요.", "choices": "", "answer": "4", "explanation": "두 수에 10을 곱하면 24 ÷ 6 = 4", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L3-03", "level": "L3", "area": "변화와 관계", "type": "단답형", "question": "사탕 40개를 형과 동생이 3 : 5로 나누어 가지려고 합니다. 동생은 몇 개를 가지나요?", "choices": "", "answer": "25개", "explanation": "40 × 5/8 = 25", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L3-04", "level": "L3", "area": "도형과 측정", "type": "단답형", "question": "반지름이 5 cm인 원의 넓이는 몇 cm²인가요? (원주율 3.14)", "choices": "", "answer": "78.5 cm²", "explanation": "5 × 5 × 3.14 = 78.5", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L3-05", "level": "L3", "area": "자료와 가능성", "type": "객관식", "question": "학생 200명 중 35%가 축구를 좋아합니다. 축구를 좋아하는 학생은 몇 명인가요?", "choices": "① 35명\n② 65명\n③ 70명\n④ 135명", "answer": "③", "explanation": "200 × 0.35 = 70", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L4-01", "level": "L4", "area": "수와 연산", "type": "단답형", "question": "(−3) + 7 − (−2)를 계산하세요.", "choices": "", "answer": "6", "explanation": "−3 + 7 = 4, 4 − (−2) = 4 + 2 = 6", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L4-02", "level": "L4", "area": "변화와 관계", "type": "단답형", "question": "2x + 5 = 17일 때 x의 값을 구하세요.", "choices": "", "answer": "6", "explanation": "2x = 12이므로 x = 6", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L4-03", "level": "L4", "area": "수와 연산", "type": "단답형", "question": "72를 소인수분해하세요.", "choices": "", "answer": "2³ × 3²", "explanation": "72 = 8 × 9 = 2³ × 3²", "points": 1, "source": "자작(연습용 예시)", "review": "검수완료", "reviewNote": "", "include": false}, {"id": "L4-04", "level": "L4", "area": "변화와 관계", "type": "단답형", "question": "x = −2일 때 3x² − x의 값을 구하세요.", "choices": "", "answer": "10", "explanation": "3 × (−2)² = 12, 12 − 2 = 10", "points": 1, "source": "연습용 AI 초안(오류 포함, 검수 연습용)", "review": "미검수", "reviewNote": "", "include": false}];
var AREAS=['수와 연산','변화와 관계','도형과 측정','자료와 가능성'];

/* ---------- 레벨 판정 규칙: Code.gs의 judge_와 같은 규칙 ---------- */
function judge(items,marks,levels){
 var AREA_PASS=0.7;var by={},ar={};
 items.forEach(function(it){var ok=marks[it.id]===true;
  var b=by[it.level]||(by[it.level]={n:0,right:0,total:0,got:0});b.n++;b.total+=it.points;if(ok){b.right++;b.got+=it.points}});
 var placed=null,stopped=false,note='';
 var rates=levels.map(function(l){var b=by[l.level];var rate=b&&b.total?b.got/b.total:null;var passed=rate!==null&&rate>=l.pass;
  if(!stopped){if(rate===null){stopped=true;note=l.level+' 문항이 없어 그 위 레벨은 판정하지 않았습니다.'}else if(passed)placed=l;else stopped=true}
  return {level:l.level,name:l.name,n:b?b.n:0,right:b?b.right:0,rate:rate,pass:l.pass,passed:passed}});
 var lo=levels.map(function(l){return l.level});var upto=Math.max(placed?lo.indexOf(placed.level):0,0);
 items.forEach(function(it){var k=lo.indexOf(it.level);if(k<0||k>upto)return;var a=ar[it.area]||(ar[it.area]={total:0,got:0});a.total+=it.points;if(marks[it.id]===true)a.got+=it.points});
 var weak=Object.keys(ar).filter(function(k){return ar[k].got/ar[k].total<AREA_PASS}).map(function(k){return {area:k,rate:ar[k].got/ar[k].total}});
 var wrong=[],got=0,total=0;
 items.forEach(function(it,i){total+=it.points;if(marks[it.id]===true)got+=it.points;else wrong.push(i+1)});
 return {rates:rates,placed:placed?placed.level:'',placedName:placed?placed.name:levels[0].level+' 미만',suggestion:placed?placed.next:levels[0].level+' 내용을 처음부터 다지는 것으로 시작합니다.',note:note,weak:weak,wrong:wrong,got:got,total:total};
}

/* ---------- 미리보기 모드의 가짜 서버 ---------- */
var demoBooks=[];
function demo(fn,arg){
 var it;
 if(fn==='getBank')return {levels:SAMPLE_LEVELS,items:S.items.length?S.items:JSON.parse(JSON.stringify(SAMPLE_ITEMS)),areas:AREAS,status:{used:0,limit:20,hasKey:true,model:'gemini-3.5-flash-lite'}};
 if(fn==='setInclude'){it=find(arg[0]);if(arg[1]&&it.review!==REVIEWED)throw new Error('검수를 마친 문제만 문제집에 넣을 수 있습니다: '+it.id);it.include=!!arg[1];return true}
 if(fn==='autoPick'){var short=[];S.items.forEach(function(x){x.include=false});
  S.levels.forEach(function(l){var want=Number(arg[l.level])||0;var pool=S.items.filter(function(x){return x.level===l.level&&x.review===REVIEWED});
   pool.sort(function(){return Math.random()-.5});pool.slice(0,want).forEach(function(x){x.include=true});if(pool.length<want)short.push(l.level+' '+pool.length+'/'+want)});
  return {items:S.items,short:short}}
 if(fn==='reviewItem'){it=find(arg[0]);it.answer=arg[1];it.explanation=arg[2];it.review=REVIEWED;it.reviewNote=arg[3];return it}
 if(fn==='generateVariants'){it=find(arg);var n=S.items.filter(function(x){return x.id.indexOf(it.id+'-V')===0}).length;var out=[];
  for(var k=0;k<2;k++){n++;out.push({id:it.id+'-V'+n,level:it.level,area:it.area,type:it.type,question:'[미리보기 예시 초안] '+it.question.replace(/\d+/g,function(d){return String(Number(d)+k+1)}),choices:it.choices,answer:'(직접 풀어 확인)',explanation:'미리보기에서는 실제 AI를 부르지 않습니다. 실제 웹앱에서는 AI가 정답과 해설 초안을 적습니다.',points:it.points,source:'AI 변형 초안(본보기 '+it.id+')',review:'미검수',reviewNote:'',include:false})}
  S.items=S.items.concat(out);return out}
 if(fn==='buildBooklet'){var lo=S.levels.map(function(l){return l.level});
  var items=S.items.filter(function(x){return x.include&&x.review===REVIEWED}).sort(function(a,b){return (lo.indexOf(a.level)-lo.indexOf(b.level))||(AREAS.indexOf(a.area)-AREAS.indexOf(b.area))||(a.id<b.id?-1:1)});
  if(!items.length)throw new Error('포함 체크한 검수완료 문항이 없습니다.');
  var b={id:'LT-미리보기-'+(demoBooks.length+1),created:'미리보기',title:arg,items:items.map(function(x){return {id:x.id,level:x.level,area:x.area,type:x.type,question:x.question,choices:x.choices,answer:x.answer,explanation:x.explanation,points:x.points}})};
  demoBooks.unshift(b);return b}
 if(fn==='getBooklets')return demoBooks;
 if(fn==='scoreTest'){var bk=demoBooks.filter(function(x){return x.id===arg[0]})[0];var r=judge(bk.items,arg[2],S.levels);r.bookId=bk.id;r.student=arg[1];
  var rs=arg[4]||{};r.noted=0;bk.items.forEach(function(x){if(arg[2][x.id]===false){r.noted++;var q=rs[x.id]||{};demoNotes.push({time:'미리보기',student:arg[1],bookId:bk.id,id:x.id,level:x.level,area:x.area,question:x.question,answer:x.answer,why:q.why||'미기록',note:q.note||''})}});return r}
 if(fn==='getWrongNotes'){var sts=[];demoNotes.forEach(function(n){if(sts.indexOf(n.student)<0)sts.push(n.student)});if(!arg)return {students:sts,notes:[],byWhy:{}};
  var ns=demoNotes.filter(function(n){return n.student===arg}).slice().reverse().map(function(n){return JSON.parse(JSON.stringify(n))});var seen={},used={},by={};
  ns.forEach(function(n){seen[n.id]=true;var b=demoBooks.filter(function(x){return x.id===n.bookId})[0];(b?b.items:[]).forEach(function(x){seen[x.id]=true});by[n.why]=(by[n.why]||0)+1});
  var lo=S.levels.map(function(l){return l.level});
  ns.forEach(function(n){var k=lo.indexOf(n.level);var pool=S.items.filter(function(x){return x.review===REVIEWED&&!seen[x.id]&&!used[x.id]&&x.area===n.area});
   var pick=pool.filter(function(x){return x.level===n.level}).slice(0,2).map(function(x){return {item:x,why:'같은 레벨·영역'}});
   if(k>0)pool.filter(function(x){return x.level===lo[k-1]}).slice(0,2-pick.length).forEach(function(x){pick.push({item:x,why:'한 단계 아래 레벨, 같은 영역'})});
   pick.forEach(function(p){used[p.item.id]=true});n.recs=pick.map(function(p){var x=p.item;return {id:x.id,level:x.level,area:x.area,question:x.question,choices:x.choices,answer:x.answer,explanation:x.explanation,why:p.why}})});
  return {students:sts,student:arg,notes:ns,byWhy:by}}
}
function call(fn,arg,ok,fail){
 if(DEMO){setTimeout(function(){try{ok(demo(fn,arg))}catch(e){fail(e)}},300);return}
 google.script.run.withSuccessHandler(ok).withFailureHandler(fail)[fn](arg);
}

/* ---------- 도우미 ---------- */
function el(tag,props,kids){var e=document.createElement(tag);if(props)Object.keys(props).forEach(function(k){if(k==='text')e.textContent=props[k];else if(k==='cls')e.className=props[k];else if(k==='on')Object.keys(props.on).forEach(function(ev){e.addEventListener(ev,props.on[ev])});else e.setAttribute(k,props[k])});
 (kids||[]).forEach(function(c){if(c!=null)e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}
function msg(box,cls,text,spin){box.innerHTML='';var d=el('div',{cls:'msg '+cls});if(spin)d.appendChild(el('span',{cls:'spin'}));d.appendChild(document.createTextNode(text));box.appendChild(d)}
function errText(e){return (e&&e.message)||String(e)}
function find(id){return S.items.filter(function(x){return x.id===id})[0]}
function pct(r){return r===null||r===undefined?'-':Math.round(r*100)+'%'}
function opts(sel,vals,first){sel.innerHTML='';if(first!=null)sel.appendChild(el('option',{value:''},[first]));vals.forEach(function(v){sel.appendChild(el('option',{value:v},[v]))})}

/* ---------- 1. 현황 ---------- */
function renderCover(){
 var t=$('cover');t.innerHTML='';
 var head=el('tr',null,[el('th',{text:'레벨'}),el('th',{text:'수준'}),el('th',{cls:'c',text:'통과 기준'})]);
 S.areas.forEach(function(a){head.appendChild(el('th',{cls:'c',text:a}))});head.appendChild(el('th',{cls:'c',text:'합계'}));t.appendChild(head);
 var warn=$('warn');warn.innerHTML='';
 S.levels.forEach(function(l){
  var tr=el('tr',null,[el('td',null,[el('b',{text:l.level})]),el('td',{text:l.name}),el('td',{cls:'c',text:pct(l.pass)+' · 최소 '+l.min+'문항'})]);
  var selAll=0,doneAll=0;
  S.areas.forEach(function(a){var done=S.items.filter(function(x){return x.level===l.level&&x.area===a&&x.review===REVIEWED});var sel=done.filter(function(x){return x.include});selAll+=sel.length;doneAll+=done.length;
   tr.appendChild(el('td',{cls:'c',text:sel.length+' / '+done.length}))});
  tr.appendChild(el('td',{cls:'c'+(selAll<l.min?' cell-low':''),text:selAll+' / '+doneAll}));t.appendChild(tr);
  if(selAll<l.min)warn.appendChild(el('li',{text:l.level+': '+selAll+'문항을 골랐습니다. 판정하려면 최소 '+l.min+'문항이 필요합니다.'+(doneAll<l.min?' 검수완료 문항이 모자라니 미검수 문항을 검수하거나 본보기로 새로 만드세요.':'')}));
 });
 var drafts=S.items.filter(function(x){return x.review!==REVIEWED}).length;
 if(drafts)warn.appendChild(el('li',{text:'미검수 문항이 '+drafts+'개 있습니다. 검수하기 전에는 문제집에 넣을 수 없습니다.'}));
 if(!warn.children.length)warn.appendChild(el('li',{cls:'okline',text:'모든 레벨이 최소 문항 수를 채웠습니다. 문제집을 만들 수 있습니다.'}));
 var n=S.items.filter(function(x){return x.include}).length;
 $('bookSum').textContent='지금 고른 문항: '+n+'개 ('+S.levels.map(function(l){return l.level+' '+S.items.filter(function(x){return x.include&&x.level===l.level}).length}).join(' · ')+')';
}

/* ---------- 2. 문제 목록 ---------- */
function renderCounts(){var box=$('counts');box.innerHTML='';
 S.levels.forEach(function(l){box.appendChild(el('label',null,[l.level,el('input',{type:'number',min:'0',max:'20',value:String(l.min),'data-lv':l.level,'aria-label':l.level+' 문항 수'})]))})}
function renderModelSel(){var sel=$('model');var cur=sel.value;sel.innerHTML='';
 S.items.filter(function(x){return x.review===REVIEWED}).forEach(function(x){sel.appendChild(el('option',{value:x.id},[x.id+' · '+x.level+' · '+x.area+' · '+x.question.slice(0,28)+(x.question.length>28?'…':'')]))});
 if(cur&&find(cur))sel.value=cur;showModelInfo()}
function showModelInfo(){var it=find($('model').value);$('modelInfo').textContent=it?('정답: '+it.answer+' / 해설: '+it.explanation):''}
function renderFilters(){opts($('fLevel'),S.levels.map(function(l){return l.level}),'전체');opts($('fArea'),S.areas,'전체')}
function renderList(){
 var box=$('list');box.innerHTML='';
 var fl=$('fLevel').value,fa=$('fArea').value,fr=$('fReview').value;
 var shown=S.items.filter(function(x){return (!fl||x.level===fl)&&(!fa||x.area===fa)&&(!fr||x.review===fr)});
 if(!shown.length){box.appendChild(el('p',{cls:'muted',text:'조건에 맞는 문항이 없습니다.'}));return}
 shown.forEach(function(x){box.appendChild(card(x))});
}
function card(x){
 var done=x.review===REVIEWED;
 var cb=el('input',{type:'checkbox','aria-label':x.id+' 문제집에 포함'});cb.checked=!!x.include;cb.disabled=!done;
 cb.addEventListener('change',function(){var v=cb.checked;cb.disabled=true;
  call('setInclude',[x.id,v],function(){x.include=v;cb.disabled=false;art.classList.toggle('on',v);renderCover()},function(e){cb.checked=!v;cb.disabled=false;msg($('prepMsg'),'err',errText(e))})});
 var art=el('article',{cls:'q'+(x.include?' on':'')+(done?'':' draft')},[
  el('div',{cls:'top'},[el('label',{cls:'inc'},[cb,'포함']),el('div',{style:'flex:1'},[
   el('div',{cls:'meta'},[el('span',{cls:'tag lv',text:x.level}),x.id,'· '+x.area,'· '+x.type,'· 배점 '+x.points,el('span',{cls:'tag '+(done?'ok':'no'),text:x.review||'미검수'})]),
   el('p',{cls:'qt',text:x.question}),x.choices?el('p',{cls:'ch',text:x.choices}):null,
   el('details',null,[el('summary',{text:'정답·해설·출처 보기'}),el('div',null,[el('b',{text:'정답 '}),x.answer]),el('div',null,[el('b',{text:'해설 '}),x.explanation]),el('div',{cls:'muted',text:'출처: '+(x.source||'-')+(x.reviewNote?' / 검수 메모: '+x.reviewNote:'')})])
  ])])]);
 if(!done)art.appendChild(reviewBox(x));
 return art;
}
function reviewBox(x){
 var ans=el('input',{type:'text',value:x.answer||''}),exp=el('textarea',{rows:'2'});exp.value=x.explanation||'';
 var note=el('input',{type:'text',placeholder:'고친 곳과 이유 한 줄. 예: 정답 10을 14로 고침, −x에서 부호 실수'});
 var ul=el('ul',{cls:'checks'});REVIEW_CHECKS.forEach(function(c){ul.appendChild(el('li',null,[el('label',null,[el('input',{type:'checkbox'}),c])]))});
 var btn=el('button',{cls:'btn main',type:'button',text:'검수 완료'});btn.disabled=true;
 ul.addEventListener('change',function(){btn.disabled=![].every.call(ul.querySelectorAll('input'),function(i){return i.checked})});
 var out=el('div');
 btn.addEventListener('click',function(){btn.disabled=true;
  call('reviewItem',[x.id,ans.value,exp.value,note.value],function(it){Object.assign(x,it);renderAll();msg($('prepMsg'),'ok',x.id+' 검수를 마쳤습니다. 이제 문제집에 넣을 수 있습니다.')},function(e){btn.disabled=false;msg(out,'err',errText(e))})});
 return el('div',{cls:'rev'},[el('b',{text:'검수하기: 직접 풀어 본 뒤 정답과 해설을 고치세요.'}),el('label',{cls:'f'},['정답',ans]),el('label',{cls:'f'},['해설',exp]),ul,el('label',{cls:'f'},['검수 메모',note]),el('div',{cls:'row'},[btn]),out]);
}

/* ---------- 4. 문제집 출력 ---------- */
function renderBooklet(b){
 var stu=$('stuSheet'),tch=$('tchSheet');stu.innerHTML='';tch.innerHTML='';
 var ol=el('ol');b.items.forEach(function(x){ol.appendChild(el('li',null,[el('div',{cls:'qt',text:x.question}),x.choices?el('div',{cls:'ch',text:x.choices}):null,el('span',{cls:'space'})]))});
 stu.appendChild(el('h3',{text:b.title}));stu.appendChild(el('div',{cls:'who'},[el('span',{text:'학생: __________'}),el('span',{text:'날짜: __________'})]));
 stu.appendChild(el('p',{cls:'muted',text:'모르는 문제는 비워 두세요. 계산은 문제 옆에 써도 됩니다.'}));stu.appendChild(ol);
 tch.appendChild(el('h3',{text:b.title+' · 교사용 정답·판정표'}));tch.appendChild(el('p',{cls:'muted',text:'문제집 ID '+b.id+' · '+b.created}));
 var t=el('table',null,[el('tr',null,['번호','정답','레벨','영역','배점'].map(function(h){return el('th',{text:h})}))]);
 b.items.forEach(function(x,i){t.appendChild(el('tr',null,[el('td',{cls:'c',text:String(i+1)}),el('td',null,[el('b',{text:x.answer}),el('div',{cls:'muted',text:x.explanation})]),el('td',{cls:'c',text:x.level}),el('td',{text:x.area}),el('td',{cls:'c',text:String(x.points)})]))});
 tch.appendChild(el('div',{cls:'tbl'},[t]));
 var j=el('table',null,[el('tr',null,['레벨','문항 수','통과 기준'].map(function(h){return el('th',{text:h})}))]);
 S.levels.forEach(function(l){j.appendChild(el('tr',null,[el('td',{text:l.level+' '+l.name}),el('td',{cls:'c',text:String(b.items.filter(function(x){return x.level===l.level}).length)}),el('td',{cls:'c',text:pct(l.pass)})]))});
 tch.appendChild(el('h3',{text:'판정 기준',style:'margin-top:14px;font-size:17px'}));tch.appendChild(j);
 tch.appendChild(el('p',{cls:'muted',text:'쉬운 레벨부터 차례로 보며 정답률이 통과 기준 이상이면 다음 레벨로 올라갑니다. 처음 통과하지 못한 레벨에서 멈추고, 마지막으로 통과한 레벨을 시작 레벨로 봅니다. 시작 레벨까지의 문항에서 영역 정답률이 70% 미만이면 보완할 영역으로 표시합니다.'}));
 $('bookOut').hidden=false;
}

/* ---------- 5. 채점 ---------- */
function renderBookSel(sel){var s=$('bookSel');s.innerHTML='';
 if(!S.booklets.length){s.appendChild(el('option',{value:''},['저장된 문제집이 없습니다']));renderMarks();return}
 S.booklets.forEach(function(b){s.appendChild(el('option',{value:b.id},[b.title+' · '+b.items.length+'문항 · '+b.id]))});
 if(sel)s.value=sel;renderMarks()}
function curBook(){var id=$('bookSel').value;return S.booklets.filter(function(b){return b.id===id})[0]}
function renderMarks(){
 var box=$('marks');box.innerHTML='';S.marks={};S.reasons={};$('scoreOut').innerHTML='';$('scoreMsg').innerHTML='';
 var b=curBook();if(!b){updateMarkSum();return}
 b.items.forEach(function(x,i){
  var o=el('button',{type:'button',cls:'o','aria-pressed':'false','aria-label':(i+1)+'번 맞음',text:'O'}),xx=el('button',{type:'button',cls:'x','aria-pressed':'false','aria-label':(i+1)+'번 틀림',text:'X'});
  var why=el('select',{'aria-label':(i+1)+'번 틀린 이유'});opts(why,WHY_LIST,'틀린 이유 고르기');
  var note=el('input',{type:'text',maxlength:'200','aria-label':(i+1)+'번 메모',placeholder:'메모(선택) 예: 부호를 빠뜨림'});
  var wrap=el('div',{cls:'why'},[why,note]);wrap.hidden=true;
  function keep(){S.reasons[x.id]={why:why.value,note:note.value}}
  why.addEventListener('change',keep);note.addEventListener('input',keep);
  function set(v){S.marks[x.id]=v;o.setAttribute('aria-pressed',String(v===true));xx.setAttribute('aria-pressed',String(v===false));wrap.hidden=(v!==false);if(v===false)keep();else delete S.reasons[x.id];updateMarkSum()}
  o.addEventListener('click',function(){set(true)});xx.addEventListener('click',function(){set(false)});
  box.appendChild(el('div',{cls:'mk'},[el('span',{cls:'n',text:(i+1)+'번'}),el('span',{cls:'s',text:x.level+' · 정답 '+x.answer+' · '+x.question}),el('div',{cls:'ox'},[o,xx]),wrap]))});
 updateMarkSum()}
function updateMarkSum(){var b=curBook();var n=b?b.items.length:0;var m=Object.keys(S.marks).length;
 $('markSum').textContent=b?('채점 '+m+' / '+n+'문항. 학생이 비워 둔 문항은 X로 표시합니다.'):'문제집을 먼저 만드세요.';$('score').disabled=!(b&&m===n)}
function renderResult(r){
 var out=$('scoreOut');out.innerHTML='';
 var t=el('table',null,[el('tr',null,['레벨','맞힌 문항','정답률','통과 기준',''].map(function(h){return el('th',{text:h})}))]);
 r.rates.forEach(function(x){var w=x.rate===null?0:Math.round(x.rate*100);
  t.appendChild(el('tr',null,[el('td',{text:x.level+' '+x.name}),el('td',{cls:'c',text:x.n?x.right+' / '+x.n:'-'}),el('td',{style:'min-width:140px'},[el('div',{cls:'bar'},[el('i',{cls:x.passed?'pass':'',style:'width:'+w+'%'})]),pct(x.rate)]),el('td',{cls:'c',text:pct(x.pass)}),el('td',{cls:'c',text:x.n?(x.passed?'통과':'미통과'):'문항 없음'})]))});
 out.appendChild(el('div',{cls:'result'},[
  el('p',{cls:'muted',text:r.student+' · 총점 '+r.got+' / '+r.total}),
  el('p',{cls:'big',text:'시작 레벨: '+(r.placed?r.placed+' '+r.placedName:r.placedName)}),
  el('p',null,[el('b',{text:'수업 제안 '}),r.suggestion]),
  r.note?el('p',{cls:'muted',text:r.note}):null,
  el('div',{cls:'tbl'},[t]),
  el('p',null,[el('b',{text:'보완할 영역(시작 레벨까지) '}),r.weak.length?r.weak.map(function(w){return w.area+' '+pct(w.rate)}).join(', '):'없음']),
  el('p',null,[el('b',{text:'틀린 문항 번호 '}),r.wrong.length?r.wrong.join(', '):'없음'])
 ]));
}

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
function wnData(d){return d.notes.map(function(n){return {meta:n.level+' · '+n.area+' · '+n.id,why:n.why,note:n.note,question:n.question,answer:n.answer,explanation:n.explanation,recs:n.recs||[]}})}

/* ---------- 오답노트 ---------- */
function loadStudents(sel){call('getWrongNotes','',function(d){var s=$('wnStudent');opts(s,d.students||[],(d.students||[]).length?null:'아직 오답 기록이 없습니다');if(sel&&(d.students||[]).indexOf(sel)>=0)s.value=sel},function(){})}
function renderNotes(d){var out=$('wnOut');out.innerHTML='';
 if(!d.notes.length){out.appendChild(el('p',{cls:'muted',text:'이 학생의 오답 기록이 없습니다.'}));return}
 out.appendChild(el('p',null,[el('b',{text:d.student+' · 오답 '+d.notes.length+'개 '})]));
 out.appendChild(el('div',{cls:'chips'},Object.keys(d.byWhy).map(function(k){return el('span',{cls:'chip',text:k+' '+d.byWhy[k]})})));
 out.appendChild(wnButtons(function(){wnPrint('solve','오답노트','학생 기호: '+d.student,wnData(d))},function(){wnPrint('answer','오답노트',d.student+' · 교사용',wnData(d))},'이 학생의 오답 '+d.notes.length+'개와 추천 문제를 종이로 뽑습니다. 다시 풀기용에는 정답이 나오지 않습니다.'));
 var list=el('div',{cls:'list'});
 d.notes.forEach(function(n){
  var rec;
  if(n.recs&&n.recs.length){rec=el('div',{cls:'rec'},[el('b',{text:'비슷한 문제 추천'}),el('ol',null,n.recs.map(function(r){return el('li',null,[
   el('div',{cls:'meta'},[el('span',{cls:'tag lv',text:r.level}),el('span',{cls:'tag',text:r.area}),el('span',{text:r.id+' · '+r.why})]),
   el('p',{cls:'qt',text:r.question}),r.choices?el('p',{cls:'ch',text:r.choices}):null,
   el('details',null,[el('summary',{text:'정답·해설'}),el('p',{text:'정답: '+r.answer}),el('p',{cls:'muted',text:r.explanation})])])}))])}
  else rec=el('p',{cls:'muted',text:'문제은행에 추천할 검수완료 문항이 없습니다. 2단계의 "내 문제를 본보기로 새로 만들기"로 '+n.id+'와 비슷한 문제를 만들어 검수해 보세요.'});
  list.appendChild(el('div',{cls:'wn'},[
   el('div',{cls:'meta'},[el('span',{cls:'tag lv',text:n.level}),el('span',{cls:'tag',text:n.area}),el('span',{cls:'tag no',text:n.why}),el('span',{text:n.id+' · '+n.time})]),
   el('p',{cls:'qt',text:n.question}),el('p',{cls:'muted',text:'정답 '+n.answer+(n.note?' · 메모: '+n.note:'')}),rec]))});
 out.appendChild(list)}
$('wnLoad').addEventListener('click',function(){var st=$('wnStudent').value;if(!st){msg($('wnMsg'),'err','오답 기록이 있는 학생이 없습니다. 5단계에서 먼저 채점하세요.');return}
 msg($('wnMsg'),'info','오답노트를 읽는 중입니다.',true);
 call('getWrongNotes',st,function(d){$('wnMsg').innerHTML='';renderNotes(d)},function(e){msg($('wnMsg'),'err',errText(e))})});

/* ---------- 이벤트 ---------- */
function renderAll(){renderCover();renderList();renderModelSel()}
function load(cb){call('getBank',null,function(d){S.levels=d.levels;S.items=d.items;S.areas=d.areas||AREAS;status(d.status);renderCounts();renderFilters();renderAll();if(cb)cb()},function(e){msg($('prepMsg'),'err',errText(e))})}
function status(s){var b=$('status');b.innerHTML='';
 [[s.hasKey?'AI 변형 사용 가능':'AI 변형 꺼짐(키 없음)',!s.hasKey],['오늘 AI 생성 '+s.used+' / '+s.limit+'회',s.used>=s.limit],['모델 '+s.model,false]].forEach(function(p){b.appendChild(el('span',{cls:'pill'+(p[1]?' bad':''),text:p[0]}))})}
function selectTab(pick){$('tabPick').setAttribute('aria-selected',String(pick));$('tabMake').setAttribute('aria-selected',String(!pick));$('pnlPick').hidden=!pick;$('pnlMake').hidden=pick;$('prepMsg').innerHTML=''}
$('tabPick').addEventListener('click',function(){selectTab(true)});
$('tabMake').addEventListener('click',function(){selectTab(false)});
['fLevel','fArea','fReview'].forEach(function(id){$(id).addEventListener('change',renderList)});
$('model').addEventListener('change',showModelInfo);
$('autoPick').addEventListener('click',function(){var counts={};[].forEach.call($('counts').querySelectorAll('input'),function(i){counts[i.getAttribute('data-lv')]=Number(i.value)||0});
 $('autoPick').disabled=true;msg($('prepMsg'),'info','레벨별로 고르는 중입니다.',true);
 call('autoPick',counts,function(r){$('autoPick').disabled=false;S.items=r.items;renderAll();
  msg($('prepMsg'),r.short.length?'err':'ok',r.short.length?'검수완료 문항이 모자란 레벨이 있습니다: '+r.short.join(', ')+'. 있는 만큼만 골랐습니다.':'레벨별로 골랐습니다. 목록에서 바꾸고 싶은 문항은 직접 체크를 바꾸세요.')},
  function(e){$('autoPick').disabled=false;msg($('prepMsg'),'err',errText(e))})});
$('clearPick').addEventListener('click',function(){var counts={};S.levels.forEach(function(l){counts[l.level]=0});
 call('autoPick',counts,function(r){S.items=r.items;renderAll();msg($('prepMsg'),'ok','포함 체크를 모두 해제했습니다.')},function(e){msg($('prepMsg'),'err',errText(e))})});
$('reload').addEventListener('click',function(){msg($('prepMsg'),'info','시트에서 다시 읽는 중입니다.',true);load(function(){msg($('prepMsg'),'ok','시트의 최신 내용을 읽었습니다.')})});
$('makeVar').addEventListener('click',function(){var id=$('model').value;if(!id)return;$('makeVar').disabled=true;msg($('prepMsg'),'info','비슷한 문제를 만드는 중입니다. 10~30초쯤 걸릴 수 있어요.',true);
 call('generateVariants',id,function(newItems){$('makeVar').disabled=false;if(!DEMO)S.items=S.items.concat(newItems);
  $('fLevel').value='';$('fArea').value='';$('fReview').value='미검수';renderAll();
  msg($('prepMsg'),'ok',newItems.map(function(x){return x.id}).join(', ')+'을(를) 미검수로 추가했습니다. 아래에서 직접 풀어 보고 검수하세요.');load()},
  function(e){$('makeVar').disabled=false;msg($('prepMsg'),'err',errText(e))})});
$('build').addEventListener('click',function(){$('build').disabled=true;msg($('buildMsg'),'info','문제집을 만드는 중입니다.',true);
 call('buildBooklet',$('title').value,function(b){$('build').disabled=false;msg($('buildMsg'),'ok','문제집 '+b.id+'을(를) 만들어 '+(DEMO?'미리보기에 보관했습니다.':"'문제집' 탭에 저장했습니다.")+' 아래에서 인쇄하고, 5단계에서 채점하세요.');
  renderBooklet(b);S.booklets=[b].concat(S.booklets.filter(function(x){return x.id!==b.id}));renderBookSel(b.id)},
  function(e){$('build').disabled=false;msg($('buildMsg'),'err',errText(e))})});
$('bookSel').addEventListener('change',renderMarks);
$('score').addEventListener('click',function(){var b=curBook();if(!b)return;var st=$('student').value.trim();
 if(!st){msg($('scoreMsg'),'err','학생 기호를 적어 주세요. 예: 학생A');return}
 $('score').disabled=true;msg($('scoreMsg'),'info','판정하는 중입니다.',true);
 call('scoreTest',[b.id,st,S.marks,$('memo').value,S.reasons],function(r){$('score').disabled=false;var wn=r.noted?' 틀린 '+r.noted+'문항은 오답노트에 적었습니다.':'';msg($('scoreMsg'),'ok',(DEMO?'미리보기에서는 시트에 저장하지 않습니다. 실제 웹앱에서는 채점 결과 탭에 한 줄로 저장됩니다.':"'채점 결과' 탭에 저장했습니다.")+wn);renderResult(r);loadStudents(st)},
  function(e){$('score').disabled=false;msg($('scoreMsg'),'err',errText(e))})});
document.addEventListener('click',function(e){var b=e.target.closest('[data-print]');if(!b)return;['stuSheet','tchSheet'].forEach(function(id){$(id).classList.toggle('pick',id===b.dataset.print)});window.print()});

if(DEMO)$('demoBar').hidden=false;
load();
call('getBooklets',null,function(list){S.booklets=list||[];renderBookSel()},function(){renderBookSel()});
loadStudents();
})();
</script>
</body>
</html>
```
