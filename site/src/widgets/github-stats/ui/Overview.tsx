import { Card, Group, Text } from "@mantine/core";
import { LanguageBreakdown, type OverallStats } from "@/entities/contribution";
import { formatNumber } from "@/shared/lib";
import classes from "./GithubStats.module.css";

/** All-time summary. Stays the same whichever year is selected beside it. */
export function Overview({ overall }: { overall: OverallStats }) {
  const { repos, privateRepos } = overall;
  const rows = [
    { label: "Commits", value: overall.commits },
    { label: "Pull requests", value: overall.prs },
    { label: "Repositories", value: repos, hint: privateRepos > 0 ? `${repos - privateRepos} public · ${privateRepos} private` : undefined },
    { label: "Stars", value: overall.stars },
    { label: "Years active", value: overall.years },
  ];
  return (
    <Card component="aside" aria-label="All-time stats" data-testid="stats-overview">
      <Text component="h3" fz={17} fw={700} m={0} mb={10}>All time</Text>
      <Text className={classes.total}>{formatNumber(overall.contributions)}</Text>
      <Text c="var(--app-muted)" mb={16}>contributions</Text>
      <dl className={classes.rows}>
        {rows.map((r) => (
          <Group key={r.label} justify="space-between" wrap="nowrap" className={classes.row}>
            <dt>
              {r.label}
              {r.hint && <Text fz={12}>{r.hint}</Text>}
            </dt>
            <dd>{formatNumber(r.value)}</dd>
          </Group>
        ))}
      </dl>
      <LanguageBreakdown languages={overall.languages} columns={1} />
    </Card>
  );
}
