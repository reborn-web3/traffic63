import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Tariffs } from "@/components/sections/Tariffs";
import { Compare } from "@/components/sections/Compare";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { PageShell } from "@/components/layout/PageShell";
import { Section, SectionHead } from "@/components/ui/SectionHead";
import { CUSTOM_FROM, FAQ, GROWTH_PRICES, NOT_INCLUDED, PRICES, formatRub } from "@/lib/offer";

export const metadata: Metadata = {
  title: `Тарифы: сайт, карты, соцсеть и реклама от ${formatRub(PRICES.launch)} | traffic63`,
  description: `Три тарифа с фиксированной ценой: «Старт» — сайт, карты и соцсеть за ${formatRub(PRICES.launch)} + ${formatRub(PRICES.monthly)}/мес; «Про» — многостраничный сайт и реклама в Яндекс Директе и VK за ${formatRub(GROWTH_PRICES.launch)} + ${formatRub(GROWTH_PRICES.monthly)}/мес; интернет-магазин — от ${formatRub(CUSTOM_FROM)}.`,
  keywords:
    "сколько стоит сайт для малого бизнеса, цена ведения рекламы яндекс директ, стоимость ведения соцсетей, сайт под ключ цена самара, интернет-магазин под ключ цена, traffic63",
  alternates: { canonical: "/prices/" },
};

const YEAR = [
  { name: "Старт", launch: PRICES.launch, monthly: PRICES.monthly },
  { name: "Про", launch: GROWTH_PRICES.launch, monthly: GROWTH_PRICES.monthly },
];

/** Prices: three tariffs → honest first-year maths → what's not included → comparison → FAQ. */
export default function PricesPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ name: "Тарифы", path: "/prices" }]}
        title="Три тарифа."
        accent="Цена известна заранее"
        lead="«Старт» — чтобы вас нашли. «Про» — чтобы заявки шли каждый день. «Ультра» — для интернет-магазина или сервиса. Цена тарифа не растёт в процессе, минимального срока нет."
        cta="Подобрать тариф"
        formMessage="Здравствуйте! Помогите подобрать тариф."
        secondary={null}
        showPrices={false}
      />
      <Tariffs />

      <Section tone="tint">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[24px] border border-line-blue bg-paper p-7 md:p-9">
            <SectionHead title="Первый год" accent="целиком" />
            <table className="w-full text-[15px]">
              <thead>
                <tr className="text-left">
                  <th className="pb-3 font-normal text-pencil" scope="col">
                    <span className="sr-only">Статья</span>
                  </th>
                  {YEAR.map((y) => (
                    <th key={y.name} scope="col" className="pb-3 text-right font-heading font-extrabold text-ink-dark">
                      {y.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="py-1.5 text-left font-normal text-pencil">Запуск</th>
                  {YEAR.map((y) => (
                    <td key={y.name} className="py-1.5 text-right font-bold text-ink-dark whitespace-nowrap">{formatRub(y.launch)}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-1.5 text-left font-normal text-pencil">Ведение × 12 мес</th>
                  {YEAR.map((y) => (
                    <td key={y.name} className="py-1.5 text-right font-bold text-ink-dark whitespace-nowrap">{formatRub(y.monthly * 12)}</td>
                  ))}
                </tr>
                <tr className="border-t border-line-blue">
                  <th scope="row" className="pt-3 text-left font-heading font-extrabold text-ink-dark">Итого за год</th>
                  {YEAR.map((y) => (
                    <td key={y.name} className="pt-3 text-right font-heading text-lg sm:text-xl font-extrabold text-coral whitespace-nowrap">
                      {formatRub(y.launch + y.monthly * 12)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
            <p className="mt-5 text-sm text-pencil leading-relaxed">
              Для сравнения: штатный маркетолог обойдётся от 600 000 ₽ в год плюс налоги — и это один человек, без
              разработчика и специалиста по рекламе. У тарифа «Ультра» цена по смете: её фиксируем до начала работ.
            </p>
          </div>

          <div className="rounded-[24px] border border-line-blue bg-paper p-7 md:p-9">
            <SectionHead title="Что" accent="не входит" />
            <ul className="flex flex-col gap-3">
              {NOT_INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-ink-dark/90">
                  <span className="mt-2 w-2 h-0.5 bg-pencil shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-pencil leading-relaxed">
              Если что-то из этого понадобится — скажем заранее, сколько это стоит, до начала работ.
            </p>
          </div>
        </div>
      </Section>

      <Compare />
      <Faq
        title="Вопросы"
        accent="о тарифах"
        items={[FAQ.whichTariff, FAQ.ads, FAQ.customEstimate, FAQ.switchTariff, FAQ.payment, FAQ.supportRequired, FAQ.contract, FAQ.exit]}
      />
      <CTASection />
    </PageShell>
  );
}
