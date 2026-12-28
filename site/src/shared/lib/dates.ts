import { DateTime } from "luxon";

/** Whether an ISO timestamp falls in the given calendar year (UTC, like GitHub's contribution calendar). */
export const isSameYear = (iso: string, year: number): boolean => DateTime.fromISO(iso, { zone: "utc" }).year === year;

/** Hours between two time zones on a given day, daylight saving included. */
export const hoursBetweenZones = (zone: string, other: string, at: DateTime = DateTime.now()): number =>
  Math.abs(at.setZone(zone).offset - at.setZone(other).offset) / 60;
