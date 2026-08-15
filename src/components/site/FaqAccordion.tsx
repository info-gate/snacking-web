"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Faq } from "@/data/faqs";

function renderAnswer(text: string) {
  // Simple **bold** parser
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((p, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-ink font-semibold">{p}</strong>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

interface Props {
  faqs: Faq[];
}

export function FaqAccordion({ faqs }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((f) => {
        const isOpen = openId === f.no;
        return (
          <div
            key={f.no}
            className={cn(
              "bg-surface border rounded-2xl overflow-hidden transition-colors",
              isOpen ? "border-ink" : "border-line"
            )}
          >
            <button
              onClick={() => setOpenId(isOpen ? null : f.no)}
              className="w-full p-5 md:p-6 flex items-center gap-4 text-left"
            >
              <div className="font-display font-black text-brand-red text-xl italic w-10">{f.no}</div>
              <div className="flex-1 font-display font-bold text-base md:text-lg">{f.q}</div>
              <ChevronDown className={cn("w-5 h-5 text-ink-3 transition-transform", isOpen && "rotate-180")} />
            </button>
            {isOpen && (
              <div className="px-5 md:px-6 pb-5 md:pb-6 pl-16 md:pl-20 text-ink-2 leading-relaxed text-[14px]">
                {renderAnswer(f.a)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
