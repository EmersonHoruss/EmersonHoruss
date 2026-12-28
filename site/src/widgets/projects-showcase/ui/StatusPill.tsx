import type { Project } from "@/entities/profile";
import { isIncoming, statusLabel } from "../model/projectStatus";
import classes from "./ProjectsShowcase.module.css";

export function StatusPill({ project }: { project: Project }) {
  return <span className={classes.status} data-incoming={isIncoming(project) || undefined}>{statusLabel(project)}</span>;
}
