import { List, Text } from "@mantine/core";
import { useTexts } from "@/shared/i18n";
import { NowPill, TechList } from "@/shared/ui";
import type { CareerBar } from "../model/careerMap";
import classes from "./ExperienceTimeline.module.css";

export function JobDetail({ bar: { job, duration } }: { bar: CareerBar }) {
  const texts = useTexts("experience");
  return (
    <>
      <div>
        <Text fz={15} c="var(--app-muted)">
          {job.dates}{duration && ` · ${texts.duration(duration.years, duration.months)}`}
          {job.current && <NowPill />}
        </Text>
        <Text component="h3" fz={{ base: 22, sm: 26 }} fw={700} lh={1.25} mt={6} mb={0}>{job.role}</Text>
        <Text fw={600} c="var(--app-accent)">{job.company}{job.type ? ` · ${job.type}` : ""}</Text>
        <Text mt={12} mb={8}>{job.summary}</Text>
        <List size="md" spacing={4} c="var(--app-muted)" classNames={{ item: classes.highlight }}>
          {job.highlights.map((h) => <List.Item key={h}>{h}</List.Item>)}
        </List>
      </div>
      <div>
        <Text fz={15} c="var(--app-muted)" mb={8}>{texts.builtWith}</Text>
        <TechList items={job.tech} size="sm" label={texts.stackOf(job.company)} />
      </div>
    </>
  );
}
