import type { Project } from "@/entities/profile";

export const isIncoming = (p: Project): boolean => p.status === "INCOMING";

/** Friendly status: unfinished work is "In progress" once something has started, "Up next" until then. */
export function statusLabel(p: Project): string {
  if (isIncoming(p)) return p.progress?.length ? "In progress" : "Up next";
  return p.status.startsWith("CLIENT") ? "Client work" : "Flagship";
}
