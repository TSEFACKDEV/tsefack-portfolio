import { marqueeItems } from "@/lib/content";
import { frMarqueeItems } from "@/lib/content-fr";

type MarqueeProps = {
  locale?: "en" | "fr";
};

export function Marquee({ locale = "en" }: MarqueeProps) {
  const source = locale === "fr" ? frMarqueeItems : marqueeItems;
  const items = [...source, ...source];

  return (
    <div className="relative border-y border-line bg-bg-soft/60">
      <div className="mx-auto flex max-w-[78rem] items-center gap-6 overflow-hidden px-0">
        <span className="label hidden shrink-0 pl-12 text-faint lg:block">
          {locale === "fr" ? "Boîte à outils" : "Toolkit"}
        </span>
        <div className="mask-fade-x group relative w-full overflow-hidden py-4">
          <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
            {items.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex shrink-0 items-center"
              >
                <span className="label text-[13px] text-muted">{item}</span>
                <span
                  aria-hidden="true"
                  className="mx-6 h-1.5 w-1.5 rotate-45 bg-accent/60 sm:mx-8"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
