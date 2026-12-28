import { BarChart } from "@mantine/charts";
import { Paper, Text } from "@mantine/core";
import { useFormat, useTexts, type Format } from "@/shared/i18n";
import { VISIBILITY_COLOR } from "../lib/visibility";
import { VISIBILITIES, type ChartPoint } from "../model/report";
import classes from "./Stats.module.css";
import { VisibilityKey } from "./VisibilityKey";

const COLUMNS = ["commits", "prs", "other", "contributions"] as const;

const isMonth = (period: string) => period.length > 4;

/** "Mar" in the last year, "Mar 24" in longer ranges, "2024" for whole years. */
function axisLabel(period: string, points: number, format: Format) {
  if (!isMonth(period)) return period;
  return points > 12 ? `${format.shortMonth(period)} ${period.slice(2, 4)}` : format.shortMonth(period);
}

function ChartTooltip({ payload }: { payload?: readonly { payload: ChartPoint }[] }) {
  const texts = useTexts("contribution");
  const format = useFormat();
  const point = payload?.[0]?.payload;
  if (!point) return null;
  return (
    <Paper px="sm" py={8} radius="md" shadow="md" withBorder data-testid="chart-tooltip">
      <Text fz={14} fw={700}>{isMonth(point.period) ? format.longMonth(point.period) : point.period}</Text>
      <table className={classes.table}>
        <thead>
          <tr>
            <th />
            {COLUMNS.map((c) => <th key={c} scope="col">{texts.columns[c]}</th>)}
          </tr>
        </thead>
        <tbody>
          {VISIBILITIES.map((v) => (
            <tr key={v}>
              <th scope="row"><VisibilityKey of={v} /></th>
              {COLUMNS.map((c) => <td key={c}>{format.number(point[v][c])}</td>)}
            </tr>
          ))}
          <tr>
            <th scope="row">{texts.all}</th>
            {COLUMNS.map((c) => <td key={c}><b>{format.number(point.public[c] + point.private[c])}</b></td>)}
          </tr>
        </tbody>
      </table>
    </Paper>
  );
}

/** Contributions split into public and private work; every column opens a tooltip with the detail. */
export function ContributionsChart({ data }: { data: ChartPoint[] }) {
  const texts = useTexts("contribution");
  const format = useFormat();
  return (
    <div className={classes.chart}>
      <BarChart
        h="100%"
        data={data.map((point) => ({ ...point, label: axisLabel(point.period, data.length, format) }))}
        dataKey="label"
        type="stacked"
        series={VISIBILITIES.map((v) => ({ name: `${v}.contributions`, label: texts.visibility[v], color: VISIBILITY_COLOR[v] }))}
        valueFormatter={format.number}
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
        aria-label={texts.chart}
      />
    </div>
  );
}
