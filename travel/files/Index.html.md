# Index.html: AI Travel Planner 화면 코드

- 자료: AI활용 여행콘텐츠 기획실무 2회기 실습 파일, 커리어캐쳐 안은경
- 파일 이름: Index.html (편집기에서는 이름을 Index로 입력)
- 붙여 넣는 곳: Apps Script 편집기에서 [+] → [HTML]로 새로 만든 Index 파일
- 쓰는 단계: 2회기 실습 3-4
- 표기 기준
  - [따라 하기]: 그대로 하면 되는 순서
  - [알아 두기]: 코드를 이해하는 데 도움이 되는 설명
  - [확인 필요]: 내 계정이나 시기에 따라 달라질 수 있는 것

---

## 1. 이 파일이 하는 일

[알아 두기]

| 화면 부분 | 하는 일 |
|---|---|
| 입력 카드 | 여행지, 출발일, 도착일, 여행 테마 & 스타일을 받는다 |
| [AI 맞춤 일정 생성하기] | Code.gs의 generateTravelPlan을 불러 일정을 받는다 |
| [구글 플라이트 검색] | 여행지와 날짜를 넣은 구글 플라이트 검색 화면을 새 창으로 연다 |
| 결과 카드 | Day별 일정을 시간 순서로 보여 준다. 일정마다 [지도 보기]가 있다 |
| [구글 캘린더에 등록] | Code.gs의 addToCalendar를 불러 캘린더에 일정을 넣는다 |

정리하면 Index.html은 "어떻게 보여 줄 것인가(화면)"를 맡는다. PC와 휴대폰 화면 모두에 맞춰져 있다.

---

## 2. 붙여 넣는 방법

[따라 하기]

1. 편집기 왼쪽 "파일" 옆 **[+]**를 누른다.
2. **[HTML]**을 고른다.
3. 파일 이름에 `Index`를 입력하고 Enter를 누른다. 확장자 .html은 자동으로 붙는다.
4. 새 파일에 들어 있는 기본 내용을 모두 지운다.
5. 아래 3장의 코드 상자 안 내용을 처음부터 끝까지 복사해 붙여 넣는다. (맨 윗줄 ```html 과 맨 아랫줄 ``` 은 빼고)
6. **[저장]**을 누른다.

[알아 두기] 파일 이름은 Code.gs의 `createHtmlOutputFromFile('Index')`와 대소문자까지 같아야 한다. index, Index.html.html처럼 되면 웹앱이 열리지 않는다.

---

## 3. 코드

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<base target="_top">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI Travel Planner</title>
<style>
  :root { --primary-color: #6366f1; --primary-hover: #4f46e5; --ink: #1e293b; --mute: #64748b; --line: #e2e8f0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif; color: var(--ink); background: #0f172a; line-height: 1.6; }
  .hero { padding: 48px 20px 120px; text-align: center; color: #fff;
    background: linear-gradient(180deg, rgba(15,23,42,.25), rgba(15,23,42,.95)), linear-gradient(135deg, #4c1d95, #1e3a8a 60%, #0f172a); }
  .hero h1 { margin: 0 0 6px; font-size: clamp(26px, 5vw, 40px); }
  .hero p { margin: 0; opacity: .85; }
  main { max-width: 880px; margin: -88px auto 48px; padding: 0 16px; }
  .card { background: #fff; border-radius: 20px; padding: 24px; box-shadow: 0 12px 32px rgba(0,0,0,.25); margin-bottom: 20px; }
  .grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 14px; }
  label { display: block; font-size: 14px; font-weight: 700; }
  input { width: 100%; margin-top: 6px; padding: 11px 12px; font: inherit; border: 1px solid var(--line); border-radius: 10px; background: #f8fafc; }
  .row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
  button { font: inherit; font-weight: 700; padding: 12px 18px; border-radius: 12px; border: 1px solid var(--line); background: #fff; cursor: pointer; }
  #go { flex: 1 1 260px; background: var(--primary-color); border-color: var(--primary-color); color: #fff; }
  #go:hover { background: var(--primary-hover); }
  button:disabled { opacity: .55; cursor: wait; }
  #msg { margin-top: 12px; font-size: 14px; }
  .err { color: #dc2626; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; }
  .top small { color: var(--mute); }
  .top h2 { margin: 2px 0 0; font-size: 24px; }
  #cal { background: #15803d; border-color: #15803d; color: #fff; border-radius: 999px; }
  .day { margin-top: 22px; }
  .day h3 { display: inline-block; margin: 0 0 10px; padding: 4px 12px; border-radius: 999px; background: #eef2ff; color: #4338ca; font-size: 14px; }
  .ev { position: relative; margin: 0 0 12px 22px; padding: 14px 16px; border: 1px solid var(--line); border-radius: 14px; }
  .ev::before { content: ""; position: absolute; left: -22px; top: 18px; width: 12px; height: 12px; border-radius: 50%; border: 3px solid var(--primary-color); background: #fff; }
  .ev .time { font-size: 12px; font-weight: 700; color: #4338ca; }
  .ev b { display: block; }
  .ev p { margin: 2px 0; color: #475569; font-size: 14px; }
  .ev .loc { font-size: 13px; color: var(--mute); }
  .ev a { position: absolute; right: 14px; top: 12px; font-size: 12px; color: #2563eb; border: 1px solid #bfdbfe; border-radius: 999px; padding: 2px 10px; text-decoration: none; }
  @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } .ev a { position: static; display: inline-block; margin-top: 6px; } }
</style>
</head>
<body>
<header class="hero">
  <h1>AI Travel Planner</h1>
  <p>Gemini AI가 여행 일정 초안을 설계해 드립니다.</p>
</header>
<main>
  <section class="card">
    <div class="grid">
      <label>여행지<input id="destination" placeholder="예: 파리, 시즈오카, 도쿄"></label>
      <label>출발일<input id="startDate" type="date"></label>
      <label>도착일<input id="endDate" type="date"></label>
    </div>
    <label style="margin-top:14px">여행 테마 &amp; 스타일<input id="style" placeholder="예: 명소 탐방, 온천 휴양, 미식 중심"></label>
    <div class="row">
      <button id="go" onclick="makePlan()">AI 맞춤 일정 생성하기</button>
      <button onclick="openFlights()">구글 플라이트 검색</button>
    </div>
    <div id="msg" role="status"></div>
  </section>
  <section id="result"></section>
</main>
<script>
  let currentPlan = null;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  function say(text, isError) { $('msg').textContent = text; $('msg').className = isError ? 'err' : ''; }

  function makePlan() {
    const d = $('destination').value.trim(), s = $('startDate').value, e = $('endDate').value, st = $('style').value.trim();
    if (!d || !s || !e) { say('여행지, 출발일, 도착일을 모두 입력해 주세요.', true); return; }
    $('go').disabled = true; say('일정을 만드는 중입니다. 10~40초 정도 걸릴 수 있어요.');
    google.script.run
      .withSuccessHandler((plan) => { currentPlan = plan; render(plan); $('go').disabled = false; say('완료! "(확인 필요)" 표시는 직접 확인해 주세요.'); })
      .withFailureHandler((err) => { $('go').disabled = false; say(err.message, true); })
      .generateTravelPlan(d, s, e, st);
  }

  function render(plan) {
    let html = '<div class="card"><div class="top"><div><small>AI 플래너 추천 일정</small><h2>' + esc(plan.tripTitle) + '</h2></div>' +
      '<button id="cal" onclick="saveCalendar()">구글 캘린더에 등록</button></div><p>' + esc(plan.summary) + '</p>';
    (plan.itinerary || []).forEach((day) => {
      html += '<div class="day"><h3>Day ' + esc(day.day) + ' · ' + esc(day.date) + ' · ' + esc(day.theme) + '</h3>';
      (day.events || []).forEach((ev) => {
        const q = encodeURIComponent((ev.location || ev.title || '') + ' ' + $('destination').value.trim());
        html += '<div class="ev"><span class="time">' + esc(ev.time) + '</span><b>' + esc(ev.title) + '</b><p>' + esc(ev.description) + '</p>' +
          '<span class="loc">' + esc(ev.location) + '</span>' +
          '<a target="_blank" href="https://www.google.com/maps/search/?api=1&query=' + q + '">지도 보기</a></div>';
      });
      html += '</div>';
    });
    $('result').innerHTML = html + '</div>';
  }

  function openFlights() {
    const d = $('destination').value.trim();
    if (!d) { say('여행지를 먼저 입력해 주세요.', true); return; }
    const q = 'Flights from Seoul to ' + d + ($('startDate').value ? ' on ' + $('startDate').value : '') + ($('endDate').value ? ' returning ' + $('endDate').value : '');
    window.open('https://www.google.com/travel/flights?q=' + encodeURIComponent(q), '_blank');
  }

  function saveCalendar() {
    if (!currentPlan) return;
    $('cal').disabled = true; say('구글 캘린더에 등록하는 중입니다.');
    google.script.run
      .withSuccessHandler((r) => { say('"' + r.calendarName + '" 캘린더에 일정 ' + r.count + '개를 등록했습니다. 구글 캘린더에서 확인해 보세요.'); })
      .withFailureHandler((err) => { $('cal').disabled = false; say(err.message, true); })
      .addToCalendar(currentPlan, $('startDate').value);
  }
</script>
</body>
</html>
```

---

## 4. 확인할 것

| 순서 | 확인할 것 | 안 될 때 |
|---|---|---|
| 1 | 왼쪽 파일 목록에 Code.gs와 Index.html 두 개가 보이는가 | 실습 3-4를 다시 한다 |
| 2 | 배포한 웹앱 주소를 열면 "AI Travel Planner" 화면이 나오는가 | 사이트 3-9 "이럴 땐 이렇게"를 본다 |
| 3 | 코드를 고친 뒤 화면에 반영이 안 되는가 | [배포] → [배포 관리] → 연필 → 버전 "새 버전" → [배포] |
