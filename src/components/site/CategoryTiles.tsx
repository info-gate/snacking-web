import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calculator, Images, MessageSquareQuote } from "lucide-react";

const MAIN_TILES = [
  {
    href: "/menu",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=85&fm=jpg&auto=format",
    eyebrow: "70+ MENU",
    title: "간식 메뉴",
    desc: "팥빙수·크로플·팝콘·붕어빵 · 카테고리별 카탈로그",
  },
  {
    href: "/rental",
    image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=800&q=85&fm=jpg&auto=format",
    eyebrow: "20+ EQUIP",
    title: "장비 대여",
    desc: "사계절·여름·겨울 · 장비만 필요할 때",
  },
  {
    href: "/packages",
    image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=800&q=85&fm=jpg&auto=format",
    eyebrow: "CURATED",
    title: "규모별 패키지",
    desc: "S · M · L · Custom · 사장님 큐레이션",
    badge: "BEST",
  },
  {
    href: "/events",
    image: "https://images.unsplash.com/photo-1620922673538-14b6303e9be5?w=800&q=85&fm=jpg&auto=format",
    eyebrow: "12 TYPES",
    title: "가능 행사",
    desc: "기업·학교·관공서·병원·축제·아파트 등",
  },
];

const SUB_TILES = [
  { href: "/calculator", eyebrow: "QUICK", title: "30초 견적 계산기", desc: "인원·메뉴 → 대략 금액", icon: Calculator },
  { href: "/gallery", eyebrow: "CASES", title: "진행 갤러리", desc: "실제 행사 사진 · 앨범", icon: Images },
  { href: "/reviews", eyebrow: "REVIEWS", title: "담당자 후기", desc: "기업·학교·병원 실제 후기", icon: MessageSquareQuote },
];

export function CategoryTiles() {
  return (
    <section className="py-20 md:py-28 bg-bg">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-12 md:mb-16">
          <div className="eyebrow text-brand-red mb-3">EXPLORE</div>
          <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl leading-[1.05] tracking-[-0.035em]">
            무엇부터 <span className="italic font-normal text-brand-red">둘러보실까요?</span>
          </h2>
          <p className="mt-4 text-[15px] text-ink-2 leading-relaxed max-w-lg">
            간식 메뉴부터 대여 장비, 규모별 추천 세트, 가능한 행사 유형까지.
            궁금한 것부터 골라 자세히 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {MAIN_TILES.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="relative rounded-2xl overflow-hidden aspect-[4/5] block group"
            >
              <Image src={t.image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="eyebrow text-brand-yellow">{t.eyebrow}</div>
                  {t.badge && (
                    <span className="px-2 py-0.5 bg-brand-red text-white text-[10px] font-bold rounded-full font-mono">
                      {t.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-display font-black text-3xl leading-[1.05]">{t.title}</h3>
                  <p className="mt-2 text-[13px] text-white/80">{t.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-yellow">
                    보러가기 <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {SUB_TILES.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group bg-surface border border-line rounded-2xl p-6 hover:border-ink hover:-translate-y-0.5 transition-all flex items-center justify-between gap-4"
            >
              <div>
                <div className="eyebrow text-brand-red">{t.eyebrow}</div>
                <div className="mt-1 font-display font-bold text-lg">{t.title}</div>
                <div className="text-[13px] text-ink-2">{t.desc}</div>
              </div>
              <t.icon className="w-8 h-8 text-ink-2 group-hover:text-brand-red transition-colors" strokeWidth={1.5} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
