import { Skeleton, Text } from "@mantine/core";
import { useStats, type Stats } from "@/entities/contribution";
import { PeriodSelector, useSelectedPeriod } from "@/features/select-stats-period";
import { formatDay } from "@/shared/lib";
import { Section } from "@/shared/ui";
import classes from "./GithubStats.module.css";
import { LastPush } from "./LastPush";
import { Overview } from "./Overview";
import { PeriodView } from "./PeriodView";

/** All-time overview on the left, the selected year on the right (stacked on small screens). */
function Snapshot({ stats }: { stats: Stats }) {
  const { periods, selected, select } = useSelectedPeriod(stats);
  return (
    <>
      <div className={classes.layout}>
        <Overview overall={stats.overall} />
        {selected && (
          <div>
            <PeriodSelector periods={periods} value={selected.key} onChange={select} />
            <PeriodView period={selected} />
          </div>
        )}
      </div>
      <Text fz={13} c="var(--app-muted)" mt={14}>Updated {formatDay(stats.updated)}</Text>
    </>
  );
}

export function GithubStats() {
  const state = useStats();
  const stats = state.status === "success" ? state.data : null;
  const scope = stats && (stats.overall.privateRepos > 0 ? "Public and private work" : "Public work");

  return (
    <Section id="stats" title="GitHub stats" subtitle={stats ? `${scope} since ${stats.since}` : undefined}>
      <LastPush />
      {state.status === "loading" && <Skeleton h={640} radius="lg" />}
      {stats && <Snapshot stats={stats} />}
      {state.status !== "loading" && !stats && (
        <Text c="var(--app-muted)">The yearly stats are generated daily from the GitHub API and will appear here soon.</Text>
      )}
    </Section>
  );
}
