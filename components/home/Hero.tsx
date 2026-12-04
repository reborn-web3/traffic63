"use client";

import { useEffect, useState } from "react";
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
/** Pause before the line under the wordmark starts changing. */
const FIRST_PHRASE_MS = 660;

export const Hero = () => {
  // The headline is server-rendered and visible from the first paint (it is
  // the page's LCP element; see globals.css, "hero headline"). The line under
  // it starts changing a moment later, so the first phrase is always seen.
  // JS may hydrate late on slow phones, so the wait counts from navigation
  // start, not from mount.
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setShown(true), Math.max(0, FIRST_PHRASE_MS - performance.now()));
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="hero-shell">
    <section id="hero" className="hero-band">
      <HeroSnow />
      <HeroRibbon />
      <div className="container mx-auto px-5 md:px-10">
        <div className="hero-band__inner">
          <h1 className="hero-band__headline hero-band__headline--brand">
            <span className="hero-kicker">digital-агентство</span>
            <span className="hero-logo" aria-hidden="true">
              traffic<span className="hero-logo__num"><span className="hero-logo__six">6</span><span className="hero-logo__up">3</span></span>
            </span>
            <span className="visually-hidden"> traffic63 в Самаре — маркетинг, разработка и digital для бизнеса</span>
            <span className="hero-band__tagline hero-band__tagline--rotate" aria-hidden="true">
              <HeroRotator run={shown} />
            </span>
          </h1>
        </div>
      </div>
    </section>
    </div>
  );
};

