import { ScrollArea, SegmentedControl } from "@mantine/core";
import type { StatsPeriod } from "@/entities/contribution";

interface PeriodSelectorProps {
  periods: StatsPeriod[];
  value: string;
  onChange: (key: string) => void;
}

/** "All time · 2026 · 2025 …" — scrolls horizontally when the years don't fit (phones). */
export function PeriodSelector({ periods, value, onChange }: PeriodSelectorProps) {
  return (
    <ScrollArea type="never" offsetScrollbars={false} mb={20}>
      <SegmentedControl
        radius="xl"
        size="md"
        value={value}
        onChange={onChange}
        data={periods.map((p) => ({ value: p.key, label: p.label }))}
        aria-label="Stats period"
        data-testid="period-selector"
        styles={{ root: { flexWrap: "nowrap" }, label: { paddingInline: 16, whiteSpace: "nowrap" } }}
      />
    </ScrollArea>
  );
}
