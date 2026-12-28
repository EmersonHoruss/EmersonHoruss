import { useMemo, useState } from "react";
import type { MonthRange } from "@/entities/contribution";
import { buildPresets, type PeriodPreset } from "./presets";

export const CUSTOM = "custom";

export interface Period extends MonthRange {
  /** Preset key, or "custom". */
  key: string;
}

/** The selected period: a preset ("Last 12 months" by default) or any range of months. */
export function usePeriod(available: MonthRange) {
  const presets = useMemo(() => buildPresets(available), [available.from, available.to]);
  const [period, setPeriod] = useState<Period>(presets[0]);

  return {
    presets,
    period,
    selectPreset: (key: string) => {
      const preset = presets.find((p: PeriodPreset) => p.key === key);
      if (preset) setPeriod(preset);
    },
    selectRange: (range: MonthRange) => {
      const preset = presets.find((p) => p.from === range.from && p.to === range.to);
      setPeriod(preset ?? { key: CUSTOM, ...range });
    },
  };
}
