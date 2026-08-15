import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PACKAGES, COMPARISON } from "@/data/packages";
import { FinalCTA } from "@/components/site/FinalCTA";
import { cn } from "@/lib/utils";

export const metadata = { title: "규모별 패키지" };

const VARIANT_STYLE = {
  default: { card: "bg-surface border border-line", text: "text-ink-2", from: "text-brand-red", check: "text-brand-red", btn: "bg-brand-red text-white hover:bg-brand-red-dark" },
  best:    { card: "bg-ink text-white border-2 border-brand-red", text: "text-white/70", from: "text-brand-yellow", check: "text-brand-yellow", btn: "bg-brand-yellow text-ink hover:bg-brand-yellow-dk hover:text-white" },
  custom:  { card: "bg-brand-yellow", text: "text-ink-2", from: "text-ink", check: "text-ink", btn: "bg-white text-ink border-[1.5px] border-ink hover:bg-ink hover:text-white" },
};

export default function PackagesPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-10 md:pb-14">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 패키지
          </div>
          <div className="max-w-2xl">
            <div className="eyebrow text-brand-red mb-3">CURATED PACKAGES</div>
            <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
              규모별 <span className="italic font-normal text-brand-red">큐레이션 세트.</span>
            </h1>
            <p className="mt-5 text-[15px] md:text-base text-ink-2 leading-relaxed">
              인원·성격에 맞춰 사장님이 미리 조합해둔 네 가지 세트.
              <strong className="text-ink"> 원하는 걸 선택하고 바로 견적 요청.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* 4 PACKAGES */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {PACKAGES.map((pkg) => {
            const s = VARIANT_STYLE[pkg.variant];
            return (
              <div key={pkg.id} className={cn("rounded-3xl overflow-hidden relative", s.card)}>
                {pkg.variant === "best" && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-brand-red text-white text-[11px] font-bold font-mono rounded-full z-10">BEST</div>
                )}
                <div className="aspect-[16/9] overflow-hidden relative">
                  {pkg.img ? (
                    <Image src={pkg.img} alt={pkg.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="font-display font-black text-ink text-7xl italic">✦</div>
                    </div>
                  )}
                  {pkg.variant === "best" && <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />}
                  <div className="absolute top-4 left-4 font-display font-black text-white text-5xl italic drop-shadow-lg">
                    {pkg.id === "Custom" ? "✦" : pkg.id}
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <div className={cn("eyebrow", pkg.variant === "best" ? "text-brand-yellow" : pkg.variant === "custom" ? "text-ink" : "text-brand-red")}>
                    {pkg.label}
                  </div>
                  <h2 className="mt-2 font-display font-bold text-2xl md:text-3xl">{pkg.title}</h2>
                  <p className={cn("mt-2 text-[14px]", s.text)}>{pkg.desc}</p>
                  <div className="mt-6 space-y-2 text-[14px]">
                    {pkg.bullets.map((b, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <Check className={cn("w-4 h-4 mt-0.5 shrink-0", s.check)} strokeWidth={2} />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                  <div className={cn("mt-6 pt-5 border-t flex items-end justify-between", pkg.variant === "best" ? "border-white/15" : pkg.variant === "custom" ? "border-ink/15" : "border-line")}>
                    <div>
                      <div className={cn("text-[11px] font-mono", pkg.variant === "best" ? "text-white/50" : "text-ink-3")}>{pkg.fromLabel}</div>
                      <div className={cn("font-display font-black text-3xl", s.from)}>{pkg.fromValue}</div>
                    </div>
                    <Link
                      href={`/quote?pkg=${pkg.id}`}
                      className={cn("inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm transition-colors", s.btn)}
                    >
                      {pkg.id === "Custom" ? "문의하기" : "견적 요청"} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-16 md:py-24 bg-surface-2 border-y border-line">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="max-w-xl mb-10">
            <div className="eyebrow text-brand-red mb-3">COMPARISON</div>
            <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">
              한눈에 <span className="italic font-normal text-brand-red">비교하기.</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] bg-surface border border-line rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-ink text-white text-left text-[13px]">
                  <th className="p-4 font-semibold">항목</th>
                  <th className="p-4 font-semibold">S 스타터</th>
                  <th className="p-4 font-semibold bg-brand-red">M 스탠다드</th>
                  <th className="p-4 font-semibold">L 프리미엄</th>
                  <th className="p-4 font-semibold">Custom</th>
                </tr>
              </thead>
              <tbody className="text-[14px]">
                {COMPARISON.map((row, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="p-4 font-semibold">{row.label}</td>
                    <td className={cn("p-4", row.price ? "font-display font-bold text-lg" : "text-ink-2")}>{row.S}</td>
                    <td className={cn("p-4 bg-brand-red/5", row.price ? "font-display font-bold text-lg text-brand-red" : "text-ink-2")}>{row.M}</td>
                    <td className={cn("p-4", row.price ? "font-display font-bold text-lg" : "text-ink-2")}>{row.L}</td>
                    <td className={cn("p-4", row.price ? "font-display font-bold text-lg" : "text-ink-2")}>{row.Custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinalCTA
        title={<>원하는 패키지를 <span className="italic font-normal text-brand-yellow">골랐다면?</span></>}
        subtitle="3-Step 폼만 채우면 사장님이 6시간 내 확정 견적 답변."
      />
    </>
  );
}
