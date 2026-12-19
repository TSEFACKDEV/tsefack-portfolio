import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/content-fr";

type FrFaqProps = {
  items: FaqItem[];
};

export function FrFaq({ items }: FrFaqProps) {
  return (
    <div className="mt-12 divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[18px]">
              {item.question}
            </span>
            <span className="grid h-11 w-11 shrink-0 place-items-center border border-line-strong text-muted transition-[transform,border-color,color] duration-150 ease-[var(--ease-out)] group-open:rotate-45 group-open:border-accent-line group-open:text-accent">
              <Plus className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </span>
          </summary>
          <div className="pb-6 pr-0 sm:pr-16">
            <p className="text-[15.5px] leading-[1.75] text-muted">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
