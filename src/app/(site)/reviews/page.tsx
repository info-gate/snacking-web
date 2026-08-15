import Link from "next/link";
import { FileText } from "lucide-react";
import { REVIEWS, REVIEW_FILTERS } from "@/data/reviews";
import { ReviewsFilter } from "@/components/site/ReviewsFilter";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "담당자 후기" };

export default function ReviewsPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-10 md:pb-14">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 후기
          </div>
          <div className="max-w-2xl">
            <div className="eyebrow text-brand-red mb-3">REAL REVIEWS</div>
            <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
              담당자님들의<br /><span className="italic font-normal text-brand-red">실제 후기.</span>
            </h1>
            <p className="mt-5 text-[15px] md:text-base text-ink-2 leading-relaxed">
              기업·학교·병원·관공서·아파트 등 다양한 현장에서 받은 후기. 실명·연락처는 마스킹 처리했습니다.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 md:gap-8 text-sm">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-3xl text-brand-red">4.9</span>
              <span className="text-ink-2">/5</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-3xl">200+</span>
              <span className="text-ink-2">건 후기</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-3xl">87<span className="text-brand-red">%</span></span>
              <span className="text-ink-2">재이용률</span>
            </div>
          </div>
        </div>
      </section>

      <ReviewsFilter reviews={REVIEWS} filters={REVIEW_FILTERS} />

      <FinalCTA
        title={<>여러분도 다음 <span className="italic font-normal text-brand-yellow">후기의 주인공</span>이 되어보세요.</>}
        subtitle=""
      />
    </>
  );
}
