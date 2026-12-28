import { Card, Group, Stack, Text } from "@mantine/core";
import type { ReactNode } from "react";
import {
  ContributionsChart, LanguageBreakdown, StatTiles, VISIBILITIES, VisibilityKey, type Counts, type PeriodReport,
} from "@/entities/contribution";

function Panel({ title, note, grow, children }: { title: string; note: ReactNode; grow?: boolean; children: ReactNode }) {
  return (
    <Card style={{ minWidth: 0, overflow: "visible", flexGrow: grow ? 1 : undefined }}>
      <Group justify="space-between" align="baseline" mb={14} gap={8}>
        <Text fw={700} fz={17} component="h3" m={0}>{title}</Text>
        <Text fz={13} c="var(--app-muted)" component="div">{note}</Text>
      </Group>
      {children}
    </Card>
  );
}

const TILES: { label: string; key: keyof Counts }[] = [
  { label: "Contributions", key: "contributions" },
  { label: "Commits", key: "commits" },
  { label: "Pull requests", key: "prs" },
  { label: "Stars earned", key: "stars" },
];

/** Detail of the selected period. */
export function PeriodView({ report, periodKey }: { report: PeriodReport; periodKey: string }) {
  const { totals } = report;
  return (
    <Stack gap={20} flex={1} data-testid="period-view" data-period={periodKey}>
      <StatTiles
        label="Stats for the selected period"
        tiles={TILES.map(({ label, key }) => ({ label, value: { public: totals.public[key], private: totals.private[key] } }))}
      />
      <Panel
        grow
        title={`Contributions per ${report.chartUnit}`}
        note={<Group gap={14}>{VISIBILITIES.map((v) => <VisibilityKey key={v} of={v} />)}</Group>}
      >
        <ContributionsChart data={report.chart} />
      </Panel>
      <Panel title="Languages in this period" note="weighted by commits">
        <LanguageBreakdown languages={report.languages} />
      </Panel>
    </Stack>
  );
}
