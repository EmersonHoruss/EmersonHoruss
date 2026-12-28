import { Text } from "@mantine/core";
import type { Certification, School } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { Highlighted, NowPill, Reveal, Section } from "@/shared/ui";
import { Certifications } from "./Certifications";
import classes from "./Education.module.css";

/** One row per degree and a last one with the certificates, so the list can grow without a new design. */
export function Education({ schools, certifications }: { schools: School[]; certifications: Certification[] }) {
  const texts = useTexts("education");
  return (
    <Section id="education" title={texts.title}>
      <Reveal>
        <div className={classes.list}>
          {schools.map((s) => (
            <div key={s.title} className={classes.school} data-testid="school">
              <Text fz={15} c="var(--app-muted)">{s.dates}{s.current && <NowPill />}</Text>
              <div>
                <Text component="h3" fz={21} fw={700} lh={1.25} m={0}>{s.title}</Text>
                <Text fw={600} c="var(--app-accent)">{s.school}</Text>
              </div>
              <p className={classes.note}><Highlighted text={s.note} highlight={s.highlight} /></p>
            </div>
          ))}
          {certifications.length > 0 && (
            <div className={classes.certifications}>
              <Text component="h3" fz={15} fw={400} c="var(--app-muted)" m={0} className={classes.listTitle}>
                {texts.certifications} <span className={classes.count} data-testid="certificate-count">{certifications.length}</span>
              </Text>
              <Certifications items={certifications} />
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
