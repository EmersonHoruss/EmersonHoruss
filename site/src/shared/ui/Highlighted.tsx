interface HighlightedProps {
  text: string;
  /** Words of the text to emphasise; each place decides how `em` looks. */
  highlight?: string;
}

export function Highlighted({ text, highlight }: HighlightedProps) {
  const start = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || start < 0) return text;
  return <>{text.slice(0, start)}<em>{highlight}</em>{text.slice(start + highlight.length)}</>;
}
