import { Group, Progress, SimpleGrid, Text, Tooltip } from "@mantine/core";
import { formatPercent } from "@/shared/lib";
import type { LanguageShare } from "../model/types";
import { languageColor } from "../lib/languageColor";
import classes from "./Stats.module.css";

/** Stacked share bar + a legend that names every segment (identity never relies on color alone). */
export function LanguageBreakdown({ languages, columns = 2 }: { languages: LanguageShare[]; columns?: 1 | 2 }) {
  if (!languages.length) return <Text c="var(--app-muted)">No code pushed in this period.</Text>;
  return (
    <>
      <Progress.Root size={12} radius="xl" mb={18} className={classes.langBar} aria-label="Language share">
        {languages.map((l) => (
          <Tooltip key={l.name} label={`${l.name} · ${formatPercent(l.pct)}`} withArrow>
            <Progress.Section value={l.pct} color={languageColor(l)} aria-label={`${l.name} ${formatPercent(l.pct)}`} />
          </Tooltip>
        ))}
      </Progress.Root>
      <SimpleGrid cols={{ base: 1, xs: columns }} spacing="xs" verticalSpacing={10} component="ul" className={classes.legend}>
        {languages.map((l) => (
          <Group key={l.name} component="li" gap={10} wrap="nowrap" data-testid="language-legend-item">
            <span className={classes.swatch} style={{ background: languageColor(l) }} />
            <Text fz={15} style={{ flex: 1 }}>{l.name}</Text>
            <Text fz={15} c="var(--app-muted)" className={classes.num}>{formatPercent(l.pct)}</Text>
          </Group>
        ))}
      </SimpleGrid>
    </>
  );
}
