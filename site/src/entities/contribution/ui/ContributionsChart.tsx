import { BarChart } from "@mantine/charts";
import { Paper, Text } from "@mantine/core";
import { formatNumber } from "@/shared/lib";
import type { ChartPoint } from "../model/periods";

function ChartTooltip({ payload }: { payload?: readonly { payload: ChartPoint }[] }) {
  const point = payload?.[0]?.payload;
  if (!point) return null;
  return (
    <Paper px="sm" py={6} radius="md" shadow="md" withBorder>
      <Text fz={13} c="var(--app-muted)">{point.title}</Text>
      <Text fz={14} fw={700}>{formatNumber(point.contributions)} contributions</Text>
    </Paper>
  );
}

/** Single-series column chart with a hover/focus tooltip on every column. */
export function ContributionsChart({ data }: { data: ChartPoint[] }) {
  return (
    <BarChart
      h={220}
      data={data}
      dataKey="label"
      series={[{ name: "contributions", label: "Contributions", color: "var(--app-accent)" }]}
      valueFormatter={formatNumber}
      gridAxis="y"
      strokeDasharray="3 3"
      tickLine="none"
      maxBarWidth={30}
      barProps={{ radius: [4, 4, 0, 0] }}
      tooltipAnimationDuration={150}
      tooltipProps={{ content: ({ payload }) => <ChartTooltip payload={payload as readonly { payload: ChartPoint }[]} /> }}
      yAxisProps={{ width: 36, allowDecimals: false }}
      aria-label="Contributions chart"
    />
  );
}
