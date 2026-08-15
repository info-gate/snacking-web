import { PageHero } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "규모별 패키지" };

export default function PackagesPage() {
  return (
    <>
      <PageHero
        breadcrumb="패키지"
        eyebrow="CURATED PACKAGES"
        title={<>규모별 <span className="italic font-normal text-brand-red">큐레이션 세트.</span></>}
        desc="인원·성격에 맞춰 사장님이 미리 조합해둔 S/M/L/Custom 네 가지 세트."
        mockupSlug="packages"
      />
      <FinalCTA />
    </>
  );
}
