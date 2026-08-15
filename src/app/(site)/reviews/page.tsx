import { PageHero } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "담당자 후기" };

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        breadcrumb="후기"
        eyebrow="REAL REVIEWS"
        title={<>담당자님들의 <span className="italic font-normal text-brand-red">실제 후기.</span></>}
        desc="기업·학교·병원·관공서·아파트 등 다양한 현장에서 받은 후기. 실명·연락처는 마스킹."
        mockupSlug="reviews"
      />
      <FinalCTA />
    </>
  );
}
