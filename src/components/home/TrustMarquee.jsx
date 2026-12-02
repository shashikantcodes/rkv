import homeData from "@/data/home.json";

export default function TrustMarquee() {
  const items = homeData.trustMarquee;

  return (
    <section
      aria-label="Core Capabilities"
      className="bg-[#080c26] border-b border-[var(--color-border-dark)] py-4 overflow-hidden select-none"
    >
      <div className="animate-marquee flex items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex items-center shrink-0">
            {items.map((item) => (
              <div
                key={`${dupIndex}-${item}`}
                className="flex items-center gap-6 px-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-primary-light)] whitespace-nowrap"
              >
                <span>{item}</span>
                <span
                  className="h-1.5 w-1.5 rotate-45 bg-[var(--color-secondary)]"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

