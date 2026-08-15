import { FinalCTA } from "@/components/site/FinalCTA";

export const metadata = { title: "간식 메뉴" };

export default function MenuPage() {
  return (
    <>
      <section className="pt-20 md:pt-28 pb-16 md:pb-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 간식 메뉴
          </div>
          <div className="eyebrow text-brand-red mb-3">70+ MENU</div>
          <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
            70여가지 <span className="italic font-normal text-brand-red">맛있는 간식,</span><br />
            헤어나올 수 없는 매력.
          </h1>
          <p className="mt-6 text-ink-2 max-w-2xl">
            10 카테고리 · 55+ 실제 메뉴. 사계절·여름·겨울·특별 케이터링까지.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-brand-yellow-soft rounded-full text-[13px]">
            <span className="w-2 h-2 rounded-full bg-brand-yellow"></span>
            상세 카탈로그는 mockup에서 먼저 확인:{" "}
            <a href="https://info-gate.github.io/snacking-mockup/menu.html" target="_blank" rel="noopener" className="text-brand-red font-semibold underline">
              보기 →
            </a>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
