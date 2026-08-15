import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { BRAND } from "@/lib/brand";

interface Props {
  title?: React.ReactNode;
  subtitle?: string;
  variant?: "red" | "yellow";
}

export function FinalCTA({
  title = (
    <>
      오늘 남기시면 <span className="italic font-normal text-brand-yellow">6시간 내</span> 답변.
    </>
  ),
  subtitle = "상담·견적 100% 무료 · 세금계산서 발행 가능",
  variant = "red",
}: Props) {
  return (
    <section
      className={`py-20 md:py-24 text-white text-center ${variant === "red" ? "bg-brand-red" : "bg-brand-yellow-dk"}`}
    >
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <div className="eyebrow text-brand-yellow mb-4">FREE QUOTE</div>
        <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl leading-[1.05] tracking-[-0.035em]">
          {title}
        </h2>
        <p className="mt-5 text-white/85 text-[15px]">{subtitle}</p>
        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/quote"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-ink bg-brand-yellow rounded-full hover:bg-brand-yellow-dk hover:text-white transition-all hover:-translate-y-0.5"
          >
            <FileText className="w-4 h-4" /> 무료 견적 요청
          </Link>
          <a
            href={`tel:${BRAND.phoneNoHyphen}`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-transparent border-[1.5px] border-white/40 rounded-full hover:bg-white hover:text-ink transition-all hover:-translate-y-0.5"
          >
            <Phone className="w-4 h-4" /> {BRAND.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
