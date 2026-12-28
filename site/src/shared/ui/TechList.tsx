import { Tooltip } from "@mantine/core";
import { techIcon } from "./techIcons";
import classes from "./TechList.module.css";

interface TechListProps {
  items: string[];
  size?: "sm" | "md";
  label?: string;
  /** Draws a ring around the matching items (e.g. search hits). */
  isHighlighted?: (name: string) => boolean;
}

export function TechList({ items, size = "md", label, isHighlighted }: TechListProps) {
  return (
    <ul className={classes.list} aria-label={label}>
      {items.map((name) => {
        const tech = techIcon(name);
        if (!tech)
          return <li key={name} className={classes.item} data-size={size} data-highlighted={isHighlighted?.(name) || undefined} data-text>{name}</li>;
        const Icon = tech.icon;
        return (
          <Tooltip key={name} label={name} withArrow events={{ hover: true, focus: true, touch: true }}>
            <li className={classes.item} data-size={size} data-highlighted={isHighlighted?.(name) || undefined}>
              <Icon role="img" aria-label={name} color={tech.color} />
            </li>
          </Tooltip>
        );
      })}
    </ul>
  );
}
