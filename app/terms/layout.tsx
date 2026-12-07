import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Публичная оферта | traffic63",
  description:
    "Условия работы с traffic63: запуск и ведение сайта, карточек на картах, соцсетей и рекламы, оплата, права на результат и расторжение.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
