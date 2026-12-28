import { Card, SimpleGrid, Text } from "@mantine/core";
import { useFormat, useTexts } from "@/shared/i18n";
import type { ByVisibility } from "../model/types";
import classes from "./Stats.module.css";

export interface TileItem {
  label: string;
  value: ByVisibility<number>;
}

/** Headline numbers: the total, and how much of it is public and private. */
export function StatTiles({ tiles, label }: { tiles: TileItem[]; label: string }) {
  const texts = useTexts("contribution");
  const format = useFormat();
  return (
    <SimpleGrid cols={{ base: 2, sm: 4 }} spacing={{ base: 10, sm: 14 }} role="group" aria-label={label}>
      {tiles.map((t) => (
        <Card key={t.label} padding="md" className={classes.tile} data-testid="stat-tile">
          <div className={classes.tileBar} />
          <Text className={classes.tileValue}>{format.number(t.value.public + t.value.private)}</Text>
          <Text fz={14} c="var(--app-muted)">{t.label}</Text>
          <Text fz={13} c="var(--app-muted)" mt={6}>
            {texts.part.public(format.number(t.value.public))}
            <br />
            {texts.part.private(format.number(t.value.private))}
          </Text>
        </Card>
      ))}
    </SimpleGrid>
  );
}
