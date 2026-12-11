// About Me 메인 화면에 쓰이는 정적 프로필 데이터.
// claude design `About Me.dc.html` 의 renderVals() 콘텐츠를 우리 타입으로 옮긴 것.

export type NavItem = { label: string; href: string };

export type Stat = { value: string; unit: string; label: string };

export type Highlight = { emoji: string; tint: string; title: string; desc: string };

export type Career = {
  period: string;
  client: string;
  name: string;
  role: string;
  desc: string;
  tech: string[];
};

export type SkillGroup = { group: string; items: string[] };

export type Cert = { name: string; date: string; href?: string };

export type Award = { text: string; href?: string; label?: string };

export const hero = {
  badge: '삼성SDS · FDE (Forward Deployed Engineer)',
  titleLines: ['안녕하세요,', 'FDE 박기웅입니다.'],
  highlightName: '박기웅',
  lead: [
    '연세대 수학과를 졸업하고 삼성SDS에서 6년째 제품을 만들고 있습니다.',
    '고객의 문제 곁에서 제품·인프라·AI Agent까지 직접 손으로 구현하며',
    '끝까지 책임지는 것을 좋아합니다.',
    '이제는 현장의 문제를 AI로 풀어내는 FDE로 성장하고 있습니다.',
  ],
} as const;

export const navItems: NavItem[] = [
  { label: '소개', href: '#about' },
  { label: '경력', href: '#career' },
  { label: '개인 프로젝트', href: '#project' },
  { label: '역량', href: '#skills' },
  { label: '자격·수상', href: '#awards' },
  { label: '노트', href: '/notes' },
];

export const stats: Stat[] = [
  { value: '6', unit: '년차', label: '삼성SDS 재직' },
  { value: '10', unit: '개+', label: '수행 프로젝트' },
  { value: '2', unit: '개', label: '운영 중 개인 서비스' },
  { value: '5', unit: '개+', label: '경험한 기술 도메인' },
];

export const aboutLead =
  '일을 잘하고 인정받는 것에 그치지 않고,\n새로운 기술을 끝까지 탐구해 직접 만들어냅니다.';

export const highlights: Highlight[] = [
  {
    emoji: '🏆',
    tint: '#fef3c7',
    title: '인정받는 개발자',
    desc: '삼성커리어스 SW직무 인터뷰에 회사 대표로 참여했고, 2년 연속 상위 고과와 우수 그룹원 시상을 받았습니다.',
  },
  {
    emoji: '🤖',
    tint: '#e0f5ff',
    title: '현장에 닿는 AI Agent',
    desc: 'LangGraph로 손익조회분석 Agent를 만들어 사내 메신저에 연동하고 파일럿을 오픈했습니다. Claude·Google Cloud 자격증을 취득했고, 사내 IT석사로 선발되어 AI 석사 과정을 밟습니다.',
  },
  {
    emoji: '🚀',
    tint: '#dcfce7',
    title: '끝까지 만드는 실행력',
    desc: '여러 개인 프로젝트를 1인 풀스택으로 개발·운영 중입니다. Claude로 디자인·코드를 작성하고, AWS(S3·CloudFront·EC2)에 GitHub Actions로 자동 배포합니다.',
  },
  {
    emoji: '🥽',
    tint: '#f3e8ff',
    title: '신기술에 대한 열망',
    desc: 'Metamong 프로젝트에서 Vision Pro, Meta Quest 3 등 XR 신기술을 미친 듯이 탐구하며 3D 협업 도구를 만들었습니다.',
  },
];

export const careers: Career[] = [
  {
    period: '26.09 — 현재',
    client: '경영지원팀 AX 과제',
    name: '손익조회분석 Agent',
    role: 'AI Agent',
    desc: '사람이 ERP 원장을 엑셀로 가공해 처리하던 손익 조회·분석을 AI Agent로 자동화했습니다. 경영지원팀과 C레벨 임원이 Knox Messenger로 "24년 영업이익이 가장 낮은 사업부 3개는?"처럼 묻고 답을 받습니다. 1차 조회 Agent는 26년 11월 파일럿을 오픈해 피드백을 반영하며 개선하고 있고, 2차 분석 Agent(손익 집계 → 분석 포인트 도출 → 세부 분석 → 보고서 작성)는 PoC 중입니다.',
    tech: ['LangGraph', 'AI Agent', 'SCP', 'Knox Messenger'],
  },
  {
    period: '26.06 — 26.08',
    client: 'MSP공통실행그룹',
    name: 'MG새마을금고 차세대 제안',
    role: '제안',
    desc: 'MG새마을금고 계정계 차세대 프로젝트 제안 업무를 수행했습니다.',
    tech: ['제안', '아키텍처'],
  },
  {
    period: '26.05',
    client: '교육',
    name: 'AX 양성 과정',
    role: '수료',
    desc: 'AWS Bedrock 기반 RAG 파이프라인 및 AI Agent 설계·구현 역량을 이론과 실습으로 습득했습니다.',
    tech: ['AWS Bedrock', 'RAG', 'AI Agent'],
  },
  {
    period: '25.04 — 26.03',
    client: '케이뱅크',
    name: 'Kbank App · 인앱 웹뷰',
    role: 'Frontend',
    desc: '케이뱅크 네이티브 앱(Android·iOS) 내 인앱 웹뷰를 개발하며 공통·공통 컴포넌트를 담당하고 공통팀 Anchor 역할을 수행했습니다. a11y 인증 통과, 큰글씨·다크테마 대응까지 책임졌습니다.',
    tech: [
      'React 19',
      'TypeScript',
      'emotion',
      'zustand',
      'Radix UI',
      'module-federation',
      'turborepo',
      'vite',
    ],
  },
  {
    period: '25.02 — 25.04',
    client: '사내 프로젝트',
    name: '신입 역량 강화 교육',
    role: '교육 멘토',
    desc: '전사 신입사원 36명을 대상으로 Agile 문화 기반 개발 강의를 진행했습니다. Frontend·Backend·CI/CD 등 실무 전반을 다뤘습니다.',
    tech: ['Frontend', 'Backend', 'CI/CD', 'Agile'],
  },
  {
    period: '23.10 — 25.01',
    client: '사내 프로젝트',
    name: 'Metamong',
    role: 'Full Stack',
    desc: '3D 공간 기반 Communication & Collaboration Tool을 개발했습니다. Web·WindowOS·macOS·VR 헤드셋(Quest 3, Vision Pro)을 지원합니다.',
    tech: ['Unity (C#)', 'Photon', 'Spring Boot', 'MS PlayFab', 'AWS', 'React'],
  },
  {
    period: '23.03 — 23.09',
    client: '삼성웰스토리',
    name: 'Wellstory Mall',
    role: 'Full Stack',
    desc: '이커머스 플랫폼(Web·Android·iOS)을 개발했습니다. 프로모션 팀에서 이벤트·공지·쿠폰 기능을 담당했습니다.',
    tech: ['React 18', 'Spring Boot', 'Spring Data JPA', 'MySQL'],
  },
  {
    period: '22.09 — 23.01',
    client: '사내 프로젝트',
    name: 'ProjectView',
    role: 'Full Stack',
    desc: '프로젝트 공정관리 시스템(Web)을 개발했습니다.',
    tech: ['Vue', 'Spring Boot', 'AWS', 'SCP'],
  },
  {
    period: '22.05 — 22.09',
    client: '사내 프로젝트',
    name: 'Opensource Management System',
    role: 'Full Stack',
    desc: '사내 오픈소스 관리 시스템(Web)을 개발했습니다.',
    tech: ['Vue', 'Spring Boot', 'PostgreSQL', 'AWS'],
  },
  {
    period: '21.03 — 21.12',
    client: '인사팀 채용 TF',
    name: '신입 채용 업무 전반',
    role: '채용 담당자',
    desc: '신입사원 때 발탁되어 인사팀 채용 TF에서 신입 채용 전반과 인턴 관리를 담당하며 회사를 깊이 이해했습니다.',
    tech: ['채용', 'TF'],
  },
];

export const skills: SkillGroup[] = [
  {
    group: 'AI · Agent',
    items: [
      'LangGraph',
      'Claude API',
      'Claude Code',
      'Google ADK',
      'Gemini Enterprise',
      'A2A',
      'AWS Bedrock',
      'RAG',
    ],
  },
  {
    group: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'Vite',
      'emotion',
      'zustand',
      'SWR',
      'Radix UI',
      'React-Aria',
      'module-federation',
      'turborepo',
      'a11y',
    ],
  },
  {
    group: 'Backend · Infra',
    items: [
      'Spring Boot',
      'Spring Data JPA',
      'Spring Security',
      'PostgreSQL',
      'MySQL',
      'AWS (EC2·S3·CloudFront)',
      'Docker / GHCR',
      'GitHub Actions',
      'Cloudflare',
      'SCP (Samsung Cloud Platform)',
    ],
  },
  {
    group: 'XR · 기타',
    items: ['Unity (C#)', 'Photon', 'Vision Pro', 'Meta Quest 3', 'Vue'],
  },
];

export const certs: Cert[] = [
  {
    name: 'Google Cloud Gemini Enterprise Forward Deployed Engineer Bootcamp',
    date: '26.12',
    href: 'https://www.credly.com/badges/a3669ba0-4582-45f6-9fb1-0a5c2a391afe/public_url',
  },
  {
    name: 'Claude Certified Developer – Foundations',
    date: '26.11',
    href: 'https://www.credly.com/badges/3418551b-dc00-4739-ab73-e06ca7793d4e/public_url',
  },
  {
    name: 'Google Cloud Professional Cloud Developer',
    date: '26.11',
    href: 'https://www.credly.com/badges/7feb158d-21aa-4473-97d9-99f243c08681/public_url',
  },
  {
    name: 'Google Cloud Partner Specialist – Gemini Enterprise Agent Development',
    date: '26.11',
    href: 'https://www.credly.com/badges/0fda7d40-4a0b-423c-ae57-16e59111b17b/public_url',
  },
  {
    name: 'Google Cloud Partner Specialist – Gemini Enterprise Deployment',
    date: '26.11',
    href: 'https://www.credly.com/badges/cabc8ccf-2787-44c3-9b77-70b1bcc09380/public_url',
  },
  { name: 'SAIL (Samsung AI Language) Test – IH', date: '26.06' },
  { name: 'AI Certificate Advanced', date: '26.04' },
  { name: 'AI Certificate Associate', date: '25.10' },
  { name: 'Samsung Cloud Platform Certified Cloud Business Leader', date: '23.04' },
  {
    name: 'AWS Certified Solutions Architect – Associate (만료)',
    date: '22.08',
    href: 'https://www.credly.com/badges/238e0826-f9a9-40ac-88e7-79f55b579b6b/public_url',
  },
  { name: 'SW검정 PROFESSIONAL (삼성SDS)', date: '21.02' },
];

export const awards: Award[] = [
  { text: '사내 IT석사 선발 — 연세대 인공지능융합대학원 인공지능컴퓨팅전공 (’27.03 입학)' },
  { text: '상위 고과 (’24년 상반기 ~ 현재)' },
  { text: '전사 신입사원 36명 개발 교육 멘토 (Frontend·Backend·CI/CD, ’25 상반기)' },
  { text: '대학생 알고리즘 특강 주강사 (’23·’25, 각 30여 명)' },
  {
    text: '삼성커리어스 SW직무 인터뷰 — 회사 대표 (’24년 하반기)',
    href: 'https://www.samsungcareers.com/subsid/detail/C60',
    label: '인터뷰',
  },
  { text: '사내 게임 토너먼트(LOL) 3위 (’24년 여름)' },
  { text: '우수 그룹원 시상 (그룹 내 2인, ’23년 상반기)' },
  {
    text: '2020 ACM-ICPC Seoul Regional 본선 24위\n팀 AttitudeProbSolving',
    href: 'http://static.icpckorea.net/2020/scoreboard_terpin/',
    label: '스코어보드',
  },
  { text: '2020 UCPC 본선 49위' },
  {
    text: 'C++ 알고리즘 문제풀이 블로그 운영 (대학생 시절)',
    href: 'https://mapocodingpark.blogspot.com/',
    label: '블로그',
  },
];

export const contact = {
  title: '함께 좋은 제품을 만들어요',
  desc: '새로운 기회나 협업 제안은 언제든 환영합니다.',
  email: 'pkww1@naver.com',
  github: 'https://github.com/WoongDream',
} as const;
