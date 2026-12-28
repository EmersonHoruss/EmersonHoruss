import { Skeleton, Text } from "@mantine/core";
import { fullRange, reportFor, useStats, type MonthRange, type Stats } from "@/entities/contribution";
import { PeriodSelector, usePeriod } from "@/features/select-stats-period";
import { useFormat, useTexts } from "@/shared/i18n";
import { Section } from "@/shared/ui";
import classes from "./GithubStats.module.css";
import { LastPush } from "./LastPush";
import { Overview } from "./Overview";
import { PeriodView } from "./PeriodView";

/** All-time overview on the left, the selected period on the right (stacked on small screens). */
function Snapshot({ stats, available }: { stats: Stats; available: MonthRange }) {
  const texts = useTexts("stats");
  const format = useFormat();
  const { presets, period, selectPreset, selectRange } = usePeriod(available);
  return (
    <>
      <div className={classes.layout}>
        <Overview stats={stats} />
        <div className={classes.column}>
          <PeriodSelector presets={presets} period={period} available={available} onPreset={selectPreset} onRange={selectRange} />
          <PeriodView report={reportFor(stats, period)} periodKey={period.key} />
        </div>
      </div>
      <Text fz={13} c="var(--app-muted)" mt={14}>{texts.updated(format.day(stats.updated))}</Text>
    </>
  );
}

export function GithubStats() {
  const texts = useTexts("stats");
  const state = useStats();
  const stats = state.status === "success" ? state.data : null;
  const available = stats && fullRange(stats);

  return (
    <Section id="stats" title={texts.title} subtitle={stats ? texts.since(stats.since, stats.overall.private.repos > 0) : undefined}>
      <LastPush />
      {state.status === "loading" && <Skeleton h={640} radius="lg" />}
      {stats && available && <Snapshot stats={stats} available={available} />}
      {state.status !== "loading" && !available && (
        <Text c="var(--app-muted)">{texts.pending}</Text>
      )}
    </Section>
  );
}
