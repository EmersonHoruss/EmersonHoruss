import { Text } from "@mantine/core";
import type { Fact, Profile } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { hoursBetweenZones } from "@/shared/lib";
import { Highlighted, Reveal, Section, TechList } from "@/shared/ui";
import classes from "./About.module.css";

/** Peru has no daylight saving and New York does, so the distance changes during the year. */
const hoursFromNewYork = (timeZone: string) => hoursBetweenZones(timeZone, "America/New_York");

export function About({ profile: { about, skills } }: { profile: Profile }) {
  const texts = useTexts("about");
  const detailOf = ({ detail, timeZone }: Fact) =>
    timeZone ? `${detail}, ${texts.fromNewYork(hoursFromNewYork(timeZone))}` : detail;
  return (
    <Section id="about" title={texts.title}>
      <Reveal>
        <div className={classes.intro}>
          <p className={classes.statement}><Highlighted text={about.statement} highlight={about.highlight} /></p>
          <div className={classes.paragraphs}>
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </Reveal>
      <Reveal>
        <dl className={classes.facts}>
          {about.facts.map((fact) => (
            <div key={fact.title} data-testid="fact">
              <dt>{fact.title}</dt>
              <dd>{detailOf(fact)}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <Reveal>
        <div className={classes.skills}>
          {skills.map(([group, items]) => (
            <div key={group}>
              <Text fz={15} c="var(--app-muted)" mb={8}>{group}</Text>
              <TechList items={items} size="sm" label={group} />
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
