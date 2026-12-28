/** Each language keeps the same color slot everywhere (assigned by the generator); "Other" is neutral gray. */
export const languageColor = (slot: number | undefined): string => (slot === undefined ? "var(--series-other)" : `var(--series-${slot})`);
