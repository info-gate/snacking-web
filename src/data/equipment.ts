export interface EquipmentItem {
  name: string;
  spec?: string;
  note?: string;
  icon: string; // lucide icon name
}

export interface EquipmentCategory {
  id: string;
  eyebrow: string;
  title: string;
  count: number;
  season: "ALL" | "SUMMER" | "WINTER" | "MISC";
  items: EquipmentItem[];
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: "all-season",
    eyebrow: "SEASON · ALL YEAR",
    title: "사계절 상시 대여",
    count: 9,
    season: "ALL",
    items: [
      { name: "솜사탕기계", spec: "220V · 100인/시간", note: "색깔 3종 · 설치 5분", icon: "cloud" },
      { name: "팝콘기계", spec: "220V · 150인/시간", note: "소금·카라멜", icon: "popcorn" },
      { name: "츄러스기계", spec: "220V · 120인/시간", note: "시나몬·초콜릿 소스", icon: "donut" },
      { name: "원두커피기계", spec: "220V · 대량 처리", icon: "coffee" },
      { name: "냉음료디스펜서기계", spec: "2·3구 옵션", icon: "glass-water" },
      { name: "닭꼬치기계", spec: "가스식 · 대량 굽기", icon: "drumstick" },
      { name: "떡볶이기계", spec: "보온·주걱 세트", icon: "flame" },
      { name: "초코퐁듀기계", spec: "3단 · 이벤트 연출", icon: "candy" },
      { name: "커피콩빵기계", spec: "이색 아이템", icon: "croissant" },
    ],
  },
  {
    id: "summer",
    eyebrow: "SEASON · SUMMER",
    title: "여름 한정",
    count: 6,
    season: "SUMMER",
    items: [
      { name: "슬러시기계", spec: "220V · 2·3구 옵션", icon: "cup-soda" },
      { name: "소프트아이스크림기계", spec: "220V · 대량 처리", icon: "ice-cream-cone" },
      { name: "과일프라페 · 생과일주스 · 휴롬", spec: "220V · 즉석 착즙", icon: "blend" },
      { name: "팥빙수기계", spec: "눈꽃빙수 · 부드러운 결", icon: "snowflake" },
      { name: "디스펜서", spec: "냉수·냉음료 상시", icon: "droplet" },
      { name: "냉동고", spec: "아이스크림 대량 보관", icon: "refrigerator" },
    ],
  },
  {
    id: "winter",
    eyebrow: "SEASON · WINTER",
    title: "겨울 한정",
    count: 8,
    season: "WINTER",
    items: [
      { name: "붕어빵기계", spec: "가스식 · 대량 굽기", icon: "fish" },
      { name: "와플기계", spec: "벨기에·크로플 겸용", icon: "cookie" },
      { name: "오뎅기계", spec: "국물·꼬치 세트", icon: "soup" },
      { name: "호빵기계", spec: "보온·찜기", icon: "cake" },
      { name: "순대기계", spec: "보온기", icon: "drumstick" },
      { name: "4단찜기", spec: "대용량 · 다품종", icon: "layers" },
      { name: "호떡기계", spec: "전용 팬 세트", icon: "waves" },
      { name: "군고구마기계", spec: "숯 · 향 뛰어남", icon: "flame" },
    ],
  },
  {
    id: "misc",
    eyebrow: "GENERAL · MISC",
    title: "기타 · 공용 · 케이터링",
    count: 6,
    season: "MISC",
    items: [
      { name: "이벤트룰렛", spec: "현장 게임·경품", icon: "dices" },
      { name: "커피쿠키케이터링", icon: "gift" },
      { name: "볶음철판 · 이동식철판", spec: "토스트·부침", icon: "cooking-pot" },
      { name: "온장고", spec: "보온 유지", icon: "thermometer" },
      { name: "전자레인지", spec: "해동·재가열", icon: "microwave" },
      { name: "종합행사사진", spec: "현장 촬영", icon: "camera" },
    ],
  },
];
