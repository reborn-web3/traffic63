import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика конфиденциальности | traffic63",
  description:
    "Как traffic63 обрабатывает данные из заявок на сайте: что получаем, зачем, где храним и как отозвать согласие.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
