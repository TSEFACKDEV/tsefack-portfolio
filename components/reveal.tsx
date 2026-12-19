import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Kept for call-site compatibility; stagger is intentionally not applied. */
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
};

/**
 * Progressive reveal with no JavaScript and no hidden initial state.
 *
 * Browsers that support CSS scroll-driven animations fade the block in as it
 * enters the viewport; every other browser (and `prefers-reduced-motion`)
 * simply shows the content. Nothing can stay invisible if the JS fails.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={`view-reveal ${className}`}>{children}</div>;
}
