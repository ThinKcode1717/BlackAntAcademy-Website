"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { translations, type Locale } from "./dictionary";

type LangContextValue = {
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: (key: string) => string;
};

const LangContext = createContext<LangContextValue>({
  lang: "id",
  setLang: () => {},
  t: (key: string) => key,
});

const STORAGE_KEY = "blackant_lang";
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "id" || saved === "en" ? saved : "id";
}

function getServerSnapshot(): Locale {
  return "id";
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Locale) => {
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
    emitChange();
  }, []);

  const t = (key: string): string => {
    return translations[lang][key] ?? translations.id[key] ?? key;
  };

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
