export interface MenuItem {
  name: string;
  desc?: string;
  badge?: "BEST" | "NEW" | "인기" | "여름" | "겨울";
  img?: string;
  warm?: 1 | 2 | 3 | 4 | 5;
  fallback?: string;
}

export interface MenuCategory {
  id: string;
  no: string;
  eyebrow: string;
  title: string;
  count: number;
  note: string;
  items: MenuItem[];
}

const IMG = {
  bingsu: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=85&fm=jpg&auto=format",
  croffle: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&q=85&fm=jpg&auto=format",
  popcorn: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600&q=85&fm=jpg&auto=format",
  churros: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&q=85&fm=jpg&auto=format",
  icecream: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=85&fm=jpg&auto=format",
  fish: "https://images.unsplash.com/photo-1620922673538-14b6303e9be5?w=600&q=85&fm=jpg&auto=format",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "cat-bingsu",
    no: "01",
    eyebrow: "SUMMER SIGNATURE",
    title: "팥빙수",
    count: 8,
    note: "여름 대표 메뉴 · 대량 대응 우수",
    items: [
      { name: "오리지널 팥빙수", desc: "전통 팥·연유·떡", badge: "BEST", img: IMG.bingsu },
      { name: "과일우유빙수", desc: "딸기·블루베리·시리얼", warm: 3, fallback: "Fruit Milk" },
      { name: "망고우유빙수", desc: "망고·아이스크림", warm: 5, fallback: "Mango" },
      { name: "찹쌀떡팥빙수", desc: "쫄깃한 찹쌀떡 토핑", warm: 1, fallback: "Mochi" },
      { name: "과일아이스크림빙수", desc: "제철 과일 · 아이스크림", warm: 4, fallback: "Ice Cream" },
      { name: "컵빙수", desc: "개별 컵 · 대량 이벤트", warm: 2, fallback: "Cup" },
      { name: "요아정", desc: "요거트 아이스크림", warm: 3, fallback: "Yogurt" },
      { name: "과일그릭요거트", desc: "저당 · 건강 옵션", warm: 5, fallback: "Greek" },
    ],
  },
  {
    id: "cat-croffle",
    no: "02",
    eyebrow: "ALL SEASON",
    title: "크로플 · 와플",
    count: 8,
    note: "사계절 인기 · 즉석 굽기",
    items: [
      { name: "오리지널크로플", img: IMG.croffle },
      { name: "딸기생크림크로플", badge: "인기", img: IMG.croffle },
      { name: "키위생크림크로플", warm: 1, fallback: "Kiwi" },
      { name: "아이스크림크로플", warm: 4, fallback: "Ice" },
      { name: "오리지널와플", warm: 5, fallback: "Waffle" },
      { name: "딸기와플", warm: 3, fallback: "Strawberry" },
      { name: "과일와플", warm: 2, fallback: "Fruit" },
      { name: "아이스크림와플", warm: 4, fallback: "Cream" },
    ],
  },
  {
    id: "cat-popcorn",
    no: "03",
    eyebrow: "CROWD PLEASER",
    title: "팝콘 · 솜사탕",
    count: 4,
    note: "축제·행사 대표 · 시각적 임팩트",
    items: [
      { name: "팝콘", desc: "소금·카라멜", badge: "BEST", img: IMG.popcorn },
      { name: "벚꽃팝콘", desc: "봄 시즌 컨셉", warm: 3, fallback: "Sakura" },
      { name: "컵솜사탕", desc: "3가지 색상", warm: 1, fallback: "Cotton" },
      { name: "딸기샌드위치", desc: "답례·간단 스낵", warm: 5, fallback: "Sandwich" },
    ],
  },
  {
    id: "cat-churros",
    no: "04",
    eyebrow: "SWEET",
    title: "츄러스 · 아이스크림",
    count: 6,
    note: "달콤함 · 즉석 조리",
    items: [
      { name: "츄러스", img: IMG.churros },
      { name: "츄러스아이스크림", img: IMG.icecream },
      { name: "소프트아이스크림", warm: 4, fallback: "Soft" },
      { name: "슬러시", warm: 2, fallback: "Slush" },
      { name: "벌꿀아이스크림", warm: 5, fallback: "Honey" },
      { name: "뻥스크림", desc: "뻥튀기 + 아이스크림", warm: 3, fallback: "Ppung" },
    ],
  },
  {
    id: "cat-fishcake",
    no: "05",
    eyebrow: "WINTER SIGNATURE",
    title: "붕어빵 · 커피콩빵",
    count: 4,
    note: "겨울 대표 · 따뜻함",
    items: [
      { name: "붕어빵", desc: "팥·슈크림", badge: "겨울", img: IMG.fish },
      { name: "쌀붕어빵", desc: "알레르기 대응", warm: 1, fallback: "Rice" },
      { name: "커피콩빵컵형", warm: 4, fallback: "Coffee" },
      { name: "생크림커피콩빵케이스", warm: 2, fallback: "Cream" },
    ],
  },
  {
    id: "cat-tteokbokki",
    no: "06",
    eyebrow: "SAVORY",
    title: "떡볶이 · 타코야끼",
    count: 5,
    note: "간편 식사 · 매콤달콤",
    items: [
      { name: "떡볶이", warm: 3, fallback: "Spicy" },
      { name: "어묵", warm: 4, fallback: "Fish" },
      { name: "타코야끼", warm: 5, fallback: "Takoyaki" },
      { name: "토스트", warm: 1, fallback: "Toast" },
      { name: "소떡소떡", warm: 2, fallback: "Sotteok" },
    ],
  },
  {
    id: "cat-hotteok",
    no: "07",
    eyebrow: "WARM WINTER",
    title: "호떡 · 호빵 · 군고구마",
    count: 5,
    note: "겨울 대표 · 5종",
    items: [
      { name: "호떡", warm: 4, fallback: "Hotteok" },
      { name: "씨앗호떡", warm: 2, fallback: "Seed" },
      { name: "호빵", warm: 5, fallback: "Hopang" },
      { name: "군고구마", warm: 1, fallback: "Sweet Potato" },
      { name: "휴게소감자", warm: 3, fallback: "Potato" },
    ],
  },
  {
    id: "cat-skewer",
    no: "08",
    eyebrow: "GRILL",
    title: "닭꼬치 · 순대 · 핫도그",
    count: 3,
    note: "묵직한 한 끼",
    items: [
      { name: "닭꼬치", warm: 3, fallback: "Chicken" },
      { name: "아메리칸핫도그", warm: 4, fallback: "Hotdog" },
      { name: "순대", warm: 2, fallback: "Sundae" },
    ],
  },
  {
    id: "cat-drink",
    no: "09",
    eyebrow: "BEVERAGE",
    title: "주스 · 음료 · 커피",
    count: 8,
    note: "시원함 · 즉석 착즙",
    items: [
      { name: "바나나키위주스", warm: 5, fallback: "Banana" },
      { name: "망고주스", warm: 4, fallback: "Mango" },
      { name: "수박주스", warm: 3, fallback: "Watermelon" },
      { name: "딸기망고프라페", warm: 1, fallback: "Strawberry" },
      { name: "아이스커피 · 라떼", warm: 2, fallback: "Coffee" },
      { name: "레몬에이드 · 식혜", warm: 5, fallback: "Lemon" },
      { name: "냉음료 (매실·복숭아)", warm: 4, fallback: "Peach" },
      { name: "흑당밀크버블티", warm: 3, fallback: "Bubble" },
    ],
  },
  {
    id: "cat-special",
    no: "10",
    eyebrow: "SPECIAL",
    title: "케이터링 · 특별",
    count: 4,
    note: "이벤트 옵션 · 컨셉 특별",
    items: [
      { name: "이벤트룰렛", desc: "현장 게임 · 참여 유도", warm: 5, fallback: "Roulette" },
      { name: "커피쿠키케이터링", warm: 1, fallback: "Gift" },
      { name: "부활절바구니", warm: 3, fallback: "Easter" },
      { name: "퐁듀", warm: 4, fallback: "Fondue" },
    ],
  },
];
