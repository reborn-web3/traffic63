import { Reveal } from "@/components/ui/Reveal";
import { FROM_CLIENT, PROCESS_STEPS } from "@/lib/offer";
import { Section, SectionHead } from "@/components/ui/SectionHead";

/** "How will it go" — removes fear of the unknown: steps, term, what we need from you. */
export const ProcessSteps = () => (
  <Section id="process">
    <SectionHead title="От заявки до запуска —" accent="четыре шага" />
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
      {PROCESS_STEPS.map((step, i) => (
        <li key={step.title}>
          <Reveal delay={i * 0.06} className="h-full">
            <div className="relative h-full rounded-[22px] border border-line-blue bg-paper p-6">
              <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-ink-blue text-white font-heading text-sm font-black">
                {i + 1}
              </span>
              <h3 className="font-heading text-lg font-extrabold text-ink-dark mt-4 mb-2">{step.title}</h3>
              <p className="font-body text-sm text-pencil leading-relaxed">{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
    <div className="mt-6 md:mt-8 rounded-[22px] border border-dashed border-ink-blue/40 bg-ink-blue/[0.04] p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
      <p className="font-heading text-base font-extrabold text-ink-dark shrink-0">Что нужно от вас:</p>
      <ul className="flex flex-wrap gap-2">
        {FROM_CLIENT.map((item) => (
          <li key={item} className="rounded-full bg-paper border border-line-blue px-3.5 py-1.5 text-sm text-ink-dark/90">
            {item}
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
