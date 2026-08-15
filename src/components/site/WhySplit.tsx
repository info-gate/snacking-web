import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function WhySplit() {
  return (
    <section className="grid md:grid-cols-2 min-h-[60vh]">
      <div className="flex flex-col justify-center p-8 md:p-14 lg:p-20 bg-bg">
        <div className="eyebrow text-brand-red mb-4">WHY SNACKING</div>
        <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl leading-[1.05] tracking-[-0.035em]">
          단순한 <span className="italic text-brand-red font-normal">간식 배달이</span> 아닙니다.
        </h2>
        <p className="mt-6 max-w-md text-[15px] text-ink-2 leading-relaxed">
          현장 셋업부터 실시간 조리, 서비스, 정리까지.
          <strong className="text-ink font-semibold"> 전문 인력이 직접 진행</strong>하는 진짜 이벤트 파트너.
        </p>
        <div className="mt-8">
          <Link href="/about" className="inline-flex items-center gap-2 text-brand-red font-semibold text-sm">
            간식왕 소개 자세히 보기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
      <div className="relative min-h-[320px] overflow-hidden group">
        <Image
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=85&fm=jpg&auto=format"
          alt="현장 케이터링"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 md:bottom-8 md:left-8 text-white">
          <div className="eyebrow text-brand-yellow">CATERING · LIVE</div>
          <div className="mt-2 font-display italic text-lg md:text-xl">
            &quot;현장이 곧 우리 무대.&quot;
          </div>
        </div>
      </div>
    </section>
  );
}
