import { Container, Text, Title } from "@mantine/core";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import classes from "./Section.module.css";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
}

export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <Container size="lg" component="section" id={id} className={classes.section} aria-labelledby={`${id}-title`}>
      <Reveal>
        <header className={classes.head}>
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
