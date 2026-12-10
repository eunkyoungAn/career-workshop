# Code.gs: AI Travel Planner 기능 코드

- 자료: AI활용 여행콘텐츠 기획실무 2회기 실습 파일, 커리어캐쳐 안은경
- 파일 이름: Code.gs
- 붙여 넣는 곳: Apps Script 편집기 왼쪽 파일 목록의 Code.gs
- 쓰는 단계: 2회기 실습 3-3
- 표기 기준
  - [따라 하기]: 그대로 하면 되는 순서
  - [알아 두기]: 코드를 이해하는 데 도움이 되는 설명
  - [확인 필요]: 내 계정이나 시기에 따라 달라질 수 있는 것

---

## 1. 이 파일이 하는 일

[알아 두기]

| 함수 | 하는 일 | 언제 실행되나 |
|---|---|---|
| doGet | 웹앱 주소로 들어오면 Index.html 화면을 보여 준다 | 웹앱을 열 때 |
| generateTravelPlan | 여행지·날짜·테마로 Gemini에 날짜별 일정을 부탁한다. 같은 조건은 6시간 저장해 둔다(캐시) | [AI 맞춤 일정 생성하기]를 누를 때 |
| addToCalendar | 여행 전용 캘린더를 새로 만들고, 일정마다 2시간짜리 이벤트를 넣는다 | [구글 캘린더에 등록]을 누를 때 |
| testConnection | API 키와 캘린더 권한을 한 번에 확인한다 | 편집기에서 직접 실행 |

정리하면 Code.gs는 "무엇을 할 것인가(기능)"를 맡는다.

---

## 2. 붙여 넣는 방법

[따라 하기]

1. Apps Script 편집기에서 왼쪽 파일 목록의 **Code.gs**를 누른다.
2. 원래 있던 `function myFunction() { }`을 모두 지운다.
3. 아래 3장의 코드 상자 안 내용을 처음부터 끝까지 복사해 붙여 넣는다. (맨 윗줄 ```javascript 와 맨 아랫줄 ``` 은 빼고)
4. 위쪽 디스크 모양 **[저장]**을 누르거나 Ctrl+S(맥은 Cmd+S)를 누른다.

[알아 두기] API 키는 이 코드에 적지 않는다. [프로젝트 설정] → [스크립트 속성]에 `GEMINI_API_KEY`로 저장한다(실습 3-5). 코드를 다른 사람과 나눠도 키가 함께 퍼지지 않는다.

---

## 3. 코드

```javascript
/**
 * AI Travel Planner - Code.gs (기능 담당)
 * 커리어캐쳐 · AI활용 여행콘텐츠 기획실무 2회기 실습 코드
 *
 * 하는 일
 *   1) 화면(Index.html)에서 여행지·날짜·테마를 받습니다.
 *   2) 출발일과 도착일로 여행 일수를 계산해 Gemini Flash-Lite 모델에 일정을 부탁합니다.
 *   3) 같은 조건은 6시간 동안 저장해 두었다가 다시 씁니다. (캐시 처리)
 *   4) [구글 캘린더에 등록]을 누르면 여행 전용 캘린더를 새로 만들고 일정을 넣습니다.
 *
 * API 키는 이 코드에 적지 않습니다.
 *   [프로젝트 설정(톱니바퀴)] → [스크립트 속성 추가] → 속성: GEMINI_API_KEY / 값: 내 API 키 → [스크립트 속성 저장]
 */

// 사용할 Gemini 모델. 이름이 바뀌어 404 오류가 나면 https://ai.google.dev/gemini-api/docs/models 에서 확인해 바꿉니다.
const MODEL = 'gemini-3.5-flash-lite';

// 한 번에 만들 수 있는 최대 여행 일수 (너무 길면 AI 답이 중간에 끊깁니다)
const MAX_DAYS = 15;

/** 웹앱 주소로 들어오면 Index.html 화면을 보여 줍니다. */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('AI Travel Planner')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** 스크립트 속성에 저장한 API 키를 꺼냅니다. */
function getApiKey_() {
  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!key || key.indexOf('여기에') !== -1) {
    throw new Error('API 키가 없습니다. [프로젝트 설정] → [스크립트 속성]에 GEMINI_API_KEY를 추가해 주세요.');
  }
  return key.trim();
}

/** 편집기에서 한 번 실행해 연결과 권한을 확인하는 함수입니다. 실행 로그에 "연결 성공"이 나오면 준비 완료입니다. */
function testConnection() {
  Logger.log(callGemini_('한국어로 "연결 성공"이라고만 답해 줘.', false));
  Logger.log('캘린더 권한 확인: ' + CalendarApp.getDefaultCalendar().getName());
}

/** Gemini에 요청을 보내고 답변 글자를 돌려받습니다. */
function callGemini_(prompt, asJson) {
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent';
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.7, maxOutputTokens: 8192 }
  };
  if (asJson) body.generationConfig.responseMimeType = 'application/json';

  const res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-goog-api-key': getApiKey_() },
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });

  const code = res.getResponseCode();
  if (code !== 200) {
    // 400·403: 키가 틀림 / 404: 모델 이름이 바뀜 / 429: 무료 사용량을 잠시 넘김
    throw new Error('Gemini 요청 실패(' + code + '): ' + res.getContentText().slice(0, 300));
  }
  const data = JSON.parse(res.getContentText());
  const parts = data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
  if (!parts || !parts.length) throw new Error('Gemini가 빈 답변을 보냈습니다. 조건을 바꿔 다시 눌러 주세요.');
  return parts.map(function (p) { return p.text || ''; }).join('');
}

/**
 * 출발일 & 도착일 기반 Flash-Lite AI 일정 생성 함수
 * 화면에서 [AI 맞춤 일정 생성하기]를 누르면 실행됩니다.
 */
function generateTravelPlan(destination, startDateStr, endDateStr, style) {
  if (!destination || !startDateStr || !endDateStr) throw new Error('여행지, 출발일, 도착일을 모두 입력해 주세요.');

  const start = new Date(startDateStr + 'T00:00:00');
  const end = new Date(endDateStr + 'T00:00:00');
  if (isNaN(start.getTime()) || isNaN(end.getTime())) throw new Error('날짜 형식이 올바르지 않습니다.');
  const days = Math.round((end.getTime() - start.getTime()) / 86400000) + 1;
  if (days < 1) throw new Error('도착일이 출발일보다 빠릅니다.');
  if (days > MAX_DAYS) throw new Error('한 번에 ' + MAX_DAYS + '일까지 만들 수 있습니다. 기간을 나눠서 만들어 주세요.');

  // 같은 조건으로 다시 누르면 6시간 동안 저장해 둔 결과를 씁니다. (사용량 절약)
  const cache = CacheService.getUserCache();
  const cacheKey = 'plan_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(
    Utilities.DigestAlgorithm.MD5, [destination, startDateStr, endDateStr, style].join('|'), Utilities.Charset.UTF_8));
  const saved = cache.get(cacheKey);
  if (saved) return JSON.parse(saved);

  const prompt = [
    '너는 꼼꼼한 여행 일정 플래너야. 아래 조건으로 ' + days + '일 동안의 날짜별 여행 일정을 만들어 줘.',
    '- 여행지: ' + destination,
    '- 기간: ' + startDateStr + ' ~ ' + endDateStr + ' (' + days + '일)',
    '- 여행 테마와 스타일: ' + (style || '특별한 조건 없음'),
    '',
    '규칙',
    '1. 하루에 일정 4~5개, 이동·식사·휴식을 넣는다.',
    '2. time은 24시간제 "HH:MM", location은 지도에서 찾을 수 있는 실제 장소 이름으로 쓴다.',
    '3. 가격·운영시간·예약처럼 확실하지 않은 정보는 description 끝에 "(확인 필요)"를 붙인다.',
    '4. 아래 JSON 형식으로만 답한다.',
    '{"tripTitle":"여행 제목","summary":"한 문장 요약",',
    ' "itinerary":[{"day":1,"date":"YYYY-MM-DD","theme":"그날의 주제",',
    '   "events":[{"time":"09:00","title":"할 일","description":"설명","location":"장소 이름"}]}]}'
  ].join('\n');

  let plan;
  try {
    plan = JSON.parse(callGemini_(prompt, true).replace(/^```(json)?/i, '').replace(/```$/, '').trim());
  } catch (e) {
    if (String(e.message).indexOf('Gemini') === 0 || String(e.message).indexOf('API 키') === 0) throw e;
    throw new Error('AI 답변을 일정으로 바꾸지 못했습니다. 한 번 더 누르거나 기간을 줄여 주세요.');
  }
  if (!plan.itinerary || !plan.itinerary.length) throw new Error('일정이 비어 있습니다. 조건을 바꿔 다시 눌러 주세요.');

  try { cache.put(cacheKey, JSON.stringify(plan), 21600); } catch (e) { /* 결과가 크면 저장하지 않고 넘어갑니다. */ }
  return plan;
}

/**
 * 화면에서 [구글 캘린더에 등록]을 누르면 실행됩니다.
 * 여행 전용 캘린더를 새로 만들고, 일정마다 2시간짜리 이벤트를 넣습니다.
 */
function addToCalendar(plan, startDateStr) {
  if (!plan || !plan.itinerary || !plan.itinerary.length) throw new Error('먼저 일정을 만들어 주세요.');
  const tripTitle = plan.tripTitle || 'AI 여행';
  const calendarName = '[여행] ' + tripTitle;
  const calendar = CalendarApp.createCalendar(calendarName, { summary: tripTitle + ' 상세 일정' });
  const first = new Date(startDateStr + 'T00:00:00');
  let count = 0;

  plan.itinerary.forEach(function (dayPlan, i) {
    const offset = dayPlan.day ? dayPlan.day - 1 : i;
    const eventDate = new Date(first.getTime());
    eventDate.setDate(first.getDate() + offset);

    (dayPlan.events || []).forEach(function (item) {
      const t = String(item.time || '09:00').split(':').map(Number);
      const eventStart = new Date(eventDate.getTime());
      eventStart.setHours(t[0] || 9, t[1] || 0, 0, 0);
      const eventEnd = new Date(eventStart.getTime() + 2 * 60 * 60 * 1000);
      calendar.createEvent(item.title || '일정', eventStart, eventEnd, {
        description: (item.description || '') + '\n\n※ AI가 만든 초안입니다. 가격·운영시간·예약은 직접 확인하세요.',
        location: item.location || ''
      });
      count++;
    });
  });

  return { success: true, calendarName: calendarName, calendarId: calendar.getId(), count: count };
}
```

---

## 4. 확인할 것

| 순서 | 확인할 것 | 안 될 때 |
|---|---|---|
| 1 | 저장 뒤 빨간 줄(문법 오류) 표시가 없는가 | 3장의 코드를 처음부터 다시 붙여 넣는다 |
| 2 | 위쪽 함수 목록에서 testConnection을 고르고 [실행] → 실행 로그에 "연결 성공"이 나오는가 | 사이트 3-9 "이럴 땐 이렇게"의 오류별 안내를 본다 |
| 3 | 파일 이름이 Index(대문자 I)인 HTML 파일이 따로 있는가 | 실습 3-4를 다시 한다 |

[확인 필요] 모델 이름(`MODEL`)은 자주 바뀐다. 404 오류가 나면 Google AI for Developers의 모델 안내 페이지(https://ai.google.dev/gemini-api/docs/models)에서 무료로 쓸 수 있는 Flash-Lite 모델 이름을 확인해 바꾼다.
