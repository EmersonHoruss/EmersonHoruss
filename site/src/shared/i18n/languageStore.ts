import { DEFAULT_LANGUAGE, LANGUAGES, type Language } from "./locales";

/** Where the visitor's choice is kept. */
export interface LanguageStore {
  read(): Language;
  save(language: Language): void;
}

/** Remembers the choice in the browser; the default language until there is one. */
export class LocalLanguageStore implements LanguageStore {
  constructor(private readonly key = "language") {}

  read(): Language {
    const saved = localStorage.getItem(this.key);
    return LANGUAGES.find((l) => l === saved) ?? DEFAULT_LANGUAGE;
  }

  save(language: Language) {
    localStorage.setItem(this.key, language);
  }
}
