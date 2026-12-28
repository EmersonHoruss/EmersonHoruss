import { Group, Select } from "@mantine/core";
import { MonthPickerInput } from "@mantine/dates";
import { IconCalendar } from "@tabler/icons-react";
import { useState } from "react";
import type { MonthRange } from "@/entities/contribution";
import { useLanguage, useTexts } from "@/shared/i18n";
import type { PeriodPreset } from "../model/presets";
import { CUSTOM, type Period } from "../model/usePeriod";

interface PeriodSelectorProps {
  presets: PeriodPreset[];
  period: Period;
  available: MonthRange;
  onPreset: (key: string) => void;
  onRange: (range: MonthRange) => void;
}

const firstDay = (month: string) => `${month}-01`;
const toMonth = (date: string) => date.slice(0, 7);

/** A list of shortcuts plus a month calendar for any other range. Both always show the same period. */
export function PeriodSelector({ presets, period, available, onPreset, onRange }: PeriodSelectorProps) {
  const { language } = useLanguage();
  const texts = useTexts("period");
  // First click of a new range, until the second one completes it.
  const [start, setStart] = useState<string | null>(null);

  /** Years are their own label. */
  const labelOf = (key: string) => (key in texts.presets ? texts.presets[key as keyof typeof texts.presets] : key);
  const options = (group: PeriodPreset["group"]) => ({
    group: texts.groups[group],
    items: presets.filter((p) => p.group === group).map((p) => ({ value: p.key, label: labelOf(p.key) })),
  });
  const data = [...(period.key === CUSTOM ? [{ value: CUSTOM, label: texts.custom }] : []), options("recent"), options("years")];

  return (
    <Group gap={10} mb={20} data-testid="period-selector">
      <Select
        aria-label={texts.period}
        data={data}
        value={period.key}
        onChange={(key) => key && onPreset(key)}
        allowDeselect={false}
        maxDropdownHeight={300}
        radius="md"
        size="md"
        flex="1 1 170px"
        maw={{ sm: 210 }}
      />
      <MonthPickerInput
        type="range"
        locale={language}
        aria-label={texts.dateRange}
        leftSection={<IconCalendar size={18} aria-hidden />}
        valueFormat="MMM YYYY"
        allowSingleDateInRange
        minDate={firstDay(available.from)}
        maxDate={firstDay(available.to)}
        value={start ? [start, null] : [firstDay(period.from), firstDay(period.to)]}
        onChange={([from, to]) => {
          setStart(to ? null : from);
          if (from && to) onRange({ from: toMonth(from), to: toMonth(to) });
        }}
        onDropdownClose={() => setStart(null)}
        radius="md"
        size="md"
        flex="1 1 220px"
        maw={{ sm: 250 }}
      />
    </Group>
  );
}
