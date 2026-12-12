import Image from "next/image";
import Link from "next/link";
import { WORKS, worksByTag, type Work } from "@/lib/works";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { Section, SectionHead } from "@/components/ui/SectionHead";

const WorkCard = ({ work }: { work: Work }) => (
  <article className="group flex flex-col rounded-[24px] border border-line-blue bg-paper overflow-hidden shadow-sm">
    <div className="relative aspect-[16/9] bg-paper-dark overflow-hidden border-b border-line-blue/70">
      {work.media.type === "image" ? (
        <>
          <Image
            src={work.media.src}
            alt={work.media.alt}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {work.caseHref && (
            <Link href={work.caseHref} className="absolute inset-0" tabIndex={-1} aria-hidden="true" />
          )}
        </>
      ) : (
        <LazyVideo
          className="absolute inset-0 w-full h-full object-cover"
          webm={work.media.webm}
          mp4={work.media.mp4}
          poster={work.media.poster}
          label={work.media.label}
        />
      )}
    </div>
    <div className="flex flex-1 flex-col gap-1.5 p-5 md:p-6">
      <span className="font-body text-xs font-bold text-coral">{work.client}</span>
      <h3 className="font-heading text-lg font-extrabold text-ink-dark leading-snug">{work.title}</h3>
      <p className="font-body text-sm text-pencil leading-relaxed">{work.text}</p>
      {work.url && <span className="font-body text-xs text-pencil/80 mt-1">{work.url}</span>}
      {work.caseHref && (
        <Link href={work.caseHref} className="mt-auto pt-2 font-body text-sm font-bold text-ink-blue hover:text-coral transition-colors">
          Читать кейс →
        </Link>
      )}
    </div>
  </article>
);

/** "Why trust you" — real projects only. Falls back to all works if a tag has none. */
export const Works = ({
  tag,
  title = "Что мы",
  accent = "уже сделали",
  showAllLink = true,
  limit,
}: {
  tag?: string;
  title?: string;
  accent?: string;
  showAllLink?: boolean;
  limit?: number;
}) => {
  const tagged = worksByTag(tag);
  const list = (tagged.length ? tagged : WORKS).slice(0, limit);

  return (
    <Section id="works">
      <SectionHead title={title} accent={accent} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((w) => (
          <WorkCard key={w.id} work={w} />
        ))}
      </div>
      {showAllLink && (
        <Link href="/works" className="inline-flex mt-8 font-body text-sm font-bold text-ink-blue hover:text-coral transition-colors">
          Все работы →
        </Link>
      )}
    </Section>
  );
};
