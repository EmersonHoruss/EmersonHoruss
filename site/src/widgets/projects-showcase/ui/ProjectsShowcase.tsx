import { Carousel } from "@mantine/carousel";
import { SimpleGrid } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import type { Project } from "@/entities/profile";
import { Reveal, Section } from "@/shared/ui";
import { ProjectCard } from "./ProjectCard";
import classes from "./ProjectsShowcase.module.css";

/** Two-column grid on desktop; a swipeable carousel with indicators on phones. */
export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const isPhone = useMediaQuery("(max-width: 48em)");

  return (
    <Section id="projects" kicker="02 · projects" title="Featured projects">
      {isPhone ? (
        <Carousel
          slideSize="86%"
          slideGap="md"
          withControls={false}
          withIndicators
          emblaOptions={{ align: "start", containScroll: "trimSnaps" }}
          classNames={{ indicators: classes.indicators, indicator: classes.indicator }}
          aria-label="Featured projects"
        >
          {projects.map((p) => (
            <Carousel.Slide key={p.id}>
              <ProjectCard project={p} />
            </Carousel.Slide>
          ))}
        </Carousel>
      ) : (
        <SimpleGrid cols={2} spacing={24} className={classes.grid}>
          {projects.map((p) => (
            <Reveal key={p.id}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </SimpleGrid>
      )}
    </Section>
  );
}
