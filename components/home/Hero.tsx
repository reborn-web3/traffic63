"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroRibbon } from "./HeroRibbon";
import { HeroRotator } from "./HeroRotator";
import { HeroSnow } from "@/components/newyear/HeroSnow";

/**
 * Brand-first hero: a small italic "digital-агентство" kicker (real H1 text,
 * for search), then the traffic63 wordmark as the headline, with the line
 * "ваш маркетинг. → ваша разработка. → ваш digital." under it.
 * The H1 still says what we do (visually hidden part) for search engines
 * and screen readers. HeroRibbon measures `.hero-band__headline` and
 * the tagline (`.hero-rotator`) to coil around them.
 */
export const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  // The line starts changing only once the headline has faded in, so the
  // first phrase is always seen, however long the page took to load.
  const [shown, setShown] = useState(false);

  const itemTransition = (delay: number) => ({
    duration: 0.6,
    delay: shouldReduceMotion ? 0 : delay,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  });

  return (
    <div className="hero-shell">
    <section id="hero" className="hero-band">
      <HeroSnow />
      <HeroRibbon />
      <div className="container mx-auto px-5 md:px-10">
        <div className="hero-band__inner">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={itemTransition(0.06)}
            onAnimationComplete={() => setShown(true)}
            className="hero-band__headline hero-band__headline--brand"
          >
            <span className="hero-kicker">digital-агентство</span>
            <span className="hero-logo" aria-hidden="true">
              traffic<span className="hero-logo__num"><span className="hero-logo__six">6</span><span className="hero-logo__up">3</span></span>
            </span>
            <span className="visually-hidden"> traffic63 в Самаре — маркетинг, разработка и digital для бизнеса</span>
            <span className="hero-band__tagline hero-band__tagline--rotate" aria-hidden="true">
              <HeroRotator run={shown || Boolean(shouldReduceMotion)} />
            </span>
          </motion.h1>
        </div>
      </div>
    </section>
    </div>
  );
};

