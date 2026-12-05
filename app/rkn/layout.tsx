import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Помощь с регистрацией в реестре операторов персональных данных (РКН) | traffic63",
  alternates: { canonical: "/rkn/" },
};

export default function RknLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
