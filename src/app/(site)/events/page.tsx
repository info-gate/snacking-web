import { PageHero } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "가능 행사" };

export default function EventsPage() {
  return (
    <>
      <PageHero
        breadcrumb="가능 행사"
        eyebrow="EVENT TYPES · 12"
        title={<>어떤 행사든 <span className="italic font-normal text-brand-red">준비합니다.</span></>}
        desc="기업 복지·학교 축제·병원·관공서·지역축제·아파트까지 12가지 대표 유형. 사례에 없는 유형이어도 문의 가능."
        mockupSlug="events"
      />
      <FinalCTA />
    </>
  );
}
