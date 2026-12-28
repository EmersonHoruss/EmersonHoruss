import { Highlight, Text, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import type { Project } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { OptionButton } from "@/shared/ui";
import classes from "./ProjectsShowcase.module.css";
import { StatusPill } from "./StatusPill";

interface ProjectListProps {
  projects: Project[];
  selectedId?: string;
  query: string;
  terms: string[];
  onQuery: (query: string) => void;
  onSelect: (id: string) => void;
}

/** Search box + results. The results scroll inside their own box, so the section never grows with the number of projects. */
export function ProjectList({ projects, selectedId, query, terms, onQuery, onSelect }: ProjectListProps) {
  const texts = useTexts("projects");
  return (
    <div className={classes.sidebar}>
      <TextInput
        type="search"
        size="md"
        radius="md"
        aria-label={texts.search}
        placeholder={texts.searchHint}
        leftSection={<IconSearch size={18} aria-hidden />}
        value={query}
        onChange={(e) => onQuery(e.currentTarget.value)}
      />
      <Text fz={14} c="var(--app-muted)" my={8} role="status">
        {texts.count(projects.length)}
      </Text>
      <div className={classes.list} data-testid="project-list">
        {projects.map((p) => (
          <OptionButton
            key={p.id}
            className={classes.option}
            selected={p.id === selectedId}
            onClick={() => onSelect(p.id)}
            data-testid="project-option"
          >
            <StatusPill project={p} />
            <Highlight highlight={terms} fz={18} fw={700} lh={1.25} component="span">{p.name}</Highlight>
            <Highlight highlight={terms} fz={14} c="var(--app-muted)" component="span">{p.kind}</Highlight>
          </OptionButton>
        ))}
      </div>
    </div>
  );
}
