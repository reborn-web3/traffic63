import { nb } from "@/lib/typo";
import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { GROWTH_PRICES, PRICES, formatRub } from "@/lib/offer";
import { FormButton, btnGhost } from "@/components/ui/Buttons";
import { JsonLd } from "@/components/ui/JsonLd";
import { RibbonArt } from "./RibbonArt";

export interface Crumb {
  name: string;
  path: string;
}

/**
 * Hero for every inner page: breadcrumbs → H1 with the search
 * keyword → lead → bullets → primary CTA (to the form) + secondary link →
 * price facts. Optional visual on the right.
 */
export const PageHero = ({
  crumbs,
  title,
  accent,
  after,
  lead,
  bullets,
  cta,
  formMessage,
  secondary = { label: "Тарифы", href: "/prices" },
  visual,
  showPrices = true,
  tariff = "start",
}: {
  crumbs: Crumb[];
  title: string;
  accent?: string;
  after?: string;
  lead: ReactNode;
  bullets?: string[];
  cta: string;
  formMessage?: string;
  secondary?: { label: string; href: string } | null;
  visual?: ReactNode;
  showPrices?: boolean;
  /** Which tariff's prices the price line quotes. */
  tariff?: "start" | "growth";
}) => {
  const prices = tariff === "growth" ? GROWTH_PRICES : PRICES;
  const trail = [{ name: "Главная", path: "/" }, ...crumbs];

  return (
    <section className="relative overflow-x-clip pt-28 pb-16 md:pt-36 md:pb-24 border-b border-line-blue/70 bg-paper">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <div className="container mx-auto px-5 md:px-10 max-w-6xl">
        <nav aria-label="Хлебные крошки" className="mb-8">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-pencil">
            {trail.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < trail.length - 1 ? (
                  <Link href={c.path} className="hover:text-coral transition-colors">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink-dark">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className={`grid grid-cols-1 gap-10 lg:gap-14 items-center ${visual ? "lg:grid-cols-12" : ""}`}>
          <div className={`flex flex-col items-start text-left ${visual ? "lg:col-span-6" : "max-w-3xl lg:max-w-[56%]"}`}>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] text-ink-dark tracking-tight mb-5">
              {nb(title)}
              {accent && (
                <>
                  {" "}
                  <span className="font-editorial italic text-coral font-medium">{nb(accent)}</span>
                </>
              )}
              {after ? ` ${nb(after)}` : ""}
            </h1>
            <p className="font-body text-base sm:text-lg text-pencil leading-relaxed mb-6 max-w-xl">{lead}</p>

            {bullets && bullets.length > 0 && (
              <ul className="flex flex-col gap-2.5 text-sm sm:text-base text-ink-dark/90 font-medium mb-8">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-coral shrink-0 mt-2.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <FormButton message={formMessage}>{cta}</FormButton>
              {secondary && (
                <Link href={secondary.href} className={btnGhost}>
                  {secondary.label}
                </Link>
              )}
            </div>

            {showPrices && (
              <p className="mt-6 text-sm text-pencil">
                Тариф «{tariff === "growth" ? "Про" : "Старт"}»: запуск{" "}
                <strong className="text-ink-dark">{formatRub(prices.launch)}</strong> · ведение{" "}
                <strong className="text-ink-dark">{formatRub(prices.monthly)}/мес</strong> · цена фиксированная
              </p>
            )}
          </div>

          {visual && <div className="lg:col-span-6 flex justify-center items-center">{visual}</div>}
        </div>
      </div>
      {!visual && (
        <RibbonArt className="hidden lg:block absolute right-[max(1rem,calc((100vw-72rem)/2-2rem))] top-1/2 -translate-y-[42%] w-[min(40vw,540px)]" />
      )}
    </section>
  );
};
