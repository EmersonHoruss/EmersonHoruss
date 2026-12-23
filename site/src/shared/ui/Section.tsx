import { Container, Text, Title } from "@mantine/core";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import classes from "./Section.module.css";

interface SectionProps {
  id: string;
  /** Small mono label above the title, e.g. "02 · projects". */
  kicker: string;
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
}

export function Section({ id, kicker, title, subtitle, children }: SectionProps) {
  return (
    <Container size="lg" component="section" id={id} className={classes.section} aria-labelledby={`${id}-title`}>
      <Reveal>
        <header className={classes.head}>
          <Text ff="monospace" className={classes.kicker}>
            // {kicker}
          </Text>
          <Title order={2} id={`${id}-title`} className={classes.title}>
            {title}
          </Title>
          {subtitle && <Text className={classes.subtitle}>{subtitle}</Text>}
        </header>
      </Reveal>
      {children}
    </Container>
  );
}
