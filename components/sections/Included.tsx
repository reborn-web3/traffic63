import { Section, SectionHead } from "@/components/ui/SectionHead";

/** "What exactly do I get" — checklists grouped by launch / monthly (or by area). */
export const Included = ({
  title,
  accent,
  lead,
  groups,
  tone = "tint",
}: {
  title: string;
  accent?: string;
  lead?: string;
  groups: { label: string; price: string; items: string[] }[];
  tone?: "paper" | "tint";
}) => (
  <Section id="included" tone={tone}>
    <SectionHead title={title} accent={accent} lead={lead} />
    <div className={`grid grid-cols-1 gap-5 ${groups.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {groups.map((g) => (
        <div key={g.label} className="rounded-[24px] border border-line-blue bg-paper p-6 md:p-8 shadow-sm">
          <div className="flex items-baseline justify-between gap-3 mb-5 pb-4 border-b border-line-blue/70">
            <h3 className="font-heading text-xl font-extrabold text-ink-dark">{g.label}</h3>
            <span className="font-body text-xs font-bold text-coral whitespace-nowrap">{g.price}</span>
          </div>
          <ul className="flex flex-col gap-3">
            {g.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm md:text-[15px] text-ink-dark/90">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-coral" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);
