import { useLanguage } from "./LanguageProvider";
import type { Messages } from "./locales/en/messages";
import { LOCALES } from "./locales";

/** Texts of one part of the site, in the current language. */
export function useTexts<Part extends keyof Messages>(part: Part): Messages[Part] {
  return LOCALES[useLanguage().language].messages[part];
}
