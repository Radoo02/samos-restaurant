'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { Lang, Dict, translations } from "./translations";

const STORAGE_KEY = "samos-lang";
const DEFAULT_LANG: Lang = "de";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * useSyncExternalStore-based reader for the persisted language.
 *
 * - On the server (and during hydration) it returns DEFAULT_LANG (German)
 *   so SSR output and the first client render match — no hydration mismatch.
 * - After mount, it subscribes to localStorage and to a custom event
 *   ("samos-lang-change") that we dispatch whenever the language changes
 *   via the in-page switcher.
 */
function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("samos-lang-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("samos-lang-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Lang {
  if (typeof window === "undefined") return DEFAULT_LANG;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "de" || stored === "en" || stored === "it") return stored;
  } catch {
    // ignore
  }
  return DEFAULT_LANG;
}

function getServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Read the persisted language (German on server, persisted value on client
  // after hydration — useSyncExternalStore handles the SSR/hydration dance).
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Local state mirrors `lang` so setLang can optimistically update the UI
  // before the storage event fires back.
  const [optimistic, setOptimistic] = useState<Lang>(lang);
  useEffect(() => {
    setOptimistic(lang);
  }, [lang]);

  const current = optimistic;

  // Keep <html lang="..."> in sync for accessibility + SEO.
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = current;
    }
  }, [current]);

  const changeLang = useCallback((l: Lang) => {
    setOptimistic(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
      window.dispatchEvent(new Event("samos-lang-change"));
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang: current,
      setLang: changeLang,
      t: translations[current],
    }),
    [current, changeLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLang must be used inside <LanguageProvider>");
  }
  return ctx;
}
