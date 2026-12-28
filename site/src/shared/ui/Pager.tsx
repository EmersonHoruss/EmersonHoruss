import { Button, Text } from "@mantine/core";
import { useTexts } from "../i18n";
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
export function Pager({ label, index, count, onChange, previous, next }: PagerProps) {
  const texts = useTexts("common");
  return (
    <nav className={classes.pager} aria-label={label}>
      <Button variant="default" radius="md" disabled={index === 0} onClick={() => onChange(index - 1)}>← {previous ?? texts.previous}</Button>
      <Text fz={15} c="var(--app-muted)" aria-live="polite">{texts.position(index + 1, count)}</Text>
      <Button variant="default" radius="md" disabled={index === count - 1} onClick={() => onChange(index + 1)}>{next ?? texts.next} →</Button>
    </nav>
  );
}
