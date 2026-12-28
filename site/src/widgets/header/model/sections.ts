/** Ids of the sections in the menus, in the order of the page. "top" is the start of it. */
export const SECTIONS = ["top", "about", "projects", "stats", "experience", "education", "contact"] as const;

export type SectionId = (typeof SECTIONS)[number];

/** The ones always in sight in the menu of small screens. It has five places: these and "More", with the rest. */
export const MAIN_SECTIONS: readonly SectionId[] = ["top", "about", "projects", "experience"];
export const MORE_SECTIONS = SECTIONS.filter((id) => !MAIN_SECTIONS.includes(id));
