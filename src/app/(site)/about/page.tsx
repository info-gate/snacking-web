import Image from "next/image";
import Link from "next/link";
import { Briefcase, Receipt, Sparkles, ShieldCheck, MapPin, Award, Phone, NotebookPen, Instagram, FileText } from "lucide-react";
import { BRAND } from "@/lib/brand";

export const metadata = { title: "소개" };

const CERTS = [
  { icon: Briefcase, title: "사업자 등록", desc: "정식 사업자" },
  { icon: Receipt, title: "세금계산서", desc: "기업·관공서 발행" },
  { icon: Sparkles, title: "식품위생 교육", desc: "전 직원 이수" },
  { icon: ShieldCheck, title: "단체 상해보험", desc: "현장 사고 대응" },
  { icon: MapPin, title: "전국 출장", desc: "경남 기반" },
  { icon: Award, title: "현장 경력 4년+", desc: "누적 800회 이상" },
];

const KPIS = [
  { eyebrow: "MENU", value: "70", suffix: "+", label: "간식 메뉴" },
  { eyebrow: "EQUIPMENT", value: "20", suffix: "+", label: "대여 장비" },
  { eyebrow: "EVENTS", value: "800", suffix: "+", label: "누적 진행" },
  { eyebrow: "EXP", value: "4", suffix: "Y+", label: "현장 경력" },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-14 md:pb-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
            <a href="/" className="hover:text-brand-red">홈</a> · 소개
          </div>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7">
              <div className="eyebrow text-brand-red mb-3">ABOUT SNACKING</div>
              <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
                달콤한 <span className="italic font-normal text-brand-red">이벤트 파트너,</span><br />
                간식왕입니다.
              </h1>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-[15px] text-ink-2 leading-relaxed">
                2022년 경남에서 시작해 4년째. 기업 300여 곳, 학교 200여 곳, 병원·관공서·아파트까지
                <strong className="text-ink"> 800회 이상의 현장 경험.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KPI */}
      <section className="py-16 md:py-20 bg-ink text-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {KPIS.map((k, i) => (
            <div key={i}>
              <div className="eyebrow text-brand-yellow mb-2">{k.eyebrow}</div>
              <div className="font-display font-black text-4xl md:text-5xl leading-none">
                {k.value}<span className="text-brand-red">{k.suffix}</span>
              </div>
              <div className="mt-2 text-[13px] text-white/60">{k.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STORY 1 */}
      <section className="grid md:grid-cols-2 min-h-[55vh]">
        <div className="flex flex-col justify-center p-8 md:p-14 lg:p-20 bg-bg">
          <div className="eyebrow text-brand-red mb-4">OUR STORY · 01</div>
          <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">
            작은 팝콘 부스에서<br />
            <span className="italic font-normal text-brand-red">시작됐어요.</span>
          </h2>
          <p className="mt-5 text-[15px] text-ink-2 leading-relaxed max-w-md">
            2022년, 경남의 한 초등학교 체육대회 부스에서 시작. 아이들 웃음소리가 좋아 매주 새 현장을 찾았고,
            어느새 <strong className="text-ink">기업·대학·병원까지 800회 이상</strong>의 경험이 쌓였습니다.
          </p>
        </div>
        <div className="relative min-h-[300px] overflow-hidden">
          <Image src="https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=1000&q=85&fm=jpg&auto=format" alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
      </section>

      {/* STORY 2 */}
      <section className="grid md:grid-cols-2 min-h-[55vh]">
        <div className="relative min-h-[300px] overflow-hidden order-2 md:order-1">
          <Image src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=85&fm=jpg&auto=format" alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-14 lg:p-20 bg-bg order-1 md:order-2">
          <div className="eyebrow text-brand-red mb-4">OUR STORY · 02</div>
          <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">
            단순한 케이터링이<br />
            <span className="italic font-normal text-brand-red">아닌 이유.</span>
          </h2>
          <p className="mt-5 text-[15px] text-ink-2 leading-relaxed max-w-md">
            음식만 갖다 주는 게 아니라, <strong className="text-ink">현장에서 직접 만들고 사장님이 직접 서빙</strong>합니다.
            아이들의 눈, 담당자의 안도, 참여자의 웃음 — 그 모든 순간이 저희의 진짜 결과물이에요.
          </p>
        </div>
      </section>

      {/* BIG QUOTE */}
      <section className="py-24 md:py-32 bg-brand-yellow-soft">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center relative">
          <div className="relative inline-block">
            <div className="absolute -top-[0.3em] -left-[0.1em] font-display text-[5em] text-brand-red opacity-30 leading-none pointer-events-none">&ldquo;</div>
            <blockquote className="font-display font-black text-2xl md:text-4xl leading-[1.15] text-ink relative z-10">
              &quot;행사에 <span className="italic font-normal text-brand-red">즐거움</span>을 더하는,<br />
              달콤한 <span className="italic font-normal text-brand-red">간식 파트너</span>.&quot;
            </blockquote>
          </div>
          <div className="mt-10 flex items-center justify-center gap-4 text-ink-2">
            <div className="h-px w-12 bg-ink-2" />
            <div className="eyebrow">OUR PROMISE · SINCE 4Y</div>
            <div className="h-px w-12 bg-ink-2" />
          </div>
        </div>
      </section>

      {/* CERTIFICATION */}
      <section className="py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-10">
            <div className="eyebrow text-brand-red mb-3">TRUST &amp; CERTIFICATION</div>
            <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">
              믿고 맡기실 수 있는 <span className="italic font-normal text-brand-red">공식 인증.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {CERTS.map((c, i) => (
              <div key={i} className="p-5 bg-surface border border-line rounded-2xl text-center">
                <c.icon className="w-7 h-7 text-brand-red mx-auto" strokeWidth={1.75} />
                <div className="mt-3 font-bold text-sm">{c.title}</div>
                <div className="mt-1 text-[11px] text-ink-3">{c.desc}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[12px] text-ink-3 text-center">* 인증 세부 자료는 견적 상담 시 이메일로 전달 가능</p>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="py-20 md:py-24 bg-surface-2 border-t border-line">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-10">
            <div className="eyebrow text-brand-red mb-3">CONTACT</div>
            <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">연락처</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <a href={`tel:${BRAND.phoneNoHyphen}`} className="group bg-surface border border-line rounded-2xl p-6 hover:border-ink transition-colors">
              <Phone className="w-7 h-7 text-brand-red" strokeWidth={1.75} />
              <div className="mt-4 eyebrow text-ink">PHONE</div>
              <div className="mt-1 font-display font-bold text-2xl">{BRAND.phone}</div>
              <div className="mt-2 text-[13px] text-ink-2">평일·주말 09:00 – 21:00</div>
            </a>
            <a href={BRAND.blog} target="_blank" rel="noopener" className="group bg-surface border border-line rounded-2xl p-6 hover:border-ink transition-colors">
              <NotebookPen className="w-7 h-7 text-brand-red" strokeWidth={1.75} />
              <div className="mt-4 eyebrow text-ink">NAVER BLOG</div>
              <div className="mt-1 font-display font-bold text-2xl">lanzi758</div>
              <div className="mt-2 text-[13px] text-ink-2">진행 사례·최신 소식</div>
            </a>
            <a href="#" className="group bg-surface border border-line rounded-2xl p-6 hover:border-ink transition-colors">
              <Instagram className="w-7 h-7 text-brand-red" strokeWidth={1.75} />
              <div className="mt-4 eyebrow text-ink">INSTAGRAM</div>
              <div className="mt-1 font-display font-bold text-2xl">@snacking</div>
              <div className="mt-2 text-[13px] text-ink-2">현장 사진·리얼 후기</div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-brand-red text-white text-center">
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <div className="eyebrow text-brand-yellow mb-4">READY?</div>
          <h2 className="font-display font-black text-3xl md:text-4xl leading-[1.05]">
            여러분의 다음 행사를 <span className="italic font-normal text-brand-yellow">함께 하고 싶어요.</span>
          </h2>
          <div className="mt-7">
            <Link href="/quote" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-ink bg-brand-yellow rounded-full hover:bg-white transition-all hover:-translate-y-0.5">
              <FileText className="w-4 h-4" /> 무료 견적 요청
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
