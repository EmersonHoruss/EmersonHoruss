import { Card, Group, Text } from "@mantine/core";
import { fullRange, LanguageBreakdown, languageRows, reportFor, VISIBILITIES, VisibilityKey, type Stats } from "@/entities/contribution";
import { useFormat, useTexts } from "@/shared/i18n";
import classes from "./GithubStats.module.css";

/** All-time summary, split into public and private work. Stays the same whichever period is selected beside it. */
export function Overview({ stats }: { stats: Stats }) {
  const texts = useTexts("stats");
  const format = useFormat();
  const { overall } = stats;
  const range = fullRange(stats);
  if (!range) return null;
  const { totals } = reportFor(stats, range);
  const rows = [
    { label: texts.commits, public: totals.public.commits, private: totals.private.commits },
    { label: texts.prs, public: totals.public.prs, private: totals.private.prs },
    { label: texts.repositories, public: overall.public.repos, private: overall.private.repos },
    { label: texts.stars, public: overall.public.stars, private: overall.private.stars },
  ];
  return (
    <Card component="aside" className={classes.column} aria-label={texts.overview} data-testid="stats-overview">
      <Text component="h3" fz={17} fw={700} m={0} mb={10}>{texts.allTime}</Text>
      <Text className={classes.total}>{format.number(totals.public.contributions + totals.private.contributions)}</Text>
      <Text c="var(--app-muted)" mb={14}>{texts.contributionsIn(overall.years)}</Text>
      <div className={classes.split} aria-hidden>
        {VISIBILITIES.map((v) => <span key={v} style={{ flexGrow: totals[v].contributions, background: `var(--app-${v})` }} />)}
      </div>
      <Group justify="space-between" mb={14}>
        {VISIBILITIES.map((v) => (
          <Group key={v} gap={6}><VisibilityKey of={v} /><b>{format.number(totals[v].contributions)}</b></Group>
        ))}
      </Group>
      <table className={classes.table}>
        <thead>
          <tr><th /><th scope="col">{texts.public}</th><th scope="col">{texts.private}</th><th scope="col">{texts.total}</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{format.number(r.public)}</td>
              <td>{format.number(r.private)}</td>
              <td><b>{format.number(r.public + r.private)}</b></td>
            </tr>
          ))}
        </tbody>
      </table>
      <Text component="h3" fz={17} fw={700} m={0} mt={18} mb={8}>{texts.languages}</Text>
      <LanguageBreakdown
        languages={languageRows({ public: overall.public.languages, private: overall.private.languages }, stats.languageSlots)}
      />
    </Card>
  );
}
