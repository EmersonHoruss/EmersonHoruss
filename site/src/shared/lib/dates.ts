import { DateTime, Info } from "luxon";

const LOCALE = "en-US";

/** Short month names for the locale, January first ("Jan", "Feb", …). */
export const monthNames = (): string[] => Info.months("short", { locale: LOCALE });

/** "2026-03" -> "Mar". */
export const shortMonth = (isoMonth: string): string => DateTime.fromISO(isoMonth).setLocale(LOCALE).toFormat("LLL");

/** "2026-03" -> "March 2026". */
export const longMonth = (isoMonth: string): string => DateTime.fromISO(isoMonth).setLocale(LOCALE).toFormat("LLLL yyyy");

/** ISO timestamp -> "Dec 23, 2026". */
export const formatDay = (iso: string): string => DateTime.fromISO(iso).setLocale(LOCALE).toLocaleString(DateTime.DATE_MED);

/** ISO timestamp -> "3 hours ago". */
export const relativeTime = (iso: string, now: DateTime = DateTime.now()): string =>
  DateTime.fromISO(iso).setLocale(LOCALE).toRelative({ base: now }) ?? "";

/** Whether an ISO timestamp falls in the given calendar year (UTC, like GitHub's contribution calendar). */
export const isSameYear = (iso: string, year: number): boolean => DateTime.fromISO(iso, { zone: "utc" }).year === year;

/** Hours between two time zones on a given day, daylight saving included. */
export const hoursBetweenZones = (zone: string, other: string, at: DateTime = DateTime.now()): number =>
  Math.abs(at.setZone(zone).offset - at.setZone(other).offset) / 60;
