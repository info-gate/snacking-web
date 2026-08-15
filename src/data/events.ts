export interface EventType {
  no: string;
  slug: string;
  title: string;
  desc: string;
  scale: string;
}

export const EVENT_TYPES: EventType[] = [
  { no: "01", slug: "corp-welfare", title: "기업 복지 행사", desc: "직원 사기 진작 · 분기 이벤트 · 워크샵", scale: "100–500명 · M/L" },
  { no: "02", slug: "staff-snack", title: "직원 간식 이벤트", desc: "간단한 사무실 간식 부스 · 정기 이벤트", scale: "50–200명 · S/M" },
  { no: "03", slug: "founding", title: "창립기념 행사", desc: "연례 창립일 · 사내 파티 · 프리미엄 케이터링", scale: "200–500명 · M/L" },
  { no: "04", slug: "school-sports", title: "학교 체육대회", desc: "초·중·고 운동회 · 학부모·학생 참여 부스", scale: "300–800명 · M/L" },
  { no: "05", slug: "univ-fest", title: "대학교 축제", desc: "봄·가을 축제 · 학과 부스 · 대여 옵션 활발", scale: "1000–3000명 · L/Custom" },
  { no: "06", slug: "hospital", title: "병원 이벤트", desc: "환자·가족 위로 · 의료진 감사 이벤트 · 위생 특화", scale: "100–300명 · M" },
  { no: "07", slug: "gov", title: "관공서 행사", desc: "시·구청 이벤트 · 시민 초청 행사 · 세금계산서 필수", scale: "200–1000명 · M/L" },
  { no: "08", slug: "religious", title: "교회 · 사찰 행사", desc: "부활절·성탄절·석가탄신일·수련회", scale: "100–500명 · M/L" },
  { no: "09", slug: "regional", title: "지역축제", desc: "벚꽃·불꽃·먹거리 등 · 다일간 야외 부스", scale: "1000+명 · L/Custom" },
  { no: "10", slug: "kids", title: "어린이 행사", desc: "어린이날·유치원·키즈파크 · 알레르기 대응", scale: "100–500명 · S/M" },
  { no: "11", slug: "apartment", title: "아파트 행사", desc: "입주민 이벤트 · 계절 행사 · 어린이날/한가위", scale: "100–300명 · M" },
  { no: "12", slug: "open", title: "오픈 행사", desc: "매장 그랜드 오픈 · 답례품 · 답례 이벤트", scale: "50–200명 · S/M" },
];
