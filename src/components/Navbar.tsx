'use client';

import { useEffect, useState } from "react";
import { Waves, CalendarDays, Phone, Menu, X, Facebook, Instagram } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Navbar() {
  const { t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navItems = [
    { label: t.navMenu, href: "#meniu" },
    { label: t.navStory, href: "#poveste" },
    { label: t.navReserve, href: "#rezervari" },
  ];

  return (
    <nav className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-6 md:px-10">
      {/* Logo */}
      <a
        href="#"
        className="flex items-center gap-3 text-deepsea"
        aria-label="Samos"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/78 text-aegean shadow-sm backdrop-blur-md">
          <Waves className="h-5 w-5" />
        </span>
        <span className="text-xl font-semibold leading-none sm:text-2xl">
          Samos
        </span>
      </a>

      {/* Desktop menu pill */}
      <div className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/76 py-1 pl-5 pr-1 shadow-sm backdrop-blur-md lg:flex">
        {navItems.map((item, idx) => (
          <a
            key={item.href}
            href={item.href}
            className={`px-3 py-2 text-sm transition-colors ${
              idx === 0
                ? "font-semibold text-deepsea"
                : "font-medium text-deepsea/70 hover:text-deepsea"
            }`}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#rezervari"
          className="ml-2 inline-flex items-center gap-2 rounded-full bg-aegean px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deepsea"
        >
          <CalendarDays className="h-4 w-4" />
          {t.navReserveBtn}
        </a>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 text-deepsea sm:gap-3">
        <LanguageSwitcher />

        <a
          href={`tel:${t.navPhone.replace(/\s/g, "")}`}
          className="hidden items-center gap-2 rounded-full bg-white/74 px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur-md transition-colors hover:bg-white md:flex"
        >
          <Phone className="h-4 w-4" />
          {t.navPhone}
        </a>

        {/* Social buttons — desktop */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://www.facebook.com/samos4710"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Samos on Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/78 text-deepsea shadow-sm backdrop-blur-md transition-colors hover:bg-white hover:text-aegean"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href="https://www.instagram.com/samos4710"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Samos on Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/78 text-deepsea shadow-sm backdrop-blur-md transition-colors hover:bg-white hover:text-aegean"
          >
            <Instagram className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={t.openMenu}
          aria-expanded={mobileOpen}
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/78 text-deepsea backdrop-blur-md transition-colors hover:bg-white lg:hidden"
        >
          <Menu
            className={`absolute h-5 w-5 transition-all duration-300 ${
              mobileOpen ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <X
            className={`absolute h-5 w-5 transition-all duration-300 ${
              mobileOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
            }`}
          />
        </button>
      </div>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-20 transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileOpen(false)}
      >
        <div className="absolute inset-0 bg-deepsea/45 backdrop-blur-sm" />
      </div>

      {/* Mobile slide-in panel */}
      <div
        className={`fixed bottom-0 right-0 top-0 z-20 w-[85%] max-w-sm bg-white/96 shadow-2xl backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col px-8 pb-8 pt-24">
          <div className="flex flex-col gap-1">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-deepsea/10 py-4 text-2xl font-semibold text-deepsea"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4">
            <a
              href="#rezervari"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-aegean px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-deepsea"
            >
              <CalendarDays className="h-4 w-4" />
              {t.navReserveBtn}
            </a>
            <a
              href={`tel:${t.navPhone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm font-semibold text-deepsea"
            >
              <Phone className="h-4 w-4" />
              {t.navPhone}
            </a>

            {/* Social buttons — mobile */}
            <div className="mt-2 flex items-center gap-3">
              <span className="text-sm font-semibold text-deepsea">
                {t.followUs}
              </span>
              <a
                href="https://www.facebook.com/samos4710"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Samos on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-deepsea/15 bg-salt text-deepsea transition-colors hover:bg-aegean hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/samos4710"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Samos on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-deepsea/15 bg-salt text-deepsea transition-colors hover:bg-aegean hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
