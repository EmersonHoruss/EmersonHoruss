import { Text, type TextProps } from "@mantine/core";
import type { ReactNode } from "react";

/** Text filled with the brand cyan → violet gradient (adapts to the color scheme). */
export function GradientText({ children, ...props }: TextProps & { children: ReactNode; component?: "span" | "h1" | "h3" }) {
  return (
    <Text
      variant="gradient"
      gradient={{ from: "var(--app-accent)", to: "var(--app-accent2)", deg: 90 }}
      inherit={!props.size && !props.fz}
      {...props}
    >
      {children}
    </Text>
  );
}
