import { Card, Group, Text } from "@mantine/core";
import { fullRange, LanguageBreakdown, languageRows, reportFor, VISIBILITIES, VisibilityKey, type Stats } from "@/entities/contribution";
import { formatNumber } from "@/shared/lib";
import classes from "./GithubStats.module.css";

/** All-time summary, split into public and private work. Stays the same whichever period is selected beside it. */
export function Overview({ stats }: { stats: Stats }) {
  const { overall } = stats;
  const range = fullRange(stats);
  if (!range) return null;
  const { totals } = reportFor(stats, range);
  const rows = [
    { label: "Commits", public: totals.public.commits, private: totals.private.commits },
    { label: "Pull requests", public: totals.public.prs, private: totals.private.prs },
    { label: "Repositories", public: overall.public.repos, private: overall.private.repos },
    { label: "Stars", public: overall.public.stars, private: overall.private.stars },
  ];
  return (
    <Card component="aside" className={classes.column} aria-label="All-time stats" data-testid="stats-overview">
      <Text component="h3" fz={17} fw={700} m={0} mb={10}>All time</Text>
      <Text className={classes.total}>{formatNumber(totals.public.contributions + totals.private.contributions)}</Text>
      <Text c="var(--app-muted)" mb={14}>contributions in {overall.years} {overall.years === 1 ? "year" : "years"}</Text>
      <div className={classes.split} aria-hidden>
        {VISIBILITIES.map((v) => <span key={v} style={{ flexGrow: totals[v].contributions, background: `var(--app-${v})` }} />)}
      </div>
      <Group justify="space-between" mb={14}>
        {VISIBILITIES.map((v) => (
          <Group key={v} gap={6}><VisibilityKey of={v} /><b>{formatNumber(totals[v].contributions)}</b></Group>
        ))}
      </Group>
      <table className={classes.table}>
        <thead>
          <tr><th /><th scope="col">Public</th><th scope="col">Private</th><th scope="col">Total</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{formatNumber(r.public)}</td>
              <td>{formatNumber(r.private)}</td>
              <td><b>{formatNumber(r.public + r.private)}</b></td>
            </tr>
          ))}
        </tbody>
      </table>
      <Text component="h3" fz={17} fw={700} m={0} mt={18} mb={8}>Languages</Text>
      <LanguageBreakdown
        languages={languageRows({ public: overall.public.languages, private: overall.private.languages }, stats.languageSlots)}
      />
    </Card>
  );
}
