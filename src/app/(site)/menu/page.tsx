import Image from "next/image";
import { MENU_CATEGORIES } from "@/data/menus";
import { CategoryChips } from "@/components/site/CategoryChips";
import { FinalCTA } from "@/components/site/FinalCTA";
import { cn } from "@/lib/utils";

export const metadata = { title: "간식 메뉴" };

const BADGE_STYLE: Record<string, string> = {
  BEST: "bg-brand-red text-white",
  NEW: "bg-brand-red text-white",
  인기: "bg-brand-red text-white",
  여름: "bg-brand-yellow text-ink",
  겨울: "bg-brand-yellow text-ink",
};

export default function MenuPage() {
  const chips = MENU_CATEGORIES.map((c) => ({ id: c.id, label: c.title }));

  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-10 md:pb-14">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 간식 메뉴
          </div>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="eyebrow text-brand-red mb-3">70+ MENU</div>
              <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
                70여가지 <span className="italic font-normal text-brand-red">맛있는 간식,</span><br />
                헤어나올 수 없는 매력.
              </h1>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <p className="text-[15px] text-ink-2 leading-relaxed max-w-xs">
                사계절·여름·겨울·특별 케이터링까지.
                <strong className="text-ink"> 10 카테고리</strong>에서 선택 후 견적에 담아주세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CategoryChips chips={chips} />

      {/* CATEGORIES */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 space-y-20">
          {MENU_CATEGORIES.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-[120px]">
              <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
                <div>
                  <div className="eyebrow text-brand-red mb-2">{cat.no} · {cat.eyebrow}</div>
                  <h2 className="font-display font-black text-3xl md:text-4xl">
                    {cat.title} <span className="italic font-normal text-brand-red">· {cat.count}종</span>
                  </h2>
                </div>
                <div className="text-[13px] text-ink-2">{cat.note}</div>
              </div>
              <div className={cn("grid gap-4", cat.items.length === 3 ? "grid-cols-2 md:grid-cols-3" : cat.items.length === 5 ? "grid-cols-2 md:grid-cols-5" : "grid-cols-2 md:grid-cols-4")}>
                {cat.items.map((it, i) => (
                  <div key={i} className="relative overflow-hidden bg-surface border border-line rounded-2xl group">
                    {it.img ? (
                      <div className="aspect-square relative">
                        <Image src={it.img} alt={it.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 50vw, 25vw" />
                      </div>
                    ) : (
                      <div className={cn("aspect-square flex items-center justify-center font-display italic text-2xl text-ink/25", `warm-${it.warm ?? 1}`)}>
                        {it.fallback ?? it.name}
                      </div>
                    )}
                    {it.badge && (
                      <div className={cn("absolute top-3 left-3 px-2 py-0.5 text-[10px] font-bold rounded-full font-mono", BADGE_STYLE[it.badge])}>
                        {it.badge}
                      </div>
                    )}
                    <div className="p-4">
                      <div className="font-display font-bold text-base">{it.name}</div>
                      {it.desc && <div className="mt-1 text-[12px] text-ink-2">{it.desc}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA
        title={<>마음에 드는 메뉴 조합, <span className="italic font-normal text-brand-yellow">견적으로 담아보세요.</span></>}
        subtitle="사장님이 규모·예산에 맞춰 조합·수량 추천드립니다"
      />
    </>
  );
}
