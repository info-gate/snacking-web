import * as LucideIcons from "lucide-react";
import { EQUIPMENT_CATEGORIES, type EquipmentCategory } from "@/data/equipment";
import { FinalCTA } from "@/components/site/FinalCTA";
import { cn } from "@/lib/utils";
import { Zap, Truck, UserRoundCog, CalendarCheck2 } from "lucide-react";

export const metadata = { title: "장비 대여" };

const SEASON_STYLE: Record<EquipmentCategory["season"], { border: string; bg: string; text: string; iconColor: string }> = {
  ALL:    { border: "border-line",        bg: "bg-surface",     text: "text-brand-red",  iconColor: "text-brand-red" },
  SUMMER: { border: "border-blue-100",    bg: "bg-blue-50/40",  text: "text-blue-700",   iconColor: "text-blue-600" },
  WINTER: { border: "border-orange-100",  bg: "bg-orange-50/40",text: "text-orange-700", iconColor: "text-orange-600" },
  MISC:   { border: "border-line",        bg: "bg-surface",     text: "text-ink-2",      iconColor: "text-ink" },
};

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const kebab = name.split("-").map((s, i) => i === 0 ? s : s[0].toUpperCase() + s.slice(1)).join("");
  const pascal = kebab[0].toUpperCase() + kebab.slice(1);
  // @ts-expect-error dynamic lookup
  const Icon = LucideIcons[pascal] || LucideIcons.Package;
  return <Icon className={className} strokeWidth={1.75} />;
}

export default function RentalPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-10 md:pb-14">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 장비 대여
          </div>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="eyebrow text-brand-red mb-3">EQUIPMENT RENTAL · 20+</div>
              <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
                간식 기계만 <span className="italic font-normal text-brand-red">대여</span>도 가능합니다.
              </h1>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <p className="text-[15px] text-ink-2 leading-relaxed max-w-xs">
                운영 인력·재료·이동 세팅 없이 <strong className="text-ink">장비만 필요</strong>하실 때도 견적 가능합니다.
                사계절·여름·겨울까지 <strong className="text-ink">20+ 장비</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="pb-12 md:pb-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 space-y-20">
          {EQUIPMENT_CATEGORIES.map((cat) => {
            const s = SEASON_STYLE[cat.season];
            return (
              <div key={cat.id} id={cat.id}>
                <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
                  <div>
                    <div className="eyebrow text-brand-red mb-2">SEASON · {cat.season}</div>
                    <h2 className="font-display font-black text-3xl md:text-4xl">
                      {cat.title} <span className="italic font-normal text-brand-red">· {cat.count}종</span>
                    </h2>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {cat.items.map((it, i) => (
                    <div key={i} className={cn("border rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-ink", s.border, s.bg)}>
                      <DynamicIcon name={it.icon} className={cn("w-7 h-7", s.iconColor)} />
                      <div className={cn("mt-5 eyebrow", s.text)}>
                        {cat.season === "ALL" ? "4계절" : cat.season === "SUMMER" ? "SUMMER" : cat.season === "WINTER" ? "WINTER" : "MISC"}
                      </div>
                      <h3 className="mt-1 font-display font-bold text-lg">{it.name}</h3>
                      {it.spec && <p className="mt-1 text-[13px] text-ink-2">{it.spec}</p>}
                      {it.note && <p className="mt-2 text-[12px] text-ink-3">{it.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* GUIDELINES */}
      <section className="py-16 md:py-20 bg-surface-2 border-t border-line">
        <div className="max-w-[1000px] mx-auto px-5 md:px-8">
          <div className="max-w-xl mb-10">
            <div className="eyebrow text-brand-red mb-3">GUIDELINES</div>
            <h2 className="font-display font-black text-2xl md:text-3xl leading-[1.05]">
              대여 시 <span className="italic font-normal text-brand-red">확인 사항.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: Zap, title: "전기 · 공간", desc: "대부분 220V. 별도 발전기 필요한 야외 행사는 미리 알려주세요." },
              { icon: Truck, title: "설치 · 회수", desc: "경남 기준 왕복 배송비 포함. 원거리 별도 산정." },
              { icon: UserRoundCog, title: "인력 옵션", desc: "장비만 or 재료+인력 세트, 자유 선택 가능." },
              { icon: CalendarCheck2, title: "예약", desc: "성수기(여름·연말)는 2–4주 전 예약 권장." },
            ].map((g, i) => (
              <div key={i} className="p-5 bg-white rounded-2xl border border-line">
                <div className="flex items-center gap-3 mb-2">
                  <g.icon className="w-5 h-5 text-brand-red" strokeWidth={1.75} />
                  <div className="font-display font-bold">{g.title}</div>
                </div>
                <div className="text-[13px] text-ink-2 leading-relaxed">{g.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        title={<>필요한 장비, <span className="italic font-normal text-brand-yellow">견적으로 담아보세요.</span></>}
        subtitle=""
      />
    </>
  );
}
