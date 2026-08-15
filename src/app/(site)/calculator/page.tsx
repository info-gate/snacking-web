import { Calculator } from "@/components/site/Calculator";

export const metadata = { title: "견적 계산기" };

export default function CalculatorPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-8 md:pb-12">
        <div className="max-w-[1000px] mx-auto px-5 md:px-8 text-center">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 견적 계산기
          </div>
          <div className="eyebrow text-brand-red mb-3">QUICK ESTIMATOR</div>
          <h1 className="font-display font-black text-4xl md:text-5xl leading-[1.02] tracking-[-0.035em]">
            30초면 <span className="italic font-normal text-brand-red">대략 견적.</span>
          </h1>
          <p className="mt-4 text-[15px] text-ink-2 leading-relaxed">
            인원·메뉴만 선택하면 예상 금액 즉시 계산. 정확한 견적은 문의 후 6시간 내 답변.
          </p>
        </div>
      </section>

      <Calculator />
    </>
  );
}
