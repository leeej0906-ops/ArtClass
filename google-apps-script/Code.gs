/* ============================================================
   ArtClass — Google Apps Script 웹앱 (Code.gs)
   상담 신청 폼(POST) 데이터를 구글 스프레드시트에 한 줄씩 기록합니다.
   스프레드시트에 '바인딩'된 스크립트로 사용하세요. (아래 README 참고)
   ============================================================ */

var SHEET_NAME = '상담신청';
var HEADERS = ['접수일시', '이름', '연락처', '관심 프로그램', '문의 내용', '개인정보 동의'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000); // 동시 제출 시 행 충돌 방지
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    // 헤더가 없으면 최초 1회 생성
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    var data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    sheet.appendRow([
      data.submittedAt || new Date(),
      data.name || '',
      data.phone || '',
      data.program || '',
      data.message || '',
      data.consent || '',
    ]);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// 배포 확인용 (브라우저로 URL 접속 시)
function doGet() {
  return json({ ok: true, service: 'ArtClass 상담신청 수신 정상 동작' });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
