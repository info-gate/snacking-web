export interface PackageItem {
  id: "S" | "M" | "L" | "Custom";
  label: string;
  guests: string;
  title: string;
  desc: string;
  bullets: string[];
  fromLabel: string;
  fromValue: string;
  variant: "default" | "best" | "custom";
  img?: string;
}

export const PACKAGES: PackageItem[] = [
  {
    id: "S",
    label: "SMALL · 50명 이하",
    guests: "~50명",
    title: "스타터 세트",
    desc: "소규모 오픈행사·답례 이벤트·매장 프로모션",
    bullets: [
      "츄러스 100인분",
      "소프트아이스크림 60인분",
      "진행 인력 1명 · 3시간",
      "세팅·정리 포함 · 이동비 별도",
    ],
    fromLabel: "FROM",
    fromValue: "60만원~",
    variant: "default",
    img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=1000&q=85&fm=jpg&auto=format",
  },
  {
    id: "M",
    label: "MEDIUM · 100–300명",
    guests: "100–300명",
    title: "기업·학교 스탠다드",
    desc: "기업 복지 · 창립기념 · 학교 행사 · 병원 이벤트",
    bullets: [
      "팥빙수 200인분 (여름) / 붕어빵 300개 (겨울)",
      "커피콩빵 200인분",
      "슬러시 or 아이스커피 상시",
      "진행 인력 2명 · 4시간",
      "세팅·정리 포함 · 이동비 포함 (경남권)",
    ],
    fromLabel: "FROM",
    fromValue: "180만원~",
    variant: "best",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1000&q=85&fm=jpg&auto=format",
  },
  {
    id: "L",
    label: "LARGE · 500–2,000명",
    guests: "500–2,000명",
    title: "축제·대학 프리미엄",
    desc: "대학축제 · 지역축제 · 대형 이벤트 · 종일 부스 운영",
    bullets: [
      "팝콘·솜사탕·츄러스 부스 3개",
      "어묵·타코야끼 (계절)",
      "이벤트룰렛 (경품 게임) 옵션",
      "진행 인력 4명 · 최대 2일",
      "사전 답사·현장 코디 포함",
    ],
    fromLabel: "FROM",
    fromValue: "380만원~",
    variant: "default",
    img: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1000&q=85&fm=jpg&auto=format",
  },
  {
    id: "Custom",
    label: "CUSTOM",
    guests: "협의",
    title: "완전 맞춤 진행",
    desc: "병원·관공서·특수 컨셉·2000명+·전국 원거리",
    bullets: [
      "컨셉·메뉴·부스 배치 완전 맞춤",
      "세금계산서·계약서 발행",
      "원거리 출장 대응 (수도권·강원·전라·제주)",
      "상담·기획·진행·정리 원스톱",
      "사전 미팅 · 리허설 옵션",
    ],
    fromLabel: "PRICE",
    fromValue: "협의",
    variant: "custom",
  },
];

export const COMPARISON = [
  { label: "인원", S: "~50명", M: "100–300명", L: "500–2,000명", Custom: "협의" },
  { label: "메뉴 수", S: "2종", M: "3–4종", L: "5종+", Custom: "무제한" },
  { label: "진행 인력", S: "1명", M: "2명", L: "4명+", Custom: "기획팀 포함" },
  { label: "시간", S: "3시간", M: "4시간", L: "최대 2일", Custom: "협의" },
  { label: "세금계산서", S: "선택", M: "가능", L: "가능", Custom: "필수 가능" },
  { label: "시작 견적", S: "60만원~", M: "180만원~", L: "380만원~", Custom: "협의", price: true },
];
