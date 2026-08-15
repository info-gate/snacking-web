import { PageHero } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "자주 묻는 질문" };

export default function FaqPage() {
  return (
    <>
      <PageHero
        breadcrumb="자주 묻는 질문"
        eyebrow="FAQ"
        title={<>자주 묻는 <span className="italic font-normal text-brand-red">10가지 질문.</span></>}
        desc="담당자분들이 가장 많이 물어보시는 것들. 최소 인원부터 결제·우천·알레르기 대응까지."
        mockupSlug="faq"
      />
      <FinalCTA />
    </>
  );
}
