import { createContext, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import type { LanguageStore } from "./languageStore";
import type { Language } from "./locales";

interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageState | null>(null);

/** Holds the language of the site; the store decides which one it starts with and remembers the changes. */
export function LanguageProvider({ store, children }: { store: LanguageStore; children: ReactNode }) {
  const [language, setCurrent] = useState(() => store.read());
  useLayoutEffect(() => {
    document.documentElement.lang = language; // screen readers and the browser's translator read it
  }, [language]);
  const state = useMemo<LanguageState>(() => ({
    language,
    setLanguage: (next) => {
      store.save(next);
      setCurrent(next);
    },
  }), [language, store]);
  return <LanguageContext.Provider value={state}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageState {
  const state = useContext(LanguageContext);
  if (!state) throw new Error("Language is not provided. Wrap the app in LanguageProvider.");
  return state;
}
