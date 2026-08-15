import { PageHero } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "소개" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="소개"
        eyebrow="ABOUT SNACKING"
        title={<>달콤한 <span className="italic font-normal text-brand-red">이벤트 파트너,</span> 간식왕입니다.</>}
        desc="2022년 경남에서 시작해 4년째. 800회 이상의 현장 경험. 70+ 메뉴 · 20+ 장비."
        mockupSlug="about"
      />
      <FinalCTA />
    </>
  );
}
