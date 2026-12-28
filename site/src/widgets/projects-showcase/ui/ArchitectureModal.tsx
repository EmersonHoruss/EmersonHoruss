import { Modal, Text } from "@mantine/core";
import { Fragment } from "react";
import type { Project } from "@/entities/profile";
import { TechList } from "@/shared/ui";
import classes from "./ArchitectureModal.module.css";

interface ArchitectureModalProps {
  project: Project;
  opened: boolean;
  onClose: () => void;
}

/** The project's architecture in a large window: side by side on desktop, top to bottom on phones. */
export function ArchitectureModal({ project, opened, onClose }: ArchitectureModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size={1040}
      radius="lg"
      centered
      title={<><Text span fz={15} c="var(--app-muted)" display="block">Architecture</Text>{project.name}</>}
      closeButtonProps={{ "aria-label": "Close architecture", size: "lg" }}
      classNames={{ content: classes.content, header: classes.header, title: classes.title }}
    >
      <div className={classes.diagram}>
        {project.architecture?.map((part) => (
          <Fragment key={part.title}>
            <div className={classes.part} data-testid="architecture-part" data-main={part.main || undefined}>
              <Text fz={18} fw={700} lh={1.25}>{part.title}</Text>
              {part.tech.length > 0 && <TechList items={part.tech} size="sm" label={`${part.title} technologies`} />}
              <Text fz={15} c="var(--app-muted)" lh={1.4}>{part.note}</Text>
            </div>
            {part.next && <div className={classes.arrow}><span>{part.next}</span></div>}
          </Fragment>
        ))}
      </div>
    </Modal>
  );
}
