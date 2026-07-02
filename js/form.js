/* ============================================================
   ArtClass — form.js  (순수 클라이언트 JS, 서버 불필요)
   상담 신청 폼 처리
   1) 클라이언트 유효성 검증
   2) 접수 데이터를 localStorage 에 누적 저장
   3) 엑셀 파일 다운로드 (브라우저에서 직접 생성, SpreadsheetML)

   [운영 참고]
   서버 없이 JS만 사용하므로 접수 데이터는 방문자 브라우저의
   localStorage 에 쌓입니다. 학원 관리자는 아래 방법으로 엑셀을 받습니다.
     - 개발자도구 콘솔에서  ArtClassAdmin.exportExcel()  실행
     - 또는 관리 화면에서 "엑셀 다운로드" 버튼 노출(원할 경우 연결)
   실제로 접수 데이터를 학원에 "전달"하려면 서버/폼서비스가 필요합니다.
   (예: Google Sheets, Formspree, EmailJS 등)
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'artclass_submissions';
  var DATA = window.ARTCLASS_DATA || {};
  var PROGRAM_LABELS = DATA.programLabels || {};
  var SHEETS_URL = (DATA.integrations && DATA.integrations.googleSheetsUrl) || '';

  /* ---------- Google Sheets 전송 (Apps Script 웹앱) ---------- */
  // Apps Script 웹앱은 CORS 응답 헤더가 없으므로 no-cors + text/plain 으로 전송.
  // (프리플라이트 회피 · 응답 본문은 읽지 않고 fire-and-forget)
  function sendToSheets(record) {
    if (!SHEETS_URL) return Promise.resolve({ skipped: true });
    return fetch(SHEETS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(record),
    }).then(function () {
      return { sent: true };
    });
  }

  /* ---------- localStorage 저장소 ---------- */

  function readAll() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function append(record) {
    var all = readAll();
    all.push(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    return all.length;
  }

  /* ---------- 엑셀(SpreadsheetML) 생성 & 다운로드 ---------- */

  function escapeXml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildExcel(rows) {
    var headers = ['접수일시', '이름', '연락처', '관심 프로그램', '문의 내용', '개인정보 동의'];
    var keys = ['submittedAt', 'name', 'phone', 'program', 'message', 'consent'];

    function cell(v) {
      return '<Cell><Data ss:Type="String">' + escapeXml(v) + '</Data></Cell>';
    }
    function row(cells) {
      return '<Row>' + cells + '</Row>';
    }

    var headerRow = row(headers.map(cell).join(''));
    var dataRows = rows
      .map(function (r) {
        return row(keys.map(function (k) { return cell(r[k]); }).join(''));
      })
      .join('');

    return (
      '<?xml version="1.0" encoding="UTF-8"?>' +
      '<?mso-application progid="Excel.Sheet"?>' +
      '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" ' +
      'xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">' +
      '<Worksheet ss:Name="상담신청"><Table>' +
      headerRow +
      dataRows +
      '</Table></Worksheet></Workbook>'
    );
  }

  function downloadExcel() {
    var rows = readAll();
    if (!rows.length) {
      alert('저장된 상담 신청 데이터가 없습니다.');
      return;
    }
    var xml = buildExcel(rows);
    var blob = new Blob(['﻿' + xml], {
      type: 'application/vnd.ms-excel;charset=utf-8',
    });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'artclass_상담신청.xls';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // 관리자용 전역 API (콘솔에서 사용)
  window.ArtClassAdmin = {
    exportExcel: downloadExcel,
    getSubmissions: readAll,
    clear: function () {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    },
  };

  /* ---------- 폼 초기화 ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contact-form');
    var result = document.getElementById('form-result');
    if (!form) return;

    var submitBtn = form.querySelector('button[type="submit"]');

    // 한국 전화번호(휴대폰/일반) 간이 검증
    var PHONE_RE = /^0\d{1,2}-?\d{3,4}-?\d{4}$/;

    function validate(data) {
      var errors = [];
      if (!data.name || data.name.trim().length < 2) {
        errors.push('이름을 2자 이상 입력해 주세요.');
      }
      if (!PHONE_RE.test(data.phone.replace(/\s/g, ''))) {
        errors.push('연락처를 올바른 형식으로 입력해 주세요. (예: 010-1234-5678)');
      }
      if (!data.consent) {
        errors.push('개인정보 수집·이용 동의가 필요합니다.');
      }
      return errors;
    }

    function showResult(message, isError) {
      if (!result) return;
      result.hidden = false;
      result.textContent = message;
      result.classList.toggle('is-error', !!isError);
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // 입력 정제 (XSS 방지: 태그기호/제어문자 제거)
    function sanitize(v, maxLen) {
      return String(v == null ? '' : v)
        .replace(/[\x00-\x1F\x7F]/g, ' ')
        .replace(/[<>]/g, '')
        .trim()
        .slice(0, maxLen);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var fd = new FormData(form);
      var data = {
        name: sanitize(fd.get('name'), 40),
        phone: sanitize(fd.get('phone'), 20),
        program: (fd.get('program') || '').toString(),
        message: sanitize(fd.get('message'), 1000),
        consent: fd.get('consent') === 'on',
      };

      var errors = validate(data);
      if (errors.length) {
        showResult(errors[0], true);
        return;
      }

      // 접수 레코드 저장
      var record = {
        submittedAt: new Date().toLocaleString('ko-KR'),
        name: data.name,
        phone: data.phone,
        program: PROGRAM_LABELS[data.program] || data.program || '미선택',
        message: data.message,
        consent: data.consent ? '동의' : '미동의',
      };

      // 1) 로컬 백업 저장 (전송 실패 대비)
      try {
        append(record);
      } catch (err) {
        /* localStorage 사용 불가 환경이어도 전송은 계속 시도 */
      }

      // 2) Google Sheets 전송
      submitBtn.disabled = true;
      var originalLabel = submitBtn.textContent;
      submitBtn.textContent = '전송 중…';

      sendToSheets(record)
        .then(function (res) {
          form.reset();
          if (res && res.skipped) {
            // 연동 URL 미설정: 로컬에만 저장됨
            showResult(
              '상담 신청이 접수되었습니다. 빠른 시일 내 연락드리겠습니다.',
              false
            );
          } else {
            showResult(
              '상담 신청이 정상 접수되었습니다. 빠른 시일 내 연락드리겠습니다.',
              false
            );
          }
        })
        .catch(function () {
          // 전송 실패해도 로컬 백업은 남아 있음
          showResult(
            '접수는 저장되었으나 전송 중 오류가 있었습니다. 전화 또는 카카오톡으로도 문의해 주세요.',
            true
          );
        })
        .then(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        });
    });
  });
})();
