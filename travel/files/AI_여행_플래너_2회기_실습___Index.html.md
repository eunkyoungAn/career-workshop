# AI 여행 플래너 2회기 실습 · Index.html

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Travel Planner</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
  <style>
    :root {
      --primary-color: #6366f1;
      --primary-hover: #4f46e5;
    }
    body {
      background-color: #0f172a;
      font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Segoe UI", Roboto, sans-serif;
      color: #334155;
      min-height: 100vh;
    }
    .hero-container {
      position: relative;
      width: 100%;
      height: 360px;
      background: linear-gradient(180deg, rgba(15, 23, 42, 0.2) 0%, rgba(15, 23, 42, 0.95) 100%),
                  url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #ffffff;
      padding: 0 20px;
    }
    .hero-title {
      font-weight: 800;
      font-size: 2.4rem;
      letter-spacing: -0.5px;
      text-shadow: 0 4px 12px rgba(0,0,0,0.5);
    }
    .hero-subtitle {
      font-size: 1.05rem;
      color: #cbd5e1;
    }
    .main-wrapper {
      margin-top: -70px;
      position: relative;
      z-index: 10;
      padding-bottom: 60px;
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(12px);
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.6);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
    }
    .form-control {
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      padding: 12px 14px;
      font-size: 0.95rem;
    }
    .form-control:focus {
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
    }
    .btn-custom-primary {
      background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 12px 24px;
      font-weight: 600;
      transition: all 0.2s ease;
    }
    .btn-custom-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(99, 102, 241, 0.3);
      color: white;
    }
    .btn-custom-secondary {
      border-radius: 10px;
      padding: 12px 20px;
      font-weight: 500;
    }
    .timeline-box {
      position: relative;
      border-left: 2px dashed #cbd5e1;
      margin-left: 10px;
      padding-left: 24px;
    }
    .timeline-dot {
      position: absolute;
      left: -9px;
      top: 0;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #6366f1;
      border: 3px solid #ffffff;
      box-shadow: 0 0 0 2px #6366f1;
    }
    .day-badge {
      background: #eef2ff;
      color: #4338ca;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 20px;
      display: inline-block;
    }
  </style>
</head>
<body>

  <div class="hero-container">
    <div>
      <h1 class="hero-title">✨ AI Travel Planner</h1>
      <p class="hero-subtitle mt-2">Gemini AI가 당신만의 완벽한 여행 일정을 설계해 드립니다.</p>
    </div>
  </div>

  <div class="container main-wrapper">
    <div class="row justify-content-center">
      <div class="col-lg-9">
        
        <div class="glass-card p-4 p-md-5 mb-4">
          <div class="row g-3 mb-3">
            <div class="col-md-4">
              <label class="form-label fw-bold text-dark"><i class="bi bi-geo-alt-fill text-danger me-1"></i>여행지</label>
              <input type="text" id="destination" class="form-control" placeholder="예: 파리, 시즈오카, 도쿄">
            </div>
            <div class="col-md-4">
              <label class="form-label fw-bold text-dark"><i class="bi bi-calendar-check text-primary me-1"></i>출발일</label>
              <input type="date" id="startDate" class="form-control" onchange="setMinEndDate()">
            </div>
            <div class="col-md-4">
              <label class="form-label fw-bold text-dark"><i class="bi bi-calendar-check-fill text-primary me-1"></i>도착일</label>
              <input type="date" id="endDate" class="form-control">
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label fw-bold text-dark"><i class="bi bi-compass-fill text-warning me-1"></i>여행 테마 & 스타일</label>
            <input type="text" id="style" class="form-control" placeholder="예: 명소 탐방, 온천 휴양, 미식 중심">
          </div>

          <div class="d-flex flex-wrap gap-2 pt-2">
            <button class="btn btn-custom-primary flex-grow-1" onclick="createPlan()" id="btnGenerate">
              <i class="bi bi-magic me-1"></i> AI 맞춤 일정 생성하기
            </button>
            <button class="btn btn-outline-secondary btn-custom-secondary" onclick="openFlights()">
              <i class="bi bi-airplane-engines me-1"></i> 구글 플라이트 검색
            </button>
          </div>
        </div>

        <div id="resultContainer" style="display: none;">
          <div class="glass-card p-4 p-md-5">
            <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 pb-3 border-bottom gap-2">
              <div>
                <span class="text-muted small">AI 플래너 추천 일정</span>
                <h3 class="fw-bold text-dark m-0 mt-1" id="planTitle"></h3>
              </div>
              <button class="btn btn-success rounded-pill px-4 py-2 fw-semibold" onclick="syncCalendar()" id="btnSync">
                <i class="bi bi-calendar-plus me-1"></i> 구글 캘린더에 등록
              </button>
            </div>
            <div id="planContent"></div>
          </div>
        </div>

      </div>
    </div>
  </div>

  <script>
    var currentPlan = null;

    function setMinEndDate() {
      var startVal = document.getElementById('startDate').value;
      var endElem = document.getElementById('endDate');
      if (startVal) {
        endElem.min = startVal;
        if (endElem.value && endElem.value < startVal) {
          endElem.value = startVal;
        }
      }
    }

    function createPlan() {
      var dest = document.getElementById('destination').value.trim();
      var startDate = document.getElementById('startDate').value;
      var endDate = document.getElementById('endDate').value;
      var style = document.getElementById('style').value.trim() || '관광 및 미식';

      if (!dest) {
        alert('여행지를 입력해주세요.');
        return;
      }
      if (!startDate) {
        alert('출발일을 선택해주세요.');
        return;
      }
      if (!endDate) {
        alert('도착일을 선택해주세요.');
        return;
      }
      if (new Date(endDate) < new Date(startDate)) {
        alert('도착일은 출발일 이후여야 합니다.');
        return;
      }

      var btn = document.getElementById('btnGenerate');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>AI가 최적 동선을 설계 중입니다...';

      google.script.run
        .withSuccessHandler(function(response) {
          btn.disabled = false;
          btn.innerHTML = '<i class="bi bi-magic me-1"></i> AI 맞춤 일정 생성하기';
          currentPlan = (typeof response === 'string') ? JSON.parse(response) : response;
          renderPlan(currentPlan);
        })
        .withFailureHandler(function(err) {
          btn.disabled = false;
          btn.innerHTML = '<i class="bi bi-magic me-1"></i> AI 맞춤 일정 생성하기';
          alert('오류 발생: ' + err.message);
        })
        .generateTravelPlan(dest, startDate, endDate, style);
    }

    function escapeText(value) {
      var text = document.createElement('span');
      text.textContent = String(value ?? '');
      return text.innerHTML;
    }

    function renderPlan(plan) {
      document.getElementById('planTitle').innerText = plan.tripTitle;
      var content = document.getElementById('planContent');
      var html = '';

      plan.itinerary.forEach(function(day) {
        var summaryText = day.summary ? ' · ' + escapeText(day.summary) : '';
        html += '<div class="mb-5">' +
                '<div class="day-badge mb-3"><i class="bi bi-geo-alt me-1"></i>Day ' + escapeText(day.day) + summaryText + '</div>';

        day.events.forEach(function(evt) {
          var mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(evt.location);
          html += '<div class="timeline-box pb-4">' +
                  '<div class="timeline-dot"></div>' +
                  '<div class="bg-white p-3 rounded-3 border shadow-sm">' +
                  '<div class="d-flex justify-content-between align-items-center mb-1">' +
                  '<span class="badge bg-light text-primary border"><i class="bi bi-clock me-1"></i>' + escapeText(evt.time) + '</span>' +
                  '<a href="' + mapUrl + '" target="_blank" class="btn btn-sm btn-outline-primary rounded-pill py-0 px-2">' +
                  '<i class="bi bi-map me-1"></i>지도 보기</a>' +
                  '</div>' +
                  '<h6 class="fw-bold text-dark mt-2 mb-1">' + escapeText(evt.title) + '</h6>' +
                  '<p class="text-muted small mb-2">' + escapeText(evt.description) + '</p>' +
                  '<div class="small text-secondary"><i class="bi bi-pin-map text-danger me-1"></i>' + escapeText(evt.location) + '</div>' +
                  '</div></div>';
        });

        html += '</div>';
      });

      content.innerHTML = html;
      var resContainer = document.getElementById('resultContainer');
      resContainer.style.display = 'block';
      resContainer.scrollIntoView({ behavior: 'smooth' });
    }

    function syncCalendar() {
      var startDate = document.getElementById('startDate').value;
      if (!startDate) {
        alert('출발일을 선택해주세요.');
        return;
      }
      if (!currentPlan) return;

      var btn = document.getElementById('btnSync');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>캘린더 등록 중...';

      google.script.run
        .withSuccessHandler(function(res) {
          btn.disabled = false;
          btn.innerHTML = '<i class="bi bi-check-circle me-1"></i> 등록 완료';
          alert("구글 캘린더에 '" + res.calendarName + "' 캘린더가 생성되어 일정이 등록되었습니다.");
        })
        .withFailureHandler(function(err) {
          btn.disabled = false;
          btn.innerHTML = '<i class="bi bi-calendar-plus me-1"></i> 구글 캘린더에 등록';
          alert('캘린더 등록 오류: ' + err.message);
        })
        .saveToGoogleCalendar(currentPlan.tripTitle, startDate, currentPlan);
    }

    function openFlights() {
      var dest = document.getElementById('destination').value.trim();
      var start = document.getElementById('startDate').value;
      var end = document.getElementById('endDate').value;
      if (!dest) {
        alert('여행지를 먼저 입력해주세요.');
        return;
      }
      
      var query = 'Flights to ' + dest;
      if (start && end) {
        query += ' on ' + start + ' through ' + end;
      } else if (start) {
        query += ' on ' + start;
      }
      
      window.open('https://www.google.com/travel/flights?q=' + encodeURIComponent(query), '_blank');
    }
  </script>
</body>
</html>
```
