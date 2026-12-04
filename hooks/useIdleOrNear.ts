"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Becomes true once the browser is idle after load, or earlier if the element
 * comes within a screen of the viewport. Lets below-the-fold decoration skip
 * the page's first render without ever being missing when it scrolls into view.
 */
export const useIdleOrNear = (ref: RefObject<Element | null>) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const el = ref.current;
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      setReady(true);
    };

    const io =
      el && "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && go(), { rootMargin: "100% 0px" })
        : null;
    if (io && el) io.observe(el);

    let idle = 0;
    let timer = 0;
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(go, { timeout: 4000 });
      else timer = globalThis.setTimeout(go, 1500) as unknown as number;
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      done = true;
      io?.disconnect();
      window.removeEventListener("load", schedule);
      if (idle) window.cancelIdleCallback(idle);
      if (timer) globalThis.clearTimeout(timer);
    };
  }, [ref, ready]);

  return ready;
};
