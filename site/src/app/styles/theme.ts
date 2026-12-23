import { createTheme, type MantineColorsTuple } from "@mantine/core";

// Same look as the README cards: system UI font, GitHub-native surfaces and a cyan/violet accent pair.
const cyan: MantineColorsTuple = [
  "#ecfeff", "#cffafe", "#a5f3fc", "#67e8f9", "#22d3ee",
  "#06b6d4", "#0891b2", "#0e7490", "#155e75", "#164e63",
];

const violet: MantineColorsTuple = [
  "#f5f3ff", "#ede9fe", "#ddd6fe", "#c4b5fd", "#a78bfa",
  "#8b5cf6", "#7c3aed", "#6d28d9", "#5b21b6", "#4c1d95",
];

// Mantine's dark scale mapped to GitHub's dark surfaces: [7] page, [6] cards, [4] borders, [0] text.
const dark: MantineColorsTuple = [
  "#e6edf3", "#c9d1d9", "#8b949e", "#6e7681", "#30363d",
  "#21262d", "#161b22", "#0d1117", "#010409", "#010409",
];

export const theme = createTheme({
  primaryColor: "cyan",
  primaryShade: { light: 7, dark: 4 },
  colors: { cyan, violet, dark },
  fontFamily: `-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif`,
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
