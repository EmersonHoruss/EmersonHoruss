import { Button, Text } from "@mantine/core";
import classes from "./Pager.module.css";

interface PagerProps {
  /** What is being walked through, for screen readers. */
  label: string;
  /** Zero-based. */
  index: number;
  count: number;
  onChange: (index: number) => void;
  previous?: string;
  next?: string;
}

/** "← Previous · 2 of 5 · Next →": the only way the site steps through things. */
export function Pager({ label, index, count, onChange, previous = "Previous", next = "Next" }: PagerProps) {
  return (
    <nav className={classes.pager} aria-label={label}>
      <Button variant="default" radius="md" disabled={index === 0} onClick={() => onChange(index - 1)}>← {previous}</Button>
      <Text fz={15} c="var(--app-muted)" aria-live="polite">{index + 1} of {count}</Text>
      <Button variant="default" radius="md" disabled={index === count - 1} onClick={() => onChange(index + 1)}>{next} →</Button>
    </nav>
  );
}
