import { Badge, Group, type BadgeProps } from "@mantine/core";

interface TagListProps {
  items: string[];
  size?: BadgeProps["size"];
  variant?: BadgeProps["variant"];
  label?: string;
}

/** A wrapping row of pill-shaped tags (tech stack, certifications, interests…). */
export function TagList({ items, size = "lg", variant = "default", label }: TagListProps) {
  return (
    <Group gap={8} component="ul" aria-label={label} style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((item) => (
        <Badge key={item} component="li" size={size} variant={variant} fw={600}>
          {item}
        </Badge>
      ))}
    </Group>
  );
}
