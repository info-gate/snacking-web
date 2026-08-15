export interface Album {
  slug: string;
  eyebrow: string;
  title: string;
  desc: string;
  img: string;
  category: string;
}

export const ALBUMS: Album[] = [
  { slug: "univ-2026-07", eyebrow: "UNIV · 2026.07.18", title: "○○대학교 봄 축제", desc: "팝콘·츄러스·슬러시 · 2일 · 약 2,000명", img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1000&q=85&fm=jpg&auto=format", category: "대학·학교" },
  { slug: "corp-2026-06", eyebrow: "CORP · 2026.06.24", title: "○○기업 창립기념 이벤트", desc: "팥빙수·아이스크림 · 300명", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=85&fm=jpg&auto=format", category: "기업" },
  { slug: "elem-2026-05", eyebrow: "ELEM · 2026.05.30", title: "○○초등학교 체육대회", desc: "솜사탕·뻥스크림 · 800명", img: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=1000&q=85&fm=jpg&auto=format", category: "대학·학교" },
  { slug: "hosp-2026-04", eyebrow: "HOSP · 2026.04.28", title: "○○병원 환자 이벤트", desc: "주스·커피콩빵 · 위생 대응 인증", img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1000&q=85&fm=jpg&auto=format", category: "병원" },
  { slug: "apt-2026-04", eyebrow: "APT · 2026.04.05", title: "○○아파트 어린이날 페스티벌", desc: "팝콘·컵솜사탕 · 200가구", img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=1000&q=85&fm=jpg&auto=format", category: "아파트" },
  { slug: "fest-2026-03", eyebrow: "FEST · 2026.03.28", title: "경남 벚꽃축제 부스", desc: "벚꽃팝콘·츄러스 · 3일 야외", img: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=1000&q=85&fm=jpg&auto=format", category: "축제·행사" },
  { slug: "church-2026-03", eyebrow: "CHURCH · 2026.03.10", title: "○○교회 부활절 이벤트", desc: "부활절바구니·호떡 · 500명", img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=1000&q=85&fm=jpg&auto=format", category: "교회·사찰" },
  { slug: "gov-2026-02", eyebrow: "GOV · 2026.02.15", title: "○○구청 새해 이벤트", desc: "호떡·붕어빵 · 세금계산서 대응", img: "https://images.unsplash.com/photo-1620922673538-14b6303e9be5?w=1000&q=85&fm=jpg&auto=format", category: "관공서" },
  { slug: "retail-2026-01", eyebrow: "RETAIL · 2026.01.20", title: "○○매장 그랜드 오픈", desc: "이벤트룰렛·커피콩빵 · 답례품", img: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1000&q=85&fm=jpg&auto=format", category: "오픈행사" },
];

export const ALBUM_FILTERS = ["전체", "기업", "대학·학교", "병원", "관공서", "교회·사찰", "축제·행사", "아파트"];
