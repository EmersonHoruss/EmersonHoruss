import { Card, Group, Stack, Text } from "@mantine/core";
import type { ReactNode } from "react";
import { ContributionsChart, LanguageBreakdown, StatTiles, type StatsPeriod } from "@/entities/contribution";

function Panel({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <Card style={{ minWidth: 0 }}>
      <Group justify="space-between" align="baseline" mb={14} gap={8}>
        <Text fw={700} fz={17} component="h3" m={0}>{title}</Text>
        <Text fz={13} c="var(--app-muted)">{note}</Text>
      </Group>
      {children}
    </Card>
  );
}

/** Detail of the selected period. */
export function PeriodView({ period }: { period: StatsPeriod }) {
  return (
    <Stack gap={20} data-testid="period-view" data-period={period.key}>
      <StatTiles tiles={period.tiles()} label={`${period.label} stats`} />
      <Panel title={period.chartTitle()} note={period.chartNote()}>
        <ContributionsChart data={period.chart()} />
      </Panel>
      <Panel title={`Languages in ${period.label}`} note={period.languagesNote()}>
        <LanguageBreakdown languages={period.languages()} />
      </Panel>
    </Stack>
  );
}
