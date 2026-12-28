import { Progress, Text, Tooltip } from "@mantine/core";
import { formatPercent } from "@/shared/lib";
import { languageColor } from "../lib/languageColor";
import { VISIBILITY_LABEL } from "../lib/visibility";
import { VISIBILITIES, type LanguageRow } from "../model/report";
import classes from "./Stats.module.css";

/** One share bar for public code, one for private, and a table that names every segment (identity never relies on color alone). */
export function LanguageBreakdown({ languages }: { languages: LanguageRow[] }) {
  if (!languages.length) return <Text c="var(--app-muted)">No code pushed in this period.</Text>;
  return (
    <div className={classes.breakdown}>
      {VISIBILITIES.map((v) => {
        const used = languages.filter((l) => l[v] > 0);
        return (
          <div key={v}>
            <Text fz={13} c="var(--app-muted)">{VISIBILITY_LABEL[v]}{used.length === 0 && ": no code"}</Text>
            {used.length > 0 && (
              <Progress.Root size={12} radius="xl" mb={10} mt={4} className={classes.langBar} aria-label={`${VISIBILITY_LABEL[v]} code by language`}>
                {used.map((l) => (
                  <Tooltip key={l.name} label={`${l.name} · ${formatPercent(l[v])}`} withArrow>
                    <Progress.Section value={l[v]} color={languageColor(l.slot)} aria-label={`${l.name} ${formatPercent(l[v])}`} />
                  </Tooltip>
                ))}
              </Progress.Root>
            )}
          </div>
        );
      })}
      <div className={classes.breakdownTable}>
        <table className={classes.table}>
          <thead>
            <tr>
              <th />
              {VISIBILITIES.map((v) => <th key={v} scope="col">{VISIBILITY_LABEL[v]}</th>)}
            </tr>
          </thead>
          <tbody>
            {languages.map((l) => (
              <tr key={l.name} data-testid="language-legend-item">
                <th scope="row"><span className={classes.swatch} style={{ background: languageColor(l.slot) }} />{l.name}</th>
                {VISIBILITIES.map((v) => <td key={v}>{l[v] > 0 ? formatPercent(l[v]) : "—"}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
