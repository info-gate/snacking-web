import Link from "next/link";
import { Phone, FileText } from "lucide-react";
import { FAQS } from "@/data/faqs";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { BRAND } from "@/lib/brand";

export const metadata = { title: "자주 묻는 질문" };

export default function FaqPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-8 md:pb-12">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 자주 묻는 질문
          </div>
          <div className="eyebrow text-brand-red mb-3">FAQ</div>
          <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
            자주 묻는 <span className="italic font-normal text-brand-red">10가지 질문.</span>
          </h1>
          <p className="mt-5 text-[15px] text-ink-2 leading-relaxed max-w-2xl">
            담당자분들이 가장 많이 물어보시는 것들. 여기에 없는 궁금증은 언제든 <strong className="text-ink">{BRAND.phone}</strong> 로 전화 주세요.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <FaqAccordion faqs={FAQS} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-brand-red text-white text-center">
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">
            궁금증 <span className="italic font-normal text-brand-yellow">안 풀리셨나요?</span>
          </h2>
          <p className="mt-4 text-white/85 text-[15px]">사장님이 직접 답변드립니다 · 상담 100% 무료</p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BRAND.phoneNoHyphen}`} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-ink bg-brand-yellow rounded-full hover:bg-white transition-all hover:-translate-y-0.5">
              <Phone className="w-4 h-4" /> {BRAND.phone}
            </a>
            <Link href="/quote" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-transparent border-[1.5px] border-white/40 rounded-full hover:bg-white hover:text-ink transition-all hover:-translate-y-0.5">
              <FileText className="w-4 h-4" /> 견적 남기기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
