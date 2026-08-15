import Image from "next/image";
import Link from "next/link";
import { FileText, Phone, CheckCircle2, Clock4, Receipt } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { assetPath } from "@/lib/paths";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 md:pt-16 bg-bg">
      {/* Blob decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-brand-yellow/25 blur-3xl" />
        <div
          className="blob absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-brand-red/15 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="eyebrow text-brand-red mb-5 flex items-center gap-3">
            <span className="w-6 h-px bg-brand-red" /> EVENT CATERING · SINCE 4Y · 경남
          </div>
          <h1 className="font-display font-black text-[36px] sm:text-[44px] md:text-[54px] lg:text-[64px] leading-[1.02] tracking-[-0.035em]">
            행사에 <span className="italic font-normal text-brand-red">즐거움</span>을<br />
            더하는, <span className="text-brand-red">달콤한</span><br />
            <span className="italic font-normal">간식 파트너.</span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[15px] md:text-[17px] text-ink-2 leading-relaxed">
            기업·학교·관공서·병원·축제.{" "}
            <strong className="text-ink font-semibold">70여 가지 간식과 20+ 장비</strong>로,
            전국 어디든 달려갑니다.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-brand-red rounded-full hover:bg-brand-red-dark transition-all hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4" /> 무료 견적 요청
            </Link>
            <a
              href={`tel:${BRAND.phoneNoHyphen}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-ink bg-white border-[1.5px] border-ink rounded-full hover:bg-ink hover:text-white transition-all hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" /> {BRAND.phone}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-2">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-red" />
              상담 무료
            </span>
            <span className="flex items-center gap-1.5">
              <Clock4 className="w-4 h-4 text-brand-red" />
              평균 {BRAND.responseHours}시간 내 답변
            </span>
            <span className="flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-brand-red" />
              세금계산서 발행
            </span>
          </div>
        </div>

        {/* Right: Logo card */}
        <div className="lg:col-span-5 order-1 lg:order-2 relative">
          <div className="bg-white rounded-[32px] shadow-xl border border-line px-8 py-10 md:px-12 md:py-14 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-40">
              <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-brand-yellow-soft blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-brand-red-soft blur-2xl" />
            </div>
            <div className="relative flex flex-col items-center">
              <Image
                src={assetPath("/images/logo.png")}
                alt="간식왕 SNACKING"
                width={260}
                height={260}
                className="w-40 md:w-52 h-auto"
                priority
              />
              <div className="mt-6 font-display font-black text-3xl md:text-4xl text-ink">
                {BRAND.name}
              </div>
              <div className="mt-1.5 text-[12px] text-ink-2 font-mono uppercase tracking-widest">
                {BRAND.since} · Gyeongnam
              </div>
              <div className="mt-5 pt-5 border-t border-line w-full text-center">
                <div className="text-[13px] text-ink-2 leading-relaxed">
                  &quot;70여가지 맛있는 간식,<br />
                  <strong className="text-ink">헤어나올 수 없는 매력.</strong>&quot;
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 bg-brand-red text-white rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold shadow-lg rotate-[-6deg]">
            🎪 70+ MENU
          </div>
          <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-brand-yellow text-ink rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold shadow-lg rotate-[6deg]">
            🚚 전국 출장
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.05); }
          66% { transform: translate(-20px, 30px) scale(0.95); }
        }
        .blob { animation: blob 15s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .blob { animation: none; } }
      `}</style>
    </section>
  );
}
