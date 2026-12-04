"use client";

import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Header } from "@/components/layout/Header";
import { Hero } from "./Hero";
import { Footer } from "@/components/layout/Footer";
import { WhatWeDo } from "./WhatWeDo";
import { SnakeDivider } from "./SnakeDivider";
import { LaunchBento } from "./LaunchBento";
import { Tariffs } from "@/components/sections/Tariffs";
import { Successes } from "./Successes";
import { CTASection } from "@/components/sections/CTASection";

/**
 * The original home page, kept as-is: hero → what we do (phone scene) →
 * ribbon → launch bento → our cases → tariffs → contact form.
 * `.home-classic` restores the original section tint (see globals.css).
 */
export default function HomeClient() {
  useSmoothScroll();

  return (
    <div className="home-classic relative min-h-screen bg-paper overflow-x-clip">
      <Header />

      <main>
        <Hero />
        <WhatWeDo />
        <SnakeDivider />
        <LaunchBento />
        <Successes />
        <SnakeDivider flip tone="paper-to-tint" />
        <Tariffs separator="." />
        <SnakeDivider tone="tint-to-paper" />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
