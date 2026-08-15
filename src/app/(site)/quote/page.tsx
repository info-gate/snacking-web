import { PageHero } from "@/components/site/PageHero";

export const metadata = { title: "무료 견적 문의" };

export default function QuotePage() {
  return (
    <>
      <PageHero
        breadcrumb="무료 견적 문의"
        eyebrow="FREE QUOTE · 3-STEP"
        title={<>무료 <span className="italic font-normal text-brand-red">견적 요청.</span></>}
        desc="3단계 정보만 남겨주시면 평균 6시간 내 사장님이 직접 답변드립니다. 상담·견적 100% 무료 · 세금계산서 발행 가능."
        mockupSlug="quote"
      />
      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="p-8 bg-surface-2 border border-line rounded-2xl text-center">
            <div className="font-display italic text-xl text-ink-2 mb-3">
              &quot;3-Step 폼은 다음 세션에서 이식 예정.&quot;
            </div>
            <p className="text-[13px] text-ink-3">
              지금은 mockup으로 확인해 주세요.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
