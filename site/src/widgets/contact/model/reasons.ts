/** Why somebody writes, the most important first. Their texts are in the "contact" part of each language. */
export const REASONS = ["job", "project", "hello"] as const;

export type Reason = (typeof REASONS)[number];
