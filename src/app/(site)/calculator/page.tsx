import { PageHero } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "견적 계산기" };

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        breadcrumb="견적 계산기"
        eyebrow="QUICK ESTIMATOR"
        title={<>30초면 <span className="italic font-normal text-brand-red">대략 견적.</span></>}
        desc="인원·메뉴만 선택하면 예상 금액 즉시 계산. 정확한 견적은 문의 후 6시간 내 답변."
        mockupSlug="calculator"
      />
      <FinalCTA />
    </>
  );
}
