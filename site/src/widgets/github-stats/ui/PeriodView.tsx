import { Card, Group, SimpleGrid, Text } from "@mantine/core";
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

/** Renders any StatsPeriod (all time or a single year) the same way. */
export function PeriodView({ period }: { period: StatsPeriod }) {
  return (
    <div data-testid="period-view" data-period={period.key}>
      <StatTiles tiles={period.tiles()} label={`${period.label} stats`} />
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={20} mt={20}>
        <Panel title={period.chartTitle()} note={period.chartNote()}>
          <ContributionsChart data={period.chart()} />
        </Panel>
        <Panel title="Languages" note={period.languagesNote()}>
          <LanguageBreakdown languages={period.languages()} />
        </Panel>
      </SimpleGrid>
    </div>
  );
}
