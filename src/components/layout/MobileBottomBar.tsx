import Link from "next/link";
import { Phone, FileText } from "lucide-react";
import { BRAND } from "@/lib/brand";

export function MobileBottomBar() {
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-surface border-t border-line p-2.5 flex gap-2 z-40 shadow-lg">
        <a
          href={`tel:${BRAND.phoneNoHyphen}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold text-ink border-[1.5px] border-ink rounded-full hover:bg-ink hover:text-white transition-colors"
        >
          <Phone className="w-3.5 h-3.5" /> 통화
        </a>
        <Link
          href="/quote"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold text-white bg-brand-red rounded-full hover:bg-brand-red-dark transition-colors"
        >
          <FileText className="w-3.5 h-3.5" /> 무료 견적
        </Link>
      </div>
      {/* Spacer to prevent content overlap */}
      <div className="lg:hidden h-16" />
    </>
  );
}
