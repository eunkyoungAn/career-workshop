/** 1단계: 시트 칸에 =GUGUDAN(A2) 처럼 씁니다. @customfunction */
function GUGUDAN(n) {
  const rows = [];
  for (let i = 1; i <= 9; i++) rows.push([n + ' × ' + i + ' = ' + n * i]);
  return rows;
}

/** 2단계: 웹앱 주소를 열면 Index.html 화면을 보여 줍니다. */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('하늘반 구구단')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** 화면(Index.html)이 부르는 함수: n단 9줄을 돌려줍니다. */
function getGugudan(n) {
  return GUGUDAN(Number(n)).map(function (r) { return r[0]; });
}
