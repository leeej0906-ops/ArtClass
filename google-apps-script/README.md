# Google Sheets 연동 설정 (상담 신청 → 스프레드시트)

상담 신청 데이터를 구글 스프레드시트에 자동 기록하는 설정입니다.
서버 없이, 프론트엔드(순수 JS `fetch`) → Google Apps Script 웹앱 → 스프레드시트로 저장됩니다.

## 1. 스프레드시트 만들기
1. [sheets.new](https://sheets.new) 로 새 구글 스프레드시트를 만듭니다. (이름 예: `ArtClass 상담신청`)

## 2. Apps Script 붙여넣기
1. 스프레드시트 상단 메뉴 **확장 프로그램 → Apps Script** 클릭
2. 기본 `Code.gs` 내용을 지우고, 이 폴더의 [`Code.gs`](./Code.gs) 내용을 그대로 붙여넣습니다.
3. 저장(💾).

## 3. 웹앱으로 배포
1. 우측 상단 **배포 → 새 배포** 클릭
2. 유형 선택(⚙️) → **웹 앱**
3. 설정:
   - 설명: `ArtClass 상담신청`
   - 실행 계정: **나(본인)**
   - 액세스 권한: **모든 사용자(Anyone)**
4. **배포** → 권한 승인(최초 1회, 본인 구글 계정)
5. 표시되는 **웹 앱 URL**(`https://script.google.com/macros/s/…/exec`)을 복사합니다.

> 배포 URL을 브라우저로 열었을 때 `{"ok":true,"service":"…정상 동작"}` 이 보이면 성공입니다.

## 4. 사이트에 URL 연결
`js/data.js` 의 `integrations.googleSheetsUrl` 에 복사한 URL을 붙여넣습니다.

```js
integrations: {
  googleSheetsUrl: 'https://script.google.com/macros/s/여기에_복사한_URL/exec',
},
```

이제 상담 신청을 제출하면 스프레드시트 `상담신청` 시트에 한 줄씩 기록됩니다.
(스프레드시트는 엑셀 `.xlsx` 로 언제든 다운로드 가능합니다: 파일 → 다운로드 → Microsoft Excel)

## 참고
- URL을 비워두면 전송은 생략되고, 데이터는 방문자 브라우저 `localStorage` 에만 저장됩니다.
- 코드를 수정한 경우 **배포 → 배포 관리 → 편집(연필) → 버전: 새 버전 → 배포** 로 갱신하세요. (URL은 유지됩니다)
- 전송은 `no-cors` 방식이라 브라우저 콘솔에 응답이 보이지 않는 것이 정상입니다. 실제 기록 여부는 스프레드시트에서 확인하세요.
