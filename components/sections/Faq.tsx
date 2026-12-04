import { faqJsonLd } from "@/lib/jsonld";
import type { FaqItem } from "@/lib/offer";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section, SectionHead } from "@/components/ui/SectionHead";

/**
 * "What if…" — closes objections. Native <details> so answers are in the HTML
 * for search engines and work without JS; emits FAQPage structured data.
 */
export const Faq = ({
  items,
  title = "Ответы на",
  accent = "вопросы",
}: {
  items: FaqItem[];
  title?: string;
  accent?: string;
}) => (
  <Section id="faq" tone="tint">
    <JsonLd data={faqJsonLd(items)} />
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-12">
    <div className="lg:col-span-4">
      <div className="lg:sticky lg:top-28">
        <SectionHead title={title} accent={accent} />
        <div className="hidden lg:block rounded-[22px] border border-line-blue bg-paper p-6 -mt-2">
          <p className="font-heading text-lg font-extrabold text-ink-dark">Не нашли ответ?</p>
          <p className="mt-1.5 text-sm text-pencil leading-relaxed">
            Напишите в Telegram — ответим в рабочее время.
          </p>
          <a
            href="https://t.me/manager_traffic63"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-4 text-sm font-bold text-ink-blue hover:text-coral transition-colors"
          >
            @manager_traffic63 →
          </a>
        </div>
      </div>
    </div>
    <div className="lg:col-span-8">
      {items.map((item, i) => (
        <details
          key={item.question}
          className="group border-t border-line-blue last:border-b py-5 md:py-6"
          open={i === 0}
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-heading text-base sm:text-lg md:text-xl font-bold text-ink-dark group-hover:text-coral transition-colors">
              {item.question}
            </h3>
            <svg
              className="mt-1 w-5 h-5 shrink-0 text-pencil transition-transform duration-300 group-open:rotate-45"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </summary>
          <p className="mt-3 max-w-3xl font-body text-[15px] md:text-base text-pencil leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
    </div>
  </Section>
);
