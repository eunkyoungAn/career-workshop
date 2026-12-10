# AI 여행 플래너 2회기 실습 · Code.gs

```javascript
// 수강생은 프로젝트 설정의 스크립트 속성에 GEMINI_API_KEY를 추가합니다.
var GEMINI_MODEL = "gemini-3.5-flash-lite";

function getGeminiApiKey_() {
  var key = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");
  if (!key || !key.trim()) {
    throw new Error("프로젝트 설정 > 스크립트 속성에 GEMINI_API_KEY를 추가하세요.");
  }
  return key.trim();
}

function testGeminiConnection() {
  var url = "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL;
  var response = UrlFetchApp.fetch(url, {
    headers: { "x-goog-api-key": getGeminiApiKey_() },
    muteHttpExceptions: true
  });
  var status = response.getResponseCode();
  if (status !== 200) {
    throw new Error("Gemini 연결 확인 실패 (HTTP " + status + ")");
  }
  var model = JSON.parse(response.getContentText());
  if (!(model.supportedGenerationMethods || []).includes("generateContent")) {
    throw new Error("현재 모델에서 일정 생성 기능을 사용할 수 없습니다.");
  }
  console.log("Gemini 연결 성공: " + GEMINI_MODEL);
}

/**
 * 1. 웹 애플리케이션 진입점 (GET 요청 처리)
 */
function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('AI Travel Planner')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * 2. 출발일 & 도착일 기반 Flash-Lite AI 일정 생성 함수 (토큰 확장 버전)
 */
function generateTravelPlan(destination, startDateStr, endDateStr, style) {
  var apiKey = getGeminiApiKey_();

  // 출발일 ~ 도착일 일수 계산
  var start = new Date(startDateStr);
  var end = new Date(endDateStr);
  var diffTime = end.getTime() - start.getTime();
  var days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

  if (isNaN(days) || days < 1) {
    throw new Error("도착일은 출발일과 같거나 출발일 이후여야 합니다.");
  }

  // 1) 캐시 확인 (중복 호출 방지)
  var cacheKey = "trip_" + encodeURIComponent(destination.trim()) + "_" + startDateStr + "_" + endDateStr + "_" + encodeURIComponent(style.trim());
  var cache = CacheService.getScriptCache();
  var cachedData = cache.get(cacheKey);
  if (cachedData) {
    return cachedData;
  }

  var promptText = "당신은 여행 플래너입니다. 여행지: " + destination + ", 여행 기간: " + startDateStr + "부터 " + endDateStr + "까지 (총 " + days + "일간), 스타일: " + style + ". 하루 3~4개의 핵심 동선으로 일자별 상세 일정을 JSON 형식으로 빠짐없이 완결하여 작성해주세요.";
  
  var endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent";

  // 2) 토큰 8192로 확장하여 장기 여행 일정 JSON 잘림 방지
  var payload = {
    contents: [{ parts: [{ text: promptText }] }],
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.6,
      maxOutputTokens: 8192,
      responseSchema: {
        type: "OBJECT",
        properties: {
          tripTitle: { type: "STRING" },
          itinerary: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                day: { type: "INTEGER" },
                dateOffset: { type: "INTEGER" },
                summary: { type: "STRING" },
                events: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      time: { type: "STRING" },
                      title: { type: "STRING" },
                      description: { type: "STRING" },
                      location: { type: "STRING" }
                    },
                    required: ["time", "title", "description", "location"]
                  }
                }
              },
              required: ["day", "dateOffset", "events"]
            }
          }
        },
        required: ["tripTitle", "itinerary"]
      }
    }
  };

  var options = {
    method: "post",
    contentType: "application/json",
      headers: { "x-goog-api-key": apiKey },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  // 3) 수업 중에는 한도 초과 시 호출을 멈춥니다.
  var response = UrlFetchApp.fetch(endpoint, options);
  var statusCode = response.getResponseCode();
  if (statusCode === 429) {
    throw new Error("Gemini 사용 한도에 도달했습니다. 호출을 멈추고 강사 예시로 실습을 이어가세요.");
  }
  if (statusCode !== 200) {
    throw new Error("Gemini API 호출 실패 (HTTP " + statusCode + ")");
  }
  var data = JSON.parse(response.getContentText());
  var resultText = data.candidates[0].content.parts[0].text;

  // 4) 캐시 저장 (6시간)
  if (resultText) {
    cache.put(cacheKey, resultText, 21600);
  }

  return resultText;
}

/**
 * 3. 생성된 일정을 구글 캘린더에 일괄 등록
 */
function saveToGoogleCalendar(tripTitle, startDateStr, itineraryJson) {
  var plan = typeof itineraryJson === 'string' ? JSON.parse(itineraryJson) : itineraryJson;
  var calendarName = "[AI 여행] " + tripTitle;
  var calendar = CalendarApp.createCalendar(calendarName, {
    summary: tripTitle + " 상세 일정"
  });

  var startDate = new Date(startDateStr);

  plan.itinerary.forEach(function(dayPlan) {
    var offset = dayPlan.dateOffset !== undefined ? dayPlan.dateOffset : (dayPlan.day - 1);
    var eventDate = new Date(startDate);
    eventDate.setDate(startDate.getDate() + offset);

    dayPlan.events.forEach(function(item) {
      var timeParts = item.time.split(':').map(Number);
      var eventStart = new Date(eventDate);
      eventStart.setHours(timeParts[0], timeParts[1], 0);
      
      var eventEnd = new Date(eventStart.getTime() + (2 * 60 * 60 * 1000));

      calendar.createEvent(item.title, eventStart, eventEnd, {
        description: item.description,
        location: item.location
      });
    });
  });

  return {
    success: true,
    calendarName: calendarName,
    calendarId: calendar.getId()
  };
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu("여행 플래너")
    .addItem("연결 시험", "checkWorkshopConnection")
    .addToUi();
}

function checkWorkshopConnection() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var log = book.getSheetByName("연결 확인");
  var status = "연결 성공";
  var message = "Gemini 모델 " + GEMINI_MODEL + " 확인 완료";
  try {
    testGeminiConnection();
  } catch (error) {
    status = "미완료";
    message = "Apps Script 설정의 GEMINI_API_KEY, 무료 등급과 사용 한도를 확인하세요.";
    console.warn(error.message);
  }
  log.getRange("B4:D4").setValues([[status, new Date(), message]]);
  book.setActiveSheet(log);
}

```
