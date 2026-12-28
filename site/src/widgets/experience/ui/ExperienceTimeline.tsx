import { Button, Card, Text } from "@mantine/core";
import { useMemo, useState } from "react";
import type { Job } from "@/entities/profile";
import { Reveal, Section } from "@/shared/ui";
import { buildCareerMap } from "../model/careerMap";
import { CareerTimeline } from "./CareerTimeline";
import classes from "./ExperienceTimeline.module.css";
import { JobDetail } from "./JobDetail";

export function ExperienceTimeline({ jobs }: { jobs: Job[] }) {
  const map = useMemo(() => buildCareerMap(jobs), [jobs]);
  const last = map.bars.length - 1;
  const [selected, setSelected] = useState(last); // the latest job
  return (
    <Section id="experience" title="Professional experience">
      <Reveal>
        <Card p={{ base: 16, sm: 24 }}>
          <CareerTimeline map={map} selected={selected} onSelect={setSelected} />
        </Card>
        <Card p={0} mt={18} data-testid="job-card">
          {/* Every job is in the same grid cell, so the card is always as tall as the longest one. */}
          <div className={classes.stack}>
            {map.bars.map((bar, i) => (
              <div key={`${bar.name}-${bar.job.dates}`} className={classes.job} data-selected={i === selected || undefined} data-testid="job">
                <JobDetail bar={bar} />
              </div>
            ))}
          </div>
          <nav className={classes.pager} aria-label="Jobs">
            <Button variant="default" radius="md" disabled={selected === 0} onClick={() => setSelected(selected - 1)}>← Earlier</Button>
            <Text fz={15} c="var(--app-muted)" aria-live="polite">{selected + 1} of {last + 1}</Text>
            <Button variant="default" radius="md" disabled={selected === last} onClick={() => setSelected(selected + 1)}>Later →</Button>
          </nav>
        </Card>
      </Reveal>
    </Section>
  );
}
