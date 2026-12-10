"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const METRIKA_ID = 114972517;

declare global {
  interface Window {
    ym?: (id: number, method: string, ...args: unknown[]) => void;
  }
}

/**
 * Sends a pageview hit to Yandex.Metrika on client-side Next.js route changes.
 * Initial page load is tracked by the inline `ym(..., 'init', ...)` in app/layout.tsx.
 */
export default function YandexMetrikaHit() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const query = searchParams?.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    window.ym?.(METRIKA_ID, "hit", url);
  }, [pathname, searchParams]);

  return null;
}
