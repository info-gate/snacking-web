import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { ALBUMS, ALBUM_FILTERS } from "@/data/albums";
import { GalleryFilter } from "@/components/site/GalleryFilter";

export const metadata = { title: "갤러리" };

export default function GalleryPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-8 md:pb-12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 갤러리
          </div>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="eyebrow text-brand-red mb-3">GALLERY · 800+ CASES</div>
              <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
                실제 현장에서, <span className="italic font-normal text-brand-red">이렇게 즐거웠어요.</span>
              </h1>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <p className="text-[15px] text-ink-2 leading-relaxed max-w-xs">
                기업·학교·병원·관공서·축제까지 <strong className="text-ink">지난 4년 800회 이상</strong>의 진행 사례.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GalleryFilter albums={ALBUMS} filters={ALBUM_FILTERS} />

      {/* CTA */}
      <section className="py-16 md:py-20 bg-brand-yellow-soft">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-display font-black text-2xl md:text-3xl lg:text-4xl leading-[1.05]">
            이런 행사도 <span className="italic font-normal text-brand-red">준비 중이신가요?</span>
          </h2>
          <p className="mt-4 text-[15px] text-ink-2 leading-relaxed">
            사례에 없는 유형이어도 편하게 문의주세요. <strong className="text-ink">맞춤 진행 특기입니다.</strong>
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-brand-red rounded-full hover:bg-brand-red-dark transition-all hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4" /> 무료 견적 요청
            </Link>
            <a
              href="tel:01020518444"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-ink bg-white border-[1.5px] border-ink rounded-full hover:bg-ink hover:text-white transition-all hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" /> 통화 상담
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
