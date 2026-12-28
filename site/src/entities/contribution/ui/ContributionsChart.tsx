import { BarChart } from "@mantine/charts";
import { Paper, Text } from "@mantine/core";
import { formatNumber } from "@/shared/lib";
import { VISIBILITY_COLOR, VISIBILITY_LABEL } from "../lib/visibility";
import { VISIBILITIES, type ChartPoint } from "../model/report";
import classes from "./Stats.module.css";
import { VisibilityKey } from "./VisibilityKey";

const COLUMNS = [
  { key: "commits", label: "Commits" },
  { key: "prs", label: "PRs" },
  { key: "other", label: "Other" },
  { key: "contributions", label: "Total" },
] as const;

function ChartTooltip({ payload }: { payload?: readonly { payload: ChartPoint }[] }) {
  const point = payload?.[0]?.payload;
  if (!point) return null;
  return (
    <Paper px="sm" py={8} radius="md" shadow="md" withBorder data-testid="chart-tooltip">
      <Text fz={14} fw={700}>{point.title}</Text>
      <table className={classes.table}>
        <thead>
          <tr>
            <th />
            {COLUMNS.map((c) => <th key={c.key} scope="col">{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {VISIBILITIES.map((v) => (
            <tr key={v}>
              <th scope="row"><VisibilityKey of={v} /></th>
              {COLUMNS.map((c) => <td key={c.key}>{formatNumber(point[v][c.key])}</td>)}
            </tr>
          ))}
          <tr>
            <th scope="row">All</th>
            {COLUMNS.map((c) => <td key={c.key}><b>{formatNumber(point.public[c.key] + point.private[c.key])}</b></td>)}
          </tr>
        </tbody>
      </table>
    </Paper>
  );
}

/** Contributions split into public and private work; every column opens a tooltip with the detail. */
export function ContributionsChart({ data }: { data: ChartPoint[] }) {
  return (
    <div className={classes.chart}>
      <BarChart
        h="100%"
        data={data}
        dataKey="label"
        type="stacked"
        series={VISIBILITIES.map((v) => ({ name: `${v}.contributions`, label: VISIBILITY_LABEL[v], color: VISIBILITY_COLOR[v] }))}
        valueFormatter={formatNumber}
        gridAxis="x"
        strokeDasharray="3 3"
        tickLine="none"
        maxBarWidth={30}
        barProps={{ stroke: "var(--app-surface)", strokeWidth: 1 }}
        tooltipAnimationDuration={150}
        tooltipProps={{
          content: ({ payload }) => <ChartTooltip payload={payload as readonly { payload: ChartPoint }[]} />,
          allowEscapeViewBox: { x: false, y: true },
          wrapperStyle: { zIndex: 5 },
        }}
        yAxisProps={{ width: 40, allowDecimals: false }}
        aria-label="Contributions chart"
      />
    </div>
  );
}
