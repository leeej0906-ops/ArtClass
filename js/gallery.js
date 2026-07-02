/* ============================================================
   ArtClass — gallery.js  (순수 클라이언트 JS, 서버 불필요)
   데이터 출처: window.ARTCLASS_DATA (js/data.js)
   - 강사 포트폴리오 렌더링 + 작품 확대 모달
   - 수강생 작품 갤러리 렌더링 + SNS 공유
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.ARTCLASS_DATA || {};

  // 이미지 로드 실패 시 플레이스홀더(SVG)로 대체 — 실제 이미지 준비 전 미리보기용
  function withFallback(img, label) {
    img.addEventListener('error', function onErr() {
      img.removeEventListener('error', onErr);
      var text = encodeURIComponent(label || 'ArtClass');
      img.src =
        'data:image/svg+xml;charset=utf-8,' +
        '%3Csvg xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22 width%3D%22600%22 height%3D%22600%22%3E' +
        '%3Crect width%3D%22600%22 height%3D%22600%22 fill%3D%22%23f2f2f2%22%2F%3E' +
        '%3Ctext x%3D%2250%25%22 y%3D%2250%25%22 fill%3D%22%23929292%22 font-family%3D%22sans-serif%22 ' +
        'font-size%3D%2226%22 text-anchor%3D%22middle%22 dominant-baseline%3D%22middle%22%3E' +
        text +
        '%3C%2Ftext%3E%3C%2Fsvg%3E';
    });
  }

  /* ---------- 1. 강사 포트폴리오 + 확대 모달 ---------- */

  function initPortfolio() {
    var grid = document.getElementById('portfolio-grid');
    var modal = document.getElementById('portfolio-modal');
    var data = DATA.portfolio;
    if (!grid || !data) return;

    grid.setAttribute('aria-busy', 'false');
    grid.innerHTML = '';

    data.forEach(function (work) {
      var li = document.createElement('li');
      li.className = 'portfolio-item';

      // 영상 항목: iframe 카드로 렌더링 (모달/확대 없음)
      if (work.video) {
        var vFigure = document.createElement('figure');
        vFigure.className = 'portfolio-figure';

        var videoBox = document.createElement('div');
        videoBox.className = 'portfolio-video';

        var iframe = document.createElement('iframe');
        iframe.src = work.video;
        iframe.title = work.title;
        iframe.loading = 'lazy';
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute(
          'allow',
          'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
        );
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        iframe.setAttribute('allowfullscreen', '');
        videoBox.appendChild(iframe);

        var vCaption = document.createElement('figcaption');
        vCaption.className = 'portfolio-caption';
        var vTitle = document.createElement('h3');
        vTitle.className = 'portfolio-item-title';
        vTitle.textContent = work.title;
        var vTech = document.createElement('p');
        vTech.className = 'portfolio-item-technique';
        vTech.textContent = work.technique;
        var vDesc = document.createElement('p');
        vDesc.className = 'portfolio-item-desc';
        vDesc.textContent = work.description;
        vCaption.append(vTitle, vTech, vDesc);

        vFigure.append(videoBox, vCaption);
        li.appendChild(vFigure);
        grid.appendChild(li);
        return;
      }

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'portfolio-trigger';
      trigger.setAttribute('aria-haspopup', 'dialog');

      var figure = document.createElement('figure');
      figure.className = 'portfolio-figure';

      var img = document.createElement('img');
      img.className = 'portfolio-image';
      img.src = work.image;
      img.alt = work.title + ' — ' + work.technique + ' 작품';
      img.loading = 'lazy';
      withFallback(img, work.title);

      var caption = document.createElement('figcaption');
      caption.className = 'portfolio-caption';

      var title = document.createElement('h3');
      title.className = 'portfolio-item-title';
      title.textContent = work.title;

      var technique = document.createElement('p');
      technique.className = 'portfolio-item-technique';
      technique.textContent = work.technique;

      var desc = document.createElement('p');
      desc.className = 'portfolio-item-desc';
      desc.textContent = work.description;

      caption.append(title, technique, desc);
      figure.append(img, caption);
      trigger.appendChild(figure);
      li.appendChild(trigger);
      grid.appendChild(li);

      trigger.addEventListener('click', function () {
        openModal(work);
      });
    });

    /* --- 모달 제어 --- */
    if (!modal) return;

    var modalImg = modal.querySelector('.modal-image');
    var modalTitle = modal.querySelector('.modal-title');
    var modalDesc = modal.querySelector('.modal-desc');
    var closeBtn = modal.querySelector('.modal-close');
    var lastFocused = null;

    function openModal(work) {
      lastFocused = document.activeElement;
      withFallback(modalImg, work.title);
      modalImg.src = work.image;
      modalImg.alt = work.title + ' — ' + work.technique + ' 작품';
      modalTitle.textContent = work.title + ' · ' + work.technique;
      modalDesc.textContent = work.description;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  /* ---------- 2. 수강생 작품 갤러리 + SNS 공유 ---------- */

  function initStudentGallery() {
    var grid = document.getElementById('gallery-grid');
    var data = DATA.gallery;
    if (!grid || !data) return;

    grid.setAttribute('aria-busy', 'false');
    grid.innerHTML = '';

    data.forEach(function (work) {
      var li = document.createElement('li');
      li.className = 'gallery-item';

      var figure = document.createElement('figure');
      figure.className = 'gallery-figure';

      var img = document.createElement('img');
      img.className = 'gallery-image';
      img.src = work.image;
      img.alt = work.title + ' — ' + work.student + ' 작품';
      img.loading = 'lazy';
      withFallback(img, work.title);

      var caption = document.createElement('figcaption');
      caption.className = 'gallery-caption';

      var title = document.createElement('p');
      title.className = 'gallery-item-title';
      title.textContent = work.title + ' · ' + work.student;

      var share = document.createElement('div');
      share.className = 'gallery-share';

      var kakaoBtn = document.createElement('button');
      kakaoBtn.type = 'button';
      kakaoBtn.className = 'share-btn share-kakao';
      kakaoBtn.textContent = '카카오톡';
      kakaoBtn.addEventListener('click', function () { shareKakao(work); });

      var shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = 'share-btn share-instagram';
      shareBtn.textContent = '공유하기';
      shareBtn.addEventListener('click', function () { shareGeneric(work); });

      share.append(kakaoBtn, shareBtn);
      caption.append(title, share);
      figure.append(img, caption);
      li.appendChild(figure);
      grid.appendChild(li);
    });
  }

  /* ---------- 공유 로직 ---------- */

  function buildShareData(work) {
    return {
      title: 'ArtClass 수강생 작품 — ' + work.title,
      text: work.student + '님의 작품 「' + work.title + '」',
      url: window.location.origin + window.location.pathname + '#student-gallery',
    };
  }

  // 카카오톡 공유: Kakao SDK 초기화 시 SDK 사용, 없으면 폴백
  function shareKakao(work) {
    var share = buildShareData(work);
    if (window.Kakao && window.Kakao.isInitialized && window.Kakao.isInitialized()) {
      window.Kakao.Share.sendDefault({
        objectType: 'feed',
        content: {
          title: share.title,
          description: share.text,
          imageUrl: window.location.origin + '/' + work.image,
          link: { mobileWebUrl: share.url, webUrl: share.url },
        },
      });
      return;
    }
    shareGeneric(work);
  }

  // 범용 공유: Web Share API(모바일) → 클립보드 → prompt
  function shareGeneric(work) {
    var share = buildShareData(work);
    if (navigator.share) {
      navigator.share(share).catch(function () {});
      return;
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(share.url).then(function () {
        alert('링크가 복사되었습니다. 원하는 곳에 붙여넣어 공유하세요.');
      });
      return;
    }
    window.prompt('아래 링크를 복사해 공유하세요.', share.url);
  }

  /* ---------- 초기화 ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    initPortfolio();
    initStudentGallery();
  });
})();
