import { Progress, Text, Tooltip } from "@mantine/core";
import { useFormat, useTexts } from "@/shared/i18n";
import { languageColor } from "../lib/languageColor";
import { OTHER_LANGUAGES, VISIBILITIES, type LanguageRow } from "../model/report";
import classes from "./Stats.module.css";

/** One share bar for public code, one for private, and a table that names every segment (identity never relies on color alone). */
export function LanguageBreakdown({ languages }: { languages: LanguageRow[] }) {
  const texts = useTexts("contribution");
  const format = useFormat();
  const nameOf = ({ name }: LanguageRow) => (name === OTHER_LANGUAGES ? texts.other : name);
  if (!languages.length) return <Text c="var(--app-muted)">{texts.noCodeInPeriod}</Text>;
  return (
    <div className={classes.breakdown}>
      {VISIBILITIES.map((v) => {
        const used = languages.filter((l) => l[v] > 0);
        return (
          <div key={v}>
            <Text fz={13} c="var(--app-muted)">{texts.visibility[v]}{used.length === 0 && `: ${texts.noCode}`}</Text>
            {used.length > 0 && (
              <Progress.Root size={12} radius="xl" mb={10} mt={4} className={classes.langBar} aria-label={texts.codeByLanguage[v]}>
                {used.map((l) => (
                  <Tooltip key={l.name} label={`${nameOf(l)} · ${format.percent(l[v])}`} withArrow>
                    <Progress.Section value={l[v]} color={languageColor(l.slot)} aria-label={`${nameOf(l)} ${format.percent(l[v])}`} />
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
              {VISIBILITIES.map((v) => <th key={v} scope="col">{texts.visibility[v]}</th>)}
            </tr>
          </thead>
          <tbody>
            {languages.map((l) => (
              <tr key={l.name} data-testid="language-legend-item">
                <th scope="row"><span className={classes.swatch} style={{ background: languageColor(l.slot) }} />{nameOf(l)}</th>
                {VISIBILITIES.map((v) => <td key={v}>{l[v] > 0 ? format.percent(l[v]) : "—"}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
