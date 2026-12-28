import { DateTime } from "luxon";

/** Numbers and dates, written the way of a locale such as "en-US". */
export function createFormat(locale: string) {
  const numbers = new Intl.NumberFormat(locale);
  const percents = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const date = (iso: string) => DateTime.fromISO(iso).setLocale(locale);
  return {
    number: (n: number): string => numbers.format(n),
    /** 45.31 -> "45.3%". */
    percent: (pct: number): string => `${percents.format(pct)}%`,
    /** "2026-03" -> "Mar". */
    shortMonth: (isoMonth: string): string => date(isoMonth).toFormat("LLL"),
    /** "2026-03" -> "March 2026". */
    longMonth: (isoMonth: string): string => date(isoMonth).toLocaleString({ month: "long", year: "numeric" }),
    /** ISO timestamp -> "Dec 23, 2026". */
    day: (iso: string): string => date(iso).toLocaleString(DateTime.DATE_MED),
    /** ISO timestamp -> "3 hours ago". */
    relativeTime: (iso: string): string => date(iso).toRelative() ?? "",
  };
}

export type Format = ReturnType<typeof createFormat>;
