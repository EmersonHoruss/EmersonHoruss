import { Progress, Table, Text } from "@mantine/core";
import { formatPercent } from "@/shared/lib";
import type { LanguageShare } from "../model/types";
import { languageColor } from "../lib/languageColor";
import classes from "./Stats.module.css";

/** Detailed table of every language across all repositories (also serves as the chart's table view). */
export function LanguageReport({ languages }: { languages: LanguageShare[] }) {
  const max = Math.max(...languages.map((l) => l.pct), 1);
  return (
    <Table.ScrollContainer minWidth={420}>
      <Table verticalSpacing="sm" highlightOnHover data-testid="language-report">
        <Table.Thead>
          <Table.Tr>
            <Table.Th>#</Table.Th>
            <Table.Th>Language</Table.Th>
            <Table.Th w="45%">Share of code</Table.Th>
            <Table.Th ta="right">%</Table.Th>
            <Table.Th ta="right">Repos</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {languages.map((l, i) => (
            <Table.Tr key={l.name}>
              <Table.Td c="var(--app-muted)" className={classes.num}>{l.other ? "—" : i + 1}</Table.Td>
              <Table.Td>
                <span className={classes.swatch} style={{ background: languageColor(l), marginRight: 10 }} />
                <Text span fw={600}>{l.name}</Text>
              </Table.Td>
              <Table.Td>
                <Progress value={(l.pct / max) * 100} color={languageColor(l)} size={8} radius="xl" aria-hidden />
              </Table.Td>
              <Table.Td ta="right" className={classes.num}>{formatPercent(l.pct)}</Table.Td>
              <Table.Td ta="right" c="var(--app-muted)" className={classes.num}>{l.repos ?? "—"}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}
