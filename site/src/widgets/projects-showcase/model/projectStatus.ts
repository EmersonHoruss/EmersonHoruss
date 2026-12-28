import type { Project } from "@/entities/profile";

export type ProjectStatus = "inProgress" | "upNext" | "client" | "flagship";

export const isIncoming = (p: Project): boolean => p.status === "INCOMING";

/** Unfinished work is "in progress" once something has started, "up next" until then. */
export function projectStatus(p: Project): ProjectStatus {
  if (isIncoming(p)) return p.progress?.length ? "inProgress" : "upNext";
  return p.status.startsWith("CLIENT") ? "client" : "flagship";
}
