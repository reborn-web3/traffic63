import type { ReactNode } from "react";

/**
 * Fades its children in as they scroll into view — in pure CSS
 * (scroll-driven animations, see `.reveal` in globals.css). No JavaScript,
 * so content is never stuck invisible on a slow connection.
 * `delay` (seconds) staggers siblings: 0.06 ≈ one step.
 */
export const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => (
  <div className={`reveal ${className}`} style={{ "--i": Math.round(delay / 0.06) } as React.CSSProperties}>
    {children}
  </div>
);
