"use client";

import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

/** Header + main + footer frame shared by every marketing page. */
export const PageShell = ({ children }: { children: ReactNode }) => {
  useSmoothScroll();
  return (
    <div className="relative min-h-screen bg-paper overflow-x-clip font-body">
      <Header />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
};
