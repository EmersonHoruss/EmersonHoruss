import { useTexts } from "../i18n";
import classes from "./NowPill.module.css";

/** Marks what is still going on (a job, a degree). */
export const NowPill = () => <span className={classes.now}>{useTexts("common").now}</span>;
