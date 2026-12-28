import { Text } from "@mantine/core";
import { Fragment } from "react";
import type { Project } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { TechList, Window } from "@/shared/ui";
import classes from "./ArchitectureModal.module.css";

interface ArchitectureModalProps {
  project: Project;
  opened: boolean;
  onClose: () => void;
}

/** The project's architecture in a large window: side by side on desktop, top to bottom on phones. */
export function ArchitectureModal({ project, opened, onClose }: ArchitectureModalProps) {
  const texts = useTexts("projects");
  return (
    <Window opened={opened} onClose={onClose} label={texts.architecture} title={project.name}>
      <div className={classes.diagram}>
        {project.architecture?.map((part) => (
          <Fragment key={part.title}>
            <div className={classes.part} data-testid="architecture-part" data-main={part.main || undefined}>
              <Text fz={18} fw={700} lh={1.25}>{part.title}</Text>
              {part.tech.length > 0 && <TechList items={part.tech} size="sm" label={texts.technologiesOf(part.title)} />}
              <Text fz={15} c="var(--app-muted)" lh={1.4}>{part.note}</Text>
            </div>
            {part.next && <div className={classes.arrow}><span>{part.next}</span></div>}
          </Fragment>
        ))}
      </div>
    </Window>
  );
}
