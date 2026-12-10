# 과외 교사용 레벨 테스트 문제집 만들기 · Code.gs

- 붙여 넣을 곳: Apps Script 편집기의 `Code.gs`에 붙여 넣습니다. 메뉴 이름: 레벨 테스트
- 아래 코드 블록 안의 내용만 처음부터 끝까지 복사합니다. 맨 위와 맨 아래의 백틱(`) 기호 줄은 복사하지 않습니다.
- API 키는 코드에 넣지 않고 프로젝트 설정 > 스크립트 속성에 `GEMINI_API_KEY`로 저장합니다.
- 붙여 넣고 저장한 뒤 배포 > 배포 관리 > 연필 > 버전: 새 버전 > 배포를 누릅니다.

````javascript
/**
 * 레벨 테스트 문제집 만들기 (과외 교사용 원본 템플릿)
 *
 * 하는 일
 *   1) '문제은행' 탭에 정리한 내 문제 가운데 검수를 마친 것만 골라 레벨 확인 문제집을 만듭니다.
 *   2) 문제집을 학생용 문제지와 교사용 정답·판정표로 나눠 인쇄합니다.
 *   3) 학생 답을 O/X로 채점하면 레벨별 정답률로 시작 레벨을 판정하고 '채점 결과' 탭에 남깁니다.
 *   4) 틀린 문항은 틀린 이유와 함께 '오답노트' 탭에 쌓고, 문제은행에서 비슷한 문제를 추천합니다.
 *   5) (선택) Gemini API 키가 있으면, 검수한 문제를 본보기로 비슷한 문제 초안을 만들어 '미검수'로 추가합니다.
 *
 * [강사] 원본에는 API 키를 넣지 않습니다. 참가자에게는 보기 권한 링크만 나눕니다.
 * [참가자] 파일 > 사본 만들기 후, 내 사본에서만 키 저장(선택)과 배포를 합니다.
 *   배포: 배포 > 새 배포 > 웹 앱(실행 사용자: 나, 액세스: 나만)
 * 스크립트 속성(모두 선택): GEMINI_API_KEY, GEMINI_MODEL, DAILY_LIMIT(하루 AI 생성 한도, 기본 20)
 * 학생 이름, 학교, 연락처는 어디에도 쓰지 않습니다. 학생은 '학생A'처럼 기호로 적습니다.
 */

var DEFAULT_MODEL = 'gemini-3.5-flash-lite'; // 2026년 12월 기준 무료 등급 표기 모델. 사용 전 Google AI Studio에서 다시 확인하세요.
var DEFAULT_LIMIT = 20;

var LEVEL_SHEET = '레벨 기준표';
var BANK_SHEET = '문제은행';
var BOOK_SHEET = '문제집';
var RESULT_SHEET = '채점 결과';
var CHECK_SHEET = '연결 확인';
var WRONG_SHEET = '오답노트';

var REVIEWED = '검수완료';
var UNREVIEWED = '미검수';
var AREAS = ['수와 연산', '변화와 관계', '도형과 측정', '자료와 가능성'];

var BANK_HEADER = ['문항 ID', '레벨', '영역', '유형', '문제', '보기', '정답', '해설', '배점', '출처', '검수', '검수 메모', '포함'];
var C = { id: 0, level: 1, area: 2, type: 3, question: 4, choices: 5, answer: 6, explanation: 7, points: 8, source: 9, review: 10, reviewNote: 11, include: 12 };
var BOOK_HEADER = ['문제집 ID', '만든 시각', '제목', '문항 수', '레벨별 문항 수', '문항 ID 목록', '구성 정보(JSON)'];
var WRONG_HEADER = ['기록 시각', '학생 기호', '문제집 ID', '문항 ID', '레벨', '영역', '문제', '정답', '틀린 이유', '메모'];
var WHY_LIST = ['계산 실수', '개념을 몰라서', '문제를 잘못 읽어서', '시간 부족', '기타'];
var RESULT_HEADER = ['채점 시각', '문제집 ID', '학생 기호', '총점', '레벨별 정답률', '판정 레벨', '보완할 영역', '틀린 문항 번호', '메모'];

/* ---------- 기본 ---------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('레벨 테스트')
    .addItem('연결 시험', 'testConnection')
    .addItem('포함 체크 모두 해제', 'clearIncludes')
    .addToUi();
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('레벨 테스트 문제집 만들기')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getSS_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('시트에 연결되지 않았습니다. 시트에서 확장 프로그램 > Apps Script로 연 프로젝트에 코드를 넣으세요.');
  return ss;
}

function sheet_(name, header) {
  var ss = getSS_();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    if (!header) throw new Error("'" + name + "' 탭을 찾을 수 없습니다. 탭 이름을 확인하세요.");
    sh = ss.insertSheet(name);
  }
  if (header && sh.getLastRow() === 0) {
    sh.appendRow(header);
    sh.setFrozenRows(1);
  }
  return sh;
}

function now_(pattern) {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), pattern || 'yyyy-MM-dd HH:mm');
}

function todayKey_() {
  return 'COUNT_' + now_('yyyyMMdd');
}

function getStatus() {
  var p = PropertiesService.getScriptProperties();
  return {
    used: Number(p.getProperty(todayKey_())) || 0,
    limit: Number(p.getProperty('DAILY_LIMIT')) || DEFAULT_LIMIT,
    hasKey: !!p.getProperty('GEMINI_API_KEY'),
    model: p.getProperty('GEMINI_MODEL') || DEFAULT_MODEL
  };
}

/* ---------- 읽기 ---------- */

/** 레벨 기준표: 레벨 | 이름 | 수준 설명 | 통과 기준 | 최소 문항 수 | 판정 후 수업 제안 */
function getLevels_() {
  var rng = sheet_(LEVEL_SHEET).getDataRange();
  var disp = rng.getDisplayValues(), raw = rng.getValues();
  var out = [];
  for (var i = 1; i < disp.length; i++) {
    if (!disp[i][0]) continue;
    var pass = Number(raw[i][3]);
    if (!(pass > 0)) pass = 0.7;
    if (pass > 1) pass = pass / 100;
    out.push({
      level: disp[i][0], name: disp[i][1], desc: disp[i][2],
      pass: pass, min: Number(raw[i][4]) || 3, next: disp[i][5]
    });
  }
  if (!out.length) throw new Error("'" + LEVEL_SHEET + "' 탭에 레벨이 없습니다.");
  return out;
}

function readBank_() {
  var rng = sheet_(BANK_SHEET).getDataRange();
  var disp = rng.getDisplayValues(), raw = rng.getValues();
  var out = [];
  for (var i = 1; i < disp.length; i++) {
    var d = disp[i];
    if (!d[C.id]) continue;
    out.push({
      row: i + 1, id: d[C.id], level: d[C.level], area: d[C.area], type: d[C.type],
      question: d[C.question], choices: d[C.choices], answer: d[C.answer], explanation: d[C.explanation],
      points: Number(raw[i][C.points]) || 1, source: d[C.source], review: d[C.review],
      reviewNote: d[C.reviewNote], include: raw[i][C.include] === true
    });
  }
  return out;
}

function findItem_(id) {
  var items = readBank_();
  for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i];
  throw new Error('문항 ID를 찾을 수 없습니다: ' + id);
}

/** 화면 첫 화면에 필요한 것: 레벨 기준, 문제은행, 상태 */
function getBank() {
  return { levels: getLevels_(), items: readBank_(), areas: AREAS, status: getStatus() };
}

/* ---------- 문제 고르기와 검수 ---------- */

/** 화면에서 포함 체크를 바꾸면 시트의 '포함' 칸도 같이 바뀝니다. arg = [문항 ID, true/false] */
function setInclude(arg) {
  var it = findItem_(arg[0]);
  var on = !!arg[1];
  if (on && it.review !== REVIEWED) throw new Error('검수를 마친 문제만 문제집에 넣을 수 있습니다: ' + it.id);
  sheet_(BANK_SHEET).getRange(it.row, C.include + 1).setValue(on);
  return true;
}

/**
 * 내 문제에서 뽑기: 레벨마다 정한 수만큼 검수완료 문항을 무작위로 골라 '포함'을 체크합니다.
 * arg = {레벨: 문항 수}. 기존 체크는 모두 지우고 새로 고릅니다. 문항이 모자라면 있는 만큼만 고르고 알려 줍니다.
 */
function autoPick(arg) {
  var counts = arg || {};
  var items = readBank_();
  var sh = sheet_(BANK_SHEET);
  var pickRows = {}, short = [];
  getLevels_().forEach(function (l) {
    var want = Math.max(0, Math.floor(Number(counts[l.level]) || 0));
    var pool = items.filter(function (x) { return x.level === l.level && x.review === REVIEWED; });
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    pool.slice(0, want).forEach(function (x) { pickRows[x.row] = true; });
    if (pool.length < want) short.push(l.level + ' ' + pool.length + '/' + want);
  });
  if (items.length) {
    var first = items[0].row, last = items[items.length - 1].row;
    var col = sh.getRange(first, C.include + 1, last - first + 1, 1);
    var vals = col.getValues();
    items.forEach(function (x) { vals[x.row - first][0] = !!pickRows[x.row]; });
    col.setValues(vals);
  }
  return { items: readBank_(), short: short };
}

function clearIncludes() {
  var sh = sheet_(BANK_SHEET);
  var n = sh.getLastRow() - 1;
  if (n > 0) sh.getRange(2, C.include + 1, n, 1).setValue(false);
  notify_('모든 문항의 포함 체크를 해제했습니다.');
}

/** 검수 완료: 교사가 고친 정답·해설과 검수 메모를 저장합니다. arg = [문항 ID, 정답, 해설, 메모] */
function reviewItem(arg) {
  var it = findItem_(arg[0]);
  var answer = String(arg[1] || '').trim();
  if (!answer) throw new Error('정답을 비워 둘 수 없습니다.');
  var sh = sheet_(BANK_SHEET);
  sh.getRange(it.row, C.answer + 1, 1, 2).setNumberFormat('@').setValues([[answer, String(arg[2] || '').trim()]]);
  sh.getRange(it.row, C.review + 1, 1, 2).setNumberFormat('@').setValues([[REVIEWED, (String(arg[3] || '').trim() + ' (' + now_() + ')').trim()]]);
  return findItem_(it.id);
}

/* ---------- AI 변형 초안 (선택) ---------- */

function callGemini_(prompt) {
  var p = PropertiesService.getScriptProperties();
  var key = p.getProperty('GEMINI_API_KEY');
  if (!key) throw new Error('API 키가 없습니다. AI 변형 없이도 문제집 만들기와 채점은 쓸 수 있습니다. 쓰려면 스크립트 속성에 GEMINI_API_KEY를 저장하세요.');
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
  if (code === 429) throw new Error('무료 사용 한도에 걸렸습니다. 잠시 뒤 다시 시도하세요.');
  if (code === 400 || code === 403) throw new Error('키가 맞지 않거나 사용할 수 없습니다(' + code + '). Google AI Studio에서 키를 확인하세요.');
  if (code === 404) throw new Error('모델 이름을 찾지 못했습니다(404). 스크립트 속성 GEMINI_MODEL에 AI Studio의 모델 이름을 넣으세요.');
  if (code >= 400) throw new Error('생성에 실패했습니다(' + code + '). 잠시 뒤 다시 시도하세요.');
  var body = JSON.parse(res.getContentText());
  var text = '';
  var parts = (((body.candidates || [])[0] || {}).content || {}).parts || [];
  for (var i = 0; i < parts.length; i++) if (parts[i].text) text += parts[i].text;
  if (!text) throw new Error('AI가 빈 답을 보냈습니다. 다시 시도하세요.');
  return text;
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
  if (s < 0 || e < 0) throw new Error('AI 답을 읽지 못했습니다. 다시 시도하세요.');
  return JSON.parse(t.slice(s, e + 1));
}

function variantPrompt_(it, lv) {
  return [
    '너는 과외 교사의 레벨 테스트 문제를 만드는 보조자야. 아래 본보기 문제와 같은 레벨, 같은 영역, 같은 유형으로 새 문제 2개를 만들어 줘.',
    '- 레벨: ' + it.level + (lv ? ' (' + lv.name + ': ' + lv.desc + ')' : ''),
    '- 영역: ' + it.area,
    '- 유형: ' + it.type,
    '- 본보기 문제: ' + it.question,
    it.choices ? '- 본보기 보기: ' + it.choices.replace(/\n/g, ' / ') : '',
    '- 본보기 정답: ' + it.answer,
    '- 본보기 해설: ' + it.explanation,
    '규칙: 숫자와 상황만 바꾸고 같은 개념을 묻는다. 이 레벨보다 높은 개념은 쓰지 않는다. 정답은 하나로 정해지게 한다.',
    '객관식이면 보기를 "① ..." 형식으로 줄바꿈해 choices에 넣고, 아니면 choices는 빈 문자열로 둔다. 해설은 교사가 채점할 때 보도록 짧게 쓴다.',
    '수식은 LaTeX나 $ 기호를 쓰지 말고 일반 글자로 써. 예: x², 3x² − x, 1/2, −1/2, 2 × 3, 6 ÷ 2, 60°, √16.',
    '아래 JSON 형식으로만 답해. 다른 말은 쓰지 마.',
    '{"items":[{"question":"...","choices":"","answer":"...","explanation":"..."}]}'
  ].filter(String).join('\n');
}

/** 검수한 문제를 본보기로 비슷한 문제 2개를 만들어 '미검수'로 문제은행 끝에 붙입니다. */
function generateVariants(id) {
  var it = findItem_(id);
  if (it.review !== REVIEWED) throw new Error('본보기는 검수를 마친 문제만 쓸 수 있습니다.');
  var st = getStatus();
  if (st.used >= st.limit) throw new Error('오늘 AI 생성 한도(' + st.limit + '회)에 도달했습니다.');
  var lv = getLevels_().filter(function (l) { return l.level === it.level; })[0];
  var data = plainAll_(parseJson_(callGemini_(variantPrompt_(it, lv))));
  PropertiesService.getScriptProperties().setProperty(todayKey_(), String(st.used + 1));

  var all = readBank_(), n = 0;
  all.forEach(function (x) { if (x.id.indexOf(it.id + '-V') === 0) n++; });
  var rows = (data.items || []).slice(0, 2).map(function (v) {
    n++;
    return [it.id + '-V' + n, it.level, it.area, it.type, String(v.question || ''), String(v.choices || ''),
      String(v.answer || ''), String(v.explanation || ''), it.points, 'AI 변형 초안(본보기 ' + it.id + ', ' + st.model + ')',
      UNREVIEWED, '', false];
  });
  if (!rows.length) throw new Error('AI가 문제를 만들지 못했습니다. 다시 시도하세요.');
  var sh = sheet_(BANK_SHEET);
  var start = sh.getLastRow() + 1;
  sh.getRange(start, 1, rows.length, C.include).setNumberFormat('@');
  sh.getRange(start, 1, rows.length, BANK_HEADER.length).setValues(rows);
  sh.getRange(start, C.points + 1, rows.length, 1).setNumberFormat('0');
  sh.getRange(start, C.include + 1, rows.length, 1).insertCheckboxes();
  return readBank_().filter(function (x) { return x.row >= start; });
}

/* ---------- 문제집 만들기 ---------- */

function sortItems_(items, levels) {
  var lo = levels.map(function (l) { return l.level; });
  return items.slice().sort(function (a, b) {
    return (lo.indexOf(a.level) - lo.indexOf(b.level)) || (AREAS.indexOf(a.area) - AREAS.indexOf(b.area)) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  });
}

/** 포함 체크한 검수완료 문항으로 문제집을 만들어 '문제집' 탭에 저장합니다. 쉬운 레벨부터 차례로 놓습니다. */
function buildBooklet(title) {
  var levels = getLevels_();
  var picked = readBank_().filter(function (x) { return x.include && x.review === REVIEWED; });
  if (!picked.length) throw new Error('포함 체크한 검수완료 문항이 없습니다.');
  var items = sortItems_(picked, levels).map(function (x) {
    return { id: x.id, level: x.level, area: x.area, type: x.type, question: x.question, choices: x.choices, answer: x.answer, explanation: x.explanation, points: x.points };
  });
  var json = JSON.stringify(items);
  if (json.length > 45000) throw new Error('문항이 너무 많습니다. 문항 수를 줄여 주세요.');
  var count = levels.map(function (l) {
    return l.level + ' ' + items.filter(function (x) { return x.level === l.level; }).length;
  }).join(' · ');
  var b = { id: 'LT-' + now_('yyyyMMdd-HHmmss'), created: now_(), title: String(title || '레벨 테스트').trim(), items: items };
  var sh = sheet_(BOOK_SHEET, BOOK_HEADER);
  var r = sh.getLastRow() + 1;
  sh.getRange(r, 1, 1, BOOK_HEADER.length).setNumberFormat('@')
    .setValues([[b.id, b.created, b.title, String(items.length), count, items.map(function (x) { return x.id; }).join(', '), json]]);
  return b;
}

/** 저장된 문제집 목록(최근 20개) */
function getBooklets() {
  var sh = sheet_(BOOK_SHEET, BOOK_HEADER);
  var rows = sh.getDataRange().getDisplayValues();
  var out = [];
  for (var i = rows.length - 1; i >= 1 && out.length < 20; i--) {
    if (!rows[i][0]) continue;
    try {
      out.push({ id: rows[i][0], created: rows[i][1], title: rows[i][2], items: JSON.parse(rows[i][6]) });
    } catch (e) { /* 손으로 고쳐 깨진 줄은 건너뜁니다 */ }
  }
  return out;
}

/* ---------- 채점과 레벨 판정 ---------- */

/**
 * 판정 규칙: 가장 쉬운 레벨부터 차례로 보며, 레벨별 정답률(배점 기준)이 통과 기준 이상이면 다음 레벨로 올라갑니다.
 * 처음 통과하지 못한 레벨에서 멈추고, 마지막으로 통과한 레벨을 시작 레벨로 판정합니다.
 * 보완할 영역은 시작 레벨까지(시작 레벨이 없으면 첫 레벨)의 문항만 보고, 영역 정답률이 70% 미만이면 표시합니다.
 * (화면 미리보기의 judge 함수와 같은 규칙입니다.)
 */
function judge_(items, marks, levels) {
  var AREA_PASS = 0.7;
  var by = {}, ar = {};
  items.forEach(function (it, i) {
    var ok = marks[it.id] === true;
    var b = by[it.level] || (by[it.level] = { n: 0, right: 0, total: 0, got: 0 });
    b.n++; b.total += it.points; if (ok) { b.right++; b.got += it.points; }
  });
  var placed = null, stopped = false, note = '';
  var rates = levels.map(function (l) {
    var b = by[l.level];
    var rate = b && b.total ? b.got / b.total : null;
    var passed = rate !== null && rate >= l.pass;
    if (!stopped) {
      if (rate === null) { stopped = true; note = l.level + ' 문항이 없어 그 위 레벨은 판정하지 않았습니다.'; }
      else if (passed) placed = l;
      else stopped = true;
    }
    return { level: l.level, name: l.name, n: b ? b.n : 0, right: b ? b.right : 0, rate: rate, pass: l.pass, passed: passed };
  });
  var lo = levels.map(function (l) { return l.level; });
  var upto = Math.max(placed ? lo.indexOf(placed.level) : 0, 0);
  items.forEach(function (it) {
    var k = lo.indexOf(it.level);
    if (k < 0 || k > upto) return;
    var a = ar[it.area] || (ar[it.area] = { total: 0, got: 0 });
    a.total += it.points; if (marks[it.id] === true) a.got += it.points;
  });
  var weak = Object.keys(ar).filter(function (k) { return ar[k].got / ar[k].total < AREA_PASS; })
    .map(function (k) { return { area: k, rate: ar[k].got / ar[k].total }; });
  var wrong = [], got = 0, total = 0;
  items.forEach(function (it, i) {
    total += it.points;
    if (marks[it.id] === true) got += it.points; else wrong.push(i + 1);
  });
  return {
    rates: rates,
    placed: placed ? placed.level : '',
    placedName: placed ? placed.name : levels[0].level + ' 미만',
    suggestion: placed ? placed.next : levels[0].level + ' 내용을 처음부터 다지는 것으로 시작합니다.',
    note: note, weak: weak, wrong: wrong, got: got, total: total
  };
}

function pct_(r) { return r === null ? '-' : Math.round(r * 100) + '%'; }

/** arg = [문제집 ID, 학생 기호, {문항ID: true/false}, 메모, {문항ID: {why, note}}(틀린 문항의 이유, 선택)] */
function scoreTest(arg) {
  var bookId = arg[0], student = String(arg[1] || '').trim(), marks = arg[2] || {}, memo = String(arg[3] || '').trim();
  if (!student) throw new Error('학생 기호를 적어 주세요. 예: 학생A');
  if (student.length > 12) throw new Error('학생 기호는 12자 이내로 적어 주세요. 실명은 쓰지 않습니다.');
  var b = getBooklets().filter(function (x) { return x.id === bookId; })[0];
  if (!b) throw new Error('문제집을 찾을 수 없습니다: ' + bookId);
  var missing = b.items.filter(function (it) { return marks[it.id] !== true && marks[it.id] !== false; });
  if (missing.length) throw new Error('채점하지 않은 문항이 ' + missing.length + '개 있습니다.');
  var levels = getLevels_();
  var r = judge_(b.items, marks, levels);
  var sh = sheet_(RESULT_SHEET, RESULT_HEADER);
  var row = sh.getLastRow() + 1;
  sh.getRange(row, 1, 1, RESULT_HEADER.length).setNumberFormat('@').setValues([[
    now_(), b.id, student, r.got + ' / ' + r.total,
    r.rates.map(function (x) { return x.level + ' ' + pct_(x.rate); }).join(' · '),
    r.placed ? r.placed + ' ' + r.placedName : r.placedName,
    r.weak.map(function (w) { return w.area + ' ' + pct_(w.rate); }).join(', ') || '없음',
    r.wrong.join(', ') || '없음', memo
  ]]);
  r.bookId = b.id; r.student = student;
  r.noted = saveWrong_(b, student, marks, arg[4] || {});
  return r;
}

/* ---------- 오답노트 ---------- */

/** 틀린 문항을 이유·메모와 함께 '오답노트' 탭에 한 줄씩 남깁니다. */
function saveWrong_(b, student, marks, reasons) {
  var t = now_();
  var rows = b.items.filter(function (it) { return marks[it.id] === false; }).map(function (it) {
    var r = reasons[it.id] || {};
    var why = WHY_LIST.indexOf(r.why) >= 0 ? r.why : '미기록';
    return [t, student, b.id, it.id, it.level, it.area, it.question, it.answer, why, String(r.note || '').slice(0, 200)];
  });
  if (!rows.length) return 0;
  var sh = sheet_(WRONG_SHEET, WRONG_HEADER);
  var start = sh.getLastRow() + 1;
  sh.getRange(start, 1, rows.length, WRONG_HEADER.length).setNumberFormat('@').setValues(rows);
  return rows.length;
}

function readWrong_() {
  var rows = sheet_(WRONG_SHEET, WRONG_HEADER).getDataRange().getDisplayValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    var d = rows[i];
    if (!d[1] || !d[3]) continue;
    out.push({ time: d[0], student: d[1], bookId: d[2], id: d[3], level: d[4], area: d[5], question: d[6], answer: d[7], why: d[8], note: d[9] });
  }
  return out;
}

/**
 * 비슷한 문제 추천: 문제은행의 검수완료 문항 가운데
 *   1순위 같은 레벨·같은 영역, 2순위 같은 영역의 한 단계 아래 레벨에서 고릅니다.
 * 그 학생이 이미 푼 문제집의 문항과 다른 오답 추천에 이미 나온 문항은 빼고, 오답마다 최대 2개를 고릅니다.
 */
function recommend_(notes, bank, levels, seen) {
  var lo = levels.map(function (l) { return l.level; });
  var used = {};
  return notes.map(function (n) {
    var k = lo.indexOf(n.level);
    var pool = bank.filter(function (x) { return x.review === REVIEWED && !seen[x.id] && !used[x.id] && x.area === n.area; });
    var same = pool.filter(function (x) { return x.level === n.level; });
    var lower = k > 0 ? pool.filter(function (x) { return x.level === lo[k - 1]; }) : [];
    var pick = same.slice(0, 2).map(function (x) { return { item: x, why: '같은 레벨·영역' }; });
    lower.slice(0, 2 - pick.length).forEach(function (x) { pick.push({ item: x, why: '한 단계 아래 레벨, 같은 영역' }); });
    pick.forEach(function (p) { used[p.item.id] = true; });
    n.recs = pick.map(function (p) {
      var x = p.item;
      return { id: x.id, level: x.level, area: x.area, question: x.question, choices: x.choices, answer: x.answer, explanation: x.explanation, why: p.why };
    });
    return n;
  });
}

/** 학생 기호 목록과, 고른 학생의 오답노트(최근 것이 위)와 추천 문항을 돌려줍니다. */
function getWrongNotes(student) {
  var all = readWrong_();
  var students = [];
  all.forEach(function (n) { if (students.indexOf(n.student) < 0) students.push(n.student); });
  student = String(student || '').trim();
  if (!student) return { students: students, notes: [], byWhy: {} };
  var notes = all.filter(function (n) { return n.student === student; }).reverse();
  var seen = {};
  var books = {};
  getBooklets().forEach(function (b) { books[b.id] = b; });
  notes.forEach(function (n) {
    seen[n.id] = true;
    (books[n.bookId] ? books[n.bookId].items : []).forEach(function (x) { seen[x.id] = true; });
  });
  var byWhy = {};
  notes.forEach(function (n) { byWhy[n.why] = (byWhy[n.why] || 0) + 1; });
  return { students: students, student: student, notes: recommend_(notes, readBank_(), getLevels_(), seen), byWhy: byWhy };
}

/* ---------- 연결 확인 ---------- */

var CHECK_ITEMS = [
  ['마지막 확인 시각', '연결 시험을 누른 시각입니다.'],
  ['연결된 시트', '참가자는 자기 사본 이름이 나와야 합니다.'],
  ['레벨 기준표', "0개이거나 오류가 나오면 '레벨 기준표' 탭 이름과 A열을 확인합니다."],
  ['문제은행', '검수완료 문항이 있어야 문제집을 만들 수 있습니다.'],
  ['API 키(선택)', '없어도 문제집 만들기와 채점은 됩니다. AI 변형을 쓰려면 스크립트 속성에 GEMINI_API_KEY를 저장합니다.'],
  ['사용 모델', '404 오류가 나면 스크립트 속성 GEMINI_MODEL에 Google AI Studio의 모델 이름을 넣습니다.'],
  ['AI 응답 시험', '인사 한 문장이 나오면 연결된 것입니다.'],
  ['종합 판정', '정상이 나오면 배포 > 새 배포 > 웹 앱으로 넘어갑니다.']
];

function testConnection() {
  var OK = '정상', BAD = '확인 필요', NONE = '미설정', SKIP = '건너뜀';
  var ss = getSS_(), st = getStatus(), rows = [];
  rows.push([now_('yyyy-MM-dd HH:mm:ss'), OK]);
  rows.push([ss.getName(), OK]);
  try { var lv = getLevels_(); rows.push([lv.length + '개 (' + lv.map(function (l) { return l.level; }).join(', ') + ')', OK]); }
  catch (e) { rows.push([e.message, BAD]); }
  try {
    var items = readBank_();
    var done = items.filter(function (x) { return x.review === REVIEWED; }).length;
    rows.push(['전체 ' + items.length + '개 / 검수완료 ' + done + '개', done > 0 ? OK : BAD]);
  } catch (e) { rows.push([e.message, BAD]); }
  rows.push([st.hasKey ? '저장됨' : '없음', st.hasKey ? OK : NONE]);
  rows.push([st.model, OK]);
  var aiOk = false;
  if (st.hasKey) {
    try { rows.push([String(callGemini_('한 문장으로 인사해 줘.')).trim().slice(0, 120), OK]); aiOk = true; }
    catch (e) { rows.push([e.message, BAD]); }
  } else rows.push(['키가 없어 AI 호출을 하지 않았습니다.', SKIP]);
  var bad = rows.some(function (r) { return r[1] === BAD; });
  var summary = bad ? ['확인 필요 항목이 있습니다. 해당 줄의 조치 안내를 보세요.', BAD]
    : aiOk ? ['문제집 만들기, 채점, AI 변형을 모두 쓸 수 있습니다.', OK]
    : ['문제집 만들기와 채점을 쓸 수 있습니다. AI 변형은 키를 저장하면 열립니다.', OK];
  rows.push(summary);

  var sh = ss.getSheetByName(CHECK_SHEET) || ss.insertSheet(CHECK_SHEET);
  sh.getRange('A1').setValue('연결 확인');
  sh.getRange('A2').setValue('메뉴 레벨 테스트 > 연결 시험을 누르면 결과와 상태 칸이 새로 채워집니다. API 키 값은 어디에도 표시하지 않습니다.');
  sh.getRange('A4:D4').setValues([['확인 항목', '결과', '상태', '조치 안내']]);
  sh.getRange(5, 1, CHECK_ITEMS.length, 4).setNumberFormat('@')
    .setValues(CHECK_ITEMS.map(function (c, i) { return [c[0], rows[i][0], rows[i][1], c[1]]; }));
  ss.setActiveSheet(sh);
  notify_('종합 판정: ' + summary[0] + "\n\n자세한 결과는 '" + CHECK_SHEET + "' 탭에 적었습니다.");
}

function notify_(text) {
  try { SpreadsheetApp.getUi().alert('레벨 테스트', text, SpreadsheetApp.getUi().ButtonSet.OK); }
  catch (e) { Logger.log(text); }
}
````
