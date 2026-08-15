"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Album } from "@/data/albums";

interface Props {
  albums: Album[];
  filters: string[];
}

export function GalleryFilter({ albums, filters }: Props) {
  const [active, setActive] = useState<string>("전체");

  const filtered = active === "전체" ? albums : albums.filter((a) => a.category === active);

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
          {filtered.map((a) => (
            <a
              key={a.slug}
              href="#"
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] block"
            >
              <Image src={a.img} alt={a.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 text-white">
                <div className="eyebrow text-brand-yellow mb-2">{a.eyebrow}</div>
                <div className="font-display font-bold text-xl md:text-2xl leading-tight">{a.title}</div>
                <div className="mt-1.5 text-[13px] text-white/80">{a.desc}</div>
              </div>
            </a>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-ink-2">해당 카테고리에 사례가 없습니다.</div>
        )}
      </section>
    </>
  );
}
