"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/data/reviews";

const INITIAL_BG: Record<Review["initialBg"], string> = {
  red: "bg-brand-red-soft text-brand-red",
  yellow: "bg-brand-yellow-soft text-brand-yellow-dk",
  ink: "bg-ink text-white",
};

interface Props {
  reviews: Review[];
  filters: string[];
}

export function ReviewsFilter({ reviews, filters }: Props) {
  const [active, setActive] = useState<string>("전체");

  return (
    <>
      <div className="sticky top-14 md:top-16 z-30 bg-bg/95 backdrop-blur border-y border-line">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-3 flex gap-2 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                "whitespace-nowrap px-4 py-2 rounded-full text-[13px] font-medium border transition-colors",
                active === f ? "bg-ink text-white border-ink" : "bg-white text-ink border-line hover:border-ink"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {reviews.map((r, i) => (
            <blockquote key={i} className="p-6 md:p-7 bg-surface border border-line rounded-2xl">
              <div className="flex gap-1 text-brand-yellow" aria-label="5점 만점">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4" style={{ fill: "#FFC107", stroke: "#FFC107" }} />
                ))}
              </div>
              <p className="mt-4 font-display italic text-lg leading-[1.35]">&quot;{r.quote}&quot;</p>
              <p className="mt-3 text-ink-2 text-[13px] leading-relaxed">{r.detail}</p>
              <footer className="mt-6 pt-4 border-t border-line flex items-center gap-3">
                <div className={cn("w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm", INITIAL_BG[r.initialBg])}>
                  {r.initial}
                </div>
                <div>
                  <div className="font-semibold text-[13px]">{r.author}</div>
                  <div className="text-[11px] text-ink-3 font-mono">{r.meta}</div>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold text-ink bg-white border-[1.5px] border-ink rounded-full hover:bg-ink hover:text-white transition-all">
            더 보기 (+192)
          </button>
        </div>
      </section>
    </>
  );
}
