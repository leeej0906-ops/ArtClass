/* ============================================================
   ArtClass — main.js
   전역 인터랙션 + 데이터 렌더링 (순수 클라이언트 JS, 서버 불필요)
   데이터 출처: window.ARTCLASS_DATA (js/data.js)
   - 네비게이션(모바일 토글 / 스크롤스파이)
   - 프로그램 안내 탭
   - 수상실적 타임라인
   - 수강 후기 + 대상별 필터
   - 수업 시간표
   - 학원 정보(전화/주소/카카오) 바인딩
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.ARTCLASS_DATA || {};

  /* ---------- 1. 모바일 네비게이션 토글 ---------- */

  function initNavToggle() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('global-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.querySelector('.sr-only').textContent = isOpen ? '메뉴 닫기' : '메뉴 열기';
    });

    // 메뉴 항목 클릭 시 닫기 (모바일)
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 2. 스크롤스파이 (현재 섹션 메뉴 강조) ---------- */

  function initScrollSpy() {
    var links = Array.prototype.slice.call(
      document.querySelectorAll('#global-nav a[href^="#"]')
    );
    if (!links.length || !('IntersectionObserver' in window)) return;

    var map = new Map(); // section -> link
    links.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section) map.set(section, link);
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = map.get(entry.target);
          if (!link) return;
          if (entry.isIntersecting) {
            links.forEach(function (l) { l.classList.remove('is-active'); });
            link.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    map.forEach(function (_link, section) { observer.observe(section); });
  }

  /* ---------- 3. 프로그램 안내 (탭) ---------- */

  function initPrograms() {
    var tablist = document.getElementById('program-tabs');
    var panels = document.getElementById('program-panels');
    var data = DATA.programs;
    if (!tablist || !panels || !data) return;

    tablist.innerHTML = '';
    panels.innerHTML = '';

    data.forEach(function (program, index) {
      var tabId = 'tab-' + program.id;
      var panelId = 'panel-' + program.id;
      var isFirst = index === 0;

      /* --- 탭 (아이콘 + 라벨) --- */
      var tab = document.createElement('button');
      tab.className = 'program-tab';
      tab.type = 'button';
      tab.id = tabId;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panelId);
      tab.setAttribute('aria-selected', String(isFirst));
      if (program.icon) {
        var tabIcon = document.createElement('span');
        tabIcon.className = 'program-tab-icon';
        tabIcon.setAttribute('aria-hidden', 'true');
        tabIcon.textContent = program.icon;
        tab.appendChild(tabIcon);
      }
      tab.appendChild(document.createTextNode(program.label || program.name));
      tablist.appendChild(tab);

      /* --- 패널 --- */
      var panel = document.createElement('div');
      panel.className = 'program-panel';
      panel.id = panelId;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tabId);
      if (!isFirst) panel.hidden = true;

      var layout = document.createElement('div');
      layout.className = 'program-layout';

      /* 좌측: 제목 · 설명 · 카드 2종 */
      var main = document.createElement('div');
      main.className = 'program-main';

      var name = document.createElement('h3');
      name.className = 'program-name';
      name.textContent = program.name;

      var desc = document.createElement('p');
      desc.className = 'program-desc';
      desc.textContent = program.description || '';

      var cards = document.createElement('div');
      cards.className = 'program-cards';

      /* 커리큘럼 카드 */
      var curCard = document.createElement('div');
      curCard.className = 'program-card';
      var curTitle = document.createElement('h4');
      curTitle.className = 'program-card-title';
      curTitle.innerHTML = '<span class="program-card-icon" aria-hidden="true">📖</span>커리큘럼';
      curCard.appendChild(curTitle);
      var curList = document.createElement('ul');
      curList.className = 'program-checklist';
      (program.curriculum || []).forEach(function (line) {
        var li = document.createElement('li');
        li.textContent = line;
        curList.appendChild(li);
      });
      curCard.appendChild(curList);

      /* 시간표 & 수강료 카드 */
      var infoCard = document.createElement('div');
      infoCard.className = 'program-card';
      var infoTitle = document.createElement('h4');
      infoTitle.className = 'program-card-title';
      infoTitle.innerHTML = '<span class="program-card-icon" aria-hidden="true">🕐</span>시간표 &amp; 수강료';
      infoCard.appendChild(infoTitle);

      var sched = document.createElement('div');
      sched.className = 'program-schedule';
      (program.schedule || []).forEach(function (s) {
        var slot = document.createElement('div');
        slot.className = 'program-slot';
        var sl = document.createElement('span');
        sl.className = 'slot-label';
        sl.textContent = s.label;
        var st = document.createElement('span');
        st.className = 'slot-time';
        st.textContent = s.time;
        slot.append(sl, st);
        sched.appendChild(slot);
      });
      infoCard.appendChild(sched);

      var divider = document.createElement('hr');
      divider.className = 'program-divider';
      infoCard.appendChild(divider);

      var price = document.createElement('p');
      price.className = 'program-price';
      price.textContent = program.price;
      infoCard.appendChild(price);

      if (program.priceNote) {
        var note = document.createElement('p');
        note.className = 'program-price-note';
        note.textContent = program.priceNote;
        infoCard.appendChild(note);
      }

      cards.append(curCard, infoCard);
      main.append(name, desc, cards);

      /* 우측: 사진 · 후기 카드 · CTA */
      var aside = document.createElement('aside');
      aside.className = 'program-aside';

      if (program.image) {
        var photo = document.createElement('img');
        photo.className = 'program-photo';
        photo.src = program.image;
        photo.alt = program.imageAlt || program.name;
        photo.loading = 'lazy';
        aside.appendChild(photo);
      }

      if (program.testimonial) {
        var quoteCard = document.createElement('div');
        quoteCard.className = 'program-quote-card';
        var quote = document.createElement('blockquote');
        quote.className = 'program-quote';
        quote.textContent = '“' + program.testimonial.text + '”';
        var author = document.createElement('p');
        author.className = 'program-quote-author';
        author.textContent = '— ' + program.testimonial.author;
        quoteCard.append(quote, author);
        aside.appendChild(quoteCard);
      }

      layout.append(main, aside);
      panel.appendChild(layout);
      panels.appendChild(panel);
    });

    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    function activate(tab) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
    }

    tablist.addEventListener('click', function (e) {
      var tab = e.target.closest('[role="tab"]');
      if (tab) activate(tab);
    });

    tablist.addEventListener('keydown', function (e) {
      var current = tabs.indexOf(document.activeElement);
      if (current === -1) return;
      var next = null;
      if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      if (next !== null) {
        e.preventDefault();
        tabs[next].focus();
        activate(tabs[next]);
      }
    });
  }

  /* ---------- 4. 수상실적 타임라인 ---------- */

  function initAwards() {
    var list = document.getElementById('awards-list');
    var data = DATA.awards;
    if (!list || !data) return;

    list.setAttribute('aria-busy', 'false');
    list.innerHTML = '';

    data.forEach(function (award) {
      var item = document.createElement('li');
      item.className = 'award-item';

      var year = document.createElement('span');
      year.className = 'award-year';
      year.textContent = award.year;

      var body = document.createElement('div');
      body.className = 'award-body';

      var name = document.createElement('h3');
      name.className = 'award-name';
      name.textContent = award.name;

      var detail = document.createElement('p');
      detail.className = 'award-detail';
      detail.textContent = award.detail;

      body.append(name, detail);
      item.append(year, body);
      list.appendChild(item);
    });
  }

  /* ---------- 5. 수강 후기 + 대상별 필터 ---------- */

  function initReviews() {
    var list = document.getElementById('review-list');
    var filters = document.getElementById('review-filters');
    var data = DATA.reviews;
    if (!list || !data) return;

    list.setAttribute('aria-busy', 'false');
    list.innerHTML = '';

    data.forEach(function (review) {
      var item = document.createElement('li');
      item.className = 'review-item';
      item.dataset.target = review.target;

      var stars = Math.max(0, Math.min(5, Number(review.rating) || 0));
      var rating = document.createElement('div');
      rating.className = 'review-rating';
      rating.setAttribute('aria-label', '별점 ' + stars + '점 / 5점');
      rating.textContent = '★'.repeat(stars) + '☆'.repeat(5 - stars);

      var text = document.createElement('blockquote');
      text.className = 'review-text';
      text.textContent = review.text;

      var author = document.createElement('p');
      author.className = 'review-author';
      author.textContent = review.author + ' · ' + review.program;

      item.append(rating, text, author);
      list.appendChild(item);
    });

    if (filters) {
      var buttons = Array.prototype.slice.call(filters.querySelectorAll('.review-filter'));
      var items = Array.prototype.slice.call(list.querySelectorAll('.review-item'));

      filters.addEventListener('click', function (e) {
        var btn = e.target.closest('.review-filter');
        if (!btn) return;
        var filter = btn.dataset.filter;

        buttons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        items.forEach(function (item) {
          var match = filter === 'all' || item.dataset.target === filter;
          item.hidden = !match;
        });
      });
    }
  }

  /* ---------- 6. 수업 시간표 ---------- */

  function initSchedule() {
    var head = document.getElementById('schedule-head');
    var body = document.getElementById('schedule-body');
    var data = DATA.schedule;
    if (!head || !body || !data) return;

    var headRow = document.createElement('tr');
    var timeTh = document.createElement('th');
    timeTh.scope = 'col';
    timeTh.textContent = '시간';
    headRow.appendChild(timeTh);
    data.days.forEach(function (day) {
      var th = document.createElement('th');
      th.scope = 'col';
      th.textContent = day;
      headRow.appendChild(th);
    });
    head.innerHTML = '';
    head.appendChild(headRow);

    body.innerHTML = '';
    data.rows.forEach(function (row) {
      var tr = document.createElement('tr');
      var th = document.createElement('th');
      th.scope = 'row';
      th.textContent = row.time;
      tr.appendChild(th);
      row.slots.forEach(function (slot) {
        var td = document.createElement('td');
        td.textContent = slot || '—';
        if (!slot) td.classList.add('slot-empty');
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
  }

  /* ---------- 7. 학원 정보 바인딩 (전화/주소/카카오) ---------- */

  function initAcademyInfo() {
    var a = DATA.academy;
    if (!a) return;

    // 오시는 길 영역
    var addr = document.querySelector('.academy-address');
    if (addr) addr.textContent = a.address;
    var telWrap = document.querySelector('.academy-tel a');
    if (telWrap) {
      telWrap.textContent = a.tel;
      telWrap.href = 'tel:' + a.tel.replace(/[^0-9]/g, '');
    }

    // 상담 원클릭 버튼
    var call = document.getElementById('quick-call');
    if (call) call.href = 'tel:' + a.tel.replace(/[^0-9]/g, '');
    var kakao = document.getElementById('quick-kakao');
    if (kakao && a.kakaoUrl) {
      kakao.href = a.kakaoUrl;
      kakao.target = '_blank';
      kakao.rel = 'noopener';
    }

    // 푸터
    var fAddr = document.querySelector('.footer-address');
    if (fAddr) fAddr.textContent = a.address;
    var fTel = document.querySelector('.footer-tel');
    if (fTel) fTel.textContent = a.tel;
  }

  /* ---------- 초기화 ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    initNavToggle();
    initScrollSpy();
    initPrograms();
    initAwards();
    initReviews();
    initSchedule();
    initAcademyInfo();
  });
})();
