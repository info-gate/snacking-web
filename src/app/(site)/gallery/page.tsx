import { PageHero } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "갤러리" };

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumb="갤러리"
        eyebrow="GALLERY · 800+ CASES"
        title={<>실제 현장에서, <span className="italic font-normal text-brand-red">이렇게 즐거웠어요.</span></>}
        desc="기업·학교·병원·관공서·축제까지 지난 4년 800회 이상의 진행 사례."
        mockupSlug="gallery"
      />
      <FinalCTA />
    </>
  );
}
