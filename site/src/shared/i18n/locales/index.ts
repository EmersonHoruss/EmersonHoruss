import type { Locale } from "../locale";
import { en } from "./en";
import { es } from "./es";

/**
 * The languages of the site, in the order of the menu. To add one:
 *   1. Copy the folder "es" (texts, flag and formats) and add it here. TypeScript lists any missing text.
 *   2. Add the content of the profile in scripts/translations/, and its CV in CV_FILES (scripts/profile-data.mjs).
 * No component changes.
 */
const locales = { en, es };

export type Language = keyof typeof locales;
export const LOCALES: Record<Language, Locale> = locales;
export const LANGUAGES = Object.keys(locales) as Language[];
export const DEFAULT_LANGUAGE: Language = "en";
