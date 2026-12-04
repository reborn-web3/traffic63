"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV as navigationLinks, SERVICE_LINKS } from "@/lib/nav";
import { goToForm } from "@/lib/prefill";
import { SantaHat } from "@/components/newyear/SantaHat";

const dropdownServices = [
  ...SERVICE_LINKS.map(({ label, href }) => ({ label, href })),
  { label: "Все услуги и отрасли", href: "/services" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = () => {
      if (!localStorage.getItem("theme")) {
        const nextTheme = mediaQuery.matches ? "dark" : "light";
        setTheme(nextTheme);
        document.documentElement.setAttribute("data-theme", nextTheme);
        document.documentElement.classList.toggle("dark", nextTheme === "dark");
      }
    };

    const currentTheme = savedTheme || (mediaQuery.matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", currentTheme);
    document.documentElement.classList.toggle("dark", currentTheme === "dark");

    setTimeout(() => {
      setTheme(currentTheme);
    }, 0);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const setThemeMode = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isMenuOpen]);

  // Close dropdown on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMenuOpen(false);
      }
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsMobileServicesOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        id="header"
        className={`header fixed top-0 left-0 right-0 z-[1000] bg-paper/95 backdrop-blur-md transition-colors duration-200 ${
          isScrolled ? "border-b border-line-blue/70 shadow-xs" : "border-b border-transparent"
        }`}
      >
        <div className="container mx-auto px-5 md:px-10 flex items-center justify-between h-[76px] relative">
          {/* Left Column: Logo & Main Navigation */}
          <div className="flex items-center gap-8 lg:gap-12">
            <Link
              href="/"
              className="relative flex items-center text-2xl md:text-3xl font-black text-ink-dark transition-opacity hover:opacity-85 select-none"
              onClick={handleLogoClick}
              aria-label="traffic63 — на главную"
            >
              <SantaHat />
              <svg
                className="inline-block h-[1.15em] w-auto align-middle select-none"
                viewBox="0 0 130 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <text
                  x="0"
                  y="24"
                  fontFamily="Georgia, ui-serif, serif"
                  fontWeight="900"
                  fontStyle="italic"
                  fontSize="28px"
                  fill="currentColor"
                >
                  traffic
                </text>
                <text
                  x="92"
                  y="24"
                  fontFamily="Georgia, ui-serif, serif"
                  fontWeight="900"
                  fontStyle="italic"
                  fontSize="28px"
                  fill="var(--coral)"
                >
                  6
                </text>
                <text
                  x="110"
                  y="19.5"
                  fontFamily="Georgia, ui-serif, serif"
                  fontWeight="900"
                  fontStyle="italic"
                  fontSize="28px"
                  fill="var(--coral)"
                >
                  3
                </text>
              </svg>
            </Link>

            <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Основная навигация">
              {/* Services Dropdown */}
              <div
                ref={dropdownRef}
                className="relative py-3"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button
                  type="button"
                  className={`flex items-center gap-1.5 font-body text-sm font-bold transition-colors cursor-pointer select-none ${
                    pathname.startsWith("/services")
                      ? "text-ink-dark"
                      : "text-pencil hover:text-ink-dark"
                  }`}
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                >
                  <span>Услуги</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 text-pencil/80 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div
                  className={`absolute top-[90%] left-0 mt-1 w-[240px] bg-paper dark:bg-paper-dark border border-line-blue rounded-2xl shadow-xl p-2 flex flex-col gap-0.5 transition-all duration-200 origin-top-left z-50 ${
                    isDropdownOpen
                      ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                  }`}
                >
                  {dropdownServices.map((svc) => (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      aria-current={pathname === svc.href ? "page" : undefined}
                      className={`font-body text-sm font-semibold px-3.5 py-2.5 rounded-xl transition-colors text-left ${
                        pathname === svc.href
                          ? "text-ink-blue bg-ink-blue/10"
                          : "text-pencil hover:text-ink-dark hover:bg-paper-dark dark:hover:bg-white/5"
                      }`}
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {svc.label}
                    </Link>
                  ))}
                </div>
              </div>

              {navigationLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`font-body text-sm font-bold transition-colors ${
                      isActive
                        ? "text-ink-blue"
                        : "text-pencil hover:text-ink-dark"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Column: Theme Toggle & CTA Button */}
          <div className="flex items-center gap-4 lg:gap-5 z-10">
            <div className="hidden md:flex items-center">
              <div className="relative flex items-center bg-line-blue-light dark:bg-white/5 rounded-full p-0.5 border border-line-blue dark:border-white/10 h-8 w-20 select-none">
                <div
                  className="absolute top-0.5 bottom-0.5 left-0.5 bg-paper dark:bg-paper-dark shadow-xs border border-line-blue/40 dark:border-white/10 rounded-full transition-transform duration-200 ease-out"
                  style={{
                    width: "calc(50% - 2px)",
                    transform: theme === "light" ? "translateX(0)" : "translateX(100%)",
                  }}
                />

                <button
                  type="button"
                  onClick={() => setThemeMode("light")}
                  className={`relative z-10 w-1/2 h-full flex items-center justify-center transition-colors cursor-pointer ${
                    theme === "light" ? "text-ink-dark" : "text-pencil/60 hover:text-ink-dark"
                  }`}
                  aria-label="Светлая тема"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setThemeMode("dark")}
                  className={`relative z-10 w-1/2 h-full flex items-center justify-center transition-colors cursor-pointer ${
                    theme === "dark" ? "text-ink-dark" : "text-pencil/60 hover:text-ink-dark"
                  }`}
                  aria-label="Тёмная тема"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => goToForm()}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink-blue hover:bg-coral-dark text-white font-body text-xs font-bold transition-all duration-200 shadow-sm shadow-ink-blue/20 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>Запустить</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>

            {/* Mobile Burger */}
            <button
              type="button"
              className="flex md:hidden flex-col gap-1.25 p-2 z-[1001] cursor-pointer"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Открыть меню"
              aria-expanded={isMenuOpen}
            >
              <span className="w-6 h-0.5 bg-ink-dark rounded" />
              <span className="w-6 h-0.5 bg-ink-dark rounded" />
              <span className="w-6 h-0.5 bg-ink-dark rounded" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <div
        className={`fixed inset-0 z-[1010] bg-paper/98 dark:bg-paper-dark/98 backdrop-blur-xl flex flex-col justify-center transition-all duration-300 md:hidden ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="absolute top-0 left-0 right-0 h-[76px] px-5 flex items-center justify-between z-10">
          <Link
            href="/"
            className="flex items-center text-2xl font-black text-ink-dark"
            onClick={(e) => {
              closeMenu();
              handleLogoClick(e);
            }}
          >
            <svg className="inline-block h-[1.15em] w-auto align-middle select-none" viewBox="0 0 130 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="24" fontFamily="Georgia, ui-serif, serif" fontWeight="900" fontStyle="italic" fontSize="28px" fill="currentColor">
                traffic
              </text>
              <text x="92" y="24" fontFamily="Georgia, ui-serif, serif" fontWeight="900" fontStyle="italic" fontSize="28px" fill="var(--coral)">
                6
              </text>
              <text x="110" y="19.5" fontFamily="Georgia, ui-serif, serif" fontWeight="900" fontStyle="italic" fontSize="28px" fill="var(--coral)">
                3
              </text>
            </svg>
          </Link>

          <button
            type="button"
            className="flex flex-col gap-1.25 p-2 cursor-pointer"
            onClick={closeMenu}
            aria-label="Закрыть меню"
          >
            <span className="w-6 h-0.5 bg-ink-dark rounded rotate-45 translate-y-[7px]" />
            <span className="w-6 h-0.5 bg-ink-dark rounded opacity-0" />
            <span className="w-6 h-0.5 bg-ink-dark rounded -rotate-45 -translate-y-[7px]" />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 px-8 w-full h-full">
          <div className="flex flex-col items-center w-full max-w-sm">
            <button
              type="button"
              className="flex items-center justify-center gap-2 w-full font-heading text-2xl font-extrabold text-ink-dark py-3 cursor-pointer select-none"
              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              aria-expanded={isMobileServicesOpen}
            >
              <span>Услуги</span>
              <svg
                className={`w-5 h-5 transition-transform duration-200 text-coral ${
                  isMobileServicesOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <div
              className={`flex flex-col items-center gap-2 transition-all duration-300 overflow-hidden ${
                isMobileServicesOpen ? "max-h-[320px] opacity-100 mb-3" : "max-h-0 opacity-0 mb-0"
              }`}
            >
              {dropdownServices.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="font-body text-base font-semibold py-1.5 text-pencil hover:text-ink-dark"
                  onClick={closeMenu}
                >
                  {svc.label}
                </Link>
              ))}
            </div>

            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-heading text-2xl font-extrabold text-ink-dark py-3"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Theme Control */}
          <div className="flex items-center mt-6 pt-6 border-t border-line-blue/40 w-full max-w-xs justify-center">
            <div className="relative flex items-center bg-line-blue-light dark:bg-white/5 rounded-full p-1 border border-line-blue dark:border-white/10 h-11 w-28 select-none">
              <div
                className="absolute top-1 bottom-1 left-1 bg-paper dark:bg-paper-dark shadow-xs border border-line-blue/30 dark:border-white/10 rounded-full transition-transform duration-200 ease-out"
                style={{
                  width: "calc(50% - 2px)",
                  transform: theme === "light" ? "translateX(0)" : "translateX(100%)",
                }}
              />
              <button
                type="button"
                onClick={() => setThemeMode("light")}
                className={`relative z-10 w-1/2 h-full flex items-center justify-center transition-colors cursor-pointer ${
                  theme === "light" ? "text-ink-dark" : "text-pencil/60"
                }`}
                aria-label="Светлая тема"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("dark")}
                className={`relative z-10 w-1/2 h-full flex items-center justify-center transition-colors cursor-pointer ${
                  theme === "dark" ? "text-ink-dark" : "text-pencil/60"
                }`}
                aria-label="Тёмная тема"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
