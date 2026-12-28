import type { Visibility } from "../model/types";
import { VISIBILITY_COLOR, VISIBILITY_LABEL } from "../lib/visibility";
import classes from "./Stats.module.css";

/** Color square + name, used by legends and tables. */
export function VisibilityKey({ of }: { of: Visibility }) {
  return (
    <span className={classes.key}>
      <span className={classes.keySquare} style={{ background: VISIBILITY_COLOR[of] }} />
      {VISIBILITY_LABEL[of]}
    </span>
  );
}
