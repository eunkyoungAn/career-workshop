/**
 * 우리 아이 맞춤 학습지 웹앱 (복사용 템플릿)
 * - 시트에 붙은 스크립트로도, 따로 떨어진 스크립트로도 동작합니다.
 *   따로 떨어진 경우에는 스크립트 속성 SHEET_ID(없으면 DEFAULT_SHEET_ID)의 시트를 씁니다.
 * - API 키는 코드나 시트 셀에 쓰지 않습니다. 프로젝트 설정 > 스크립트 속성에 GEMINI_API_KEY로 저장합니다.
 * - 선택 속성: GEMINI_MODEL(기본값 DEFAULT_MODEL), DAILY_LIMIT(하루 생성 한도, 기본 20), SHEET_ID
 * - 아이 이름, 학교, 성적은 어디에도 입력하지 않습니다.
 */

var DEFAULT_MODEL = 'gemini-3.5-flash-lite'; // 2026년 12월 기준 무료 등급 표기 모델. 사용 전 Google AI Studio에서 다시 확인하세요.
var DEFAULT_SHEET_ID = '1SLumKxIKhEUqyEspUadg7QIm742yS6Bec4UK9teXtPk'; // [복사용] 우리 아이 맞춤 학습지 웹앱 템플릿
var UNIT_SHEET = '단원 기준표';
var SAVE_SHEET = '저장된 학습지';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('우리 아이 맞춤 학습지')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** 시트에 붙어 있으면 그 시트를, 아니면 SHEET_ID(또는 기본값)의 시트를 엽니다. */
function getSS_() {
  var active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID') || DEFAULT_SHEET_ID;
  return SpreadsheetApp.openById(id);
}

/** 단원 기준표의 행을 화면에서 쓰기 좋은 객체 목록으로 돌려줍니다. */
function getUnits() {
  var sh = getSS_().getSheetByName(UNIT_SHEET);
  if (!sh) throw new Error("'" + UNIT_SHEET + "' 시트를 찾을 수 없습니다.");
  var rows = sh.getDataRange().getDisplayValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[0]) continue;
    out.push({
      id: r[0], level: r[1], grade: r[2], subject: r[3], curriculum: r[4],
      unit: r[5], scope: r[6], compose: r[7], exclude: r[8],
      difficulty: r[9], count: Number(r[10]) || 3
    });
  }
  return out;
}

function findUnit_(unitId) {
  var units = getUnits();
  for (var i = 0; i < units.length; i++) if (units[i].id === unitId) return units[i];
  throw new Error('단원 ID를 찾을 수 없습니다: ' + unitId);
}

/** AI에 보낼 요청문. 출제 범위와 문항 유형만 전달하고, 개인정보는 넣지 않습니다. */
function buildPrompt_(u) {
  return [
    '너는 초·중등 학습지를 만드는 교사야. 아래 단원의 복습 문제를 새로 만들어 줘.',
    '- 학년·과목: ' + u.grade + ' ' + u.subject + ' (' + u.curriculum + ')',
    '- 단원: ' + u.unit,
    '- 출제 범위: ' + u.scope,
    '- 문항 구성: ' + u.compose,
    '- 제외·확인 사항: ' + u.exclude,
    '- 난이도: ' + u.difficulty + ', 문항 수: ' + u.count + '개',
    '규칙: 출제 범위 밖의 개념과 낱말은 쓰지 마. 해설은 이 학년 아이가 읽을 수 있는 말로 짧게 써.',
    '수식은 LaTeX나 $ 기호를 쓰지 말고 일반 글자로 써. 예: x², 3x² − x, 1/2, −1/2, 2 × 3, 6 ÷ 2, 60°, √16.',
    '학생용 문제와 부모용 정답·해설을 반드시 분리해.',
    '아래 JSON 형식으로만 답해. 다른 말은 쓰지 마.',
    '{"questions":[{"no":1,"question":"..."}],"answers":[{"no":1,"answer":"...","explanation":"..."}]}'
  ].join('\n');
}

/** 키가 없거나 막혔을 때 '프롬프트 복사'로 쓰는 요청문 */
function getPrompt(unitId) {
  return buildPrompt_(findUnit_(unitId));
}

function todayKey_() {
  return 'COUNT_' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd');
}

/** 오늘 생성 횟수와 하루 한도(제공자가 정한 운영 기준) */
function getStatus() {
  var p = PropertiesService.getScriptProperties();
  return {
    used: Number(p.getProperty(todayKey_())) || 0,
    limit: Number(p.getProperty('DAILY_LIMIT')) || 20,
    hasKey: !!p.getProperty('GEMINI_API_KEY'),
    model: p.getProperty('GEMINI_MODEL') || DEFAULT_MODEL
  };
}

/** Gemini에 요청문 하나를 보내고 답 글자를 돌려줍니다. */
function callGemini_(prompt) {
  var p = PropertiesService.getScriptProperties();
  var key = p.getProperty('GEMINI_API_KEY');
  if (!key) throw new Error('API 키가 없습니다. 프로젝트 설정 > 스크립트 속성에 GEMINI_API_KEY를 저장하세요.');
  var model = p.getProperty('GEMINI_MODEL') || DEFAULT_MODEL;
  var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
  var res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-goog-api-key': key },
    payload: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] }),
    muteHttpExceptions: true
  });
  var code = res.getResponseCode();
  if (code === 429) throw new Error('무료 사용 한도에 걸렸습니다. 잠시 뒤 다시 시도하거나 강사 초안으로 검수 실습을 이어 가세요.');
  if (code >= 400) throw new Error('생성에 실패했습니다(' + code + '). 키와 모델 이름(GEMINI_MODEL)을 확인하세요.');
  var body = JSON.parse(res.getContentText());
  var text = '';
  var parts = (((body.candidates || [])[0] || {}).content || {}).parts || [];
  for (var i = 0; i < parts.length; i++) if (parts[i].text) text += parts[i].text;
  return text;
}

/** 학습지 생성: 내 Gemini API 키로 한 번 호출합니다. */
function generateWorksheet(unitId) {
  var st = getStatus();
  if (st.used >= st.limit) throw new Error('오늘 생성 한도(' + st.limit + '회)에 도달했습니다. 내일 다시 쓰거나 DAILY_LIMIT을 조정하세요.');
  var u = findUnit_(unitId);
  var data = plainAll_(parseJson_(callGemini_(buildPrompt_(u))));
  PropertiesService.getScriptProperties().setProperty(todayKey_(), String(st.used + 1));
  return { unit: u, questions: data.questions || [], answers: data.answers || [], model: st.model };
}

/* ---------- 수식 정리 ----------
 * AI가 LaTeX($x^2$, \frac{1}{2} 등)로 답하면 화면에 기호가 그대로 보입니다.
 * 학생·부모가 읽기 쉬운 일반 글자(x², 1/2, ×, ÷)로 바꿉니다. */
var SUP_ = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺', 'n': 'ⁿ' };
function sup_(s) {
  var out = '';
  for (var i = 0; i < s.length; i++) { if (!SUP_[s[i]]) return null; out += SUP_[s[i]]; }
  return out;
}
function plainMath_(text) {
  var s = String(text == null ? '' : text);
  if (!/[\\$^]/.test(s)) return s;
  var i, prev;
  s = s.replace(/\\\(|\\\)|\\\[|\\\]|\$/g, '');
  s = s.replace(/\\(?:text|mathrm|mathbf|textbf|operatorname)\s*\{([^{}]*)\}/g, '$1');
  s = s.replace(/\\left\s*|\\right\s*/g, '');
  for (i = 0; i < 5; i++) {
    prev = s;
    s = s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, function (m, a, b) {
      a = a.trim(); b = b.trim();
      var wrap = function (x) { return /^[\w.²³]+$/.test(x) ? x : '(' + x + ')'; };
      return wrap(a) + '/' + wrap(b);
    });
    s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, function (m, a) { return /^\w+$/.test(a) ? '√' + a : '√(' + a + ')'; });
    if (s === prev) break;
  }
  s = s.replace(/\\[dt]?frac\s*(\d)\s*(\d)/g, '$1/$2');
  s = s.replace(/\^\s*\{?\\circ\}?/g, '°');
  s = s.replace(/\^\s*\{([^{}]*)\}/g, function (m, a) { var t = sup_(a.trim()); return t !== null ? t : '^(' + a + ')'; });
  s = s.replace(/\^\s*([0-9n])/g, function (m, a) { return SUP_[a]; });
  var SYM = { times: '×', div: '÷', cdot: '·', le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', ne: '≠', pm: '±', pi: 'π',
    circ: '°', angle: '∠', triangle: '△', approx: '≈', infty: '∞', degree: '°', rightarrow: '→', to: '→', quad: ' ', qquad: ' ' };
  s = s.replace(/\\([a-zA-Z]+)/g, function (m, w) { return SYM.hasOwnProperty(w) ? SYM[w] : m; });
  s = s.replace(/\\[,;:! ]/g, ' ').replace(/\\([{}%&_#])/g, '$1');
  s = s.replace(/\*\*([^*]+)\*\*/g, '$1');
  return s.replace(/[ \t]{2,}/g, ' ');
}
/** 객체·배열 안의 모든 글자에 plainMath_를 적용합니다. */
function plainAll_(v) {
  if (typeof v === 'string') return plainMath_(v);
  if (Array.isArray(v)) return v.map(plainAll_);
  if (v && typeof v === 'object') { var o = {}; for (var k in v) if (v.hasOwnProperty(k)) o[k] = plainAll_(v[k]); return o; }
  return v;
}

function parseJson_(text) {
  var t = String(text).replace(/```json|```/g, '').trim();
  var s = t.indexOf('{'), e = t.lastIndexOf('}');
  if (s < 0 || e < 0) throw new Error('AI 답을 읽지 못했습니다. 다시 생성해 보세요.');
  return JSON.parse(t.slice(s, e + 1));
}

/** 검수를 마친 학습지를 '저장된 학습지' 시트에 한 줄로 저장합니다. 화면에서 [학습지, 검수 메모]를 보냅니다. */
function saveWorksheet(arg) {
  var data = arg[0], note = arg[1];
  var ss = getSS_();
  var sh = ss.getSheetByName(SAVE_SHEET) || ss.insertSheet(SAVE_SHEET);
  if (sh.getLastRow() === 0) sh.appendRow(['저장 시각', '단원 ID', '단원', '학생용 문제', '부모용 정답·해설', '검수 메모']);
  var q = (data.questions || []).map(function (x) { return x.no + '. ' + x.question; }).join('\n');
  var a = (data.answers || []).map(function (x) { return x.no + '. ' + x.answer + ' / ' + x.explanation; }).join('\n');
  sh.appendRow([new Date(), data.unit.id, data.unit.grade + ' ' + data.unit.subject + ' · ' + data.unit.unit, q, a, note || '']);
  return true;
}

/** 편집기에서 직접 실행하는 연결 시험(1교시 '테스트 호출'). 결과는 실행 로그에 나옵니다. */
function testConnection() {
  var st = getStatus();
  Logger.log('키 저장 여부: ' + (st.hasKey ? '있음' : '없음') + ' / 모델: ' + st.model + ' / 오늘 생성: ' + st.used + '/' + st.limit);
  Logger.log('연결된 시트: ' + getSS_().getName() + ' / 단원 수: ' + getUnits().length);
  Logger.log('AI 답: ' + callGemini_('한 문장으로 인사해 줘.'));
}
