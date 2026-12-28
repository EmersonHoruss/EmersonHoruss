import type { Project } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { isIncoming, projectStatus } from "../model/projectStatus";
import classes from "./ProjectsShowcase.module.css";

export function StatusPill({ project }: { project: Project }) {
  const texts = useTexts("projects");
  return <span className={classes.status} data-incoming={isIncoming(project) || undefined}>{texts.status[projectStatus(project)]}</span>;
}
