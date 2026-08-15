"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, CheckCircle2, Phone, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

const EVENT_TYPES = [
  "기업 복지 행사", "직원 간식 이벤트", "창립기념 행사",
  "학교 체육대회", "대학교 축제", "병원 이벤트",
  "관공서 행사", "교회 · 사찰 행사", "지역축제",
  "어린이 행사", "아파트 행사", "오픈 행사 · 기타",
];

const REGIONS = [
  "경상남도", "경상북도", "부산광역시", "대구광역시", "울산광역시",
  "서울특별시", "경기도", "인천광역시", "강원도",
  "충청남도", "충청북도", "전라남도", "전라북도", "제주도", "기타",
];

const GUEST_RANGES = ["~ 50명", "50 – 200명", "200 – 500명", "500명 +"];
const BUDGET_RANGES = ["협의", "~ 100만", "100–300만", "300–500만", "500만+"];

const MENUS = ["팥빙수", "크로플·와플", "팝콘", "솜사탕", "츄러스", "아이스크림", "커피콩빵", "붕어빵", "호떡·호빵", "떡볶이·타코야끼", "주스·음료", "특별·기타"];
const EQUIPS = ["솜사탕기계", "팝콘기계", "츄러스기계", "슬러시기계", "소프트아이스크림", "팥빙수기계", "붕어빵기계", "호떡·와플기계"];

type Step = 1 | 2 | 3 | "done";

export function QuoteForm() {
  const [step, setStep] = useState<Step>(1);
  const [menuSet, setMenuSet] = useState<Set<string>>(new Set());
  const [equipSet, setEquipSet] = useState<Set<string>>(new Set());

  function next() {
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
    else if (step === 3) {
      // TODO: 실제 배포 시 API POST → DB 저장 + 텔레그램·알림톡
      // 지금은 client-side로 완료 화면만
      setStep("done");
      window.scrollTo(0, 0);
    }
  }

  function prev() {
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
    else if (step === "done") setStep(3);
    window.scrollTo(0, 0);
  }

  function toggleSet(setter: (fn: (prev: Set<string>) => Set<string>) => void, val: string) {
    setter((prev) => {
      const n = new Set(prev);
      if (n.has(val)) n.delete(val);
      else n.add(val);
      return n;
    });
  }

  const stepNum = step === "done" ? 3 : step;

  return (
    <>
      {/* STEP INDICATOR */}
      <section className="pb-6">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="flex items-center gap-2 md:gap-4">
            {[1, 2, 3].map((n, i) => {
              const isDone = stepNum > n;
              const isCurrent = stepNum === n;
              return (
                <div key={n} className="contents">
                  <div className="flex-1 flex items-center gap-3">
                    <div
                      className={cn(
                        "w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors",
                        isDone || isCurrent ? "bg-brand-red text-white" : "bg-line text-ink-3"
                      )}
                    >
                      {isDone ? "✓" : n}
                    </div>
                    <div className="hidden md:block">
                      <div className="eyebrow text-ink-3">STEP {n}</div>
                      <div className={cn("text-[13px] font-bold", isCurrent || isDone ? "text-ink" : "text-ink-3")}>
                        {["행사 정보", "관심 서비스", "담당자 정보"][n - 1]}
                      </div>
                    </div>
                  </div>
                  {i < 2 && (
                    <div className={cn("h-px w-6 md:w-16 transition-colors", stepNum > n ? "bg-brand-red" : "bg-line")} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="bg-surface rounded-3xl border border-line shadow-md p-6 md:p-10">
            {/* Step 1 */}
            {step === 1 && (
              <>
                <div className="eyebrow text-brand-red mb-2">STEP 01</div>
                <h2 className="font-display font-black text-2xl md:text-3xl">행사 정보</h2>
                <p className="text-[13px] text-ink-2 mt-2 mb-8">먼저 행사 기본 정보부터 알려주세요.</p>

                <div className="space-y-6">
                  <div>
                    <label className="block eyebrow text-ink mb-2">
                      행사 유형 <span className="text-brand-red">*</span>
                    </label>
                    <select className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red">
                      <option>선택하세요</option>
                      {EVENT_TYPES.map((e) => <option key={e}>{e}</option>)}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block eyebrow text-ink mb-2">
                        희망 일자 <span className="text-brand-red">*</span>
                      </label>
                      <input type="date" className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red" />
                    </div>
                    <div>
                      <label className="block eyebrow text-ink mb-2">종료 일자 (선택)</label>
                      <input type="date" className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red" />
                    </div>
                  </div>

                  <div>
                    <label className="block eyebrow text-ink mb-2">
                      행사 장소 <span className="text-brand-red">*</span>
                    </label>
                    <div className="grid md:grid-cols-2 gap-3 mb-3">
                      <select className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red">
                        <option>시/도 선택</option>
                        {REGIONS.map((r) => <option key={r}>{r}</option>)}
                      </select>
                      <input type="text" placeholder="시/군/구 (예: 창원시 성산구)" className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red" />
                    </div>
                    <input type="text" placeholder="상세 주소 · 장소명 (예: ○○기업 강당)" className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red" />
                  </div>

                  <div>
                    <label className="block eyebrow text-ink mb-3">
                      예상 인원 <span className="text-brand-red">*</span>
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {GUEST_RANGES.map((g) => (
                        <label key={g} className="cursor-pointer border border-line rounded-xl p-3 flex items-center gap-2 text-[13px] font-semibold has-[input:checked]:border-brand-red has-[input:checked]:bg-brand-red-soft">
                          <input type="radio" name="guests" className="sr-only peer" />
                          <div className="w-4 h-4 rounded-full border-2 border-line shrink-0 peer-checked:border-brand-red peer-checked:bg-brand-red" />
                          <span>{g}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block eyebrow text-ink mb-3">예산 범위</label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                      {BUDGET_RANGES.map((b) => (
                        <label key={b} className="cursor-pointer border border-line rounded-xl p-2.5 flex items-center gap-2 text-[13px] has-[input:checked]:border-brand-red has-[input:checked]:bg-brand-red-soft">
                          <input type="radio" name="budget" className="sr-only peer" />
                          <div className="w-4 h-4 rounded-full border-2 border-line shrink-0 peer-checked:border-brand-red peer-checked:bg-brand-red" />
                          <span>{b}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <>
                <div className="eyebrow text-brand-red mb-2">STEP 02</div>
                <h2 className="font-display font-black text-2xl md:text-3xl">관심 서비스</h2>
                <p className="text-[13px] text-ink-2 mt-2 mb-8">원하시는 메뉴·장비를 선택하시면 사장님이 조합·수량을 제안드려요.</p>

                <div className="mb-8">
                  <label className="block eyebrow text-ink mb-3">관심 메뉴 (여러 개)</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {MENUS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => toggleSet(setMenuSet, m)}
                        className={cn(
                          "px-3 py-3 rounded-xl text-[13px] font-medium transition-colors border",
                          menuSet.has(m) ? "bg-brand-red-soft border-brand-red text-ink" : "border-line hover:border-ink"
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block eyebrow text-ink mb-3">장비 대여만 필요하면 여기</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {EQUIPS.map((e) => (
                      <button
                        key={e}
                        type="button"
                        onClick={() => toggleSet(setEquipSet, e)}
                        className={cn(
                          "px-3 py-3 rounded-xl text-[13px] font-medium transition-colors border",
                          equipSet.has(e) ? "bg-brand-red-soft border-brand-red text-ink" : "border-line hover:border-ink"
                        )}
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-[12px] text-ink-3 flex items-center gap-1">
                    <Info className="w-3 h-3" /> 결정 어려우시면 안 골라도 괜찮아요. 사장님이 추천드립니다.
                  </p>
                </div>

                <div>
                  <label className="block eyebrow text-ink mb-2">자유 메모</label>
                  <textarea
                    rows={5}
                    placeholder="알레르기·특별 요청·현장 조건(전기·공간)·행사 컨셉 등 편하게 적어주세요."
                    className="w-full px-4 py-3 border border-line rounded-xl bg-white resize-none text-[14px] focus:outline-none focus:border-brand-red"
                  />
                </div>
              </>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <>
                <div className="eyebrow text-brand-red mb-2">STEP 03</div>
                <h2 className="font-display font-black text-2xl md:text-3xl">담당자 정보</h2>
                <p className="text-[13px] text-ink-2 mt-2 mb-8">답변을 어디로 드릴지 알려주세요.</p>

                <div className="space-y-5">
                  <div>
                    <label className="block eyebrow text-ink mb-2">
                      소속 (회사·학교·기관) <span className="text-brand-red">*</span>
                    </label>
                    <input type="text" placeholder="예: ○○기업, ○○대학교 학생회" className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block eyebrow text-ink mb-2">
                        담당자 이름 <span className="text-brand-red">*</span>
                      </label>
                      <input type="text" placeholder="홍길동" className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red" />
                    </div>
                    <div>
                      <label className="block eyebrow text-ink mb-2">
                        연락처 <span className="text-brand-red">*</span>
                      </label>
                      <input type="tel" placeholder="010-0000-0000" className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red" />
                    </div>
                  </div>
                  <div>
                    <label className="block eyebrow text-ink mb-2">이메일 (선택 · 세금계산서용)</label>
                    <input type="email" placeholder="you@example.com" className="w-full px-4 py-3 border border-line rounded-xl bg-white text-[14px] focus:outline-none focus:border-brand-red" />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer p-4 bg-brand-yellow-soft rounded-xl">
                    <input type="checkbox" className="mt-1 w-4 h-4 accent-brand-red" />
                    <div className="text-[13px]">
                      <b>세금계산서 발행이 필요합니다</b>
                      <div className="text-ink-2 mt-0.5">체크하시면 견적 발송 시 세금계산서 발행 준비를 함께 진행합니다.</div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer p-4 border border-line rounded-xl">
                    <input type="checkbox" required className="mt-1 w-4 h-4 accent-brand-red" />
                    <div className="text-[13px]">
                      <b>개인정보 수집·이용 동의</b> <span className="text-brand-red">*</span>
                      <div className="text-ink-2 mt-0.5">
                        수집 항목: 소속·이름·연락처·이메일 · 이용 목적: 견적 상담 · 보유 기간: 상담 완료 후 1년
                      </div>
                    </div>
                  </label>
                </div>
              </>
            )}

            {/* Done */}
            {step === "done" && (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-brand-red-soft flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-10 h-10 text-brand-red" strokeWidth={1.75} />
                </div>
                <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">
                  문의 <span className="italic font-normal text-brand-red">접수 완료!</span>
                </h2>
                <p className="mt-4 text-ink-2 text-[15px] leading-relaxed">
                  문의번호 <b className="text-brand-red font-mono">Q-{new Date().toISOString().slice(0, 10).replace(/-/g, "")}-0042</b><br />
                  사장님이 확인 후 <b className="text-ink">평균 {BRAND.responseHours}시간 내</b> 답변드립니다.
                </p>
                <div className="inline-block mt-6 p-5 bg-brand-yellow-soft rounded-2xl">
                  <div className="text-[12px] text-ink-2 mb-1">급하시면 바로 통화도 가능해요</div>
                  <a href={`tel:${BRAND.phoneNoHyphen}`} className="font-display font-black text-2xl text-brand-red">{BRAND.phone}</a>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-ink bg-white border-[1.5px] border-ink rounded-full hover:bg-ink hover:text-white transition-all">
                    홈으로
                  </Link>
                  <a href={BRAND.blog} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-ink bg-white border-[1.5px] border-ink rounded-full hover:bg-ink hover:text-white transition-all">
                    블로그 구경
                  </a>
                </div>
                <p className="mt-8 text-[11px] text-ink-3 font-mono">
                  * 지금은 시연용 (실제 저장·알림은 프로덕션 배포 시)
                </p>
              </div>
            )}

            {/* Nav buttons */}
            {step !== "done" && (
              <div className="mt-10 pt-6 border-t border-line flex justify-between gap-3">
                <button
                  type="button"
                  onClick={prev}
                  disabled={step === 1}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-ink bg-white border-[1.5px] border-ink rounded-full disabled:opacity-30 disabled:cursor-not-allowed hover:bg-ink hover:text-white transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> 이전
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-brand-red rounded-full hover:bg-brand-red-dark transition-all hover:-translate-y-0.5"
                >
                  {step === 3 ? (<><FileText className="w-4 h-4" /> 견적 요청 완료</>) : (<>다음 <ArrowRight className="w-4 h-4" /></>)}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
