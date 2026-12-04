"use client";

import Link from "next/link";
import { SnakeDivider } from "@/components/sections/SnakeDivider";

/**
 * Site footer: the snake ribbon divider (left to right), a large static
 * traffic63 wordmark, then one quiet line with © and the two documents.
 */

const DOCS = [
  { href: "/privacy", label: "Политика конфиденциальности" },
  { href: "/terms", label: "Публичная оферта" },
];

const glyph = {
  fontFamily: "Georgia, ui-serif, serif",
  fontWeight: 900,
  fontStyle: "italic",
  fontSize: "28px",
} as const;

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* flip: the ribbon enters from the left and slides out to the right;
          atEnd: it draws as it enters the viewport, so it completes on any screen */}
      <SnakeDivider flip tone="paper" atEnd />
      <footer className="site-footer">
        <Link href="/#hero" className="site-footer__mark" aria-label="traffic63 — наверх">
          <svg viewBox="-2 1 133 31" className="site-footer__svg" aria-hidden="true" focusable="false">
            <text x="0" y="24" {...glyph} fill="currentColor">
              traffic
            </text>
            <text x="92" y="24" {...glyph} fill="var(--coral)">
              6
            </text>
            <text x="110" y="19.5" {...glyph} fill="var(--coral)">
              3
            </text>
          </svg>
        </Link>

        <div className="site-footer__bar">
          <span>© {currentYear} traffic63</span>
          <nav className="site-footer__docs" aria-label="Документы">
            {DOCS.map((d) => (
              <Link key={d.href} href={d.href}>
                {d.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
};
