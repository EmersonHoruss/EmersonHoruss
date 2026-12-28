import type { Visibility } from "../model/types";

export const VISIBILITY_LABEL: Record<Visibility, string> = { public: "Public", private: "Private" };
export const VISIBILITY_COLOR: Record<Visibility, string> = { public: "var(--app-public)", private: "var(--app-private)" };
