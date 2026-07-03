/* ============================================================
   ArtClass — data.js
   콘텐츠 데이터 (서버/JSON 파일 없이 JS에 내장)
   * index.html 에서 가장 먼저 로드됨 → window.ARTCLASS_DATA 제공
   * 콘텐츠 수정은 이 파일만 편집하면 됩니다.
   ============================================================ */
window.ARTCLASS_DATA = {
  /* 학원 기본 정보 (연락처/주소/카카오 링크 등) */
  academy: {
    name: 'ArtClass 미술학원',
    tel: '02-123-4567',
    address: '서울특별시 ○○구 ○○로 12, 3층',
    kakaoUrl: 'https://pf.kakao.com/_yourchannel',
  },

  /* 1. 강사 포트폴리오 (video 필드가 있으면 영상 카드로 렌더링) */
  portfolio: [
    { id: 'pf-video', title: '학원 소개 영상', technique: '영상', description: '영상으로 만나는 ArtClass의 수업 이야기.', video: 'https://www.youtube.com/embed/jkjPPEXZnv8?rel=0' },
    { id: 'pf-01', title: '소녀', image: 'img/소녀.jpg' },
    { id: 'pf-02', title: '수묵화', image: 'img/수묵화.png' },
    { id: 'pf-03', title: '아련한 그때 전시회', image: 'img/아련한 그때.jpg' },
    { id: 'pf-04', title: '아련한 그때 전시회', image: 'img/아련한그때1.jpg' },
  ],

  /* 2. 수상실적 · 경력 타임라인 (대표 이력 2건) */
  awards: [
    { year: '2024', name: '대한민국 미술대전 입선', detail: "수채화 부문 '봄의 정원'으로 입선하였습니다." },
    { year: '2022', name: "개인전 '색의 온도' 개최", detail: '인사동 갤러리에서 유화 작품 30여 점을 선보인 첫 개인전입니다.' },
  ],

  /* 3. 대상별 프로그램 (탭별 상세 레이아웃) */
  programs: [
    {
      id: 'senior',
      label: '시니어반 (50+)',
      icon: '☺',
      name: '삶의 여유를 채우는 예술적 힐링, 시니어반',
      description:
        '은퇴 후의 새로운 활력을 위해 설계되었습니다. 눈이 편안한 밝은 조명과 넉넉한 여백이 있는 공간에서 천천히, 하지만 깊이 있게 예술을 만끽하세요.',
      curriculum: [
        '수채화의 기초: 맑은 색채 표현법',
        '풍경화 그리기: 여행의 추억 담기',
        '민화 및 한국화: 전통의 아름다움 재해석',
        '개인 작품집 제작 및 전시 지원',
      ],
      schedule: [
        { label: '오전반 (화, 목)', time: '10:30 - 12:30 (2시간)' },
        { label: '오후반 (수, 금)', time: '14:00 - 16:00 (2시간)' },
      ],
      price: '월 220,000원',
      priceNote: '(재료비 별도, 차/다과 무료 제공)',
      image: 'img/gallery/gl-03.jpg',
      imageAlt: '시니어반 수강생의 산수 풍경 작품',
      testimonial: {
        text: '아이들 다 키우고 나를 위해 시작한 첫 도전이었어요. 선생님이 천천히 설명해주셔서 너무 즐겁습니다.',
        author: '수강생 이순옥 님',
      },
    },
    {
      id: 'office',
      label: '직장인 취미반',
      icon: '🎨',
      name: '하루의 스트레스를 씻어내는, 직장인 취미반',
      description:
        '퇴근 후 부담 없이 즐기는 힐링 클래스. 수채화·유화 기초부터 나만의 작품 완성까지, 바쁜 일상 속 온전한 나만의 시간을 만들어 드립니다.',
      curriculum: [
        '드로잉 기초: 선과 형태 익히기',
        '수채화 · 아크릴 채색 기법',
        '유화로 완성하는 나만의 작품',
        '완성작 액자 제작 및 소장',
      ],
      schedule: [
        { label: '평일 저녁반 (화, 목)', time: '19:30 - 21:30 (2시간)' },
        { label: '주말반 (토)', time: '14:00 - 16:00 (2시간)' },
      ],
      price: '월 120,000원',
      priceNote: '(재료비 별도 · 정원 6명 소수정예)',
      image: 'img/gallery/gl-01.jpg',
      imageAlt: '직장인 취미반 수강생의 작품',
      testimonial: {
        text: '퇴근 후 스트레스가 확 풀려요. 실력에 맞게 차근차근 알려주셔서 첫 유화 작품을 완성했습니다!',
        author: '수강생 김○현 님',
      },
    },
    {
      id: 'kids',
      label: '초등 미술반',
      icon: '🧒',
      name: '창의력이 자라나는, 초등 미술반',
      description:
        '창의력과 표현력을 키우는 단계별 커리큘럼. 드로잉·채색·만들기를 골고루 경험하며 아이가 스스로 상상하고 완성하는 즐거움을 배웁니다.',
      curriculum: [
        '자유 드로잉으로 상상력 키우기',
        '다양한 재료로 채색·꾸미기',
        '입체 만들기 & 미술 놀이',
        '학기별 작품 전시회 참여',
      ],
      schedule: [
        { label: '방과후반 (월, 수, 금)', time: '15:00 - 17:00 (2시간)' },
        { label: '주말반 (토)', time: '10:00 - 12:00 (2시간)' },
      ],
      price: '월 100,000원',
      priceNote: '(재료비 포함 · 정원 8명)',
      image: 'img/gallery/gl-06.jpg',
      imageAlt: '초등 미술반 수강생의 작품',
      testimonial: {
        text: '아이가 학원 가는 날을 손꼽아 기다려요. 결과물도 눈에 띄게 좋아져서 등록하길 정말 잘했습니다.',
        author: '학부모 박○정 님',
      },
    },
  ],

  /* 4. 수강 후기 (target: office/parent/senior) */
  reviews: [
    { rating: 5, text: '퇴근 후 스트레스가 확 풀려요. 선생님이 실력에 맞게 차근차근 알려주셔서 첫 유화 작품을 완성했습니다!', author: '김○현', program: '직장인 취미반', target: 'office' },
    { rating: 5, text: '미술을 처음 배우는데도 부담이 없었어요. 두 달 만에 제 방에 걸 수채화가 생겼네요.', author: '이○수', program: '직장인 취미반', target: 'office' },
    { rating: 5, text: '아이가 학원 가는 날을 손꼽아 기다려요. 결과물도 눈에 띄게 좋아져서 등록하길 정말 잘했습니다.', author: '박○정', program: '초등 미술반', target: 'parent' },
    { rating: 4, text: '선생님이 아이 성향을 잘 파악해 지도해 주십니다. 방과후 수업에서 뵙고 학원까지 등록했어요.', author: '최○영', program: '초등 미술반', target: 'parent' },
    { rating: 5, text: '복지관 수업이 끝나 아쉬웠는데 여기서 계속 배울 수 있어 행복합니다. 글씨도 크고 화면이 편해요.', author: '이○옥', program: '시니어반', target: 'senior' },
    { rating: 5, text: '천천히 알려주셔서 따라가기 좋아요. 매주 오전이 기다려지는 즐거운 취미가 생겼습니다.', author: '정○자', program: '시니어반', target: 'senior' },
  ],

  /* 5. 수강생 작품 갤러리
     (샘플 작품 이미지: Art Institute of Chicago 오픈액세스 CC0.
      실제 수강생 작품으로 교체하세요.) */
  gallery: [
    { id: 'gl-01', title: '봄의 꽃', student: '직장인 취미반 · 김○현', image: 'img/gallery/gl-01.jpg' },
    { id: 'gl-02', title: '과일 정물', student: '직장인 취미반 · 이○수', image: 'img/gallery/gl-02.jpg' },
    { id: 'gl-03', title: '산수 풍경', student: '시니어반 · 이○옥', image: 'img/gallery/gl-03.jpg' },
    { id: 'gl-04', title: '꽃병', student: '시니어반 · 정○자', image: 'img/gallery/gl-04.jpg' },
    { id: 'gl-05', title: '바다 풍경', student: '직장인 취미반 · 강○미', image: 'img/gallery/gl-05.jpg' },
    { id: 'gl-06', title: '가을 단풍', student: '초등 미술반 · 한○준', image: 'img/gallery/gl-06.jpg' },
  ],

  /* 6. 수업 시간표 */
  schedule: {
    days: ['월', '화', '수', '목', '금', '토'],
    rows: [
      { time: '오전 10:00–12:00', slots: ['시니어반', '', '시니어반', '', '시니어반', '성인 주말반'] },
      { time: '오후 3:00–5:00', slots: ['초등 미술반', '초등 미술반', '초등 미술반', '초등 미술반', '초등 미술반', '초등 주말반'] },
      { time: '저녁 7:00–9:00', slots: ['직장인 취미반', '', '직장인 취미반', '', '직장인 취미반', ''] },
    ],
  },

  /* 관심 프로그램 값 → 표시 라벨 (폼/엑셀용) */
  programLabels: {
    office: '직장인 취미반',
    kids: '초등 미술반',
    senior: '시니어반',
    '': '미선택',
  },

  /* 외부 연동 설정 */
  integrations: {
    /* Google Apps Script 웹앱 배포 URL (…/exec)
       - google-apps-script/Code.gs 배포 후 받은 URL을 붙여넣으세요.
       - 비워두면 전송은 생략되고 localStorage 에만 저장됩니다. */
    googleSheetsUrl: '',
  },
};
