import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  children,
}: SectionHeadingProps) {
  return (
    <div className="border-t border-line pt-5">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-3">
            {index && (
              <>
                <span className="label tabular text-accent">{index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
              </>
            )}
            <span className="label text-muted">{eyebrow}</span>
          </div>
          <h2 className="mt-5 font-display text-[clamp(2.15rem,4.6vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-ink">
            {title}
          </h2>
        </Reveal>
        {(description || children) && (
          <Reveal className="max-w-md lg:pb-1">
            {description && (
              <p className="text-[15px] leading-[1.7] text-muted sm:text-base">
                {description}
              </p>
            )}
            {children}
          </Reveal>
        )}
      </div>
    </div>
  );
}
