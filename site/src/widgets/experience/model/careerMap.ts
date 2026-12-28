import type { Job } from "@/entities/profile";

export interface CareerBar {
  job: Job;
  name: string;
  /** Position and size on the map, as percentages. */
  left: number;
  width: number;
  /** The name goes on the side of the bar with more room. */
  nameSide: "before" | "after";
  /** "1 yr 7 mo", or "" when the months are not known. */
  duration: string;
}

export interface CareerMap {
  years: number[];
  /** Oldest first, so the map goes down as time goes by. */
  bars: CareerBar[];
}

const isYearOnly = (date: string) => date.length === 4;

/** Months since year 0. A year alone starts in January and ends in December. */
function monthIndex(date: string, edge: "start" | "end") {
  const [year, month = edge === "start" ? 1 : 12] = date.split("-").map(Number);
  return year * 12 + month - 1;
}

function formatDuration(months: number) {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr`, rest && `${rest} mo`].filter(Boolean).join(" ");
}

/** Places the jobs on a scale of whole years, from the first job until today. */
export function buildCareerMap(jobs: Job[], today = new Date()): CareerMap {
  const now = today.getFullYear() * 12 + today.getMonth();
  const spans = jobs
    .map((job) => ({ job, start: monthIndex(job.start, "start"), end: job.end ? monthIndex(job.end, "end") : now }))
    .sort((a, b) => a.start - b.start);
  if (!spans.length) return { years: [], bars: [] };

  const firstYear = Math.floor(spans[0].start / 12);
  const lastYear = Math.floor(Math.max(now, ...spans.map((s) => s.end)) / 12);
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);
  const percent = (months: number) => (months / (years.length * 12)) * 100;

  return {
    years,
    bars: spans.map(({ job, start, end }) => {
      const months = end - start + 1; // both ends count
      const left = percent(start - firstYear * 12);
      const width = percent(months);
      return {
        job,
        name: job.shortName ?? job.company,
        left,
        width,
        nameSide: left > 100 - left - width ? "before" : "after",
        duration: isYearOnly(job.start) ? "" : formatDuration(months),
      };
    }),
  };
}
