import { QuoteForm } from "@/components/forms/QuoteForm";

export const metadata = { title: "무료 견적 문의" };

export default function QuotePage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-8 md:pb-12">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 무료 견적 문의
          </div>
          <div className="eyebrow text-brand-red mb-3">FREE QUOTE · 3-STEP</div>
          <h1 className="font-display font-black text-4xl md:text-5xl leading-[1.02] tracking-[-0.035em]">
            무료 <span className="italic font-normal text-brand-red">견적 요청.</span>
          </h1>
          <p className="mt-5 text-[15px] text-ink-2 leading-relaxed">
            3단계 정보만 남겨주시면 <strong className="text-ink">평균 6시간 내</strong> 사장님이 직접 답변드립니다.
            상담·견적 100% 무료 · 세금계산서 발행 가능.
          </p>
        </div>
      </section>

      <QuoteForm />
    </>
  );
}
