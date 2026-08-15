export interface Review {
  quote: string;
  detail: string;
  author: string;
  meta: string;
  initial: string;
  initialBg: "red" | "yellow" | "ink";
}

export const REVIEWS: Review[] = [
  {
    quote: "창립기념 300명, 시간·위생 완벽.",
    detail: "특히 츄러스·팝콘 조합이 반응 최고였습니다. 담당자로서 정말 편했어요.",
    author: "○○기업 총무팀",
    meta: "CORP · 2026.06",
    initial: "기",
    initialBg: "red",
  },
  {
    quote: "학생 반응 최고. 사장님이 직접 오셨어요.",
    detail: "축제 부스에 솜사탕·츄러스 대여. 세팅부터 정리까지 한 손도 안 들었어요.",
    author: "○○대학교 학생회",
    meta: "UNIV · 2026.05",
    initial: "대",
    initialBg: "yellow",
  },
  {
    quote: "위생 관리 안심됐어요.",
    detail: "병원 환자·의료진 이벤트. 재이용 예정입니다.",
    author: "○○병원 원무팀",
    meta: "HOSP · 2026.04",
    initial: "병",
    initialBg: "ink",
  },
  {
    quote: "세금계산서 처리도 깔끔했어요.",
    detail: "구청 시민 행사 500명. 규모 큰데도 사전 상담이 꼼꼼했습니다.",
    author: "○○구청 문화체육과",
    meta: "GOV · 2026.03",
    initial: "구",
    initialBg: "red",
  },
  {
    quote: "어린이날 대박이었어요.",
    detail: "아파트 이벤트에 컵솜사탕·팝콘. 아이들·부모님 모두 만족.",
    author: "○○아파트 부녀회",
    meta: "APT · 2026.05",
    initial: "아",
    initialBg: "yellow",
  },
  {
    quote: "부활절 이벤트 대박.",
    detail: "부활절바구니·호떡 500명분. 아이·어른 모두 웃음.",
    author: "○○교회 청년부",
    meta: "CHURCH · 2026.03",
    initial: "교",
    initialBg: "red",
  },
  {
    quote: "체육대회 열정 최고.",
    detail: "솜사탕·뻥스크림 800명 어린이 만족. 학부모도 즐거워하셨어요.",
    author: "○○초등학교 학부모회",
    meta: "ELEM · 2026.05",
    initial: "초",
    initialBg: "yellow",
  },
  {
    quote: "벚꽃축제 대박.",
    detail: "3일간 벚꽃팝콘·츄러스 부스. 원거리 야외인데도 안정적 진행.",
    author: "경남 ○○축제조직위",
    meta: "FEST · 2026.03",
    initial: "축",
    initialBg: "red",
  },
  {
    quote: "오픈 이벤트 성공적.",
    detail: "그랜드 오픈에 이벤트룰렛·커피콩빵. 답례품까지 완벽했어요.",
    author: "○○매장 마케팅팀",
    meta: "RETAIL · 2026.01",
    initial: "매",
    initialBg: "ink",
  },
];

export const REVIEW_FILTERS = ["전체", "기업", "학교·대학", "병원", "관공서", "교회·사찰", "축제·행사", "아파트"];
