import Link from "next/link";
import { LinkIcon } from "@/components/ui/LinkIcon";
import { Section, SectionHead } from "@/components/ui/SectionHead";

export interface CrossLink {
  href: string;
  title: string;
  text: string;
  tag?: string;
}

/** "What else to look at" — internal linking between related pages. */
export const CrossLinks = ({
  title,
  accent,
  lead,
  links,
  tone = "paper",
}: {
  title: string;
  accent?: string;
  lead?: string;
  links: CrossLink[];
  tone?: "paper" | "tint";
}) => (
  <Section tone={tone}>
    <SectionHead title={title} accent={accent} lead={lead} />
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${links.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className="group flex flex-col rounded-[22px] border border-line-blue bg-paper p-6 hover:border-ink-blue/50 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
        >
          <LinkIcon href={l.href} />
          {l.tag && <span className="font-body text-xs font-bold text-coral mb-2">{l.tag}</span>}
          <span className="font-heading text-lg font-extrabold text-ink-dark group-hover:text-coral transition-colors">
            {l.title}
          </span>
          <span className="font-body text-sm text-pencil leading-relaxed mt-1.5 mb-4">{l.text}</span>
          <span className="mt-auto font-body text-sm font-bold text-ink-blue">Подробнее →</span>
        </Link>
      ))}
    </div>
  </Section>
);
