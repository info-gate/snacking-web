const MENU_ITEMS = [
  { name: "오리지널 팥빙수", italic: true },
  { name: "딸기생크림크로플", italic: false },
  { name: "벚꽃팝콘", italic: true },
  { name: "아이스크림와플", italic: false },
  { name: "츄러스아이스크림", italic: true },
  { name: "커피콩빵", italic: false },
  { name: "붕어빵", italic: true },
  { name: "타코야끼", italic: false },
];

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex items-center gap-10 whitespace-nowrap" aria-hidden={ariaHidden}>
      {MENU_ITEMS.map((item, i) => (
        <span key={i} className="contents">
          <span className={`font-display text-xl md:text-3xl ${item.italic ? "italic" : ""}`}>
            {item.name}
          </span>
          <span className={i % 2 === 0 ? "text-brand-yellow" : "text-brand-red"}>✦</span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section className="py-6 md:py-8 bg-ink text-white overflow-hidden border-y border-white/10">
      <div className="marquee-track">
        <Row />
        <Row ariaHidden />
      </div>
      <style>{`
        @keyframes marquee-x {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: inline-flex;
          gap: 3rem;
          animation: marquee-x 40s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; } }
      `}</style>
    </section>
  );
}
