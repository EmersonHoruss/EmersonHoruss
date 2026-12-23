import { Card, SimpleGrid, Text } from "@mantine/core";
import type { ReactNode } from "react";
import { formatNumber } from "@/shared/lib";
import classes from "./Stats.module.css";

export interface TileItem {
  label: string;
  value: number | string;
  hint?: ReactNode;
}

export function StatTiles({ tiles, label }: { tiles: TileItem[]; label: string }) {
  return (
    <SimpleGrid cols={{ base: 2, sm: 3, md: tiles.length > 5 ? 6 : tiles.length }} spacing={{ base: 10, sm: 14 }} aria-label={label}>
      {tiles.map((t) => (
        <Card key={t.label} padding="md" className={classes.tile} data-testid="stat-tile">
          <div className={classes.tileBar} />
          <Text className={classes.tileValue}>{typeof t.value === "number" ? formatNumber(t.value) : t.value}</Text>
          <Text fz={14} c="var(--app-muted)">
            {t.label}
          </Text>
          {t.hint && (
            <Text fz={12} c="var(--app-muted)" mt={2}>
              {t.hint}
            </Text>
          )}
        </Card>
      ))}
    </SimpleGrid>
  );
}
