import type { ReactNode } from "react";
import classes from "./Reveal.module.css";

/**
 * Fades its content in as it scrolls into view. Pure CSS (scroll-driven animation), so content is
 * never left hidden: browsers without support, and reduced-motion users, just see it immediately.
 */
export function Reveal({ children }: { children: ReactNode }) {
  return <div className={classes.reveal}>{children}</div>;
}
