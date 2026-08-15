import { PageHero } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "장비 대여" };

export default function RentalPage() {
  return (
    <>
      <PageHero
        breadcrumb="장비 대여"
        eyebrow="20+ EQUIPMENT"
        title={<>간식 기계만 <span className="italic font-normal text-brand-red">대여</span>도 가능합니다.</>}
        desc="사계절·여름·겨울까지 20+ 장비. 운영 인력·재료 없이 장비만 필요할 때도 견적 가능."
        mockupSlug="rental"
      />
      <FinalCTA />
    </>
  );
}
