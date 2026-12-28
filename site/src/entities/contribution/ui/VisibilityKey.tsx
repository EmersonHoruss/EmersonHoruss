import { useTexts } from "@/shared/i18n";
import type { Visibility } from "../model/types";
import { VISIBILITY_COLOR } from "../lib/visibility";
import classes from "./Stats.module.css";

/** Color square + name, used by legends and tables. */
export function VisibilityKey({ of }: { of: Visibility }) {
  const texts = useTexts("contribution");
  return (
    <span className={classes.key}>
      <span className={classes.keySquare} style={{ background: VISIBILITY_COLOR[of] }} />
      {texts.visibility[of]}
    </span>
  );
}
