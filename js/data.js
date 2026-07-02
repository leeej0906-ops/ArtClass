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
    { id: 'pf-video', title: '학원 소개 영상', technique: '영상', description: '영상으로 만나는 ArtClass의 수업 이야기.', video: 'https://www.youtube.com/embed/jkjPPEXZnv8?si=IoREFHM6ZiWqCbuM' },
    { id: 'pf-01', title: '봄의 정원', technique: '수채화', description: '따뜻한 봄 햇살 아래 만개한 정원을 투명 수채 기법으로 표현한 작품입니다.', image: 'images/portfolio/pf-01.webp' },
    { id: 'pf-02', title: '고요한 항구', technique: '유화', description: '저녁 무렵 항구의 정적을 두터운 임파스토 기법으로 담아낸 유화 작품입니다.', image: 'images/portfolio/pf-02.webp' },
    { id: 'pf-03', title: '도시의 밤', technique: '아크릴', description: '네온이 번지는 도시의 밤 풍경을 선명한 아크릴 컬러로 완성했습니다.', image: 'images/portfolio/pf-03.webp' },
    { id: 'pf-04', title: '정물 · 과일 바구니', technique: '색연필', description: '빛과 질감의 세밀한 표현을 색연필로 정교하게 묘사한 정물화입니다.', image: 'images/portfolio/pf-04.webp' },
    { id: 'pf-05', title: '소녀의 초상', technique: '목탄 드로잉', description: '명암의 극적인 대비로 인물의 감정을 담아낸 목탄 드로잉 작품입니다.', image: 'images/portfolio/pf-05.webp' },
    { id: 'pf-06', title: '겨울 숲', technique: '수채화', description: '눈 내린 겨울 숲의 차분한 색조를 번지기 기법으로 표현했습니다.', image: 'images/portfolio/pf-06.webp' },
  ],

  /* 2. 수상실적 · 경력 타임라인 */
  awards: [
    { year: '2024', name: '대한민국 미술대전 입선', detail: "수채화 부문 '봄의 정원'으로 입선하였습니다." },
    { year: '2022', name: "개인전 '색의 온도' 개최", detail: '인사동 갤러리에서 유화 작품 30여 점을 선보인 첫 개인전입니다.' },
    { year: '2020', name: '전국 아마추어 미술 공모전 최우수상', detail: "아크릴 부문 '도시의 밤'으로 최우수상을 수상했습니다." },
    { year: '2018', name: '미술심리지도사 1급 자격 취득', detail: '아동·시니어 미술 교육을 위한 전문 자격을 취득했습니다.' },
  ],

  /* 3. 대상별 프로그램 */
  programs: [
    { id: 'office', label: '직장인 취미반', name: '직장인 취미반', curriculum: '수채화 · 유화 기초부터 나만의 작품 완성까지, 퇴근 후 부담 없이 즐기는 힐링 클래스입니다.', price: '월 12만원 (재료비 별도)', capacity: '정원 6명 · 주 1~2회 (평일 저녁 / 주말)' },
    { id: 'kids', label: '초등 미술반', name: '초등 미술반', curriculum: '창의력과 표현력을 키우는 단계별 커리큘럼. 드로잉, 채색, 만들기를 골고루 경험합니다.', price: '월 10만원 (재료비 포함)', capacity: '정원 8명 · 주 2회 (방과후 시간대)' },
    { id: 'senior', label: '시니어반', name: '시니어반', curriculum: '천천히, 편안하게 배우는 시니어 맞춤 수업. 색칠 명상과 수채화로 여유로운 취미 생활을 시작하세요.', price: '월 8만원 (재료비 포함)', capacity: '정원 6명 · 주 1회 (오전반)' },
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

  /* 5. 수강생 작품 갤러리 */
  gallery: [
    { id: 'gl-01', title: '나의 첫 수채화', student: '직장인 취미반 · 김○현', image: 'images/gallery/gl-01.webp' },
    { id: 'gl-02', title: '우리 강아지', student: '초등 미술반 · 박○윤', image: 'images/gallery/gl-02.webp' },
    { id: 'gl-03', title: '봄 소풍', student: '초등 미술반 · 최○아', image: 'images/gallery/gl-03.webp' },
    { id: 'gl-04', title: '정물 스케치', student: '시니어반 · 이○옥', image: 'images/gallery/gl-04.webp' },
    { id: 'gl-05', title: '바다 풍경', student: '직장인 취미반 · 이○수', image: 'images/gallery/gl-05.webp' },
    { id: 'gl-06', title: '꽃병', student: '시니어반 · 정○자', image: 'images/gallery/gl-06.webp' },
    { id: 'gl-07', title: '가을 나무', student: '초등 미술반 · 한○준', image: 'images/gallery/gl-07.webp' },
    { id: 'gl-08', title: '노을', student: '직장인 취미반 · 강○미', image: 'images/gallery/gl-08.webp' },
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
