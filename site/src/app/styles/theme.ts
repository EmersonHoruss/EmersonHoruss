import { createTheme, type MantineColorsTuple } from "@mantine/core";

const indigo: MantineColorsTuple = [
  "#f0efff", "#dfdcff", "#c9c4ff", "#b7b0ff", "#a79dff",
  "#8a7dff", "#6a5cff", "#4f3fe0", "#3f31b8", "#2f258c",
];

const violet: MantineColorsTuple = [
  "#f5f3ff", "#ede9fe", "#ddd6fe", "#c4b5fd", "#a78bfa",
  "#8b5cf6", "#7c3aed", "#6d28d9", "#5b21b6", "#4c1d95",
];

const dark: MantineColorsTuple = [
  "#eceefb", "#d2d6f0", "#a9b0d6", "#7c84b3", "#343a6e",
  "#262b58", "#1b2049", "#0f1230", "#090b20", "#090b20",
];

export const theme = createTheme({
  primaryColor: "indigo",
  autoContrast: true,
  primaryShade: { light: 7, dark: 4 },
  colors: { indigo, violet, dark },
  fontFamily: `"Bricolage Grotesque Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif`,
  fontFamilyMonospace: `"JetBrains Mono", "Cascadia Code", "SF Mono", Consolas, "Liberation Mono", Menlo, monospace`,
  headings: { fontWeight: "800" },
  defaultRadius: "md",
  radius: { md: "10px", lg: "14px" },
  cursorType: "pointer",
  components: {
    Card: { defaultProps: { radius: "lg", withBorder: true, padding: "lg" } },
    Badge: { defaultProps: { radius: "xl", variant: "default", tt: "none", size: "lg" } },
    Button: { defaultProps: { radius: "xl" } },
  },
});
