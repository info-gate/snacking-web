/**
 * 브랜드 · 사이트 상수
 * 프로덕션에서는 Setting 테이블에서 로드 (관리자 편집 가능)
 * 초기 개발 단계에는 이 파일 사용
 */

export const BRAND = {
  name: "간식왕",
  nameEn: "SNACKING",
  slogan: "행사에 즐거움을 더하는 달콤한 간식 파트너",
  sub: "70여가지 맛있는 간식, 헤어나올 수 없는 매력",
  since: "SINCE 2022",
  region: "경남 기반 · 전국 출장",

  phone: process.env.NEXT_PUBLIC_BRAND_PHONE ?? "010-2051-8444",
  phoneNoHyphen: "01020518444",
  blog: process.env.NEXT_PUBLIC_BRAND_BLOG ?? "https://blog.naver.com/lanzi758",
  instagram: process.env.NEXT_PUBLIC_BRAND_INSTAGRAM ?? "#",

  responseHours: 6,

  // KPI (설정 예정)
  kpi: {
    menuCount: 70,
    equipmentCount: 20,
    eventTypeCount: 12,
    eventTotalCount: 800,
    yearsExperience: 4,
  },
} as const;

export const NAV = [
  { href: "/menu", label: "간식 메뉴" },
  { href: "/rental", label: "장비 대여" },
  { href: "/packages", label: "패키지" },
  { href: "/events", label: "가능 행사" },
  { href: "/gallery", label: "갤러리" },
  { href: "/reviews", label: "후기" },
  { href: "/about", label: "소개" },
] as const;

export const FOOTER_LINKS = {
  services: [
    { href: "/menu", label: "간식 메뉴" },
    { href: "/rental", label: "장비 대여" },
    { href: "/packages", label: "패키지" },
    { href: "/calculator", label: "견적 계산기" },
  ],
  explore: [
    { href: "/events", label: "가능 행사" },
    { href: "/gallery", label: "갤러리" },
    { href: "/reviews", label: "후기" },
    { href: "/about", label: "소개" },
  ],
  contact: [
    { href: `tel:${BRAND.phoneNoHyphen}`, label: BRAND.phone },
    { href: "/quote", label: "무료 견적" },
    { href: "/faq", label: "FAQ" },
    { href: BRAND.blog, label: "Naver Blog", external: true },
  ],
} as const;
