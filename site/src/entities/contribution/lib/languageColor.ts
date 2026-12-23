import type { LanguageShare } from "../model/types";

/** Each language keeps the same color slot everywhere (assigned by the generator); "Other" is neutral gray. */
export const languageColor = (l: LanguageShare): string => (l.other || l.slot === undefined ? "var(--series-other)" : `var(--series-${l.slot})`);
