/** 웹 앱 주소를 열면 ChristmasTree.html을 표시합니다. */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('ChristmasTree')
    .setTitle('Merry Christmas')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
