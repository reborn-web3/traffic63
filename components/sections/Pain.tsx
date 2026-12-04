import { Reveal } from "@/components/ui/Reveal";
import { PuzzledGuy } from "./PuzzledGuy";
import { Section, SectionHead } from "@/components/ui/SectionHead";

type PainItem = { title: string; text: string };

const Bubble = ({ item, n, side }: { item: PainItem; n: number; side: "l" | "r" }) => (
  <Reveal delay={n * 0.06}>
    <div className={`pain-bubble pain-bubble--${side}`} style={{ "--n": n } as React.CSSProperties}>
      <span className="pain-bubble__num">{String(n + 1).padStart(2, "0")}</span>
      <h3 className="font-heading text-lg md:text-xl font-extrabold text-ink-dark mb-1.5 leading-snug">
        {item.title}
      </h3>
      <p className="font-body text-sm md:text-[15px] text-pencil leading-relaxed">{item.text}</p>
    </div>
  </Reveal>
);

/**
 * "Yes, that's me" block: a puzzled owner in the middle, his problems
 * floating around him as thought bubbles.
 */
export const Pain = ({
  title,
  accent,
  items,
}: {
  title: string;
  accent?: string;
  items: PainItem[];
}) => {
  const half = Math.ceil(items.length / 2);
  const left = items.slice(0, half);
  const right = items.slice(half);

  return (
    <Section id="pain" className="pain overflow-hidden">
      <SectionHead title={title} accent={accent} center />
      <div className="pain-stage">
        <div className="pain-stage__guy">
          <PuzzledGuy />
        </div>
        <div className="pain-stage__col pain-stage__col--l">
          {left.map((item, i) => (
            <Bubble key={item.title} item={item} n={i} side="l" />
          ))}
        </div>
        <div className="pain-stage__col pain-stage__col--r">
          {right.map((item, i) => (
            <Bubble key={item.title} item={item} n={half + i} side="r" />
          ))}
        </div>
      </div>
    </Section>
  );
};
