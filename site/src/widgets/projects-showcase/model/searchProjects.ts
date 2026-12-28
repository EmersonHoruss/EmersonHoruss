import type { Project } from "@/entities/profile";

/** Lowercase, without accents: "Sesión" and "sesion" are the same search. */
const normalize = (text: string): string => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export const searchTerms = (query: string): string[] => normalize(query).split(/\s+/).filter(Boolean);

export const matchesTerm = (text: string, terms: string[]): boolean => terms.some((t) => normalize(text).includes(t));

/** Projects whose name, kind, description or technologies contain every word of the query. */
export function searchProjects(projects: Project[], query: string): Project[] {
  const terms = searchTerms(query);
  return projects.filter((p) => {
    const text = normalize([p.name, p.kind, p.description, ...p.chips].join(" "));
    return terms.every((t) => text.includes(t));
  });
}
