import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { PageShell } from "@/components/layout/PageShell";
import { Section, SectionHead } from "@/components/ui/SectionHead";
import { Works } from "@/components/sections/Works";
import { CONTACTS, FAQ } from "@/lib/offer";

export const metadata: Metadata = {
  title: "О нас — traffic63, агентство для малого бизнеса в Самаре",
  description:
    "traffic63 — небольшое агентство из Самары. Запускаем и ведём сайт, карточки на картах и соцсеть для малого бизнеса по фиксированной цене.",
  alternates: { canonical: "/about/" },
};

const PRINCIPLES = [
  {
    title: "Ноль хлопот",
    text: "Вы платите за то, чтобы не разбираться в доменах, модерации карточек и контент-планах. Всё это делаем мы.",
  },
  {
    title: "Одна цена, один контакт",
    text: "Вместо трёх подрядчиков и разных счетов — фиксированный тариф и один человек, которому можно написать по любому вопросу.",
  },
  {
    title: "Каждый день в порядке",
    text: "Сайт работает, отзывы не висят без ответа, соцсеть живая. Бизнес выглядит надёжным в любой день, когда клиент его ищет.",
  },
];

// TODO(content): add a "Команда" section with real names and photos —
// for small-business clients a real face behind the company builds the most trust.
export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ name: "О нас", path: "/about" }]}
        title="Делаем для малого бизнеса"
        accent="одну вещь — хорошо"
        lead={`Мы небольшое агентство из Самары. Не беремся за всё подряд: запускаем и ведём сайт, карточки на картах и соцсеть — то, без чего локальный бизнес сегодня просто не находят.`}
        cta="Познакомиться"
        formMessage="Здравствуйте! Хочу познакомиться и обсудить запуск."
      />
      <Section>
        <SectionHead title="Как мы" accent="работаем" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="rounded-[22px] border border-line-blue bg-paper-dark/50 p-6 md:p-7">
              <h3 className="font-heading text-xl font-extrabold text-ink-dark mb-2">{p.title}</h3>
              <p className="font-body text-[15px] text-pencil leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="tint">
        <SectionHead
          title="Запустить мало —"
          accent="нужно поддерживать"
          lead="Сайт без поддержки ломается, карточки зарастают отзывами без ответа, группа замирает через месяц. Поэтому мы работаем в два шага: запуск и ежемесячное ведение по фиксированной цене."
        />
        <p className="font-body text-[15px] text-pencil">
          Мы на связи в Telegram{" "}
          <a href={CONTACTS.telegramUrl} className="font-bold text-ink-blue hover:text-coral" target="_blank" rel="noopener noreferrer">
            {CONTACTS.telegram}
          </a>{" "}
          и по телефону{" "}
          <a href={CONTACTS.phoneHref} className="font-bold text-ink-blue hover:text-coral">
            {CONTACTS.phone}
          </a>
          . {CONTACTS.geo}.
        </p>
      </Section>
      <Works limit={3} />
      <Faq items={[FAQ.contract, FAQ.geo, FAQ.exit]} />
      <CTASection title="Давайте" accent="познакомимся" />
    </PageShell>
  );
}
