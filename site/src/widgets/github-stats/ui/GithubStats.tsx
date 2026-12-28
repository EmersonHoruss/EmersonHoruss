import { Card, Skeleton, Text, Title } from "@mantine/core";
import { LanguageReport, useStats, type Stats } from "@/entities/contribution";
import { PeriodSelector, useSelectedPeriod } from "@/features/select-stats-period";
import { formatDay, formatNumber } from "@/shared/lib";
import { Reveal, Section } from "@/shared/ui";
import { LiveActivityPanel } from "./LiveActivityPanel";
import { PeriodView } from "./PeriodView";

function Snapshot({ stats }: { stats: Stats }) {
  const { periods, selected, select } = useSelectedPeriod(stats);
  return (
    <>
      <PeriodSelector periods={periods} value={selected.key} onChange={select} />
      <PeriodView period={selected} />
      <Reveal>
        <Card mt={28}>
          <Title order={3} fz={17} mb={4}>Languages report</Title>
          <Text fz={13} c="var(--app-muted)" mb={10}>
            Every language across my {stats.overall.repos} repositories ({stats.overall.privateRepos} private), by share of code.
          </Text>
          <LanguageReport languages={stats.overall.languages} />
        </Card>
      </Reveal>
      <Text fz={13} c="var(--app-muted)" mt={14}>
        Includes private contributions · updated {formatDay(stats.updated)}
      </Text>
    </>
  );
}

export function GithubStats() {
  const state = useStats();
  const subtitle =
    state.status === "success" && state.data
      ? `${formatNumber(state.data.overall.contributions)} contributions since ${state.data.since}. Pick a period:`
      : undefined;

  return (
    <Section id="stats" title="GitHub stats" subtitle={subtitle}>
      <LiveActivityPanel
        overall={state.status === "success" ? state.data?.overall : undefined}
        pending={state.status === "loading"}
      />
      {state.status === "loading" && <Skeleton h={320} radius="lg" />}
      {state.status === "success" && state.data && <Snapshot stats={state.data} />}
      {(state.status === "error" || (state.status === "success" && !state.data)) && (
        <Text c="var(--app-muted)">The yearly stats are generated daily from the GitHub API and will appear here soon.</Text>
      )}
    </Section>
  );
}
