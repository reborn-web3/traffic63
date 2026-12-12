import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { CrossLinks } from "@/components/sections/CrossLinks";
import { PageHero } from "@/components/sections/PageHero";
import { PageShell } from "@/components/layout/PageShell";
import { Works } from "@/components/sections/Works";
import { SERVICE_LINKS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Наши работы: сайты, реклама, ВКонтакте и карты | traffic63",
  description:
    "Реальные проекты traffic63 с цифрами: сайты, реклама в Яндекс Директе и ВКонтакте, сообщества ВКонтакте и карточки на картах.",
  alternates: { canonical: "/works/" },
};

/** Portfolio. Real projects only — new cases are added in lib/works.ts. */
export default function WorksPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ name: "Работы", path: "/works" }]}
        title="Что мы"
        accent="уже сделали"
        lead="Показываем только настоящие проекты — без выдуманных цифр. Новые кейсы добавляем по мере запуска."
        cta="Хочу так же"
        formMessage="Здравствуйте! Посмотрел ваши работы, хочу обсудить запуск."
      />
      <Works title="Проекты" accent="клиентов" showAllLink={false} />
      <CrossLinks title="Что входит" accent="в тарифы" links={SERVICE_LINKS} tone="tint" />
      <CTASection />
    </PageShell>
  );
}
