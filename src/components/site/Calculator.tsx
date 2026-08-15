"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

const MENU_OPTIONS = [
  { name: "팥빙수", pricePerPerson: 4500 },
  { name: "크로플·와플", pricePerPerson: 3000 },
  { name: "팝콘·솜사탕", pricePerPerson: 2000 },
  { name: "츄러스", pricePerPerson: 2500 },
  { name: "타코야끼·떡볶이", pricePerPerson: 3500 },
  { name: "붕어빵·호떡", pricePerPerson: 3000 },
  { name: "주스·음료", pricePerPerson: 4000 },
  { name: "이벤트룰렛", pricePerPerson: 2000 },
];

const HOURS = [2, 3, 4, 6];

function opsCost(guests: number): number {
  if (guests <= 100) return 30;
  if (guests <= 300) return 60;
  if (guests <= 500) return 100;
  if (guests <= 1000) return 180;
  return 300;
}

export function Calculator() {
  const [guests, setGuests] = useState(300);
  const [hours, setHours] = useState(3);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const { menuCost, opsTotal, total, selectedNames } = useMemo(() => {
    let per = 0;
    const names: string[] = [];
    selected.forEach((name) => {
      const m = MENU_OPTIONS.find((x) => x.name === name);
      if (m) {
        per += m.pricePerPerson;
        names.push(m.name);
      }
    });
    const hourMult = 1 + (hours - 3) * 0.15;
    const menuCost = Math.round((per * guests * hourMult) / 10000);
    const ops = per > 0 ? Math.round(opsCost(guests) * (1 + (hours - 3) * 0.1)) : 0;
    return { menuCost, opsTotal: ops, total: menuCost + ops, selectedNames: names };
  }, [guests, hours, selected]);

  function toggleMenu(name: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }

  return (
    <section className="pb-20 md:pb-28">
      <div className="max-w-[1000px] mx-auto px-5 md:px-8">
        <div className="bg-surface rounded-3xl border border-line shadow-md p-6 md:p-10">
          {/* Guests */}
          <div className="mb-8">
            <div className="flex items-baseline justify-between mb-3">
              <label className="eyebrow text-ink">예상 인원</label>
              <div className="font-display font-black text-3xl md:text-4xl text-brand-red">
                {guests.toLocaleString()}<span className="text-base text-ink-2 ml-1">명</span>
              </div>
            </div>
            <input
              type="range"
              min={50}
              max={2000}
              step={50}
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value, 10))}
              className="w-full accent-brand-red h-2"
            />
            <div className="flex justify-between text-[11px] text-ink-3 mt-2 font-mono">
              <span>50</span><span>500</span><span>1,000</span><span>2,000</span>
            </div>
          </div>

          {/* Hours */}
          <div className="mb-8">
            <label className="eyebrow text-ink block mb-3">행사 시간</label>
            <div className="grid grid-cols-4 gap-2">
              {HOURS.map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHours(h)}
                  className={cn(
                    "px-3 py-2.5 rounded-full text-[13px] font-medium transition-colors border",
                    hours === h ? "bg-brand-red text-white border-brand-red border-2" : "border-line hover:border-ink"
                  )}
                >
                  {h}시간
                </button>
              ))}
            </div>
          </div>

          {/* Menus */}
          <div className="mb-8">
            <label className="eyebrow text-ink block mb-3">관심 메뉴 (여러 개)</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {MENU_OPTIONS.map((m) => {
                const on = selected.has(m.name);
                return (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => toggleMenu(m.name)}
                    className={cn(
                      "px-3 py-2.5 rounded-full text-[13px] font-medium transition-colors border",
                      on ? "bg-brand-red text-white border-brand-red" : "border-line text-ink hover:border-ink"
                    )}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Result */}
          <div className="p-6 md:p-8 bg-bg rounded-2xl border border-line">
            <div className="eyebrow text-ink-2">예상 견적</div>
            <div className="mt-2 flex items-baseline gap-3 flex-wrap">
              <div className="font-display font-black text-5xl md:text-6xl text-brand-red leading-none">
                {total.toLocaleString()}<span className="text-xl text-ink-2 ml-2">만원~</span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-[12px]">
              <div>
                <div className="text-ink-3">메뉴 원가</div>
                <div className="font-mono font-semibold mt-0.5">{menuCost.toLocaleString()}만원</div>
              </div>
              <div>
                <div className="text-ink-3">인력·이동</div>
                <div className="font-mono font-semibold mt-0.5">{opsTotal.toLocaleString()}만원</div>
              </div>
              <div>
                <div className="text-ink-3">선택 시간</div>
                <div className="font-mono font-semibold mt-0.5">{hours}시간</div>
              </div>
            </div>
            <div className="mt-4 text-[13px] text-ink-2 leading-relaxed">
              {selectedNames.length > 0 ? `선택: ${selectedNames.join(" · ")}` : "위에서 관심 메뉴를 선택해주세요"}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/quote"
                className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-brand-red rounded-full hover:bg-brand-red-dark transition-all"
              >
                <FileText className="w-4 h-4" /> 이 조건으로 정확한 견적
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${BRAND.phoneNoHyphen}`}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-ink bg-white border-[1.5px] border-ink rounded-full hover:bg-ink hover:text-white transition-all"
              >
                <Phone className="w-4 h-4" /> 통화
              </a>
            </div>
            <div className="mt-4 text-[11px] text-ink-3 font-mono">
              * 메뉴 단가 × 인원 × 시간 계수 + 인력·이동비 대략 반영
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
