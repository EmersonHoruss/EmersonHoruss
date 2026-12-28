import { Button, Card, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import type { Project } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { Reveal, Section } from "@/shared/ui";
import { searchProjects, searchTerms } from "../model/searchProjects";
import { ArchitectureModal } from "./ArchitectureModal";
import { ProjectDetail } from "./ProjectDetail";
import { ProjectList } from "./ProjectList";
import classes from "./ProjectsShowcase.module.css";

/** Searchable list + detail of the selected project. The section keeps its size with any number of projects or results. */
export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const texts = useTexts("projects");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(projects[0]?.id);
  const [architectureOpen, architecture] = useDisclosure(false);

  const terms = searchTerms(query);
  const results = searchProjects(projects, query);
  // While the chosen project is filtered out, show the first result; clearing the search brings it back.
  const selected = results.find((p) => p.id === selectedId) ?? results[0];

  return (
    <Section id="projects" title={texts.title}>
      <Reveal>
        <div className={classes.layout} data-testid="projects-layout">
          <ProjectList
            projects={results}
            selectedId={selected?.id}
            query={query}
            terms={terms}
            onQuery={setQuery}
            onSelect={setSelectedId}
          />
          <Card className={classes.card} padding={0} component="article" aria-label={selected?.name} data-testid="project-detail">
            {selected ? (
              <ProjectDetail project={selected} terms={terms} onArchitecture={architecture.open} />
            ) : (
              <div className={classes.empty}>
                <Text fw={700}>{texts.noMatch(query)}</Text>
                <Text c="var(--app-muted)" mb={14}>{texts.tryTech}</Text>
                <Button radius="md" onClick={() => setQuery("")}>{texts.clear}</Button>
              </div>
            )}
          </Card>
        </div>
      </Reveal>
      {selected && <ArchitectureModal project={selected} opened={architectureOpen} onClose={architecture.close} />}
    </Section>
  );
}
