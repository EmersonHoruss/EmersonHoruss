/** Ids of the sections in the menus, in the order of the page. */
export const SECTIONS = ["about", "projects", "stats", "experience", "education"] as const;

export type SectionId = (typeof SECTIONS)[number];
