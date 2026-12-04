import { nb } from "@/lib/typo";
import type { ReactNode } from "react";

/** Standard section heading: h2 with an editorial-italic accent + lead. */
export const SectionHead = ({
  title,
  accent,
  lead,
  center = false,
  as: Tag = "h2",
}: {
  title: string;
  accent?: string;
  lead?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) => (
  <div className={`flex flex-col mb-10 md:mb-14 ${center ? "items-center text-center" : "items-start text-left"}`}>
    <Tag className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-ink-dark leading-[1.1] max-w-3xl">
      {nb(title)}
      {accent && (
        <>
          {" "}
          <span className="font-editorial italic text-coral font-medium">{nb(accent)}</span>
        </>
      )}
    </Tag>
    {lead && (
      <p className="font-body text-pencil text-base sm:text-[17px] leading-relaxed mt-4 max-w-xl">{lead}</p>
    )}
  </div>
);

export const Section = ({
  id,
  children,
  tone = "paper",
  className = "",
}: {
  id?: string;
  children: ReactNode;
  tone?: "paper" | "tint";
  className?: string;
}) => (
  <section
    id={id}
    className={`relative w-full py-16 md:py-24 ${
      tone === "tint" ? "bg-[var(--tint)] border-y border-line-blue/70" : "bg-paper"
    } ${className}`}
  >
    <div className="container mx-auto px-5 md:px-10 max-w-6xl">{children}</div>
  </section>
);
