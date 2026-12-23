import { Card, List, Text, Timeline } from "@mantine/core";
import type { Job } from "@/entities/profile";
import { Reveal, Section, TagList } from "@/shared/ui";
import classes from "./ExperienceTimeline.module.css";

export function ExperienceTimeline({ jobs }: { jobs: Job[] }) {
  const active = jobs.findIndex((j) => j.current);
  return (
    <Section id="experience" kicker="04 · career" title="Professional experience">
      <Timeline active={active} bulletSize={16} lineWidth={2} classNames={{ itemBullet: classes.bullet }}>
        {jobs.map((job) => (
          <Timeline.Item key={`${job.company}-${job.dates}`} data-current={job.current || undefined} className={classes.item}>
            <Reveal>
              <Card data-testid="job">
                <Text fz={13} fw={700} tt="uppercase" lts="0.07em" c={job.current ? "var(--app-accent)" : "var(--app-muted)"}>
                  {job.dates}
                </Text>
                <Text component="h3" fz={21} fw={700} mt={4} mb={0}>{job.role}</Text>
                <Text fw={600} c="var(--app-accent2)">
                  {job.company}{job.type ? ` · ${job.type}` : ""}
                </Text>
                <Text c="var(--app-muted)" mt={10} mb={6}>{job.summary}</Text>
                {job.highlights.length > 0 && (
                  <List size="md" spacing={4} mb={14} classNames={{ item: classes.highlight }}>
                    {job.highlights.map((h) => <List.Item key={h}>{h}</List.Item>)}
                  </List>
                )}
                <TagList items={job.tech} size="md" label={`${job.company} stack`} />
              </Card>
            </Reveal>
          </Timeline.Item>
        ))}
      </Timeline>
    </Section>
  );
}
