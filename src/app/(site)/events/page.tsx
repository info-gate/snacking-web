import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EVENT_TYPES } from "@/data/events";

export const metadata = { title: "가능 행사" };

export default function EventsPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-10 md:pb-14">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 가능 행사
          </div>
          <div className="max-w-2xl">
            <div className="eyebrow text-brand-red mb-3">EVENT TYPES</div>
            <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
              어떤 행사든<br /><span className="italic font-normal text-brand-red">준비합니다.</span>
            </h1>
            <p className="mt-5 text-[15px] md:text-base text-ink-2 leading-relaxed">
              지난 4년간 800회 이상 진행한 12가지 대표 행사 유형.
              <strong className="text-ink"> 사례에 없는 유형이어도 편하게 문의</strong>주세요.
            </p>
          </div>
        </div>
      </section>

      {/* LIST */}
      <section className="py-8 md:py-12 bg-ink text-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="divide-y divide-white/10 border-y border-white/10">
            {EVENT_TYPES.map((ev) => (
              <Link
                key={ev.no}
                href={`/quote?event=${ev.slug}`}
                className="group flex items-center gap-4 md:gap-6 py-5 md:py-7 hover:bg-white/5 transition-colors -mx-5 md:-mx-8 px-5 md:px-8"
              >
                <div className="font-mono text-[11px] text-white/40 w-8">{ev.no}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-bold text-xl md:text-2xl group-hover:text-brand-yellow transition-colors">{ev.title}</div>
                  <div className="mt-1 text-[13px] text-white/60">{ev.desc}</div>
                </div>
                <div className="hidden md:block text-[12px] text-white/50 font-mono">{ev.scale}</div>
                <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-brand-yellow transition-colors" strokeWidth={1.75} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM CTA */}
      <section className="py-20 md:py-28 bg-brand-yellow-soft">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">
            사례에 <span className="italic font-normal text-brand-red">없는 유형</span>이신가요?
          </h2>
          <p className="mt-5 text-[15px] text-ink-2 leading-relaxed">
            위 12종은 자주 있는 유형일 뿐. <strong className="text-ink">웨딩·환갑·동창회·워크샵·팬미팅</strong> 등 어떤 행사도 문의주세요.
            규모·컨셉에 맞춰 맞춤 진행 가능합니다.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-brand-red rounded-full hover:bg-brand-red-dark transition-all hover:-translate-y-0.5"
            >
              맞춤 견적 요청
            </Link>
            <a
              href="tel:01020518444"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-ink bg-white border-[1.5px] border-ink rounded-full hover:bg-ink hover:text-white transition-all hover:-translate-y-0.5"
            >
              통화 상담
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
