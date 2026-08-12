const keywords = [
  "Cửa nhôm Owin",
  "Tủ bếp inox cánh kính",
  "Cầu thang kính",
  "Cửa lùa kính lớn",
  "Vách kính cường lực",
  "Lan can kính",
];

/** Dải chữ chạy ngang liên tục, ngăn cách hai khối lớn */
export function KeywordMarquee() {
  return (
    <div className="brushed-metal overflow-hidden border-y border-mist py-4">
      <div className="flex w-max animate-[var(--animate-marquee)] gap-10 pr-10">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-10" aria-hidden={copy === 1}>
            {keywords.map((word) => (
              <span
                key={word}
                className="flex items-center gap-10 text-sm font-medium tracking-[0.18em] text-graphite uppercase"
              >
                {word}
                <span className="h-1 w-1 rounded-full bg-steel" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
