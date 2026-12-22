// 사이트 내용은 이 파일만 고치면 됩니다. 지금은 이름을 빼고 모두 예시입니다.
// 이 파일은 누구나 볼 수 있으니 비밀번호, API 키, 토큰은 절대 적지 마세요.
const DATA = {
  profile: {
    name: '장채희',
    nameEn: 'Jang ChaeHui',
    role: 'Frontend Developer',
    photo: '', // 예: 'assets/profile.jpg' (비워 두면 빈 칸이 보입니다)
    intro: ['사용하기 편한 화면을 만드는 개발자입니다.', '작은 불편을 발견하고 끝까지 고치는 일을 좋아합니다.'],
    experience: ['○○소프트 프론트엔드 인턴 · 2025.07 – 2025.08', '교내 개발 동아리 운영진 · 2024.03 – 2025.02'],
    education: ['○○대학교 · ○○학과', '2022.03 – 2026.02'],
    email: 'hello@example.com',
    github: 'https://github.com/jch000',
    resume: 'assets/resume.pdf',
  },

  // 각 목록은 최신순으로 적어 주세요. 개수는 자동으로 표시됩니다.
  experience: [
    {
      title: '자격증',
      open: true, // 처음부터 열려 있는 칸
      items: [
        { date: '2025.06', name: '정보처리기사', sub: '한국산업인력공단' },
        { date: '2024.09', name: 'SQLD', sub: '한국데이터산업진흥원' },
      ],
    },
    {
      title: '인턴',
      items: [
        { date: '2025.07 – 2025.08', name: '○○소프트', sub: '프론트엔드 인턴', text: '사내 관리자 화면을 개선하고 공통 버튼과 입력창 컴포넌트를 정리했습니다.' },
      ],
    },
    {
      title: '활동',
      items: [
        { date: '2024.03 – 2025.02', name: '교내 개발 동아리', sub: '운영진', text: '주간 스터디를 운영하고 교내 해커톤을 기획했습니다.' },
        { date: '2023.07 – 2023.08', name: 'IT 교육 봉사', sub: '멘토', text: '중학생에게 웹 페이지 만들기를 가르쳤습니다.' },
      ],
    },
  ],

  // image, github, site는 비워 두거나 지워도 됩니다. 링크가 없으면 버튼이 숨겨집니다.
  projects: [
    { name: '포트폴리오 사이트', meta: '2026.12 · 개인', text: '데스크톱 창 모양으로 구성한 개인 포트폴리오 사이트입니다.', tech: 'HTML, CSS, JavaScript', image: '', github: 'https://github.com/jch000/port', site: '' },
    { name: '오늘의 식단', meta: '2025.09 – 2025.11 · 팀 3명, 프론트엔드', text: '교내 식당 메뉴를 한곳에서 확인하고 즐겨찾는 메뉴의 알림을 받는 웹 서비스입니다.', tech: 'React, TypeScript', image: '', github: 'https://github.com', site: 'https://example.com' },
    { name: '스터디 메이트', meta: '2025.03 – 2025.06 · 팀 4명, 프론트엔드', text: '관심 분야가 같은 사람을 찾아 스터디를 만들고 일정을 관리하는 서비스입니다.', tech: 'Next.js, Firebase', image: '', github: 'https://github.com', site: 'https://example.com' },
    { name: '가계부 노트', meta: '2024.12 – 2025.01 · 개인', text: '하루 지출을 빠르게 적고 월별 소비 흐름을 차트로 보는 가계부입니다.', tech: 'JavaScript, Chart.js', image: '', github: 'https://github.com', site: 'https://example.com' },
  ],
};
