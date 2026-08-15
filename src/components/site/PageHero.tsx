interface Props {
  breadcrumb: string;
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  mockupSlug?: string;
}

export function PageHero({ breadcrumb, eyebrow, title, desc, mockupSlug }: Props) {
  return (
    <section className="pt-20 md:pt-28 pb-16 md:pb-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="text-[11px] text-ink-3 mb-3 font-mono uppercase tracking-widest">
          <a href="/" className="hover:text-brand-red">홈</a> · {breadcrumb}
        </div>
        <div className="eyebrow text-brand-red mb-3">{eyebrow}</div>
        <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.035em]">
          {title}
        </h1>
        {desc && (
          <p className="mt-6 text-ink-2 max-w-2xl">{desc}</p>
        )}
        {mockupSlug && (
          <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-brand-yellow-soft rounded-full text-[13px]">
            <span className="w-2 h-2 rounded-full bg-brand-yellow" />
            상세 mockup:{" "}
            <a
              href={`https://info-gate.github.io/snacking-mockup/${mockupSlug}.html`}
              target="_blank"
              rel="noopener"
              className="text-brand-red font-semibold underline"
            >
              보기 →
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
