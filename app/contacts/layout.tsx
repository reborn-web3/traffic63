import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты traffic63 — Самара, телефон и Telegram",
  description:
    "Свяжитесь с traffic63: Telegram @manager_traffic63, телефон +7 (919) 803-72-32, почта traffic63.agency@mail.ru. Сайт, карты и соцсеть для малого бизнеса под ключ.",
  keywords: "traffic63 контакты, traffic63 телефон, агентство для малого бизнеса самара",
  alternates: { canonical: "/contacts/" },
};

export default function ContactsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
