'use client';

import { useEffect, useRef, useState } from "react";
import { Languages, ChevronDown, Check } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { LANGS, Lang } from "@/i18n/translations";

/**
 * LanguageSwitcher
 *
 * Pill button with a "languages" icon + the current language code + a
 * chevron. Click opens a dropdown listing Deutsch / English / Italiano
 * with the active language highlighted in aegean blue. German is the
 * default and is restored from localStorage on subsequent visits.
 */
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t.selectLanguage}
        aria-expanded={open}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/70 bg-white/78 px-3 text-sm font-semibold text-deepsea shadow-sm backdrop-blur-md transition-colors hover:bg-white sm:px-4"
      >
        <Languages className="h-4 w-4" />
        <span className="hidden sm:inline">{t.langLabel}</span>
        <span>{active.short}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`absolute right-0 mt-2 min-w-44 overflow-hidden rounded-lg border border-deepsea/10 bg-white/96 p-1 shadow-soft backdrop-blur-xl transition-all duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-1 opacity-0"
        }`}
      >
        {LANGS.map((l) => {
          const isActive = l.code === lang;
          return (
            <button
              key={l.code}
              type="button"
              onClick={() => {
                setLang(l.code as Lang);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors ${
                isActive
                  ? "bg-aegean/10 font-semibold text-aegean"
                  : "text-deepsea hover:bg-salt"
              }`}
            >
              <span className="flex items-center gap-2">
                {l.label}
                {isActive && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className="text-xs font-semibold text-deepsea/50">
                {l.short}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
