import type { ReactNode } from "react";

/** Line icons for service and niche cards, picked by the link's path. */
const ICONS: Record<string, ReactNode> = {
  // services
  "/services/web-development": (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      <path d="M8 14l-2 1.5L8 17M16 14l2 1.5-2 1.5" />
    </>
  ),
  "/services/maps": (
    <>
      <path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  "/services/smm": (
    <>
      <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4A8 8 0 1 1 20 12z" />
      <path d="M8.5 11h7M8.5 14h4" />
    </>
  ),
  "/services/support": (
    <>
      <path d="M20 12a8 8 0 0 1-13.7 5.6M4 12A8 8 0 0 1 17.7 6.4" />
      <path d="M17.5 3v3.6h-3.6M6.5 21v-3.6h3.6" />
    </>
  ),
  // niches
  "/for/beauty": (
    <>
      <circle cx="6.5" cy="17.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
      <path d="M8.3 15.7L18 4M15.7 15.7L6 4" />
    </>
  ),
  "/for/cafe": (
    <>
      <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" />
      <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1.2 1 1.3 1 2.5M12 3.5c0 1.2 1 1.3 1 2.5" />
    </>
  ),
  "/for/auto": (
    <>
      <path d="M14.7 6.3a4 4 0 0 0-5.3 5.3L3.5 17.5a1.8 1.8 0 0 0 2.6 2.6l5.9-5.9a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.6-.7-.7-2.6 2.5-2.5z" />
    </>
  ),
  "/for/med": (
    <>
      <path d="M12 3.5c-1.6-1-4.6-1.3-6.3.6-2 2.2-1.2 5.6-.3 8.4.7 2.3 1.3 5 2.3 7.2.6 1.2 2.1 1 2.3-.4l.8-4.3c.2-1 1.2-1 1.4 0l.8 4.3c.2 1.4 1.7 1.6 2.3.4 1-2.2 1.6-4.9 2.3-7.2.9-2.8 1.7-6.2-.3-8.4-1.7-1.9-4.7-1.6-6.3-.6z" />
    </>
  ),
};

export const LinkIcon = ({ href }: { href: string }) => {
  const icon = ICONS[href];
  if (!icon) return null;
  return (
    <span className="link-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {icon}
      </svg>
    </span>
  );
};
