"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface Chip {
  id: string;
  label: string;
}

interface Props {
  chips: Chip[];
}

export function CategoryChips({ chips }: Props) {
  const [activeId, setActiveId] = useState<string>(chips[0]?.id ?? "");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: "-140px 0px -60% 0px" }
    );
    chips.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [chips]);

  return (
    <div className="sticky top-14 md:top-16 z-30 bg-bg/95 backdrop-blur border-y border-line">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-3 flex gap-2 overflow-x-auto">
        {chips.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={cn(
              "whitespace-nowrap px-4 py-2 rounded-full text-[13px] font-medium border transition-colors",
              activeId === c.id
                ? "bg-ink text-white border-ink"
                : "bg-white text-ink border-line hover:border-ink"
            )}
          >
            {c.label}
          </a>
        ))}
      </div>
    </div>
  );
}
