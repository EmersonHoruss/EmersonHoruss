import { Text } from "@mantine/core";
import type { Fact, Profile } from "@/entities/profile";
import { hoursBetweenZones } from "@/shared/lib";
import { Reveal, Section, TechList } from "@/shared/ui";
import classes from "./About.module.css";

function Statement({ text, highlight }: { text: string; highlight: string }) {
  const [before, after] = text.split(highlight);
  if (after === undefined) return text;
  return <>{before}<em>{highlight}</em>{after}</>;
}

/** Peru has no daylight saving and New York does, so the distance changes during the year. */
function factDetail({ detail, timeZone }: Fact) {
  if (!timeZone) return detail;
  const hours = hoursBetweenZones(timeZone, "America/New_York");
  const distance = hours === 0 ? "same time as New York" : `${hours} ${hours === 1 ? "hour" : "hours"} from New York`;
  return `${detail}, ${distance}`;
}

export function About({ profile: { about, skills } }: { profile: Profile }) {
  return (
    <Section id="about" title="About me">
      <Reveal>
        <div className={classes.intro}>
          <p className={classes.statement}><Statement text={about.statement} highlight={about.highlight} /></p>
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
              <dd>{factDetail(fact)}</dd>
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
