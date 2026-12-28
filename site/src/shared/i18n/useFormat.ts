import { useMemo } from "react";
import { createFormat, type Format } from "./createFormat";
import { useLanguage } from "./LanguageProvider";
import { LOCALES } from "./locales";

/** Numbers and dates, written the way of the current language. */
export function useFormat(): Format {
  const { format } = LOCALES[useLanguage().language];
  return useMemo(() => createFormat(format), [format]);
}
