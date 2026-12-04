import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Tariffs } from "@/components/sections/Tariffs";
import { CrossLinks } from "@/components/sections/CrossLinks";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { PageShell } from "@/components/layout/PageShell";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQ, PRICES, formatRub } from "@/lib/offer";
import { NICHE_LINKS, SERVICE_LINKS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Услуги: сайт, Яндекс Карты, 2ГИС, соцсети и реклама под ключ | traffic63",
  description: `Сайт, карточки в Яндекс Картах и 2ГИС, сообщество ВКонтакте и реклама в Яндекс Директе и VK — в одних руках. Три тарифа, от ${formatRub(PRICES.launch)} за запуск и ${formatRub(PRICES.monthly)} в месяц.`,
  keywords:
    "услуги для малого бизнеса самара, сайт и яндекс карты под ключ, настройка яндекс директ самара, продвижение малого бизнеса в интернете, traffic63",
  alternates: { canonical: "/services/" },
};

/** Hub: what the tariffs are made of, the tariffs, then who it's for. */
export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ name: "Услуги", path: "/services" }]}
        title="Сайт, карты и соцсеть —"
        accent="в одних руках"
        lead="Мы не продаём услуги по отдельности. Клиент должен найти вас на картах, зайти на сайт или в группу — и везде увидеть одно и то же: живой, понятный бизнес. Поэтому каждый тариф — это сайт, карты и соцсеть вместе, а в «Про» к ним добавляется реклама."
        cta="Обсудить запуск"
        formMessage="Здравствуйте! Хочу запуск под ключ: сайт, карты и соцсеть."
      />
      <CrossLinks title="Из чего" accent="состоят тарифы" links={SERVICE_LINKS} />
      <Tariffs />
      <ProcessSteps />
      <CrossLinks
        title="Решения"
        accent="по отраслям"
        links={NICHE_LINKS}
        tone="tint"
      />
      <Faq items={[FAQ.whichTariff, FAQ.launchIncluded, FAQ.supportIncluded, FAQ.ads, FAQ.exit]} />
      <CTASection />
    </PageShell>
  );
}
